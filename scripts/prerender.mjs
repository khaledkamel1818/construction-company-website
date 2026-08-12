/******************************************************************************
 *
 * scripts/prerender.mjs
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * تحويل تطبيق React (SPA) إلى صفحات HTML ثابتة داخل مجلد dist/.
 *
 * يخدم هذا الهدف SEO: زاحف جوجل يتلقى محتوى الصفحة كاملاً (عناوين وفقرات
 * وروابط ووسوم SEO) دون الحاجة إلى تنفيذ JavaScript، بينما يبقى التطبيق
 * يعمل بشكل طبيعي للمستخدمين عبر نفس ملفات الجافاسكربت.
 *
 * طريقة العمل:
 * 1- قراءة مسارات الصفحات من dist/sitemap.xml.
 * 2- تشغيل خادم ثابت محلي على مجلد dist.
 * 3- زيارة كل مسار بمتصفح Chromium وانتظار اكتمال تصيير React.
 * 4- حفظ HTML الناتج إلى dist/<route>/index.html.
 *
 *****************************************************************************/

import { createServer } from "node:http";
import { readFile, stat, mkdir, writeFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import { extname, join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, "../dist");
const PORT = 4173;

const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".webp": "image/webp",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
};

async function pathExists(p) {
    try {
        await access(p, constants.F_OK);
        return true;
    } catch {
        return false;
    }
}

function mimeFor(filePath) {
    return MIME[extname(filePath).toLowerCase()] || "application/octet-stream";
}

async function startServer() {
    const server = createServer(async (req, res) => {
        try {
            let pathname = decodeURIComponent(
                new URL(req.url, `http://localhost:${PORT}`).pathname
            );
            if (pathname === "/") pathname = "/index.html";

            let filePath = join(DIST, pathname);
            if (await pathExists(filePath)) {
                const info = await stat(filePath);
                if (info.isDirectory()) filePath = join(filePath, "index.html");
            } else {
                // Fallback لتطبيق SPA: أي مسار غير موجود يُخدم له index.html
                filePath = join(DIST, "index.html");
            }

            const data = await readFile(filePath);
            res.writeHead(200, { "Content-Type": mimeFor(filePath) });
            res.end(data);
        } catch (err) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Not Found");
        }
    });

    await new Promise((resolveListen) => server.listen(PORT, resolveListen));
    return server;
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

async function main() {
    if (!(await pathExists(join(DIST, "index.html")))) {
        throw new Error(
            "dist/index.html غير موجود — شغّل npm run build قبل الـ prerender"
        );
    }

    const routes = await getRoutes();
    console.log(`سيتم توليد ${routes.length} صفحة:`);
    routes.forEach((r) => console.log(`  - ${r}`));

    const server = await startServer();
    const browser = await chromium.launch();
    const errors = [];

    try {
        for (const route of routes) {
            const url = `http://localhost:${PORT}${route}`;
            const page = await browser.newPage();
            try {
                await page.goto(url, {
                    waitUntil: "domcontentloaded",
                    timeout: 30000,
                });
                await page.waitForFunction(
                    () => document.getElementById("root")?.childElementCount > 0,
                    { timeout: 20000 }
                );
                // انتظار قصير لضمان تحديث وسوم SEO عبر react-helmet-async
                await page.waitForTimeout(1200);

                const html = await page.content();
                const rel =
                    route === "/"
                        ? "index.html"
                        : `${route.replace(/^\/+/, "")}/index.html`;
                const target = join(DIST, rel);

                await mkdir(dirname(target), { recursive: true });
                await writeFile(target, html, "utf8");
                console.log(`✓ ${route}  ->  ${rel}`);
            } catch (err) {
                errors.push(`${route}: ${err.message}`);
                console.error(`✗ ${route}: ${err.message}`);
            } finally {
                await page.close();
            }
        }
    } finally {
        await browser.close();
        await new Promise((resolveClose) => server.close(resolveClose));
    }

    if (errors.length > 0) {
        console.error(`\nفشل توليد ${errors.length} صفحة:`);
        errors.forEach((e) => console.error(`  - ${e}`));
        process.exit(1);
    }

    console.log("\nاكتمل الـ prerender بنجاح ✔");
}

main().catch((err) => {
    console.error("فشل الـ prerender:", err);
    process.exit(1);
});
