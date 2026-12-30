import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";

export default function NotFound() {
  return (
    <div className="container">
      <SeoHead title="Page not found — TryAtLabs Image Tools" description="This page does not exist." path="/404" noindex />
      <div className="card card--glass guide">
        <h1 className="h1">Page not found</h1>
        <p>Check the address, or choose a tool from the home page.</p>
        <Link to="/" className="btn btn--primary">Go to Image Tools</Link>
      </div>
    </div>
  );
}
