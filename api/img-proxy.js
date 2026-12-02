// Vercel Serverless Function: 同源安全图片代理（仅放行本项目 Firebase Storage 桶，防 SSRF 滥用）
const ALLOWED_PREFIX = "https://firebasestorage.googleapis.com/v0/b/rlwarehouse.firebasestorage.app/";

export default async function handler(req, res) {
    if (req.method === "OPTIONS") {
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        return res.status(204).end();
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    const rawUrl = typeof req.query?.url === "string" ? req.query.url.trim() : "";
    if (!rawUrl || !rawUrl.startsWith(ALLOWED_PREFIX)) {
        return res.status(403).json({
            error: "Forbidden: 仅允许代理 rlwarehouse 本项目的 Firebase Storage 图片资源"
        });
    }

    try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== "https:" || parsed.hostname !== "firebasestorage.googleapis.com") {
            return res.status(403).json({ error: "Forbidden host" });
        }

        const upstream = await fetch(parsed.toString(), {
            method: req.method,
            headers: { "Accept": "image/*,*/*;q=0.8" }
        });

        if (!upstream.ok) {
            return res.status(upstream.status).json({
                error: `Upstream Storage returned HTTP ${upstream.status}`
            });
        }

        const contentType = upstream.headers.get("content-type") || "image/jpeg";
        if (!contentType.toLowerCase().startsWith("image/")) {
            return res.status(415).json({ error: "Unsupported non-image content type" });
        }

        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Content-Type", contentType);
        res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");

        if (req.method === "HEAD") {
            const len = upstream.headers.get("content-length");
            if (len) res.setHeader("Content-Length", len);
            return res.status(200).end();
        }

        const arrayBuf = await upstream.arrayBuffer();
        const buffer = Buffer.from(arrayBuf);
        res.setHeader("Content-Length", String(buffer.length));
        return res.status(200).send(buffer);
    } catch (err) {
        return res.status(502).json({
            error: `Proxy fetch failed: ${err?.message || String(err)}`
        });
    }
}
