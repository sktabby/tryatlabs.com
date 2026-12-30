// Indexable, crawlable content rendered below each tool.
// Pre-rendering snapshots this into the static HTML so the page ranks even
// before any JavaScript runs. Headings are h2/h3 (the page already has one h1).

export default function ToolSeoContent({ title, content }) {
  if (!content) return null;
  const { intro, steps = [], faq = [] } = content;

  return (
    <section className="seoContent card" aria-label={`About ${title}`}>
      {intro ? <p className="seoContent__intro">{intro}</p> : null}

      {steps.length > 0 && (
        <>
          <h2 className="seoContent__h2">How to {title.toLowerCase()}</h2>
          <ol className="seoContent__steps">
            {steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </>
      )}

      {faq.length > 0 && (
        <>
          <h2 className="seoContent__h2">Frequently asked questions</h2>
          <div className="seoContent__faq">
            {faq.map((f, i) => (
              <div className="seoContent__faqItem" key={i}>
                <h3 className="seoContent__q">{f.q}</h3>
                <p className="seoContent__a">{f.a}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="seoContent__privacy muted">
        🔒 100% private: this tool runs entirely in your browser. Your files are never
        uploaded — they never leave your device.
      </p>

      <style>{`
        .seoContent { margin-top: 14px; }
        .seoContent__intro {
          margin-top: 0;
          font-size: 15px;
          line-height: 1.7;
          color: var(--text);
        }
        .seoContent__h2 {
          font-size: 19px;
          font-weight: 900;
          margin: 22px 0 10px;
          letter-spacing: -0.01em;
        }
        .seoContent__steps {
          margin: 0;
          padding-left: 20px;
          line-height: 1.7;
        }
        .seoContent__steps li { margin: 4px 0; }
        .seoContent__faqItem { padding: 12px 0; border-top: 1px solid var(--border); }
        .seoContent__faqItem:first-child { border-top: 0; }
        .seoContent__q {
          font-size: 15px;
          font-weight: 900;
          margin: 0 0 6px;
        }
        .seoContent__a {
          margin: 0;
          font-size: 14px;
          line-height: 1.65;
          color: var(--muted);
        }
        .seoContent__privacy {
          margin-top: 18px;
          font-size: 13px;
          font-weight: 700;
        }
      `}</style>
    </section>
  );
}
