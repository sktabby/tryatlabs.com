import React from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";

export default function NotFound() {
  return (
    <div className="container pagePad">
      <SeoHead title="Page not found • TryAtLabs Text Tools" noindex />
      <div className="contentCard">
        <h1 className="sectionTitle">404 — Page not found</h1>
        <p className="sectionSub">That link doesn’t exist here.</p>
        <Link to="/" className="btn btnPrimary">Back to Home</Link>
      </div>
    </div>
  );
}
