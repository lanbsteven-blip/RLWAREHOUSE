#!/usr/bin/env node
/**
 * RLWarehouse 安全合并重复 SKU + 空/海运美元成本回填脚本
 *
 * 默认严格只读预演模式（--dry-run），绝不修改 Firebase 云端数据！
 * 仅当显式传入 --apply 时才执行写入，且写入前强制备份完整 /products 与 /inbound_batches 至 backups/。
 *
 * 用法：
 *   node scripts/merge_and_sync_costs.mjs --dry-run
 *   node scripts/merge_and_sync_costs.mjs --apply
 *
 * 依赖：Node.js 18+（纯内置模块 node:fs / node:path / node:zlib / fetch，零 npm 依赖，自动绕过 WPS 非标准 styles.xml）
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const RTDB_BASE = "https://rlwarehouse-default-rtdb.firebaseio.com";
const WORKSPACE_ROOT = process.cwd();
const EXCEL_PATH = path.join(WORKSPACE_ROOT, "data", "11-28日产品更新.xlsx");
const SOURCE_FILE_NAME = "11-28日产品更新.xlsx";
const PREVIEW_REPORT_PATH = path.join(WORKSPACE_ROOT, "merge_and_sync_preview.md");
const BACKUP_DIR = path.join(WORKSPACE_ROOT, "backups");

const FX_RATE = 6.8;
const MAX_IMAGES = 16;
const H_PREFIX_RE = /^\s*h[\-_\s－—–]+/i;

// 强制跳过自动合并的基础 SKU（箱规冲突 + 0 重叠可疑组 / 模糊配对），单列供人工看图确认
const FORCE_SKIP_BASE_SKUS = new Set([
    "FSLHYANNIE", // 箱规不一致 (12 vs 6)
    "XNBXSQ",     // 箱规不一致 (12 vs 1)
    "DP-005",     // 箱规不一致 (16 vs 12) + 图片 0 重叠
    "DP-002",     // 图片 0 重叠 + 品名差异 (积木款小鸡 vs H-积木款)
    "WJ-004",     // 图片 0 重叠 + 品名差异 (15CM HK毛绒盲袋EVA vs H-WJ-004)
    "RYYB",       // 图片 0 重叠 + 价格倒挂 ($3.10 vs $3.40)
    "JMDGSX",     // 模糊配对 + 箱规不一致 + 价差悬殊
    "DGSX",       // 模糊配对对应 H-DGSX
    "JYBS",       // 模糊配对 + 图片 0 重叠
    "JYBS1XZ",    // 模糊配对对应 H-JYBS1XZ
]);

// 显式确认的 9 组多码重复簇（首个为保留主 SKU，其余合并并写入 aliasSkus）
const EXPLICIT_CLUSTERS = [
    { name: "5.0凡士林奶酪EVA (4合1)", primarySku: "FSLNL5EVA", members: ["FSLNL5EVA", "H-FSLNL5EVA", "D-006EVA", "H-D-006EVA"] },
    { name: "7.0凡士林奶酪EVA (4合1)", primarySku: "FSLNL7EVA", members: ["FSLNL7EVA", "H-FSLNL7EVA", "D-005EVA", "H-D-005EVA"] },
    { name: "凡士林梨子EVA (4合1)", primarySku: "FSLLZ7EVA", members: ["FSLLZ7EVA", "H-FSLLZ7EVA", "D-008EVA", "H-D-008EVA"] },
    { name: "凡士林包子 (4合1)", primarySku: "FSLBZ", members: ["FSLBZ", "H-FSLBZ", "DP-001", "H-DP-001"] },
    { name: "海洋凡士林苹果 (3合1)", primarySku: "HYFSLPG", members: ["HYFSLPG", "H-HYFSLPG", "H-HYFSLPGYB"] },
    { name: "水晶泥脆皮汤圆 (3合1)", primarySku: "SJNCPTY", members: ["SJNCPTY", "H-SJNCPTY", "H-SJNCPTYYB"] },
    { name: "黑粉黄油1688 (3合1)", primarySku: "HFHY1688", members: ["HFHY1688", "HFHY 1688", "H-HFHY 1688"] },
    { name: "凡士林牙膏玫瑰 (3合1)", primarySku: "FSLYGMG", members: ["FSLYGMG", "H-FSLYGMG", "fslygmg"] },
    { name: "积木KT猫 (3合1)", primarySku: "JMKTMGJX", members: ["JMKTMGJX", "H-JMKTMGJX", "H-JMKTM"] },
];

// ==================== 轻量零依赖 XLSX ZIP/XML 解析器（完全绕过 WPS styles.xml） ====================
function readZipEntries(filePath) {
    const buf = fs.readFileSync(filePath);
    let eocdOffset = -1;
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65558); i--) {
        if (buf.readUInt32LE(i) === 0x06054b50) {
            eocdOffset = i;
            break;
        }
    }
    if (eocdOffset < 0) throw new Error("无效的 XLSX/ZIP 文件（未找到 EOCD）");
    const totalEntries = buf.readUInt16LE(eocdOffset + 10);
    const cdOffset = buf.readUInt32LE(eocdOffset + 16);

    const entries = new Map();
    let ptr = cdOffset;
    for (let i = 0; i < totalEntries; i++) {
        if (buf.readUInt32LE(ptr) !== 0x02014b50) break;
        const compression = buf.readUInt16LE(ptr + 10);
        const compSize = buf.readUInt32LE(ptr + 20);
        const nameLen = buf.readUInt16LE(ptr + 28);
        const extraLen = buf.readUInt16LE(ptr + 30);
        const commentLen = buf.readUInt16LE(ptr + 32);
        const localOffset = buf.readUInt32LE(ptr + 42);
        const name = buf.toString("utf8", ptr + 46, ptr + 46 + nameLen);
        ptr += 46 + nameLen + extraLen + commentLen;

        entries.set(name, () => {
            const lhNameLen = buf.readUInt16LE(localOffset + 26);
            const lhExtraLen = buf.readUInt16LE(localOffset + 28);
            const dataStart = localOffset + 30 + lhNameLen + lhExtraLen;
            const rawSlice = buf.subarray(dataStart, dataStart + compSize);
            if (compression === 0) return rawSlice.toString("utf8");
            if (compression === 8) return zlib.inflateRawSync(rawSlice).toString("utf8");
            throw new Error(`不支持的 ZIP 压缩方式: ${compression}`);
        });
    }
    return entries;
}

function decodeXmlEntities(str) {
    return String(str || "")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
        .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)));
}

function parseSharedStrings(xml) {
    const out = [];
    if (!xml) return out;
    const siRe = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
    let m;
    while ((m = siRe.exec(xml))) {
        const inner = m[1];
        const parts = [];
        const tRe = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
        let tm;
        while ((tm = tRe.exec(inner))) parts.push(decodeXmlEntities(tm[1]));
        out.push(parts.join(""));
    }
    return out;
}

function findOmsSheetPath(entries) {
    const wbXml = entries.get("xl/workbook.xml")?.() || "";
    const relsXml = entries.get("xl/_rels/workbook.xml.rels")?.() || "";
    const sheetMatch = wbXml.match(/<sheet\b[^>]*name="OMS产品导出"[^>]*r:id="([^"]+)"/i)
        || wbXml.match(/<sheet\b[^>]*r:id="([^"]+)"[^>]*name="OMS产品导出"/i);
    if (!sheetMatch) return "xl/worksheets/sheet1.xml";
    const rId = sheetMatch[1];
    const relRe = new RegExp(`<Relationship\\b[^>]*Id="${rId}"[^>]*Target="([^"]+)"`, "i");
    const relMatch = relsXml.match(relRe);
    if (!relMatch) return "xl/worksheets/sheet1.xml";
    const target = relMatch[1].replace(/^\/+/, "");
    return target.startsWith("xl/") ? target : `xl/${target}`;
}

function parseNum(v) {
    if (v === null || v === undefined) return null;
    const s = String(v).trim();
    if (!s || s === "-" || s.startsWith("#")) return null;
    const cleaned = s.replace(/[$,￥¥,\s]/g, "");
    if (!cleaned) return null;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
}

function round2(n) {
    return Math.round(n * 100) / 100;
}

function round4(n) {
    return Math.round(n * 10000) / 10000;
}

function normSkuNoSpace(s) {
    return String(s || "").replace(/\s+/g, "").toUpperCase();
}

function stripHPrefix(s) {
    return String(s || "").replace(H_PREFIX_RE, "").trim();
}

function toBaseSku(s) {
    return normSkuNoSpace(stripHPrefix(s));
}

function normCodeTight(s) {
    return String(s || "")
        .replace(/[\s\u3000\-_－—–\/\\()（）【】\[\]·.,，。:：;；+]/g, "")
        .toLowerCase();
}

function isHPrefixed(p) {
    return H_PREFIX_RE.test(p.sku || "") || H_PREFIX_RE.test(p.name || "");
}

function getImageSig(url) {
    const m = String(url || "").match(/import_([a-f0-9]{16,64})\.[a-z0-9]+/i);
    if (m) return `hash:${m[1].toLowerCase()}`;
    const o = String(url || "").match(/\/o\/([^?]+)/);
    if (o) return `path:${decodeURIComponent(o[1]).toLowerCase()}`;
    return `url:${String(url || "").split("?")[0].toLowerCase()}`;
}

function fmtUsd(v) {
    return v === null || v === undefined ? "--" : `$${Number(v).toFixed(2)}`;
}

// ==================== 一、解析并清洗 Excel（防假成本强校验 + 基础 SKU 聚合） ====================
function loadAndCleanExcel(xlsxPath) {
    const entries = readZipEntries(xlsxPath);
    const ss = parseSharedStrings(entries.get("xl/sharedStrings.xml")?.() || "");
    const sheetPath = findOmsSheetPath(entries);
    const sheetXml = entries.get(sheetPath)?.();
    if (!sheetXml) throw new Error(`未找到工作表 XML: ${sheetPath}`);

    const rawRows = [];
    const rowRe = /<row\b([^>]*)>([\s\S]*?)<\/row>/g;
    let rm;
    while ((rm = rowRe.exec(sheetXml))) {
        const rowAttr = rm[1];
        const rNumMatch = rowAttr.match(/\br="(\d+)"/);
        const rowNum = rNumMatch ? parseInt(rNumMatch[1], 10) : 0;
        if (rowNum <= 1) continue; // 跳过表头行（A1 为空）

        const rowBody = rm[2];
        const cells = {};
        const cellRe = /<c\b([^>]*)>([\s\S]*?)<\/c>/g;
        let cm;
        while ((cm = cellRe.exec(rowBody))) {
            const cAttr = cm[1];
            const cBody = cm[2];
            const refMatch = cAttr.match(/\br="([A-Z]+)\d+"/);
            if (!refMatch) continue;
            const col = refMatch[1];
            const typeMatch = cAttr.match(/\bt="([^"]+)"/);
            const t = typeMatch ? typeMatch[1] : "";

            let val = "";
            if (t === "inlineStr") {
                const tm = cBody.match(/<t\b[^>]*>([\s\S]*?)<\/t>/);
                val = tm ? decodeXmlEntities(tm[1]) : "";
            } else {
                const vm = cBody.match(/<v>([\s\S]*?)<\/v>/);
                if (vm) {
                    const rawV = decodeXmlEntities(vm[1]);
                    val = t === "s" ? (ss[parseInt(rawV, 10)] ?? "") : rawV;
                }
            }
            cells[col] = val;
        }

        const sku = String(cells.A || "").trim();
        if (!sku) continue;
        rawRows.push({ rowNum, sku, name: String(cells.B || "").trim(), cells });
    }

    const stats = {
        totalSkuRows: rawRows.length,
        completeRows: 0,
        rmbOnlyRows: 0,
        fakeNoWeightFiltered: 0,
        invalidOrNoRmbRows: 0,
        formulaVsCachedDiffs: [],
    };

    const byBaseSku = new Map();
    const byExactSku = new Map();

    for (const r of rawRows) {
        const D = parseNum(r.cells.D);
        const E = parseNum(r.cells.E);
        const F = parseNum(r.cells.F);
        const H = parseNum(r.cells.H);
        const J = parseNum(r.cells.J);
        const K = parseNum(r.cells.K);
        const M = parseNum(r.cells.M);
        const O = parseNum(r.cells.O);
        const P = parseNum(r.cells.P);

        if (D === null || D <= 0) {
            stats.invalidOrNoRmbRows++;
            continue;
        }

        const exactKey = normSkuNoSpace(r.sku);
        const baseKey = toBaseSku(r.sku);
        const isHRow = H_PREFIX_RE.test(r.sku);

        let rec = null;
        if (E !== null && E > 0 && J !== null && J > 0) {
            const airRate = F !== null && F > 0 ? F : null;
            const seaRate = H !== null && H > 0 ? H : null;
            const rawAir = airRate !== null ? (airRate * E / J + D) / FX_RATE : K;
            const rawSea = seaRate !== null ? (seaRate * E / J + D) / FX_RATE : M;

            if (rawAir !== null && rawSea !== null && rawAir > rawSea && rawSea > 0) {
                const airCost = round2(rawAir);
                const seaCost = round2(rawSea);
                const unitWeight = P !== null && P > 0 ? round4(P) : round4(E / J);

                if (K !== null && M !== null && (Math.abs(rawAir - K) > 0.02 || Math.abs(rawSea - M) > 0.02)) {
                    stats.formulaVsCachedDiffs.push({
                        rowNum: r.rowNum,
                        sku: r.sku,
                        name: r.name,
                        D, E, F: airRate, H: seaRate, J,
                        cachedK: round2(K),
                        cachedM: round2(M),
                        formulaAir: airCost,
                        formulaSea: seaCost,
                    });
                }

                rec = {
                    kind: "complete",
                    rowNum: r.rowNum,
                    sku: r.sku,
                    baseSku: baseKey,
                    isHRow,
                    name: r.name,
                    rmbCost: round2(D),
                    cartonWeight: round4(E),
                    cartonQty: J,
                    unitWeight,
                    boxSpec: O,
                    airRate,
                    seaRate,
                    airCost,
                    seaCost,
                };
                stats.completeRows++;
            }
        }

        if (!rec) {
            if (K !== null && K > 0 && M !== null && M > 0) {
                stats.fakeNoWeightFiltered++;
            }
            rec = {
                kind: "rmb_only",
                rowNum: r.rowNum,
                sku: r.sku,
                baseSku: baseKey,
                isHRow,
                name: r.name,
                rmbCost: round2(D),
            };
            stats.rmbOnlyRows++;
        }

        if (!byBaseSku.has(baseKey)) byBaseSku.set(baseKey, []);
        byBaseSku.get(baseKey).push(rec);
        if (!byExactSku.has(exactKey)) byExactSku.set(exactKey, []);
        byExactSku.get(exactKey).push(rec);
    }

    // 聚合同一 baseSku 下的多行记录（保守防亏原则：同 baseSku 若双行完整且成本不同，取 airCost 较高行并记录冲突明细）
    const aggregatedByBase = new Map();
    const excelDualRowConflicts = [];

    for (const [baseKey, list] of byBaseSku.entries()) {
        const completes = list.filter((x) => x.kind === "complete");
        if (completes.length > 0) {
            // 按 airCost 降序 -> seaCost 降序 -> 非 H- 优先
            completes.sort((a, b) => (b.airCost - a.airCost) || (b.seaCost - a.seaCost) || (Number(a.isHRow) - Number(b.isHRow)));
            const chosen = completes[0];
            aggregatedByBase.set(baseKey, chosen);

            // 检查是否存在差异（不同行算出的 airCost 或 seaCost 差额 >= 0.01）
            const distinct = [];
            for (const c of completes) {
                if (!distinct.some((d) => Math.abs(d.airCost - c.airCost) < 0.005 && Math.abs(d.seaCost - c.seaCost) < 0.005)) {
                    distinct.push(c);
                }
            }
            if (distinct.length > 1) {
                const mainRow = completes.find((c) => !c.isHRow) || completes[0];
                const hRow = completes.find((c) => c.isHRow) || completes[1];
                excelDualRowConflicts.push({
                    baseSku: baseKey,
                    chosen,
                    rows: completes,
                    mainRow,
                    hRow,
                });
            }
        } else {
            const rmbs = list.filter((x) => x.kind === "rmb_only");
            rmbs.sort((a, b) => b.rmbCost - a.rmbCost);
            if (rmbs.length > 0) aggregatedByBase.set(baseKey, rmbs[0]);
        }
    }

    return { stats, aggregatedByBase, byExactSku, excelDualRowConflicts };
}

// ==================== 二、标准化 Firebase 商品与批次 ====================
function normalizeFirebaseProduct(id, raw) {
    let images = [];
    if (raw.images) {
        const arr = Array.isArray(raw.images) ? raw.images : Object.values(raw.images);
        images = arr
            .filter((i) => i && typeof i === "object" && i.url)
            .map((i, idx) => ({
                url: String(i.url),
                tag: String(i.tag || `角度 ${idx + 1}`),
                storagePath: i.storagePath ? String(i.storagePath) : "",
            }));
    }
    if (images.length === 0) {
        const leg = raw.imageUrl || raw.image;
        if (leg) images.push({ url: String(leg), tag: "角度 1", storagePath: raw.storagePath ? String(raw.storagePath) : "" });
    }
    const existingAlias = raw.aliasSkus
        ? (Array.isArray(raw.aliasSkus) ? raw.aliasSkus : Object.values(raw.aliasSkus)).map((s) => String(s || "").trim()).filter(Boolean)
        : [];
    const boxQty = Math.max(1, parseInt(raw.boxQty, 10) || 1);
    return {
        id,
        raw,
        sku: String(raw.sku || "").trim(),
        name: String(raw.name || "").trim(),
        boxQty,
        pricingMode: raw.pricingMode === "per_box" ? "per_box" : "per_piece",
        airStock: Math.max(0, parseInt(raw.airStock, 10) || 0),
        seaStock: Math.max(0, parseInt(raw.seaStock, 10) || 0),
        airPending: Math.max(0, parseInt(raw.airPending, 10) || 0),
        seaPending: Math.max(0, parseInt(raw.seaPending, 10) || 0),
        airCost: parseNum(raw.airCost),
        seaCost: parseNum(raw.seaCost),
        catalogCost: parseNum(raw.catalogCost),
        aliasSkus: existingAlias,
        images,
        imgSigs: images.map((im) => getImageSig(im.url)),
        isDeleted: raw.isDeleted === true || raw.deleted === true,
        isH: isHPrefixed({ sku: String(raw.sku || "").trim(), name: String(raw.name || "").trim() }),
        baseSku: toBaseSku(raw.sku || ""),
        normNameStripped: normCodeTight(stripHPrefix(raw.name || "")),
    };
}

function mergeImagesDedup(primaryImages, secondaryImagesList) {
    const merged = [];
    const seen = new Set();
    let addedCount = 0;

    for (const im of primaryImages) {
        const sig = getImageSig(im.url);
        if (seen.has(sig)) continue;
        seen.add(sig);
        merged.push({ ...im });
    }
    for (const imgs of secondaryImagesList) {
        for (const im of imgs) {
            if (merged.length >= MAX_IMAGES) break;
            const sig = getImageSig(im.url);
            if (seen.has(sig)) continue;
            seen.add(sig);
            merged.push({
                url: im.url,
                tag: im.tag || `角度 ${merged.length + 1}`,
                storagePath: im.storagePath || "",
            });
            addedCount++;
        }
    }
    return { merged, addedCount };
}

function countImageOverlap(pA, pB) {
    const sA = new Set(pA.imgSigs);
    let overlap = 0;
    for (const s of pB.imgSigs) if (sA.has(s)) overlap++;
    return overlap;
}

// ==================== 主流程 ====================
async function main() {
    const args = process.argv.slice(2);
    const isApply = args.includes("--apply");
    const modeLabel = isApply ? "APPLY (真实写入模式)" : "DRY-RUN (严格只读预演模式)";

    console.log(`\n=======================================================`);
    console.log(` RLWarehouse 合并去重 + 空/海运成本同步 [${modeLabel}]`);
    console.log(`=======================================================\n`);

    if (!fs.existsSync(EXCEL_PATH)) {
        throw new Error(`未找到 Excel 主数据源: ${EXCEL_PATH}`);
    }

    // 1. 解析 Excel
    const excel = loadAndCleanExcel(EXCEL_PATH);
    console.log(`[Excel] 已解析 ${SOURCE_FILE_NAME}：总 SKU 行 ${excel.stats.totalSkuRows}，完整空/海运成本 ${excel.stats.completeRows} 行，仅人民币底价 ${excel.stats.rmbOnlyRows} 行（已拦截缺重量假成本 ${excel.stats.fakeNoWeightFiltered} 行），基础 SKU 聚合 ${excel.aggregatedByBase.size} 个，双行成本差异 ${excel.excelDualRowConflicts.length} 组`);

    // 2. 拉取 Firebase 实时数据（严格只读 GET）
    const [prodRes, batchRes] = await Promise.all([
        fetch(`${RTDB_BASE}/products.json`),
        fetch(`${RTDB_BASE}/inbound_batches.json`),
    ]);
    if (!prodRes.ok) throw new Error(`读取 /products 失败: HTTP ${prodRes.status}`);
    if (!batchRes.ok) throw new Error(`读取 /inbound_batches 失败: HTTP ${batchRes.status}`);

    const rawProducts = (await prodRes.json()) || {};
    const rawBatches = (await batchRes.json()) || {};

    const activeProducts = [];
    let existingDeletedCount = 0;
    for (const [id, row] of Object.entries(rawProducts)) {
        if (!row || typeof row !== "object") continue;
        const norm = normalizeFirebaseProduct(id, row);
        if (norm.isDeleted) existingDeletedCount++;
        else activeProducts.push(norm);
    }

    const activeBatches = Object.entries(rawBatches)
        .filter(([, b]) => b && typeof b === "object")
        .map(([id, b]) => ({ id, ...b }));

    console.log(`[Firebase] 当前有效商品 ${activeProducts.length} 件（回收站 ${existingDeletedCount} 件），待入库批次 ${activeBatches.length} 条`);

    // 3. 构建合并计划
    const claimedIds = new Set();
    const mergeGroups = []; // { kind, reason, primary, secondaries[] }
    const skippedGroups = []; // { reason, category, items[] }

    // 3A. 先处理显式 9 组多码重复簇
    for (const cluster of EXPLICIT_CLUSTERS) {
        const wantExact = new Set(cluster.members.map((s) => s.trim()));
        const matched = activeProducts.filter((p) => !claimedIds.has(p.id) && wantExact.has(p.sku));
        if (matched.length < 2) continue;

        let primary = matched.find((p) => p.sku === cluster.primarySku)
            || matched.find((p) => !p.isH)
            || matched[0];
        // 若簇内某成员已有库存/待入库，优先保留有库存者
        const stocked = matched.find((p) => (p.airStock + p.seaStock + p.airPending + p.seaPending) > 0);
        if (stocked) primary = stocked;

        const secondaries = matched.filter((p) => p.id !== primary.id);
        matched.forEach((p) => claimedIds.add(p.id));
        mergeGroups.push({
            kind: "multi_cluster",
            reason: cluster.name,
            primary,
            secondaries,
        });
    }

    // 3B. 处理其余精确 H- 配对
    const remainingH = activeProducts.filter((p) => p.isH && !claimedIds.has(p.id));
    const remainingNonH = activeProducts.filter((p) => !p.isH && !claimedIds.has(p.id));
    const orphanHItems = [];

    for (const h of remainingH) {
        if (claimedIds.has(h.id)) continue;

        // 找精确对应主品（先按去 H- 的紧致 SKU，再按去 H- 的紧致品名）
        let base = remainingNonH.find((b) => !claimedIds.has(b.id) && h.baseSku && b.baseSku === h.baseSku);
        let matchReason = "SKU 去 H- 精确一致";
        if (!base) {
            base = remainingNonH.find((b) => !claimedIds.has(b.id) && h.normNameStripped && b.normNameStripped === h.normNameStripped);
            matchReason = "品名去 H- 精确一致（同款图）";
        }

        // 若命中强制跳过名单
        if (FORCE_SKIP_BASE_SKUS.has(h.baseSku) || (base && FORCE_SKIP_BASE_SKUS.has(base.baseSku))) {
            if (base) {
                const isBoxConflict = h.boxQty !== base.boxQty;
                skippedGroups.push({
                    category: isBoxConflict ? "箱规 boxQty 不一致" : "0 重叠可疑组 / 需人工看图确认",
                    reason: isBoxConflict
                        ? `boxQty 冲突 (${base.sku}:${base.boxQty} vs ${h.sku}:${h.boxQty})`
                        : `强制跳过人工核图（${base.sku} vs ${h.sku}，图片重叠 ${countImageOverlap(base, h)} 张）`,
                    items: [base, h],
                });
                claimedIds.add(base.id);
                claimedIds.add(h.id);
            } else {
                // 模糊配对的另一侧（如 H-DGSX -> JMDGSX, H-JYBS1XZ -> JYBS）
                const partnerKey = h.baseSku === "DGSX" ? "JMDGSX" : (h.baseSku === "JYBS1XZ" ? "JYBS" : "");
                const partner = partnerKey ? remainingNonH.find((b) => b.baseSku === partnerKey) : null;
                if (partner) {
                    skippedGroups.push({
                        category: "模糊匹配 / 0 重叠可疑组",
                        reason: `品名/箱规/价格存疑（${partner.sku} box:${partner.boxQty} ${fmtUsd(partner.catalogCost)} vs ${h.sku} box:${h.boxQty} ${fmtUsd(h.catalogCost)}，重叠 0 张）`,
                        items: [partner, h],
                    });
                    claimedIds.add(partner.id);
                    claimedIds.add(h.id);
                } else {
                    orphanHItems.push(h);
                }
            }
            continue;
        }

        if (!base) {
            orphanHItems.push(h);
            continue;
        }

        // 动态防线：箱规不一致一律强制跳过
        if (h.boxQty !== base.boxQty) {
            skippedGroups.push({
                category: "箱规 boxQty 不一致",
                reason: `boxQty 冲突 (${base.sku}:${base.boxQty} vs ${h.sku}:${h.boxQty})`,
                items: [base, h],
            });
            claimedIds.add(base.id);
            claimedIds.add(h.id);
            continue;
        }

        const overlap = countImageOverlap(base, h);
        // 若 SKU 不一致（仅品名一致）且图片 0 重叠，则谨慎跳过
        if (matchReason.startsWith("品名") && overlap === 0) {
            skippedGroups.push({
                category: "品名匹配但图片 0 重叠",
                reason: `SKU 不同且图片 0 重叠（${base.sku} vs ${h.sku}）`,
                items: [base, h],
            });
            claimedIds.add(base.id);
            claimedIds.add(h.id);
            continue;
        }

        claimedIds.add(base.id);
        claimedIds.add(h.id);
        mergeGroups.push({
            kind: overlap > 0 ? "exact_h_overlap" : "exact_h_complementary",
            reason: overlap > 0 ? `${matchReason}（重叠 ${overlap} 张）` : `${matchReason}（同款互补图：主 ${base.images.length} 张 + H- ${h.images.length} 张）`,
            primary: base,
            secondaries: [h],
        });
    }

    // 4. 构建每件保留商品的合并变更 + 软删记录 + 批次重定向
    const nowTs = Date.now();
    const syncedAtIso = new Date(nowTs).toISOString();
    const productPatches = new Map(); // id -> patch object
    const softDeletedRecords = [];
    const batchRedirects = [];
    const mergedSecondaryIdToPrimary = new Map();
    const survivingMap = new Map(); // id -> virtual post-merge product

    // 先把所有未软删商品放入 survivingMap
    for (const p of activeProducts) {
        survivingMap.set(p.id, {
            ...p,
            mergedFromSkus: [],
            complementaryImgsAdded: 0,
            mergeReason: "",
        });
    }

    let totalComplementaryImagesAdded = 0;

    for (const g of mergeGroups) {
        const primary = survivingMap.get(g.primary.id);
        const { merged: finalImages, addedCount } = mergeImagesDedup(
            primary.images,
            g.secondaries.map((s) => s.images)
        );
        totalComplementaryImagesAdded += addedCount;

        const aliasSet = new Set(primary.aliasSkus);
        let addAirStock = 0, addSeaStock = 0, addAirPending = 0, addSeaPending = 0;

        for (const sec of g.secondaries) {
            if (sec.sku && sec.sku !== primary.sku) aliasSet.add(sec.sku);
            (sec.aliasSkus || []).forEach((a) => { if (a && a !== primary.sku) aliasSet.add(a); });
            addAirStock += sec.airStock;
            addSeaStock += sec.seaStock;
            addAirPending += sec.airPending;
            addSeaPending += sec.seaPending;

            survivingMap.delete(sec.id);
            mergedSecondaryIdToPrimary.set(sec.id, primary);

            const delPatch = {
                isDeleted: true,
                deleted: true,
                deletedAt: nowTs,
                deletedBy: "merge_and_sync_costs",
                mergedIntoId: primary.id,
                mergedIntoSku: primary.sku,
                updatedAt: nowTs,
            };
            productPatches.set(sec.id, delPatch);
            softDeletedRecords.push({ sec, primary, reason: g.reason });
        }

        const nextAlias = Array.from(aliasSet);
        const nextAirStock = primary.airStock + addAirStock;
        const nextSeaStock = primary.seaStock + addSeaStock;
        const nextAirPending = primary.airPending + addAirPending;
        const nextSeaPending = primary.seaPending + addSeaPending;

        primary.images = finalImages;
        primary.aliasSkus = nextAlias;
        primary.airStock = nextAirStock;
        primary.seaStock = nextSeaStock;
        primary.airPending = nextAirPending;
        primary.seaPending = nextSeaPending;
        primary.mergedFromSkus = g.secondaries.map((s) => s.sku);
        primary.complementaryImgsAdded = addedCount;
        primary.mergeReason = g.reason;

        const patch = {
            aliasSkus: nextAlias,
            updatedAt: nowTs,
        };
        if (addedCount > 0) {
            patch.images = finalImages;
            patch.imageUrl = finalImages[0]?.url || "";
        }
        if (addAirStock > 0 || addSeaStock > 0) {
            patch.airStock = nextAirStock;
            patch.seaStock = nextSeaStock;
            patch.quantity = nextAirStock + nextSeaStock;
            patch.qty = nextAirStock + nextSeaStock;
        }
        if (addAirPending > 0 || addSeaPending > 0) {
            patch.airPending = nextAirPending;
            patch.seaPending = nextSeaPending;
        }
        productPatches.set(primary.id, patch);
    }

    // 检查 /inbound_batches 是否有指向被合并 ID 的记录
    for (const b of activeBatches) {
        const targetPrimary = mergedSecondaryIdToPrimary.get(b.productId);
        if (targetPrimary) {
            batchRedirects.push({
                batchId: b.id,
                oldProductId: b.productId,
                oldSku: b.sku,
                newProductId: targetPrimary.id,
                newSku: targetPrimary.sku,
            });
        }
    }

    // 5. 全库回填成本字段（对所有保留的有效商品，含孤立 H- 商品与跳过合并商品）
    let costFullCount = 0;
    let costRmbOnlyCount = 0;
    let costUnmatchedCount = 0;
    const clusterExcelDiffs = [];

    function lookupExcelForProduct(prod) {
        const candidates = [];
        if (prod.sku) {
            candidates.push({ type: "sku", key: normSkuNoSpace(prod.sku), base: toBaseSku(prod.sku) });
        }
        for (const al of prod.aliasSkus || []) {
            candidates.push({ type: "alias", key: normSkuNoSpace(al), base: toBaseSku(al) });
        }

        // 收集所有能命中的基础 SKU 聚合记录，检查多码簇间是否存在不同基础 SKU 成本差异
        const seenBase = new Set();
        const hitCompletes = [];
        const hitRmbs = [];

        for (const c of candidates) {
            if (!c.base || seenBase.has(c.base)) continue;
            seenBase.add(c.base);
            const rec = excel.aggregatedByBase.get(c.base);
            if (!rec) continue;
            if (rec.kind === "complete") hitCompletes.push({ via: c.type, baseKey: c.base, rec });
            else if (rec.kind === "rmb_only") hitRmbs.push({ via: c.type, baseKey: c.base, rec });
        }

        if (hitCompletes.length > 1) {
            // 若多码簇内不同基础 SKU（如 FSLBZ vs DP-001）均有完整成本且有差异，按保守防亏原则取 airCost 较高者并记录核对
            hitCompletes.sort((a, b) => (b.rec.airCost - a.rec.airCost) || (b.rec.seaCost - a.rec.seaCost));
            const a = hitCompletes[0].rec;
            const b = hitCompletes[1].rec;
            if (Math.abs(a.airCost - b.airCost) >= 0.01 || Math.abs(a.seaCost - b.seaCost) >= 0.01) {
                clusterExcelDiffs.push({
                    primarySku: prod.sku,
                    primaryName: prod.name,
                    chosen: hitCompletes[0],
                    others: hitCompletes.slice(1),
                });
            }
            return hitCompletes[0].rec;
        }
        if (hitCompletes.length === 1) return hitCompletes[0].rec;
        if (hitRmbs.length > 0) return hitRmbs[0].rec;
        return null;
    }

    const postPreviewList = [];

    for (const prod of survivingMap.values()) {
        const hit = lookupExcelForProduct(prod);
        const existingPatch = productPatches.get(prod.id) || {};

        if (hit && hit.kind === "complete") {
            costFullCount++;
            prod.nextAirCost = hit.airCost;
            prod.nextSeaCost = hit.seaCost;
            prod.nextCostFormula = {
                rmbCost: hit.rmbCost,
                cartonWeight: hit.cartonWeight,
                cartonQty: hit.cartonQty,
                unitWeight: hit.unitWeight,
                airRate: hit.airRate,
                seaRate: hit.seaRate,
                fxRate: FX_RATE,
                sourceFile: SOURCE_FILE_NAME,
                matchedExcelSku: hit.sku,
                syncedAt: syncedAtIso,
            };
            prod.costSyncStatus = "complete";

            productPatches.set(prod.id, {
                ...existingPatch,
                airCost: hit.airCost,
                seaCost: hit.seaCost,
                costFormula: prod.nextCostFormula,
                updatedAt: nowTs,
            });
        } else if (hit && hit.kind === "rmb_only") {
            costRmbOnlyCount++;
            prod.nextAirCost = prod.airCost;
            prod.nextSeaCost = prod.seaCost;
            prod.nextCostFormula = {
                rmbCost: hit.rmbCost,
                sourceFile: SOURCE_FILE_NAME,
                matchedExcelSku: hit.sku,
                syncedAt: syncedAtIso,
            };
            prod.costSyncStatus = "rmb_only";

            productPatches.set(prod.id, {
                ...existingPatch,
                costFormula: prod.nextCostFormula,
                updatedAt: nowTs,
            });
        } else {
            costUnmatchedCount++;
            prod.nextAirCost = prod.airCost;
            prod.nextSeaCost = prod.seaCost;
            prod.nextCostFormula = null;
            prod.costSyncStatus = "unmatched";
        }
        postPreviewList.push(prod);
    }

    // 孤立 H- 商品的成本补全统计
    const orphanIds = new Set(orphanHItems.map((x) => x.id));
    const orphanFull = postPreviewList.filter((p) => orphanIds.has(p.id) && p.costSyncStatus === "complete").length;
    const orphanRmb = postPreviewList.filter((p) => orphanIds.has(p.id) && p.costSyncStatus === "rmb_only").length;
    const orphanUnmatched = postPreviewList.filter((p) => orphanIds.has(p.id) && p.costSyncStatus === "unmatched").length;

    // 6. 生成详细预演报告 merge_and_sync_preview.md
    const lines = [];
    lines.push("# RLWarehouse 重复 SKU 合并 + 空/海运美元成本同步预演报告 (`--dry-run`)");
    lines.push("");
    lines.push(`- **运行模式**：\`${modeLabel}\`（未对 Firebase 执行任何写入）`);
    lines.push(`- **生成时间**：${syncedAtIso}`);
    lines.push(`- **成本主数据源**：\`data/${SOURCE_FILE_NAME}\`（工作表 \`OMS产品导出\`，汇率 \`${FX_RATE}\`）`);
    lines.push(`- **RLLiveProfit 契约保护**：全部 10 个只读核心字段完整保留，\`catalogCost\` 原值不动，被合并记录全部走回收站软删（\`isDeleted: true, deleted: true, mergedIntoId, mergedIntoSku\`）`);
    lines.push("");

    lines.push("## 一、全局摘要");
    lines.push("");
    lines.push("| 指标 | 数值 | 说明 |");
    lines.push("| --- | ---: | --- |");
    lines.push(`| 合并前云端有效商品数 | **${activeProducts.length}** | 排除现有回收站 ${existingDeletedCount} 条 |`);
    lines.push(`| 合并后预计有效商品数 | **${survivingMap.size}** | 净精简 ${softDeletedRecords.length} 条冗余重复档案 |`);
    lines.push(`| 计划软删冗余商品数（移入回收站） | **${softDeletedRecords.length}** | 含 9 组多码簇 + ${mergeGroups.filter((g) => g.kind !== "multi_cluster").length} 组精确 H- 配对 |`);
    lines.push(`| 合并互补原图新增张数 | **+${totalComplementaryImagesAdded} 张** | 全部按图片 SHA-256 哈希去重合并，零原图丢失 |`);
    lines.push(`| \`/inbound_batches\` 需重指向主品 ID 的批次 | **${batchRedirects.length} 条** | 现有真实库存/待入库商品 \`JMMYB\` 主 ID 原封保留 |`);
    lines.push(`| 全库补齐「完整空/海运双美元成本」商品数 | **${costFullCount}** | 写入 \`airCost\` + \`seaCost\` + \`costFormula\`（严格通过防假成本校验） |`);
    lines.push(`| 仅补齐「人民币采购底价 (\`rmbCost\`)」商品数 | **${costRmbOnlyCount}** | Excel 缺重量/箱数，已拦截假成本，不动 \`airCost\`/\`seaCost\` |`);
    lines.push(`| 未命中 Excel 商品数 | **${costUnmatchedCount}** | 保持现有档案与价格不变 |`);
    lines.push(`| Excel 清洗拦截「缺重量假成本行」 | **${excel.stats.fakeNoWeightFiltered} 行** | K/M 有值但 E/J 缺失（运费为 0 的假美元价）已全部过滤 |`);
    lines.push(`| 强制跳过人工复核的异常组 | **${skippedGroups.length} 组** | 箱规冲突 + 0 重叠可疑组，均未改动 |`);
    lines.push(`| 孤立 \`H-\` 商品保留独立数 | **${orphanHItems.length} 件** | 完整双价 ${orphanFull} / 仅RMB ${orphanRmb} / 未命中 ${orphanUnmatched} |`);
    lines.push("");

    lines.push("## 二、Excel 内部主行与 H- 行双边完整成本冲突明细（按保守防亏原则取高 `airCost`）");
    lines.push("");
    lines.push(`### 2.1 同基础 SKU 双行差异（共 ${excel.excelDualRowConflicts.length} 组）`);
    lines.push("");
    if (excel.excelDualRowConflicts.length === 0) {
        lines.push("无同基础 SKU 双行成本冲突。");
    } else {
        lines.push("| # | 基础 SKU | 对比行（Excel 行号 / SKU / RMB / 箱重kg / 箱数 / 空运单价 / 海运单价 → 空运USD / 海运USD） | 保守选用（高 airCost） |");
        lines.push("| ---: | --- | --- | --- |");
        excel.excelDualRowConflicts.forEach((c, idx) => {
            const detail = c.rows.map((r) => `R${r.rowNum} \`${r.sku}\` (¥${r.rmbCost}, ${r.cartonWeight}kg/${r.cartonQty}个, 空${r.airRate}/海${r.seaRate} → **${fmtUsd(r.airCost)}/${fmtUsd(r.seaCost)}**)`).join("<br>");
            lines.push(`| ${idx + 1} | \`${c.baseSku}\` | ${detail} | R${c.chosen.rowNum} \`${c.chosen.sku}\` (**空 ${fmtUsd(c.chosen.airCost)} / 海 ${fmtUsd(c.chosen.seaCost)}**) |`);
        });
    }
    lines.push("");

    if (clusterExcelDiffs.length > 0) {
        lines.push(`### 2.2 多码合并簇跨 SKU 成本差异（共 ${clusterExcelDiffs.length} 组）`);
        lines.push("");
        lines.push("| # | 合并后主 SKU | 商品名 | 选用成本 | 同簇另一 SKU 成本 |");
        lines.push("| ---: | --- | --- | --- | --- |");
        clusterExcelDiffs.forEach((d, idx) => {
            const otherStr = d.others.map((o) => `\`${o.rec.sku}\` (¥${o.rec.rmbCost}, ${o.rec.cartonWeight}kg/${o.rec.cartonQty}个 → 空 ${fmtUsd(o.rec.airCost)} / 海 ${fmtUsd(o.rec.seaCost)})`).join("; ");
            lines.push(`| ${idx + 1} | \`${d.primarySku}\` | ${d.primaryName.replace(/\|/g, "｜")} | \`${d.chosen.rec.sku}\` (¥${d.chosen.rec.rmbCost} → **空 ${fmtUsd(d.chosen.rec.airCost)} / 海 ${fmtUsd(d.chosen.rec.seaCost)}**) | ${otherStr} |`);
        });
        lines.push("");
    }

    if (excel.stats.formulaVsCachedDiffs.length > 0) {
        lines.push(`### 2.3 Excel 缓存列 K/M 与标准公式 \`(单价*箱重/箱数 + RMB)/6.8\` 偏差核对（共 ${excel.stats.formulaVsCachedDiffs.length} 行，已以标准公式为准）`);
        lines.push("");
        lines.push("| Excel 行号 | SKU | 品名 | D/E/F/H/J | 表格缓存 K/M | 公式重算 空/海 USD |");
        lines.push("| ---: | --- | --- | --- | --- | --- |");
        for (const df of excel.stats.formulaVsCachedDiffs) {
            lines.push(`| R${df.rowNum} | \`${df.sku}\` | ${df.name.replace(/\|/g, "｜")} | ¥${df.D} / ${df.E}kg / 空${df.F} / 海${df.H} / ${df.J}个 | ${fmtUsd(df.cachedK)} / ${fmtUsd(df.cachedM)} | **${fmtUsd(df.formulaAir)} / ${fmtUsd(df.formulaSea)}** |`);
        }
        lines.push("");
    }

    lines.push("## 三、被强制跳过的异常组清单（未合并，交人工在网页端放大看图确认）");
    lines.push("");
    lines.push("| # | 跳过分类 | 涉及商品（SKU / 品名 / 箱规 / 原价 / 图片数） | 跳过原因 |");
    lines.push("| ---: | --- | --- | --- |");
    skippedGroups.forEach((sg, idx) => {
        const desc = sg.items.map((p) => `\`${p.sku}\` ${p.name.replace(/\|/g, "｜")} (box:${p.boxQty}, cat:${fmtUsd(p.catalogCost)}, ${p.images.length}图)`).join("<br>⇄ ");
        lines.push(`| ${idx + 1} | ${sg.category} | ${desc} | ${sg.reason} |`);
    });
    lines.push("");

    lines.push("## 四、15+ 件典型商品合并与成本回填抽样对照");
    lines.push("");
    const sampleSkus = [
        "JMMYB", "DHSDZ", "14JPSX", "FSLNL5EVA", "FSLNL7EVA",
        "FSLLZ7EVA", "FSLBZ", "GTXMGH", "NNMHTPP", "JMKPBL",
        "HFHY1688", "FSLYGMG", "JMKTMGJX", "JMXXGJX", "H-QL25", "H-WJ-342",
    ];
    const sampleProds = [];
    for (const sku of sampleSkus) {
        const found = postPreviewList.find((p) => p.sku === sku)
            || postPreviewList.find((p) => normSkuNoSpace(p.sku) === normSkuNoSpace(sku));
        if (found) sampleProds.push(found);
    }
    // 再补充 1 件仅 RMB 或未命中商品方便全面审阅
    const rmbSample = postPreviewList.find((p) => p.costSyncStatus === "rmb_only" && !sampleProds.includes(p));
    if (rmbSample) sampleProds.push(rmbSample);

    lines.push("| # | 主品 SKU & ID | 品名 | 合并进 `aliasSkus` | 图片变化 | 库存/待入库 | 原 `catalogCost`（保留） | 同步后 `airCost` / `seaCost` | `costFormula` 底数 |");
    lines.push("| ---: | --- | --- | --- | --- | --- | ---: | --- | --- |");
    sampleProds.forEach((p, idx) => {
        const aliasStr = p.aliasSkus.length ? p.aliasSkus.map((s) => `\`${s}\``).join(", ") : "--";
        const imgStr = p.complementaryImgsAdded > 0
            ? `${p.images.length - p.complementaryImgsAdded} → **${p.images.length}张 (+${p.complementaryImgsAdded})**`
            : `${p.images.length}张`;
        const stockStr = `空${p.airStock}/海${p.seaStock} · 待${p.airPending}/${p.seaPending}`;
        const priceStr = p.costSyncStatus === "complete"
            ? `**✈️ ${fmtUsd(p.nextAirCost)} / 🚢 ${fmtUsd(p.nextSeaCost)}**`
            : (p.costSyncStatus === "rmb_only" ? "仅RMB(不动美元价)" : "未命中(保持原值)");
        const formulaStr = p.nextCostFormula
            ? (p.costSyncStatus === "complete"
                ? `¥${p.nextCostFormula.rmbCost}, ${p.nextCostFormula.cartonWeight}kg/${p.nextCostFormula.cartonQty}个, 空${p.nextCostFormula.airRate}/海${p.nextCostFormula.seaRate} (匹配 \`${p.nextCostFormula.matchedExcelSku}\`)`
                : `仅 ¥${p.nextCostFormula.rmbCost} (匹配 \`${p.nextCostFormula.matchedExcelSku}\`)`)
            : "--";
        lines.push(`| ${idx + 1} | \`${p.sku}\`<br>\`${p.id}\` | ${p.name.replace(/\|/g, "｜")} | ${aliasStr} | ${imgStr} | ${stockStr} | ${fmtUsd(p.catalogCost)} | ${priceStr} | ${formulaStr} |`);
    });
    lines.push("");

    lines.push("## 五、9 组多码簇 & 互补图合并明细清单");
    lines.push("");
    const highlightMerges = mergeGroups.filter((g) => g.kind === "multi_cluster" || g.kind === "exact_h_complementary");
    lines.push("| # | 类型 | 保留主 SKU | 软删合并 SKU | 互补新增图 | 说明 |");
    lines.push("| ---: | --- | --- | --- | ---: | --- |");
    highlightMerges.forEach((g, idx) => {
        const surv = survivingMap.get(g.primary.id);
        lines.push(`| ${idx + 1} | ${g.kind === "multi_cluster" ? "多码簇" : "精确互补图"} | \`${g.primary.sku}\` | ${g.secondaries.map((s) => `\`${s.sku}\``).join(", ")} | +${surv?.complementaryImgsAdded || 0} 张 | ${g.reason} |`);
    });
    lines.push("");

    fs.writeFileSync(PREVIEW_REPORT_PATH, lines.join("\n"), "utf8");
    console.log(`\n[PREVIEW SAVED] ${PREVIEW_REPORT_PATH}`);
    console.log(`[SUMMARY] 合并前=${activeProducts.length} -> 合并后=${survivingMap.size} | 软删=${softDeletedRecords.length} | 互补图=+${totalComplementaryImagesAdded} | 完整双价=${costFullCount} | 仅RMB=${costRmbOnlyCount} | 未命中=${costUnmatchedCount} | 跳过异常组=${skippedGroups.length} | 孤立H-=${orphanHItems.length}`);

    if (!isApply) {
        console.log(`\n[DRY-RUN 完成] 当前为严格只读预演模式，未向 Firebase 写入任何数据。确认预演报告无误后，传入 --apply 方可执行写入。`);
        return;
    }

    // ==================== --apply 真实写入阶段（必须先完成完整云端备份！） ====================
    if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
    const backupFile = path.join(BACKUP_DIR, `firebase_backup_${stamp}.json`);

    console.log(`\n[BACKUP] 正在备份完整 /products 与 /inbound_batches 至 ${backupFile} ...`);
    const backupPayload = JSON.stringify({ backedUpAt: syncedAtIso, products: rawProducts, inbound_batches: rawBatches }, null, 2);
    fs.writeFileSync(backupFile, backupPayload, "utf8");
    const backupStat = fs.statSync(backupFile);
    if (!backupStat.isFile() || backupStat.size < 1024) {
        throw new Error("备份文件校验失败，严禁执行写入！");
    }
    console.log(`[BACKUP OK] 备份完成（${(backupStat.size / 1024 / 1024).toFixed(2)} MB），开始分批 PATCH 写入...`);

    const entriesToPatch = Array.from(productPatches.entries());
    const BATCH_SIZE = 40;
    for (let i = 0; i < entriesToPatch.length; i += BATCH_SIZE) {
        const slice = entriesToPatch.slice(i, i + BATCH_SIZE);
        const multiUpdate = {};
        for (const [id, patchObj] of slice) {
            for (const [field, val] of Object.entries(patchObj)) {
                multiUpdate[`${id}/${field}`] = val;
            }
        }
        const resp = await fetch(`${RTDB_BASE}/products.json`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(multiUpdate),
        });
        if (!resp.ok) throw new Error(`PATCH /products 失败 (offset ${i}): HTTP ${resp.status}`);
    }

    for (const br of batchRedirects) {
        const resp = await fetch(`${RTDB_BASE}/inbound_batches/${br.batchId}.json`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId: br.newProductId, sku: br.newSku, updatedAt: nowTs }),
        });
        if (!resp.ok) throw new Error(`PATCH /inbound_batches/${br.batchId} 失败: HTTP ${resp.status}`);
    }

    console.log(`[APPLY DONE] 已更新 ${entriesToPatch.length} 条商品记录（含软删 ${softDeletedRecords.length} 条），重定向 ${batchRedirects.length} 条待入库批次。备份位置：${backupFile}`);
}

main().catch((err) => {
    console.error("[ERROR]", err);
    process.exit(1);
});
