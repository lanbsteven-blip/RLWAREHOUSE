#!/usr/bin/env node
/**
 * RLWarehouse 数据库 H- 重复 SKU 专项只读巡检脚本（严格只读，零写入！）
 * 用法：node scripts/audit_h_duplicates.mjs
 * 依赖：Node.js 18+（原生 fetch，无需额外 npm 依赖）
 */
import fs from "node:fs";
import path from "node:path";

const RTDB_URL = "https://rlwarehouse-default-rtdb.firebaseio.com/products.json";
const WORKSPACE_ROOT = process.cwd();
const REPORT_PATH = path.join(WORKSPACE_ROOT, "audit_h_duplicates_report.md");

const H_PREFIX_RE = /^\s*h[\-_\s－—–]+/i;

function numOrNull(v) {
    if (v === null || v === undefined || v === "") return null;
    const n = Number(String(v).replace(/[$,￥¥,\s]/g, ""));
    return Number.isFinite(n) ? n : null;
}

function intOrZero(v) {
    const n = parseInt(v, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
}

function normalizeImages(raw) {
    let imgs = [];
    if (raw.images) {
        const list = Array.isArray(raw.images) ? raw.images : Object.values(raw.images);
        imgs = list.filter((i) => i && typeof i === "object" && i.url).map((i) => String(i.url));
    }
    if (imgs.length === 0) {
        const leg = raw.imageUrl || raw.image;
        if (leg) imgs.push(String(leg));
    }
    return imgs;
}

function extractImageSignature(url) {
    const m = String(url).match(/import_([a-f0-9]{16,64})\.[a-z0-9]+/i);
    if (m) return `hash:${m[1].toLowerCase()}`;
    const o = String(url).match(/\/o\/([^?]+)/);
    if (o) return `path:${decodeURIComponent(o[1]).toLowerCase()}`;
    return `url:${String(url).split("?")[0].toLowerCase()}`;
}

function normalizeCode(str) {
    return String(str || "")
        .replace(/[\s\u3000\-_－—–\/\\()（）【】\[\]·.,，。:：;；+]/g, "")
        .toLowerCase();
}

function stripHPrefix(str) {
    return String(str || "").replace(H_PREFIX_RE, "").trim();
}

function isHPrefixed(p) {
    return H_PREFIX_RE.test(p.sku || "") || H_PREFIX_RE.test(p.name || "");
}

function tokenizeName(name) {
    const cleaned = stripHPrefix(name)
        .toLowerCase()
        .replace(/[()（）【】\[\]\/\\\-_－—–.,，。:：;；+!！?？"'`~·]/g, " ");
    const tokens = new Set();
    for (const part of cleaned.split(/\s+/)) {
        if (!part) continue;
        if (/^[a-z0-9]+$/.test(part)) {
            if (part.length >= 2) tokens.add(part);
        } else {
            tokens.add(part);
            // 2-gram for Chinese text
            for (let i = 0; i < part.length - 1; i++) {
                tokens.add(part.slice(i, i + 2));
            }
        }
    }
    return tokens;
}

function jaccard(setA, setB) {
    if (!setA.size || !setB.size) return 0;
    let inter = 0;
    for (const x of setA) if (setB.has(x)) inter++;
    return inter / (setA.size + setB.size - inter);
}

function effectivePrice(p) {
    if (p.catalogCost !== null && p.catalogCost > 0) return { value: p.catalogCost, source: "catalogCost" };
    if (p.airCost !== null && p.airCost > 0) return { value: p.airCost, source: "airCost" };
    if (p.seaCost !== null && p.seaCost > 0) return { value: p.seaCost, source: "seaCost" };
    return { value: null, source: "none" };
}

function analyzePair(hItem, baseItem) {
    const hSigs = new Set(hItem.imgSigs);
    const bSigs = new Set(baseItem.imgSigs);
    let overlap = 0;
    for (const s of hSigs) if (bSigs.has(s)) overlap++;
    let imgRelation = "均无图片";
    if (hSigs.size > 0 || bSigs.size > 0) {
        if (overlap === 0) imgRelation = `完全互补（0 重叠：H- ${hSigs.size}张 vs 主 ${bSigs.size}张）`;
        else if (overlap === hSigs.size && overlap === bSigs.size) imgRelation = `完全重复（${overlap}/${bSigs.size}张一致）`;
        else imgRelation = `部分重复+互补（重叠 ${overlap}张，H-独有 ${hSigs.size - overlap}张，主独有 ${bSigs.size - overlap}张）`;
    }

    const hp = effectivePrice(hItem);
    const bp = effectivePrice(baseItem);
    const boxMismatch = hItem.boxQty !== baseItem.boxQty;
    let priceTag = "";
    let diffText = "--";

    if (hp.value === null || bp.value === null) {
        priceTag = "单边/双边缺价";
    } else {
        const diff = Number((bp.value - hp.value).toFixed(4));
        const pct = bp.value > 0 ? ((diff / bp.value) * 100).toFixed(1) : "0.0";
        diffText = `${diff >= 0 ? "+" : ""}$${diff.toFixed(2)} (${pct}%)`;
        if (Math.abs(diff) < 0.005) {
            priceTag = "价格相同";
        } else if (bp.value > hp.value) {
            priceTag = "✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」";
        } else {
            priceTag = "⚠️ 价格倒挂（带H-反而更贵）";
        }
    }
    if (boxMismatch) {
        priceTag += ` | ⚠️ 箱规 boxQty 不一致 (${hItem.boxQty} vs ${baseItem.boxQty})`;
    }
    return { imgRelation, overlap, priceTag, diffText, hp, bp, boxMismatch };
}

function fmtUsd(v) {
    return v === null || v === undefined ? "--" : `$${Number(v).toFixed(2)}`;
}

async function main() {
    // 1. 检查本地是否存在 .xlsx / .csv
    const localFiles = fs.readdirSync(WORKSPACE_ROOT).filter((f) => /\.(xlsx|xls|csv)$/i.test(f));

    // 2. 严格只读 GET 拉取 Firebase /products
    const res = await fetch(RTDB_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
    const raw = await res.json();

    const active = [];
    let deletedCount = 0;
    for (const [id, row] of Object.entries(raw || {})) {
        if (!row || typeof row !== "object") continue;
        if (row.isDeleted === true) {
            deletedCount++;
            continue;
        }
        const images = normalizeImages(row);
        const p = {
            id,
            sku: String(row.sku || "").trim(),
            name: String(row.name || "").trim(),
            catalogCost: numOrNull(row.catalogCost),
            airCost: numOrNull(row.airCost),
            seaCost: numOrNull(row.seaCost),
            boxQty: Math.max(1, parseInt(row.boxQty, 10) || 1),
            pricingMode: row.pricingMode === "per_box" ? "per_box" : "per_piece",
            airStock: intOrZero(row.airStock),
            seaStock: intOrZero(row.seaStock),
            airPending: intOrZero(row.airPending),
            seaPending: intOrZero(row.seaPending),
            images,
            imgSigs: images.map(extractImageSignature),
        };
        p.isH = isHPrefixed(p);
        p.skuStrippedNorm = normalizeCode(stripHPrefix(p.sku));
        p.nameStrippedNorm = normalizeCode(stripHPrefix(p.name));
        p.nameTokens = tokenizeName(p.name);
        active.push(p);
    }

    const hProducts = active.filter((p) => p.isH);
    const nonHProducts = active.filter((p) => !p.isH);

    const exactPairs = [];
    const fuzzyPairs = [];
    const orphanH = [];
    const pairedHIds = new Set();

    for (const h of hProducts) {
        // 精确匹配：去 H- 前缀后 SKU 或 归一化品名一致
        let bestExact = null;
        let exactReason = "";
        for (const b of nonHProducts) {
            if (h.skuStrippedNorm && b.skuStrippedNorm && h.skuStrippedNorm === b.skuStrippedNorm) {
                bestExact = b;
                exactReason = "SKU 去 H- 前缀精确一致";
                break;
            }
        }
        if (!bestExact) {
            for (const b of nonHProducts) {
                if (h.nameStrippedNorm && b.nameStrippedNorm && h.nameStrippedNorm === b.nameStrippedNorm) {
                    bestExact = b;
                    exactReason = "品名去 H- 前缀及符号后精确一致";
                    break;
                }
            }
        }
        if (bestExact) {
            exactPairs.push({ h, base: bestExact, matchType: exactReason, score: 1.0, analysis: analyzePair(h, bestExact) });
            pairedHIds.add(h.id);
            continue;
        }

        // 模糊匹配：高相似度品名 / 包含关系 / 共享图片
        let bestFuzzy = null;
        let bestScore = 0;
        let fuzzyReason = "";
        for (const b of nonHProducts) {
            const sim = jaccard(h.nameTokens, b.nameTokens);
            const hImgSet = new Set(h.imgSigs);
            let sharedImgs = 0;
            for (const s of b.imgSigs) if (hImgSet.has(s)) sharedImgs++;
            const normSub = h.nameStrippedNorm.length >= 4 && b.nameStrippedNorm.length >= 4 &&
                (h.nameStrippedNorm.includes(b.nameStrippedNorm) || b.nameStrippedNorm.includes(h.nameStrippedNorm));
            const score = Math.max(sim, normSub ? 0.85 : 0, sharedImgs > 0 ? Math.min(0.95, 0.75 + sharedImgs * 0.05) : 0);
            if (score >= 0.62 && score > bestScore) {
                bestScore = score;
                bestFuzzy = b;
                const reasons = [];
                if (sim >= 0.62) reasons.push(`品名相似度 ${(sim * 100).toFixed(0)}%`);
                if (normSub) reasons.push("去前缀品名包含匹配");
                if (sharedImgs > 0) reasons.push(`共享 ${sharedImgs} 张相同图片`);
                fuzzyReason = reasons.join(" + ");
            }
        }
        if (bestFuzzy) {
            fuzzyPairs.push({ h, base: bestFuzzy, matchType: fuzzyReason, score: bestScore, analysis: analyzePair(h, bestFuzzy) });
            pairedHIds.add(h.id);
        } else {
            orphanH.push(h);
        }
    }

    // 全库其他疑似重复组（图片哈希/URL完全重复 + 不同SKU高度相似品名）
    const sigToProds = new Map();
    for (const p of active) {
        const uniqueSigs = new Set(p.imgSigs);
        for (const s of uniqueSigs) {
            if (!sigToProds.has(s)) sigToProds.set(s, []);
            sigToProds.get(s).push(p);
        }
    }
    const imgDupGroups = [];
    const seenImgPairKeys = new Set();
    for (const [sig, plist] of sigToProds.entries()) {
        if (plist.length < 2) continue;
        const key = plist.map((x) => x.id).sort().join("|");
        if (seenImgPairKeys.has(key)) continue;
        seenImgPairKeys.add(key);
        imgDupGroups.push({ sig, items: plist });
    }

    const otherNameDupPairs = [];
    const pairedIdsKey = new Set([...exactPairs, ...fuzzyPairs].map((x) => [x.h.id, x.base.id].sort().join("|")));
    for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) {
            const a = active[i], b = active[j];
            const k = [a.id, b.id].sort().join("|");
            if (pairedIdsKey.has(k)) continue;
            const exactNormName = a.nameStrippedNorm && b.nameStrippedNorm && a.nameStrippedNorm === b.nameStrippedNorm;
            const sim = exactNormName ? 1.0 : jaccard(a.nameTokens, b.nameTokens);
            if (sim >= 0.78) {
                otherNameDupPairs.push({ a, b, sim, reason: exactNormName ? "去符号品名完全一致" : `品名相似度 ${(sim * 100).toFixed(0)}%` });
            }
        }
    }

    // 输出 Markdown 报告
    const allPairs = [...exactPairs, ...fuzzyPairs];
    const stats = {
        normalAirSea: allPairs.filter((x) => x.analysis.priceTag.startsWith("✅")).length,
        samePrice: allPairs.filter((x) => x.analysis.priceTag.startsWith("价格相同")).length,
        inverted: allPairs.filter((x) => x.analysis.priceTag.startsWith("⚠️ 价格倒挂")).length,
        missingPrice: allPairs.filter((x) => x.analysis.priceTag.startsWith("单边")).length,
        boxMismatch: allPairs.filter((x) => x.analysis.boxMismatch).length,
    };

    const lines = [];
    lines.push("# RLWarehouse 数据库 `H-` 重复 SKU 专项只读巡检报告");
    lines.push("");
    lines.push(`- **巡检时间**：${new Date().toISOString()}`);
    lines.push(`- **数据源**：\`${RTDB_URL}\`（严格只读 GET，未对云端执行任何写入）`);
    lines.push(`- **本地目录历史价目表（.xlsx / .csv）**：${localFiles.length ? localFiles.join(", ") : "无（项目根目录未发现 .xlsx / .csv 文件）"}`);
    lines.push("");
    lines.push("## 一、全局统计摘要");
    lines.push("");
    lines.push(`| 指标 | 数量 |`);
    lines.push(`| --- | ---: |`);
    lines.push(`| 有效商品总数（排除回收站 ${deletedCount} 条） | ${active.length} |`);
    lines.push(`| 带 \`H-\` / \`H_\` / \`H \` 前缀商品总数 | ${hProducts.length} |`);
    lines.push(`| └─ 精确配对成功组数（去前缀 SKU 或品名一致） | ${exactPairs.length} |`);
    lines.push(`| └─ 高相似度模糊配对组数 | ${fuzzyPairs.length} |`);
    lines.push(`| └─ 孤立的 \`H-\` 商品（无对应不带 \`H-\` 版本） | ${orphanH.length} |`);
    lines.push(`| 配对中符合「不带 H- 较贵(空运) / 带 H- 较便宜(海运)」 | ${stats.normalAirSea} |`);
    lines.push(`| 配对中「价格相同」 | ${stats.samePrice} |`);
    lines.push(`| 配对中「价格倒挂（带 H- 更贵）」 | ${stats.inverted} |`);
    lines.push(`| 配对中「单边/双边缺价」 | ${stats.missingPrice} |`);
    lines.push(`| 配对中「箱规 boxQty 不一致」 | ${stats.boxMismatch} |`);
    lines.push(`| 全库图片哈希/URL 完全重复组数 | ${imgDupGroups.length} |`);
    lines.push(`| 全库其他「SKU 不同但品名高度雷同」疑似重复对 | ${otherNameDupPairs.length} |`);
    lines.push("");

    const formatPairSection = (title, pairs) => {
        lines.push(`## ${title}（共 ${pairs.length} 组）`);
        lines.push("");
        if (!pairs.length) {
            lines.push("无命中记录。");
            lines.push("");
            return;
        }
        pairs.forEach((pair, idx) => {
            const { h, base, matchType, analysis } = pair;
            lines.push(`### ${idx + 1}. \`${h.sku || "(无SKU)"}\` ⇄ \`${base.sku || "(无SKU)"}\`（${matchType}）`);
            lines.push("");
            lines.push(`- **价差与规格分析**：${analysis.priceTag}（主品有效价 ${fmtUsd(analysis.bp.value)} vs H-有效价 ${fmtUsd(analysis.hp.value)}，差额 ${analysis.diffText}）`);
            lines.push(`- **图片关系**：${analysis.imgRelation}`);
            lines.push("");
            lines.push("| 对比项 | 不带 H-（主商品） | 带 H- 商品 |");
            lines.push("| --- | --- | --- |");
            lines.push(`| id | \`${base.id}\` | \`${h.id}\` |`);
            lines.push(`| sku | \`${base.sku || "--"}\` | \`${h.sku || "--"}\` |`);
            lines.push(`| name | ${base.name.replace(/\|/g, "｜")} | ${h.name.replace(/\|/g, "｜")} |`);
            lines.push(`| catalogCost | ${fmtUsd(base.catalogCost)} | ${fmtUsd(h.catalogCost)} |`);
            lines.push(`| airCost / seaCost | ${fmtUsd(base.airCost)} / ${fmtUsd(base.seaCost)} | ${fmtUsd(h.airCost)} / ${fmtUsd(h.seaCost)} |`);
            lines.push(`| boxQty / pricingMode | ${base.boxQty} / ${base.pricingMode} | ${h.boxQty} / ${h.pricingMode} |`);
            lines.push(`| 现有库存 (空/海) | 空 ${base.airStock} / 海 ${base.seaStock} | 空 ${h.airStock} / 海 ${h.seaStock} |`);
            lines.push(`| 待入库 (空/海) | 空 ${base.airPending} / 海 ${base.seaPending} | 空 ${h.airPending} / 海 ${h.seaPending} |`);
            lines.push(`| 图片数量 | ${base.images.length} 张 | ${h.images.length} 张 |`);
            lines.push("");
        });
    };

    formatPairSection("二、`H-` 精确配对明细", exactPairs);
    formatPairSection("三、`H-` 高相似度模糊配对明细", fuzzyPairs);

    lines.push(`## 四、孤立的 \`H-\` 商品清单（共 ${orphanH.length} 件，库内未找到对应不带 \`H-\` 版本）`);
    lines.push("");
    if (!orphanH.length) {
        lines.push("无孤立 H- 商品。");
    } else {
        lines.push("| # | id | sku | name | catalogCost | airCost/seaCost | boxQty/mode | 库存(空/海) | 待入库(空/海) | 图片数 |");
        lines.push("| ---: | --- | --- | --- | ---: | --- | --- | --- | --- | ---: |");
        orphanH.forEach((p, idx) => {
            lines.push(`| ${idx + 1} | \`${p.id}\` | \`${p.sku || "--"}\` | ${p.name.replace(/\|/g, "｜")} | ${fmtUsd(p.catalogCost)} | ${fmtUsd(p.airCost)}/${fmtUsd(p.seaCost)} | ${p.boxQty}/${p.pricingMode} | ${p.airStock}/${p.seaStock} | ${p.airPending}/${p.seaPending} | ${p.images.length} |`);
        });
    }
    lines.push("");

    lines.push(`## 五、全库其他疑似重复排查`);
    lines.push("");
    lines.push(`### 5.1 图片 SHA-256 哈希 / URL 完全重复组（共 ${imgDupGroups.length} 组）`);
    lines.push("");
    if (!imgDupGroups.length) {
        lines.push("未发现跨商品完全重复的图片。");
    } else {
        imgDupGroups.forEach((g, idx) => {
            const desc = g.items.map((p) => `\`${p.sku || p.id}\` ${p.name} (cat:${fmtUsd(p.catalogCost)}, 图:${p.images.length})`).join(" ⇄ ");
            lines.push(`${idx + 1}. \`${g.sig}\` → ${desc}`);
        });
    }
    lines.push("");

    lines.push(`### 5.2 非 H- 配对的「SKU 不同但品名高度雷同」疑似重复对（共 ${otherNameDupPairs.length} 对）`);
    lines.push("");
    if (!otherNameDupPairs.length) {
        lines.push("未发现其他高度雷同品名。");
    } else {
        otherNameDupPairs.forEach((p, idx) => {
            lines.push(`${idx + 1}. [${p.reason}] \`${p.a.sku || p.a.id}\` ${p.a.name} (cat:${fmtUsd(p.a.catalogCost)}, box:${p.a.boxQty}, 图:${p.a.images.length}) ⇄ \`${p.b.sku || p.b.id}\` ${p.b.name} (cat:${fmtUsd(p.b.catalogCost)}, box:${p.b.boxQty}, 图:${p.b.images.length})`);
        });
    }
    lines.push("");

    fs.writeFileSync(REPORT_PATH, lines.join("\n"), "utf8");
    console.log(lines.join("\n"));
    console.log(`\n[DONE] 报告已保存至: ${REPORT_PATH}`);
}

main().catch((err) => {
    console.error("[AUDIT ERROR]", err);
    process.exit(1);
});
