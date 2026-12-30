// Post-build SEO step for apps/main:
//   1. Generate dist/sitemap.xml from the route list (single source of truth).
//   2. Pre-render every route to a static .html file containing real content
//      in the initial HTML (so Google + no-JS crawlers see it).
//
// Pure post-build: it does NOT touch app/routing logic. It boots a static
// preview server over dist/ and snapshots each route with a headless browser.
// Output is 100% static — nothing here runs on the host (Hostinger).

import { preview } from "vite";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { BRAND } from "../src/app/constants/brand.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const distDir = join(root, "dist");

// Indexable routes (matches src/routes/router.jsx; excludes the 404 catch-all).
const ROUTES = [
  "/",
  "/labs",
  "/studio",
  "/tools",
  "/marketplace",
  "/contact",
  "/privacy",
  "/terms",
];

const PORT = 4187;
const SITE_URL = BRAND.baseUrl.replace(/\/$/, "");

/* ----------------------------- 1. sitemap.xml ---------------------------- */
function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const priorityFor = (r) => (r === "/" ? "1.0" : r === "/privacy" || r === "/terms" ? "0.3" : "0.7");
  const urls = ROUTES.map((r) => {
    const loc = r === "/" ? `${SITE_URL}/` : `${SITE_URL}${r}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priorityFor(r)}</priority>\n  </url>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  writeFileSync(join(distDir, "sitemap.xml"), xml, "utf8");
  console.log(`[seo] sitemap.xml written with ${ROUTES.length} urls`);
}

/* ----------------------------- 2. prerender ------------------------------ */
function outPathFor(route) {
  if (route === "/") return join(distDir, "index.html");
  return join(distDir, `${route.replace(/^\//, "")}.html`);
}

async function prerender() {
  let puppeteer;
  try {
    puppeteer = (await import("puppeteer")).default;
  } catch {
    console.warn("[seo] puppeteer not installed — skipping prerender (SPA build is still valid).");
    return;
  }

  const server = await preview({ root, preview: { port: PORT, strictPort: true } });
  const base = `http://localhost:${PORT}`;

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  } catch (err) {
    console.warn("\n[seo] ⚠ Could not launch headless browser — skipping prerender.");
    console.warn("[seo]   The SPA build in dist/ is still complete and deployable.");
    console.warn("[seo]   Reason:", err.message, "\n");
    await server.httpServer?.close();
    return;
  }

  let ok = 0;
  for (const route of ROUTES) {
    const page = await browser.newPage();
    try {
      // Tells the app to skip analytics/ads while pages are being snapshotted.
      await page.evaluateOnNewDocument(() => {
        window.__PRERENDER__ = true;
      });
      await page.goto(base + route, { waitUntil: "networkidle0", timeout: 60000 });
      await page.waitForSelector("#root *", { timeout: 30000 });
      await new Promise((r) => setTimeout(r, 350));

      const html = "<!doctype html>\n" + (await page.evaluate(() => document.documentElement.outerHTML));
      const out = outPathFor(route);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, html, "utf8");
      ok += 1;
      console.log(`[seo] prerendered ${route} -> ${out.replace(distDir, "dist")}`);
    } catch (err) {
      console.warn(`[seo] ⚠ failed to prerender ${route}: ${err.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  await server.httpServer?.close();
  console.log(`[seo] prerender done: ${ok}/${ROUTES.length} routes`);
}

/* -------------------------------- run ------------------------------------ */
buildSitemap();
await prerender();
process.exit(0);
