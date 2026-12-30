import "../styles/marketplace.css";

// One marketplace listing rendered as a mock-browser preview card. Links out to
// the live client subdomain.
export default function MarketCard({ site }) {
  const host = site.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <a
      className="market-card"
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${site.name}`}
    >
      <div className="market-card__preview" style={{ "--acc": site.accent }}>
        <div className="market-card__bar">
          <span />
          <span />
          <span />
          <div className="market-card__url">{host}</div>
        </div>
        <div className="market-card__shot">
          <span className="market-card__mono">{site.name}</span>
        </div>
      </div>
      <div className="market-card__body">
        <div className="market-card__row">
          <div className="market-card__name">{site.name}</div>
          <span className="market-card__tag">{site.category}</span>
        </div>
        <p className="market-card__desc">{site.description}</p>
        <span className="market-card__go">Visit site →</span>
      </div>
    </a>
  );
}
