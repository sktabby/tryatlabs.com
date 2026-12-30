import { Helmet } from "react-helmet-async";
import { SITE } from "../app/site.config.js";

function absoluteUrl(maybePathOrUrl) {
  if (!maybePathOrUrl) return "";
  if (/^https?:\/\//i.test(maybePathOrUrl)) return maybePathOrUrl;
  const path = maybePathOrUrl.startsWith("/") ? maybePathOrUrl : `/${maybePathOrUrl}`;
  return `${SITE.url}${path}`;
}

/**
 * Declarative <head> via react-helmet-async.
 * Works with build-time pre-rendering (the rendered <head> is snapshotted)
 * and at runtime in the SPA. Single source of truth for title/desc/canonical/OG/JSON-LD.
 */
export function SeoHead({
  title,
  description,
  canonical,
  ogImage,
  robots = "index,follow",
  keywords,
  jsonLd = {},
}) {
  const pageTitle = title ? `${title} | ${SITE.brandName}` : `${SITE.name} — Free Browser PDF Tools`;
  const desc = description || SITE.description;
  const url = canonical || SITE.url;
  const og = absoluteUrl(ogImage || SITE.defaultOgImage);

  const ldEntries = Object.entries(jsonLd || {}).filter(([, v]) => Boolean(v));

  return (
    <Helmet prioritizeSeoTags>
      <title>{pageTitle}</title>
      <meta name="description" content={desc} />
      <meta name="robots" content={robots} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:image" content={og} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={og} />

      {/* JSON-LD structured data */}
      {ldEntries.map(([id, obj]) => (
        <script key={id} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Helmet>
  );
}
