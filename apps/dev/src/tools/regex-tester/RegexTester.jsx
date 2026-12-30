import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DEV_TOOLS } from "../../app/site.config.js";
import { Card, CopyButton, FieldLabel, Row, TextArea, Button } from "../shared/ui.jsx";
import "./RegexTester.css";

function InfoSection({ title, children }) {
  return (
    <section className="rxSection" aria-label={title}>
      <h2 className="rxH2">{title}</h2>
      <div className="rxP">{children}</div>
    </section>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rxFaqItem ${open ? "isOpen" : ""}`}>
      <button
        className="rxFaqQ"
        onClick={() => setOpen((v) => !v)}
        type="button"
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className="rxFaqIcon" aria-hidden="true">
          {open ? "–" : "+"}
        </span>
      </button>
      <div className="rxFaqA" style={{ display: open ? "block" : "none" }}>
        {a}
      </div>
    </div>
  );
}

export default function RegexTester() {
  const tool = DEV_TOOLS.find((t) => t.slug === "regex-tester");

  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [err, setErr] = useState("");

  const [flags, setFlags] = useState({ i: false, m: false, s: false });

  const canRun = !!pattern && !!text;
  const canClear = useMemo(() => !!pattern.trim() || !!text.trim() || !!result.trim() || !!err, [pattern, text, result, err]);

  const test = () => {
    setErr("");
    try {
      const extra = Object.keys(flags).filter((f) => flags[f]).join("");
      const matches = [...text.matchAll(new RegExp(pattern, `g${extra}`))];
      if (!matches.length) {
        setResult("No matches");
        return;
      }
      const lines = matches.map((m, n) => {
        const groups = m.slice(1).map((g, k) => `   group ${k + 1}: ${g === undefined ? "(not matched)" : g}`);
        return [`${n + 1}. ${m[0] || "(empty match)"}   [position ${m.index}]`, ...groups].join("\n");
      });
      setResult([`${matches.length} ${matches.length === 1 ? "match" : "matches"}`, ...lines].join("\n"));
    } catch (e) {
      setErr(e.message);
      setResult("");
    }
  };

  const faq = [
    { q: "Does this support flags like i, m, s?", a: "Yes. Tick i to ignore upper and lower case, m to make ^ and $ work on every line, and s to let a dot match line breaks. The g flag is always on, so every match is listed." },
    { q: "Why am I getting an invalid regex error?", a: "Usually it’s an unescaped character, an unfinished group, or a broken character class. Fix the pattern and try again." },
    { q: "What does “No matches” mean?", a: "It means your regex ran correctly, but nothing in the test text matched it." },
    { q: "Is my text uploaded anywhere?", a: "No. Everything runs locally in your browser. Nothing is sent to a server." },
    { q: "Can this show match groups?", a: "Yes. Each match is listed with its position, and any capture groups appear under it." },
    { q: "Why do I see repeated matches?", a: "That’s normal when your regex matches multiple parts of the text. The output lists them in order." },
    { q: "Does it support multiline text?", a: "Yes. You can paste multiline text in the box and regex will run on the full content." },
    { q: "Is this tool safe for sensitive data?", a: "It runs in your browser, so it’s safer than server tools — but still avoid pasting secrets into any browser tool if you don’t trust the environment." },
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
        <Row className="rxTabs">
          <Button onClick={test} disabled={!canRun}>
            Test Regex
          </Button>

          {[["i", "ignore case"], ["m", "multiline"], ["s", "dot matches newline"]].map(([f, label]) => (
            <label key={f} className="toolOpt">
              <input
                type="checkbox"
                checked={flags[f]}
                onChange={(e) => setFlags((v) => ({ ...v, [f]: e.target.checked }))}
              />
              {f} <span>({label})</span>
            </label>
          ))}

          <div className="rxTabsSpacer" />

          <CopyButton text={result} />

          <Button
            variant="soft"
            onClick={() => {
              setPattern("");
              setText("");
              setResult("");
              setErr("");
            }}
            disabled={!canClear}
          >
            Clear
          </Button>
        </Row>

        {/* WORKSPACE */}
        <div className="rxWorkspace">
          <div className="rxCol">
            <FieldLabel hint="Regex pattern (JavaScript)">Pattern</FieldLabel>

            <div className="rxBox rxBoxTight">
              <TextArea
                value={pattern}
                onChange={setPattern}
                placeholder={"e.g. (\\w+)@(\\w+)\\.com"}
                rows={3}
              />
            </div>

            <div className="rxGap" />

            <FieldLabel hint="Paste the text you want to test">Test Text</FieldLabel>

            <div className="rxBox rxBoxFill">
              <TextArea value={text} onChange={setText} placeholder="Paste text here…" rows={10} />
            </div>

            {err ? <div className="rxError">{err}</div> : null}
          </div>

          <div className="rxCol">
            <FieldLabel hint="Matches, positions and groups">Result</FieldLabel>

            <div className="rxBox rxBoxFill">
              <TextArea value={result} onChange={() => {}} placeholder="Matches…" rows={12} />
            </div>
          </div>
        </div>

        {/* HOW TO USE */}
        <InfoSection title="How to use">
          <ol className="rxSteps">
            <li>Type your <b>Regex Pattern</b>.</li>
            <li>Tick any flags you need, such as <b>i</b> to ignore case.</li>
            <li>Paste your <b>Test Text</b>.</li>
            <li>Click <b>Test Regex</b> to see matches.</li>
            <li>Use <b>Copy</b> to copy the result, or <b>Clear</b> to reset.</li>
          </ol>
        </InfoSection>

        {/* SAME CONTENT SECTIONS */}
        <div className="rxLong">
          <InfoSection title="Overview">
            A regex tester helps you quickly check whether a pattern matches the text you expect.
            It’s especially useful while validating inputs, parsing logs, and building reliable search rules.
          </InfoSection>

          <InfoSection title="Use Cases">
            <ul className="rxList">
              <li><b>Validation:</b> emails, phone numbers, IDs, usernames.</li>
              <li><b>Text cleanup:</b> find repeated spaces, special characters, unwanted words.</li>
              <li><b>Log parsing:</b> extract consistent fields from messy strings.</li>
              <li><b>Search rules:</b> build strong matching for filters and scanners.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Benefits">
            <ul className="rxList">
              <li><b>Fast testing:</b> adjust a pattern and re-check instantly.</li>
              <li><b>Private:</b> runs locally in the browser (no server calls).</li>
              <li><b>Clear output:</b> shows each match, its position and its groups.</li>
              <li><b>Clean UX:</b> copy stays where you expect.</li>
            </ul>
          </InfoSection>

          <InfoSection title="How It Works">
            This tool builds a JavaScript <b>RegExp</b> using your pattern and runs it globally across the test text.
            If matches exist, it lists them in order. If not, it shows <b>No matches</b>.
          </InfoSection>

          <InfoSection title="Limitations">
            It uses JavaScript rules, so a pattern written for PHP, Python or Java may need small changes. A badly nested
            pattern such as (a+)+$ can freeze the page on long text.
            If your pattern is invalid, you’ll see the browser’s regex error message.
          </InfoSection>

          <InfoSection title="Privacy Note">
            Your regex and text stay in your browser. Nothing is uploaded or stored by this tool.
          </InfoSection>

          <InfoSection title="Practical implementation notes">
            <ul className="rxList">
              <li>Type a single backslash here, as in <b>\d</b>. Double it only inside a string in code.</li>
              <li>Use <b>^</b> and <b>$</b> for the start and end of the text, or of each line with the <b>m</b> flag.</li>
              <li>Leave out the slashes around the pattern: type <b>abc</b>, not <b>/abc/</b>.</li>
            </ul>
          </InfoSection>

          <section className="rxSection" aria-label="Frequently asked questions">
            <h2 className="rxH2">FAQ</h2>
            <div className="rxFaq">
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