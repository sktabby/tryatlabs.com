import { Helmet } from "react-helmet-async";
import { BRAND } from "../app/constants/brand.js";
import { SEO_DEFAULTS } from "../app/constants/seoDefaults.js";

function absoluteUrl(u) {
  if (!u) return u;
  if (/^https?:\/\//i.test(u)) return u;
  return `${BRAND.baseUrl}${u.startsWith("/") ? "" : "/"}${u}`;
}

export function SeoHead({
  title = SEO_DEFAULTS.title,
  description = SEO_DEFAULTS.description,
  canonical = SEO_DEFAULTS.canonical,
  ogImage = BRAND.ogImage,
  noindex = false,
  jsonLd = null
}) {
  const fullTitle = title.includes(BRAND.name) ? title : `${title} — ${BRAND.name}`;
  const ogImageAbs = absoluteUrl(ogImage);

  // jsonLd may be a single object or an array of nodes.
  const ldNodes = Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : [];

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {noindex ? (
        <meta name="robots" content="noindex,nofollow" />
      ) : (
        <meta name="robots" content="index,follow" />
      )}

      {/* OpenGraph */}
      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImageAbs} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageAbs} />

      {/* JSON-LD structured data */}
      {ldNodes.map((node, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(node)}
        </script>
      ))}
    </Helmet>
  );
}

export default SeoHead;
