import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DEV_TOOLS } from "../../app/site.config.js";
import { Card, CopyButton, FieldLabel, Row, Input, Button } from "../shared/ui.jsx";
import "./RandomStringGenerator.css";

function InfoSection({ title, children }) {
  return (
    <section className="rsgSection" aria-label={title}>
      <h2 className="rsgH2">{title}</h2>
      <div className="rsgP">{children}</div>
    </section>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rsgFaqItem ${open ? "isOpen" : ""}`}>
      <button
        className="rsgFaqQ"
        onClick={() => setOpen((v) => !v)}
        type="button"
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className="rsgFaqIcon" aria-hidden="true">
          {open ? "–" : "+"}
        </span>
      </button>
      <div className="rsgFaqA" style={{ display: open ? "block" : "none" }}>
        {a}
      </div>
    </div>
  );
}

const SETS = {
  lower: ["a–z", "abcdefghijklmnopqrstuvwxyz"],
  upper: ["A–Z", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
  digits: ["0–9", "0123456789"],
  symbols: ["Symbols", "!@#$%^&*()-_=+[]{}?"],
};

// Rejection sampling: a plain "byte % length" would favour the first characters.
function randomString(length, chars) {
  const limit = 256 - (256 % chars.length);
  let out = "";
  while (out.length < length) {
    for (const b of crypto.getRandomValues(new Uint8Array(length * 2))) {
      if (b < limit && out.length < length) out += chars[b % chars.length];
    }
  }
  return out;
}

export default function RandomStringGenerator() {
  const tool = DEV_TOOLS.find((t) => t.slug === "random-string-generator");
  const [value, setValue] = useState("");

  const [length, setLength] = useState("32");
  const [use, setUse] = useState({ lower: true, upper: true, digits: true, symbols: false });
  const chars = Object.keys(SETS).filter((k) => use[k]).map((k) => SETS[k][1]).join("");

  const generate = () => {
    const n = Math.max(4, Math.min(256, Math.floor(Number(length)) || 32));
    setLength(String(n));
    setValue(randomString(n, chars));
  };

  const output = useMemo(() => value, [value]);
  const canClear = useMemo(() => !!value.trim(), [value]);

  const faq = [
    { q: "Is this cryptographically secure?", a: "It uses the browser’s crypto.getRandomValues(), which is designed for cryptographically strong randomness." },
    { q: "What characters are used?", a: "You choose: lowercase letters, uppercase letters, digits and symbols. Every selected character is equally likely." },
    { q: "Can I use it as a password?", a: "Yes. Use at least 16 characters with letters and digits, and save it in a password manager." },
    { q: "Is this the same as UUID?", a: "Not exactly. UUID v4 has a standardized format with specific bits. This tool generates a plain random string with the length and characters you choose." },
    { q: "Is it safe for API keys?", a: "It’s strong randomness, but real API keys usually have rotation, storage, and scope rules. Use this for dev/testing or as a component." },
    { q: "Does it store my generated value?", a: "No. It stays in your browser memory only and is not uploaded anywhere." },
    { q: "How long can the string be?", a: "From 4 to 256 characters. 32 is a good length for tokens." },
    { q: "Does it work offline?", a: "Yes—after the page loads once, it typically works offline since everything runs locally." },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

      <Card
        title={tool.title}
      
        right={
          <Link className="btnGhost" to="/">
            ← All Tools
          </Link>
        }
      >
        {/* TOP BAR */}
        <Row className="rsgTabs">
          <Button onClick={generate} disabled={!chars}>Generate</Button>

          <label className="toolOpt">
            Length
            <input
              className="toolNum"
              type="number"
              min="4"
              max="256"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
          </label>
          {Object.keys(SETS).map((k) => (
            <label key={k} className="toolOpt">
              <input
                type="checkbox"
                checked={use[k]}
                onChange={(e) => setUse((v) => ({ ...v, [k]: e.target.checked }))}
              />
              {SETS[k][0]}
            </label>
          ))}

          <div className="rsgTabsSpacer" />

          <CopyButton text={output} />

          <Button variant="soft" onClick={() => setValue("")} disabled={!canClear}>
            Clear
          </Button>
        </Row>

        {/* WORKSPACE */}
        <div className="rsgWorkspace">
          <div className="rsgCol">
           
            <div className="rsgBox rsgBoxFill">
              <div className="rsgPad">
                <Input value={value} onChange={() => {}} placeholder="Click Generate…" />
              </div>
            </div>
          </div>
        </div>

        {/* HOW TO USE */}
        <InfoSection title="How to use">
          <ol className="rsgSteps">
            <li>Set the length and tick the kinds of characters you want.</li>
            <li>Click <b>Generate</b> to create a new random string.</li>
            <li>Use <b>Copy</b> to copy it instantly.</li>
            <li>Use <b>Clear</b> to reset the field.</li>
          </ol>
        </InfoSection>

        {/* CONTENT SECTIONS */}
        <div className="rsgLong">
          <InfoSection title="Overview">
            This tool generates a cryptographically strong random value using your browser’s secure random generator.
            Choose the length and characters, then paste the result into code, configs or test data.
          </InfoSection>

          <InfoSection title="Use Cases">
            <ul className="rsgList">
              <li><b>Dev testing:</b> generate quick tokens for demos and QA.</li>
              <li><b>Session identifiers:</b> temporary IDs for local apps and prototypes.</li>
              <li><b>Sample secrets:</b> placeholder keys for configs (non-production).</li>
              <li><b>Data seeding:</b> unique-ish values for fixtures and mocks.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Benefits">
            <ul className="rsgList">
              <li><b>Strong randomness:</b> uses <b>crypto.getRandomValues()</b>.</li>
              <li><b>Instant:</b> generate + copy with one click.</li>
              <li><b>Private:</b> runs locally in your browser (no server calls).</li>
              <li><b>Clean UX:</b> consistent tool styling across your suite.</li>
            </ul>
          </InfoSection>

          <InfoSection title="How It Works">
            The browser supplies secure random bytes. Each byte picks one character from your selected set, and bytes that would make some characters more likely than others are thrown away.
          </InfoSection>

          <InfoSection title="Limitations">
            Strings can be 4 to 256 characters long. Very short strings are easy to guess, whatever characters they use.
          </InfoSection>

          <InfoSection title="Privacy Note">
            Your generated value stays in your browser memory only and is not uploaded anywhere by this tool.
          </InfoSection>

          <InfoSection title="Practical implementation notes">
            <ul className="rsgList">
              <li>For production secrets, also consider <b>rotation</b> and secure storage.</li>
              <li>Turn off symbols if the string goes into a URL, a shell command or a config file.</li>
              <li>32 letters and digits give about 190 bits of randomness, which is plenty for a token.</li>
            </ul>
          </InfoSection>

          <section className="rsgSection" aria-label="Frequently asked questions">
            <h2 className="rsgH2">FAQ</h2>
            <div className="rsgFaq">
              {faq.map((x) => (
                <FAQItem key={x.q} q={x.q} a={x.a} />
              ))}
            </div>
          </section>
        </div>
      </Card>
    </>
  );
}