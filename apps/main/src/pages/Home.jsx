import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";
import { BRAND } from "../app/constants/brand.js";
import { URLS, LEARN_URL } from "../app/constants/urls.js";
import { MARKETPLACE } from "../app/constants/marketplace.js";
import { organizationJsonLd } from "../seo/JsonLd/organization.js";
import { websiteJsonLd } from "../seo/JsonLd/website.js";
import MarketCard from "../components/MarketCard.jsx";
import "../styles/home.css";
import "../styles/home-sections.css";

const HOME_FAQ = [
  {
    q: "Is TryAtLabs free to use?",
    a: "Yes. The tools and the Learning Universe are free to use with no sign-up required, so you can get started instantly.",
  },
  {
    q: "Do you upload my files?",
    a: "No. The PDF and text tools run entirely in your browser, so your files are processed on your device and never leave it.",
  },
  {
    q: "Do I need to create an account or install anything?",
    a: "No account and no installs. Everything works directly in your web browser on desktop and mobile.",
  },
  {
    q: "What is the TryAtLabs Learning Universe?",
    a: "A free, gamified way to learn to code and master AI — you explore knowledge as a universe of galaxies and planets, earning XP as you go. It lives at learn.tryatlabs.com.",
  },
  {
    q: "What is the marketplace?",
    a: "A showcase of live websites and online stores we design and build for businesses — each hosted on its own TryAtLabs subdomain.",
  },
];

const SERVICES = [
  { badge: "PDF", title: "PDF Tools", href: URLS.pdf, desc: "Merge, split, compress, reorder and manage PDF files directly in your browser." },
  { badge: "IMG", title: "Image Tools", href: URLS.image, desc: "Get photos under a size limit, resize, crop and convert them on your device." },
  { badge: "TXT", title: "Text Tools", href: URLS.text, desc: "Format, clean, analyze and transform text for writing and productivity." },
  { badge: "DEV", title: "Developer Tools", href: URLS.dev, desc: "Generate, encode, decode and inspect data quickly with handy utilities." },
  { badge: "CALC", title: "Money Calculators", href: URLS.calc, desc: "EMI, SIP, FD, PPF, GST, discounts, percentages and age, with the working shown." },
];

export default function Home() {
  const canonical = `${BRAND.baseUrl}/`;
  const featured = MARKETPLACE.slice(0, 3);

  const jsonLd = [
    organizationJsonLd(),
    websiteJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <SeoHead
        title="TryAtLabs — Free Online Tools, Learning & Live Sites"
        description="TryAtLabs is a privacy-first platform: fast browser-based PDF & text tools, a free gamified Learning Universe, and a marketplace of live sites we build."
        canonical={canonical}
        jsonLd={jsonLd}
      />

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="container">
          <div className="heroTop">
            <div className="pill">One platform · Tools · Learning · Live sites</div>
            <h1 className="hero__title">
              Everything you need to <span>create, learn &amp; launch</span> — free.
            </h1>
            <p className="heroLead">
              Fast, privacy-first online tools, a gamified Learning Universe, and a
              marketplace of real websites we build — all in one place at {BRAND.name}.
            </p>
            <div className="heroCta">
              <Link to={URLS.tools} className="btn btn--primary">
                Explore Tools
              </Link>
              <a href={LEARN_URL} className="btn btn--ghost">
                🪐 Enter the Learning Universe
              </a>
            </div>
          </div>

          {/* Quick-access pillars */}
          <div className="pillars">
            <Link to={URLS.tools} className="pillar">
              <span className="pillar__ic">🧰</span>
              <div className="pillar__body">
                <div className="pillar__title">Free Online Tools</div>
                <p>PDF, image, text &amp; developer tools, plus money calculators.</p>
              </div>
              <span className="pillar__go">Open →</span>
            </Link>

            <a href={LEARN_URL} className="pillar pillar--learn">
              <span className="pillar__ic">🪐</span>
              <div className="pillar__body">
                <div className="pillar__title">Learning Universe</div>
                <p>Learn to code &amp; master AI by exploring knowledge as space.</p>
              </div>
              <span className="pillar__go">Enter →</span>
            </a>

            <Link to={URLS.marketplace} className="pillar pillar--market">
              <span className="pillar__ic">🛍️</span>
              <div className="pillar__body">
                <div className="pillar__title">Marketplace</div>
                <p>Explore real, live websites we design &amp; build for clients.</p>
              </div>
              <span className="pillar__go">Browse →</span>
            </Link>
          </div>
        </div>

        {/* Trust strip */}
        <div className="container" style={{ marginTop: 40 }}>
          <div className="trust-strip">
            <div className="trust-strip__track">
              <span>Free to use everyday tools</span>
              <span>PDF &amp; Text utilities</span>
              <span>Your data stays local</span>
              <span>Learn to code, free</span>
              <span>Free to use everyday tools</span>
              <span>PDF &amp; Text utilities</span>
              <span>Your data stays local</span>
              <span>Learn to code, free</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES / TOOLS ===== */}
      <section id="services" className="container section">
        <h2 className="section__title">Free tools we offer</h2>
        <div className="hero__cards">
          {SERVICES.map((s) => (
            <div className="card serviceCard" key={s.badge}>
              <div className="serviceCard__head">
                <span className="serviceCard__badge">{s.badge}</span>
                <div className="card__title">{s.title}</div>
              </div>
              <div className="muted" data-mobile="hide">
                {s.desc}
              </div>
              <div style={{ marginTop: 14 }}>
                <a className="btn btn--ghost" href={s.href}>
                  Open
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== MARKETPLACE PREVIEW ===== */}
      <section className="container section">
        <div className="sectionHead">
          <h2 className="section__title">From our marketplace</h2>
          <Link to={URLS.marketplace} className="btn btn--ghost">
            View all →
          </Link>
        </div>
        <div className="market-grid">
          {featured.map((site) => (
            <MarketCard key={site.slug} site={site} />
          ))}
        </div>
      </section>

      {/* ===== LEARN CALLOUT ===== */}
      <section className="container section">
        <div className="learnCta">
          <div className="learnCta__stars" />
          <div className="learnCta__body">
            <div className="pill">🪐 New · Free &amp; interactive</div>
            <h2>TryAtLabs Learning Universe</h2>
            <p>
              Explore knowledge as a universe — Python, machine learning and more, as a
              gamified space adventure. Earn XP, beat boss challenges and unlock new
              galaxies, right in your browser.
            </p>
            <a href={LEARN_URL} className="btn btn--primary">
              Enter the Universe →
            </a>
          </div>
        </div>
      </section>

      {/* ===== WHY ===== */}
      <section className="container section">
        <h2 className="section__title">Why TryAtLabs</h2>
        <div className="why-grid">
          <div className="panel">
            <h3>Performance-driven</h3>
            <p>Every tool is engineered for fast load times and consistent performance, even on slower networks and low-end devices.</p>
          </div>
          <div className="panel">
            <h3>Privacy-first by default</h3>
            <p>Most tools run entirely in your browser, so your files and data are never uploaded or stored on our servers.</p>
          </div>
          <div className="panel">
            <h3>Clean, focused experience</h3>
            <p>A distraction-free interface designed to help you complete tasks quickly, without unnecessary complexity.</p>
          </div>
          <div className="panel">
            <h3>Always evolving</h3>
            <p>We actively expand tools, learning content and client sites based on real-world usage and feedback.</p>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="container section">
        <h2 className="section__title">How it works</h2>
        <div className="steps">
          <div className="step">
            <span className="step__num">01</span>
            <p>Pick a tool, a lesson, or a live site</p>
          </div>
          <div className="step">
            <span className="step__num">02</span>
            <p>Use it instantly in your browser</p>
          </div>
          <div className="step">
            <span className="step__num">03</span>
            <p>Get results — no account required</p>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="container section">
        <h2 className="section__title">Frequently asked questions</h2>
        <div className="faqList" style={{ marginTop: 16 }}>
          {HOME_FAQ.map((f, i) => (
            <div key={i} className="card" style={{ marginBottom: 12, textAlign: "left" }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 16 }}>{f.q}</h3>
              <p className="muted" style={{ margin: 0, lineHeight: 1.65 }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
