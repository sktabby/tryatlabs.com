import { SeoHead } from "../seo/SeoHead.jsx";
import { BRAND } from "../app/constants/brand.js";
import "../styles/prose.css";

const CONTACT_EMAIL = "tryatlabs@gmail.com";
const UPDATED = "30 December 2026";

function Ext({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
      {children}
    </a>
  );
}

export default function Privacy() {
  const canonical = `${BRAND.baseUrl}/privacy`;
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="How TryAtLabs handles your files, analytics, cookies and Google AdSense advertising."
        canonical={canonical}
      />
      <section className="section">
        <div className="container prose">
          <h1>Privacy Policy</h1>
          <p className="muted">Last updated: {UPDATED}</p>
          <p>
            This policy covers tryatlabs.com and the TryAtLabs tools on the pdf, image,
            text, dev and calc subdomains of tryatlabs.com. The Learning Universe has{" "}
            <Ext href="https://learn.tryatlabs.com/privacy">its own privacy policy</Ext>. Client websites
            hosted on other TryAtLabs subdomains are run for those businesses and may have their own policies.
          </p>

          <h2>Files and text you use in our tools</h2>
          <p>
            Our tools process your files, text and numbers in your browser, on your own device. We do not
            upload them to our servers. You do not need an account.
          </p>

          <h2>Analytics</h2>
          <p>
            We use Google Analytics to understand how many people visit and which pages are useful. It uses
            cookies and collects information such as pages viewed, device and browser type, and approximate
            location. The contents of your files are not sent to Google Analytics.
          </p>

          <h2>Advertising and cookies</h2>
          <p>We use, or may use, Google AdSense to show ads that keep these tools free.</p>
          <ul>
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on your previous visits to
              this website or other websites.
            </li>
            <li>
              Google&apos;s advertising cookies enable Google and its partners to serve ads to you based on
              your visits to this site and other sites on the internet.
            </li>
            <li>
              You can opt out of personalised advertising in{" "}
              <Ext href="https://adssettings.google.com">Google Ads Settings</Ext>, or opt out of some
              third-party vendors at <Ext href="https://www.aboutads.info/choices/">aboutads.info</Ext>.
            </li>
          </ul>
          <p>
            Read{" "}
            <Ext href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from sites that use its services
            </Ext>
            . You can also block or delete cookies in your browser settings.
          </p>

          <h2>Server logs</h2>
          <p>
            Our hosting provider may record standard technical information, such as IP address, browser type,
            requested page and time, to run and protect the website.
          </p>

          <h2>If you email us</h2>
          <p>We receive your email address and message, and use them to reply to you.</p>

          <h2>Children</h2>
          <p>
            These tools are for a general audience, and we do not knowingly collect personal information from
            children.
          </p>

          <h2>Changes and contact</h2>
          <p>
            We may update this policy and will change the date above when we do. For questions, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ textDecoration: "underline" }}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
