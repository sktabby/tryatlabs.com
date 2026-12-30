import { Helmet } from "react-helmet-async";
import { SITE } from "../app/site.config.js";

export default function SeoHead({ title, description, path = "/", noindex = false, jsonLd }) {
  const url = `${SITE.url}${path}`;
  const image = `${SITE.url}/assets/og-default.png`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex,follow" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd ? <script type="application/ld+json">{JSON.stringify(jsonLd)}</script> : null}
    </Helmet>
  );
}
