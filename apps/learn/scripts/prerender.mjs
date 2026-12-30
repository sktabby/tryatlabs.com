// Post-build prerender: writes one static index.html per route (with real
// content + per-page head tags) plus sitemap.xml and robots.txt into dist/.
// Run after `vite build` and the `--ssr` build of src/prerender/entry.ts.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { pages, siteUrl } from '../.prerender/entry.js';

const DIST = path.resolve(process.cwd(), 'dist');
const today = new Date().toISOString().slice(0, 10);

const escAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function buildHtml(template, page) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(page.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escAttr(page.description)}" />`
  );
  const head = [
    `<link rel="canonical" href="${escAttr(page.canonical)}" />`,
    `<meta property="og:title" content="${escAttr(page.title)}" />`,
    `<meta property="og:description" content="${escAttr(page.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escAttr(page.canonical)}" />`,
    `<meta property="og:site_name" content="TryAtLabs Learning Universe" />`,
    `<meta property="og:image" content="${escAttr(page.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(page.title)}" />`,
    `<meta name="twitter:description" content="${escAttr(page.description)}" />`,
    `<meta name="twitter:image" content="${escAttr(page.ogImage)}" />`,
    ...page.jsonLd.map((j) => `<script type="application/ld+json">${j}</script>`),
  ].join('\n    ');
  html = html.replace('</head>', `    ${head}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${page.bodyHtml}</div>`);
  return html;
}

function outFile(routePath) {
  if (routePath === '/') return path.join(DIST, 'index.html');
  return path.join(DIST, routePath.replace(/^\//, ''), 'index.html');
}

async function main() {
  const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');

  for (const page of pages) {
    const file = outFile(page.path);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, buildHtml(template, page), 'utf8');
  }

  const urls = pages
    .map((p) => `  <url><loc>${p.canonical}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  await fs.writeFile(path.join(DIST, 'robots.txt'), robots, 'utf8');

  // Clean up the intermediate SSR bundle.
  await fs.rm(path.resolve(process.cwd(), '.prerender'), { recursive: true, force: true });

  console.log(`Prerendered ${pages.length} pages + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
