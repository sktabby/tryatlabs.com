import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";
import { BRAND } from "../app/constants/brand.js";
import { URLS } from "../app/constants/urls.js";
import { MARKETPLACE } from "../app/constants/marketplace.js";
import MarketCard from "../components/MarketCard.jsx";

export default function Marketplace() {
  const canonical = `${BRAND.baseUrl}/marketplace`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "TryAtLabs Marketplace",
      url: canonical,
      description:
        "Live websites and online storefronts designed and built by TryAtLabs for local businesses and brands.",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: MARKETPLACE.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: s.url,
      })),
    },
  ];

  return (
    <>
      <SeoHead
        title="Marketplace — Live sites built by TryAtLabs"
        description="Explore live websites and online storefronts we design and build for businesses — like A1 Sofa Centre. Want one for your brand? Get in touch."
        canonical={canonical}
        jsonLd={jsonLd}
      />

      <section className="container mkt">
        <div className="mkt__head">
          <div className="pill">🛍️ Marketplace</div>
          <h1 className="mkt__title">Live sites we design &amp; build</h1>
          <p className="mkt__lead">
            Real, production websites and online stores hosted on TryAtLabs for local
            businesses and brands. Want one for your business?{" "}
            <Link to={URLS.contact}>Get in touch</Link>.
          </p>
        </div>

        <div className="market-grid">
          {MARKETPLACE.map((site) => (
            <MarketCard key={site.slug} site={site} />
          ))}
        </div>

        <div className="mkt__cta card">
          <h3>Want your business online?</h3>
          <p>
            We design fast, modern, mobile-first sites and storefronts — and host them on
            your own subdomain.
          </p>
          <Link to={URLS.contact} className="btn btn--primary">
            Start your project
          </Link>
        </div>
      </section>
    </>
  );
}
