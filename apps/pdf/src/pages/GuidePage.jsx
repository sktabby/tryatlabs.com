import { Link } from "react-router-dom";
import { SITE, getToolBySlug } from "../app/site.config.js";
import { GUIDES } from "../app/guides.js";
import { SeoHead } from "../seo/SeoHead.jsx";
import { breadcrumbJsonLd } from "../seo/jsonld.js";

function Block({ b }) {
  if (b.h) return <h2>{b.h}</h2>;
  if (b.p) return <p>{b.p}</p>;
  if (b.note) return <p className="guide__note">{b.note}</p>;
  if (b.table)
    return (
      <div className="guide__tableWrap">
        <table>
          <thead>
            <tr>
              {b.table.head.map((c) => (
                <th key={c} scope="col">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  const List = b.ol ? "ol" : "ul";
  return (
    <List>
      {(b.ol || b.ul).map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
}

export default function GuidePage({ guide }) {
  const canonical = `${SITE.url}/${guide.slug}`;
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <article className="section guide">
      <SeoHead
        title={guide.title}
        description={guide.description}
        canonical={canonical}
        jsonLd={{
          breadcrumb: breadcrumbJsonLd([
            { name: "Home", url: `${SITE.url}/` },
            { name: "Guides", url: `${SITE.url}/guides` },
            { name: guide.title, url: canonical },
          ]),
          article: {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            mainEntityOfPage: canonical,
            author: { "@type": "Organization", name: SITE.brandName, url: "https://tryatlabs.com" },
          },
        }}
      />

      <div className="card guide__body">
        <Link className="muted" to="/guides">← All guides</Link>
        <h1>{guide.title}</h1>
        <p className="muted">By the TryAtLabs team · Updated {guide.updated}</p>
        {guide.blocks.map((b, i) => (
          <Block key={i} b={b} />
        ))}

        <h2>Tools used in this guide</h2>
        <div className="guide__tools">
          {guide.tools.map((slug) => (
            <Link key={slug} className="btn btn--primary" to={`/${slug}`}>
              {getToolBySlug(slug).title}
            </Link>
          ))}
        </div>

        <h2>More guides</h2>
        <ul>
          {others.map((g) => (
            <li key={g.slug}>
              <Link to={`/${g.slug}`}>{g.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .guide__body { max-width: 780px; margin: 0 auto; line-height: 1.75; }
        .guide__body h1 { margin: 12px 0 4px; line-height: 1.2; }
        .guide__body h2 { font-size: 20px; margin: 28px 0 8px; }
        .guide__body li { margin: 6px 0; }
        .guide__body ul a { text-decoration: underline; }
        .guide__tableWrap { overflow-x: auto; margin: 14px 0; }
        .guide__body table { width: 100%; border-collapse: collapse; font-size: 14px; }
        .guide__body th, .guide__body td { text-align: left; padding: 10px; border-bottom: 1px solid var(--border); }
        .guide__note { padding: 12px 14px; border: 1px solid var(--border); border-radius: 12px; font-weight: 700; }
        .guide__tools { display: flex; gap: 10px; flex-wrap: wrap; }
      `}</style>
    </article>
  );
}
