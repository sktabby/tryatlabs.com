import { Link } from "react-router-dom";
import { CALCULATORS } from "../app/calculators.js";
import { SITE } from "../app/site.config.js";
import SeoHead from "../seo/SeoHead.jsx";

const GROUPS = [...new Set(CALCULATORS.map((c) => c.group))];

export default function Home() {
  return (
    <div className="page">
      <SeoHead
        title="Free Money Calculators — EMI, SIP, FD, PPF, GST | TryAtLabs"
        description="Simple calculators for loans, savings, GST, discounts, percentages and age. See the formula and an example on every page. No sign-up."
        jsonLd={{ "@context": "https://schema.org", "@type": "WebSite", name: `${SITE.name} ${SITE.product}`, url: SITE.url }}
      />
      <h1>Work out the real cost before you decide</h1>
      <p className="lead">Loans, savings, GST and everyday sums. Your figures stay in your browser, and nobody will call you about a loan.</p>

      {GROUPS.map((g) => (
        <section key={g}>
          <h2>{g}</h2>
          <ul className="cards">
            {CALCULATORS.filter((c) => c.group === g).map((c) => (
              <li key={c.slug}><Link to={`/${c.slug}`}><b>{c.name}</b><span>{c.short}</span></Link></li>
            ))}
          </ul>
        </section>
      ))}

      <section className="guide">
        <h2>Which calculator should I use?</h2>
        <ul>
          <li><b>Taking a loan:</b> start with <Link to="/loan-eligibility-calculator">Loan Eligibility</Link> to see what is comfortable, then use the <Link to="/emi-calculator">EMI Calculator</Link> to see the total interest.</li>
          <li><b>Saving every month:</b> compare an <Link to="/rd-calculator">RD</Link>, which has a fixed rate, with a <Link to="/sip-calculator">SIP</Link>, which can rise or fall.</li>
          <li><b>One amount to put away:</b> use <Link to="/fd-calculator">FD</Link> for a fixed rate or <Link to="/lumpsum-calculator">Lumpsum</Link> for an expected return.</li>
          <li><b>Making a bill:</b> use the <Link to="/gst-calculator">GST Calculator</Link>.</li>
        </ul>
        <h2>Can I trust the results?</h2>
        <p>Every page shows its formula and a worked example, so you can check it yourself. Results do not include fees, tax or changes in rates unless the page says so. Read <Link to="/about">how the calculators work</Link>.</p>
      </section>
    </div>
  );
}
