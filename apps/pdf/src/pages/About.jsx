// src/pages/About.jsx
import { SeoHead } from "../seo/SeoHead.jsx";
import { SITE } from "../app/site.config.js";

export default function About() {
  return (
    <>
      <SeoHead
        title="About — Free, Private, In-Browser PDF Tools"
        description="Learn about TryAtLabs PDF: free, privacy-first PDF tools that run fully in your browser. No uploads — your files never leave your device."
        canonical={`${SITE.url}/about`}
      />

      <section className="section">
        <div className="section__head">
          <h1>About TryAtLabs PDF</h1>
          <p className="muted">
            Simple, fast, and privacy-first PDF tools — built for everyone.
          </p>
        </div>

        <div className="card">
          <p>
            <b>TryAtLabs PDF</b> is a collection of modern PDF tools that run
            completely in your browser. Your files never leave your device.
          </p>

          <p>
            We focus on <b>speed</b>, <b>clean UI</b>, and <b>privacy</b>.
            Your documents are not uploaded. We use Google Analytics to count visits
            and may show ads to keep the tools free; neither receives your files. See our{" "}
            <a href="https://tryatlabs.com/privacy">privacy policy</a>.
          </p>

          <p>
            Whether you want to merge, split, compress, rotate, or watermark
            PDFs — our tools are designed to be simple and reliable on both
            desktop and mobile.
          </p>

          <p className="muted" style={{ marginTop: 16 }}>
            Built by TryAtLabs · Crafted for performance · Designed for trust
          </p>
        </div>
      </section>
    </>
  );
}
