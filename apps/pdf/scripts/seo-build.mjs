// Post-build SEO step:
//   1. Generate dist/sitemap.xml from the tool config (single source of truth).
//   2. Pre-render every route to a static .html file containing real content
//      in the initial HTML (so Google + no-JS crawlers see it).
//
// Pure post-build: it does NOT touch app/routing/tool logic. It boots a static
// preview server over dist/ and snapshots each route with a headless browser,
// which means browser-only tools (wasm/workers) keep working untouched.
//
// Output is 100% static — nothing here needs to run on the host (Hostinger).

import { preview } from "vite";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { SITE, PDF_TOOLS } from "../src/app/site.config.js";
import { GUIDES } from "../src/app/guides.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const distDir = join(root, "dist");

// Routes that should be pre-rendered & indexed (skip /result and 404).
const STATIC_ROUTES = ["/", "/about", "/contact"];
const TOOL_ROUTES = PDF_TOOLS.map((t) => `/${t.slug}`);
const GUIDE_ROUTES = ["/guides", ...GUIDES.map((g) => `/${g.slug}`)];
const ROUTES = [...STATIC_ROUTES, ...TOOL_ROUTES, ...GUIDE_ROUTES];

const PORT = 4188;

/* ----------------------------- 1. sitemap.xml ---------------------------- */
function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map((r) => {
    const loc = r === "/" ? `${SITE.url}/` : `${SITE.url}${r}`;
    const priority = r === "/" ? "1.0" : "0.8";
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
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

  const server = await preview({
    root,
    preview: { port: PORT, strictPort: true },
  });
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
      // Make sure React + helmet have flushed the <head> and #root content.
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
// preview/puppeteer can keep the event loop alive — exit explicitly.
process.exit(0);
