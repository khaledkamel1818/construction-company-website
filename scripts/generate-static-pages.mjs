/******************************************************************************
 *
 * scripts/generate-static-pages.mjs
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * توليد صفحات HTML ثابتة لكل Route مع وسوم SEO فريدة (title/description/
 * canonical/Open Graph/Twitter) دون الحاجة إلى متصفح أو تشغيل JavaScript.
 *
 * يقرأ dist/index.html (الذي يحتوي وسوم SEO الافتراضية) وينسخه لكل Route مع
 * استبدال الوسوم الافتراضية بوسوم خاصة بالصفحة من src/data/seoMeta.js.
 *
 * النتيجة: زاحف جوجل يتلقى عنوانًا ووصفًا وcanonical فريدًا لكل صفحة مباشرة
 * من HTML الخام. محتوى الصفحة (النص الأساسي) يظل يعرض عبر JavaScript، وهو ما
 * يفهرسه جوجل عند تنفيذه للجافاسكربت.
 *
 *****************************************************************************/

import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { seoMeta, defaultSeo, defaultKeywords } from "../src/data/seoMeta.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "../dist");

async function pathExists(p) {
    try {
        await access(p, constants.F_OK);
        return true;
    } catch {
        return false;
    }
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

async function getRoutes() {
    const sitemapPath = join(DIST, "sitemap.xml");
    if (!(await pathExists(sitemapPath))) return ["/"];

    const xml = await readFile(sitemapPath, "utf8");
    const urls = [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((m) => m[1]);
    const routes = urls
        .map((url) => {
            try {
                return new URL(url).pathname;
            } catch {
                return null;
            }
        })
        .filter((p) => p && p !== "/");

    return ["/", ...routes];
}

function applyMeta(html, meta) {
    const title = escapeHtml(meta.title);
    const description = escapeHtml(meta.description);
    const canonical = escapeHtml(meta.canonical);
    const keywords = escapeHtml(meta.keywords || defaultKeywords);

    let out = html;
    out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
    out = out.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`);
    out = out.replace(/<meta name="keywords"[^>]*>/, `<meta name="keywords" content="${keywords}" />`);
    out = out.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`);
    out = out.replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`);
    out = out.replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`);
    out = out.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}" />`);
    out = out.replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`);
    out = out.replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${description}" />`);
    return out;
}

async function main() {
    const indexHtml = join(DIST, "index.html");
    if (!(await pathExists(indexHtml))) {
        throw new Error("dist/index.html غير موجود — شغّل vite build أولاً");
    }

    const routes = await getRoutes();
    console.log(`سيتم توليد وسوم SEO لـ ${routes.length} صفحة:`);

    const baseHtml = await readFile(indexHtml, "utf8");

    for (const route of routes) {
        const meta = seoMeta[route] || defaultSeo;
        const html = applyMeta(baseHtml, meta);
        const rel =
            route === "/" ? "index.html" : `${route.replace(/^\/+/, "")}/index.html`;
        const target = join(DIST, rel);

        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, html, "utf8");
        console.log(`✓ ${route}  ->  ${rel}`);
    }

    console.log("\nاكتمل توليد الصفحات الثابتة بنجاح ✔");
}

main().catch((err) => {
    console.error("فشل توليد الصفحات الثابتة:", err);
    process.exit(1);
});
