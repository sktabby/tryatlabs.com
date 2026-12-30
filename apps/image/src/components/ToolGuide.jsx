/** Explanation and questions shown below each tool. */
export default function ToolGuide({ name, content }) {
  const { intro, steps, table, tips, faq } = content;
  return (
    <section className="card card--glass guide" aria-label={`About ${name}`}>
      <p>{intro}</p>
      <h2>How to use it</h2>
      <ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>
      {table ? (
        <>
          <h2>{table.title}</h2>
          <div className="guide__scroll">
            <table>
              <thead><tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
      <h2>Good to know</h2>
      <ul>{tips.map((t) => <li key={t}>{t}</li>)}</ul>
      <h2>Questions</h2>
      {faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </section>
  );
}
