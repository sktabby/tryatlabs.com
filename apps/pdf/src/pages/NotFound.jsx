import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";
import { SITE } from "../app/site.config.js";

export default function NotFound() {
  return (
    <div className="card">
      <SeoHead
        title="Page not found (404)"
        description="The page you’re looking for doesn’t exist or was moved."
        canonical={`${SITE.url}/404`}
        robots="noindex,follow"
      />
      <h1>404</h1>
      <p className="muted">Page not found.</p>
      <Link to="/" className="btn btn--primary">
        Go Home
      </Link>
    </div>
  );
}
