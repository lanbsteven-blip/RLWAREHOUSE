#!/usr/bin/env node
/**
 * RLWarehouse 直播审单端（RLLiveProfit）审核字段一次性对齐脚本
 * 统一在 Firebase /products/{id} 中维护：
 *   - reviewStatus: 'approved'（正常可用） | 'pending'（待审核/待转正）
 *   - excludeFromLive: boolean（仅回收站 isDeleted: true 强制为 true；非删除商品保留自身布尔值、缺失时默认 false，不再将 pending 强制刷回 true）
 *
 * 默认运行在严格只读预览模式（--dry-run），仅在显式传入 --apply 时才备份并写入。
 * 用法：
 *   node scripts/sync_review_status.mjs --dry-run
 *   node scripts/sync_review_status.mjs --apply
 */
import fs from "node:fs";
import path from "node:path";

const RTDB_PRODUCTS_URL = "https://rlwarehouse-default-rtdb.firebaseio.com/products.json";
const BACKUP_DIR = path.join(process.cwd(), "backups");

async function main() {
    const isApply = process.argv.includes("--apply");
    console.log(`\n=== RLWarehouse 审核字段对齐 [${isApply ? "APPLY 写入模式" : "DRY-RUN 只读预演"}] ===\n`);

    const res = await fetch(RTDB_PRODUCTS_URL);
    if (!res.ok) throw new Error(`拉取 /products 失败: HTTP ${res.status}`);
    const rawText = await res.text();
    const products = JSON.parse(rawText || "{}");

    const normalList = [];
    const pendingList = [];
    const deletedList = [];
    const patchPlan = [];

    for (const [id, row] of Object.entries(products)) {
        if (!row || typeof row !== "object") continue;
        const isDeleted = row.isDeleted === true || row.deleted === true;
        const isPending = row.reviewStatus === "pending" || row.pendingReview === true;

        const targetReviewStatus = isPending ? "pending" : "approved";
        const targetExcludeFromLive = isDeleted ? true : (row.excludeFromLive === true);

        if (isDeleted) deletedList.push({ id, sku: row.sku || "", name: row.name || "" });
        else if (isPending) pendingList.push({ id, sku: row.sku || "", name: row.name || "", reason: row.reviewReason || "" });
        else normalList.push({ id, sku: row.sku || "", name: row.name || "" });

        const needsUpdate = row.reviewStatus !== targetReviewStatus || row.excludeFromLive !== targetExcludeFromLive || (!isDeleted && Boolean(row.pendingReview) !== isPending);
        if (needsUpdate) {
            patchPlan.push({
                id,
                reviewStatus: targetReviewStatus,
                excludeFromLive: targetExcludeFromLive,
                ...(!isDeleted ? { pendingReview: isPending } : {}),
            });
        }
    }

    console.log(`云端总记录数: ${Object.keys(products).length}`);
    console.log(`  ├─ 正常有效商品 (reviewStatus='approved'): ${normalList.length} 件`);
    console.log(`  ├─ 待审核商品 (reviewStatus='pending'，不强制屏蔽直播端): ${pendingList.length} 件`);
    console.log(`  └─ 回收站商品 (excludeFromLive=true): ${deletedList.length} 条`);
    console.log(`本次待补齐/对齐记录总数: ${patchPlan.length} 条（严禁覆盖商品名称、成本、库存、图片）\n`);

    if (pendingList.length > 0) {
        console.log("【异常待审核清单】");
        pendingList.forEach((p, i) => console.log(`  ${i + 1}. ${p.sku || p.id} | ${p.name}${p.reason ? `（原因：${p.reason}）` : ""}`));
        console.log("");
    }

    if (!isApply) {
        console.log("[DRY-RUN 完成] 当前未向 Firebase 写入任何数据。确认上述受影响数量无误后，传入 --apply 执行写入。");
        return;
    }

    if (patchPlan.length === 0) {
        console.log("[SKIP] 所有记录均已对齐，无需写入。");
        return;
    }

    // 写入前强制完整备份
    if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
    const backupFile = path.join(BACKUP_DIR, `firebase_backup_review_${stamp}.json`);
    fs.writeFileSync(backupFile, rawText, "utf8");
    if (fs.statSync(backupFile).size < 1024) throw new Error("备份校验失败，已中止写入！");
    console.log(`[BACKUP OK] 已备份至 ${backupFile}`);

    const CHUNK = 50;
    for (let i = 0; i < patchPlan.length; i += CHUNK) {
        const multiPatch = {};
        for (const item of patchPlan.slice(i, i + CHUNK)) {
            multiPatch[`${item.id}/reviewStatus`] = item.reviewStatus;
            multiPatch[`${item.id}/excludeFromLive`] = item.excludeFromLive;
            if (item.pendingReview !== undefined) multiPatch[`${item.id}/pendingReview`] = item.pendingReview;
        }
        const resp = await fetch(RTDB_PRODUCTS_URL, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(multiPatch),
        });
        if (!resp.ok) throw new Error(`PATCH 失败 (offset ${i}): HTTP ${resp.status}`);
    }
    console.log(`[APPLY DONE] 已成功对齐 ${patchPlan.length} 条记录的 reviewStatus 与 excludeFromLive 字段！`);
}

main().catch((err) => {
    console.error("[ERROR]", err);
    process.exit(1);
});
