import React from "react";

/** Explanation, example and questions shown below each tool. */
export default function ToolGuide({ name, content }) {
  if (!content) return null;
  const { intro, steps, example, tips, faq } = content;
  return (
    <section className="contentCard toolGuide" aria-label={`About ${name}`}>
      <p>{intro}</p>

      <h2>How to use it</h2>
      <ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>

      <h2>Example</h2>
      <div className="toolGuideEx">
        <div>
          <strong>Before</strong>
          <pre>{example.before}</pre>
        </div>
        <div>
          <strong>After</strong>
          <pre>{example.after}</pre>
        </div>
      </div>
      <p>{example.note}</p>

      <h2>Good to know</h2>
      <ul>{tips.map((t) => <li key={t}>{t}</li>)}</ul>

      <h2>Questions</h2>
      {faq.map((f) => (
        <React.Fragment key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </React.Fragment>
      ))}

      <p className="toolGuidePrivacy">
        This tool runs in your browser. The text you enter is not uploaded to our servers.
      </p>

      <style>{`
        .toolGuide { margin-top: 18px; padding: 22px; line-height: 1.7; }
        .toolGuide h2 { font-size: 18px; margin: 24px 0 8px; }
        .toolGuide h3 { font-size: 15px; margin: 16px 0 4px; }
        .toolGuide p { margin: 0 0 8px; }
        .toolGuide ol, .toolGuide ul { margin: 0; padding-left: 20px; }
        .toolGuide li { margin: 6px 0; }
        .toolGuideEx { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 8px; }
        .toolGuide pre { margin: 6px 0 0; padding: 12px; border: 1px solid var(--border); border-radius: 12px; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 13px; }
        .toolGuidePrivacy { margin-top: 18px !important; font-weight: 700; }
      `}</style>
    </section>
  );
}
