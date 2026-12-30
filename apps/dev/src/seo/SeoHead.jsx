import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE } from "../app/site.config.js";

const abs = (p) => (p.startsWith("http") ? p : `${SITE.baseUrl}${p}`);

export function SeoHead({
  title,
  description,
  canonical,
  noindex = false,
  jsonLd = null,
  ogImage = SITE.ogImage,
}) {
  const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} ${SITE.product}`;
  const desc =
    description ||
    "Fast, private, browser-first developer tools by TryAtLabs. Your input is not uploaded.";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noindex ? null : <link rel="canonical" href={canonical || SITE.baseUrl} />}

      <meta name="robots" content={noindex ? "noindex,nofollow" : "index,follow"} />
      <meta name="referrer" content="strict-origin-when-cross-origin" />

      {/* OpenGraph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical || SITE.baseUrl} />
      <meta property="og:image" content={abs(ogImage)} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={abs(ogImage)} />

      {jsonLd ? (
        Array.isArray(jsonLd) ? (
          jsonLd.map((obj, idx) => (
            <script key={idx} type="application/ld+json">
              {JSON.stringify(obj)}
            </script>
          ))
        ) : (
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        )
      ) : null}
    </Helmet>
  );
}
