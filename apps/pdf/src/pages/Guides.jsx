import { Link } from "react-router-dom";
import { SITE } from "../app/site.config.js";
import { GUIDES } from "../app/guides.js";
import { SeoHead } from "../seo/SeoHead.jsx";
import { breadcrumbJsonLd } from "../seo/jsonld.js";

export default function Guides() {
  const canonical = `${SITE.url}/guides`;
  return (
    <section className="section">
      <SeoHead
        title="PDF Guides — Practical Help with Everyday PDF Problems"
        description="Practical PDF guides: shrink a file for an online form, combine application documents, fix sideways scans and share only the pages you need."
        canonical={canonical}
        jsonLd={{
          breadcrumb: breadcrumbJsonLd([
            { name: "Home", url: `${SITE.url}/` },
            { name: "Guides", url: canonical },
          ]),
        }}
      />
      <div className="section__head">
        <h1>PDF guides</h1>
        <p className="muted">Practical answers to common PDF problems, tested with our own tools.</p>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {GUIDES.map((g) => (
          <article className="card" key={g.slug}>
            <h2 style={{ marginTop: 0, fontSize: 19 }}>
              <Link to={`/${g.slug}`}>{g.title}</Link>
            </h2>
            <p className="muted" style={{ margin: 0, lineHeight: 1.65 }}>
              {g.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
