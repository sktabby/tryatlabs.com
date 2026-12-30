import { SeoHead } from "../seo/SeoHead.jsx";
import { BRAND } from "../app/constants/brand.js";
import "../styles/prose.css";

export default function Contact() {
  const canonical = `${BRAND.baseUrl}/contact`;

  return (
    <>
      <SeoHead
        title="Contact"
        description="Contact TryAtLabs to report a problem, suggest a tool, ask for a website quote or propose a partnership. See what to include for a faster answer."
        canonical={canonical}
      />

      <section className="section">
        <style>{`
          .contactWrap{
            max-width: 720px;
            margin: 0 auto;
            padding: 56px 0;
            text-align: center;
          }

          .contactTitle{
            margin: 0 0 12px;
            font-size: clamp(28px, 4vw, 44px);
            line-height: 1.05;
            letter-spacing: -0.03em;
            font-weight: 1000;
          }

          .contactDesc{
            margin: 0 auto 22px;
            max-width: 60ch;
            line-height: 1.6;
          }

          .emailCard{
            display: inline-flex;
            align-items: center;
            gap: 12px;
            padding: 14px 18px;
            border-radius: 18px;
            border: 1px solid var(--labs-border);
            background: rgba(255,255,255,.045);
            box-shadow: var(--labs-soft);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            font-weight: 900;
            letter-spacing: -0.01em;
          }

          .emailCard svg{
            width: 18px;
            height: 18px;
            stroke: rgba(255,255,255,.86);
            stroke-width: 1.8;
            fill: none;
          }

          .hint{
            margin-top: 14px;
            font-size: 13px;
            color: var(--labs-muted);
          }
        `}</style>

        <div className="container contactWrap">
          <div className="pill" style={{ margin: "0 auto 14px", width: "fit-content" }}>
            Get in touch
          </div>

          <h1 className="contactTitle">
            Contact <span style={{ color: "var(--brand)" }}>TryAtLabs</span>
          </h1>

          <p className="muted contactDesc">
            Report a problem, suggest a tool, ask for a website or propose a partnership. Email reaches us directly.
          </p>

          <a
            href="mailto:tryatlabs@gmail.com"
            className="emailCard"
            aria-label="Email TryAtLabs"
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 6h16v12H4z" />
              <path d="M4 7l8 6 8-6" />
            </svg>
            tryatlabs@gmail.com
          </a>

          <div className="hint">
            We usually reply within 24–48 hours.
          </div>
        </div>

        <div className="container prose">
          <h2>Something is not working</h2>
          <p>
            Tell us which tool you used, your device and browser, and what happened compared with what you
            expected. A screenshot of any error message helps a lot. Please do not send private documents. If
            the problem only happens with one file, describe it instead, for example “a 40-page scan, about 12 MB”.
          </p>

          <h2>Suggest a tool or lesson</h2>
          <p>
            Describe the task you are trying to finish rather than only the feature. “I need to put four photos
            on one page for a form” tells us more than “add a photo tool”.
          </p>

          <h2>Ask for a website</h2>
          <p>
            Send your business name, what you sell, the pages you think you need, and your deadline if you have
            one. The <a href="/studio">Studio page</a> explains how a project runs and what to prepare.
          </p>

          <h2>Partnerships</h2>
          <p>
            We are happy to hear from teachers, creators, communities and makers of useful products. Good fits
            include using the Learning Universe with a class or club, translating lessons, or testing a new
            tool with real users. Tell us who you are, what you have in mind and what each side would do. Paid
            placements would always be labelled.
          </p>

          <h2>Privacy requests</h2>
          <p>
            Our PDF and text tools do not upload your files, so we have no copy to send back or delete. For
            other questions, read the <a href="/privacy">privacy policy</a> or email us.
          </p>
        </div>
      </section>
    </>
  );
}
