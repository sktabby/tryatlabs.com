import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CALCULATORS, defaults, readInputs } from "../app/calculators.js";
import { money, show } from "../app/format.js";
import { SITE } from "../app/site.config.js";
import Field from "../components/Field.jsx";
import SeoHead from "../seo/SeoHead.jsx";

function NotFound() {
  return (
    <section className="page">
      <SeoHead title="Page not found — TryAtLabs Calculators" description="This page does not exist." noindex />
      <h1>Page not found</h1>
      <p>Check the address, or <Link to="/">choose a calculator</Link>.</p>
    </section>
  );
}

export default function CalculatorPage({ currency }) {
  const { slug } = useParams();
  const calc = CALCULATORS.find((c) => c.slug === slug);
  // The key gives each calculator its own fresh form.
  return calc ? <Calculator key={slug} calc={calc} currency={calc.inr ? "INR" : currency} /> : <NotFound />;
}

function Calculator({ calc, currency }) {
  const [raw, setRaw] = useState(() => defaults(calc));
  const input = readInputs(calc, raw);
  const result = input.error ? input : calc.compute(input.values);

  // The guide's example always uses the opening values, whatever is in the form.
  const sample = calc.exampleInput ?? readInputs(calc, defaults(calc)).values;
  const sampleResult = calc.compute(sample);
  const m = (v) => money(v, currency, sampleResult.exact ? 2 : 0);

  const related = CALCULATORS.filter((c) => c.slug !== calc.slug).sort((a, b) => (b.group === calc.group) - (a.group === calc.group)).slice(0, 4);

  return (
    <article className="page">
      <SeoHead
        title={`${calc.seoTitle} | ${SITE.name}`}
        description={calc.seoDescription}
        path={`/${calc.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: calc.name,
          description: calc.seoDescription,
          url: `${SITE.url}/${calc.slug}`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }}
      />

      <p className="crumb"><Link to="/">All calculators</Link></p>
      <h1>{calc.name}</h1>
      <p className="lead">{calc.short}</p>

      <div className="calc">
        <form className="calc__in" onSubmit={(e) => e.preventDefault()}>
          {calc.fields.map((f) =>
            f.when && !f.when(raw) ? null : (
              <Field key={f.key} field={f} value={raw[f.key]} currency={currency} onChange={(v) => setRaw((r) => ({ ...r, [f.key]: v }))} />
            )
          )}
          <button type="button" className="reset" onClick={() => setRaw(defaults(calc))}>Reset</button>
        </form>

        <section className="calc__out" aria-live="polite" aria-label="Result">
          {result.error ? (
            <p className="problem">{result.error}</p>
          ) : (
            <>
              <p className="answer">
                <span>{result.main.label}</span>
                <strong>{show(result.main, currency, result.exact)}</strong>
              </p>
              <dl>
                {result.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{show(r, currency, result.exact)}</dd>
                  </div>
                ))}
              </dl>
              {result.note ? <p>{result.note}</p> : null}
            </>
          )}
        </section>
      </div>

      {result.table ? (
        <details className="years">
          <summary>{result.table.title}</summary>
          <div className="scroll">
            <table>
              <thead><tr>{result.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {result.table.rows.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? c : money(c, currency)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ) : null}

      <section className="guide">
        <p>{calc.intro}</p>
        <h2>Example</h2>
        <p>{calc.example(m, sampleResult)}</p>
        <h2>How it is worked out</h2>
        <p className="formula">{calc.formula}</p>
        <h2>Good to know</h2>
        <ul>{calc.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        <h2>Questions</h2>
        {calc.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <nav aria-label="Related calculators">
        <h2>Try next</h2>
        <ul className="cards">
          {related.map((c) => <li key={c.slug}><Link to={`/${c.slug}`}><b>{c.name}</b><span>{c.short}</span></Link></li>)}
        </ul>
      </nav>
    </article>
  );
}
