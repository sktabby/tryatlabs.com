import { money } from "../app/format.js";

export default function Field({ field: f, value, onChange, currency }) {
  const id = `f-${f.key}`;

  if (f.kind === "select") {
    return (
      <div className="field">
        <label htmlFor={id}>{f.label}</label>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {f.options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
        </select>
      </div>
    );
  }

  if (f.kind === "date") {
    return (
      <div className="field">
        <label htmlFor={id}>{f.label}</label>
        <input id={id} type="date" value={value} min="1900-01-01" max="2100-12-31" onChange={(e) => onChange(e.target.value)} />
      </div>
    );
  }

  // Money sliders use a smaller, more useful range than the box accepts.
  const slide = f.slide ?? (typeof f.step === "number" && (f.kind === "percent" || f.unit) ? [f.min, f.max, f.step] : null);
  const n = Number(value);
  const hint = f.kind === "money" && value !== "" && Number.isFinite(n) ? money(n, currency, 2) : f.kind === "percent" ? "%" : f.unit;

  return (
    <div className="field">
      <label htmlFor={id}>{f.label}</label>
      <div className="field__row">
        <input id={id} type="number" inputMode="decimal" step="any" value={value} onChange={(e) => onChange(e.target.value)} />
        {hint ? <span className="hint">{hint}</span> : null}
      </div>
      {slide ? (
        <input type="range" aria-label={`${f.label} slider`} min={slide[0]} max={slide[1]} step={slide[2]} value={Number.isFinite(n) ? n : slide[0]} onChange={(e) => onChange(e.target.value)} />
      ) : null}
    </div>
  );
}
