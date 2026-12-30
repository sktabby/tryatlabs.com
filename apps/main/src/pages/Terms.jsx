import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";
import { BRAND } from "../app/constants/brand.js";
import { URLS } from "../app/constants/urls.js";
import "../styles/prose.css";

export default function Terms() {
  return (
    <>
      <SeoHead
        title="Terms of Service"
        description="The terms for using TryAtLabs tools and learning content: what you may do, what we promise, and where our responsibility ends."
        canonical={`${BRAND.baseUrl}/terms`}
      />
      <section className="section">
        <div className="container prose">
          <h1>Terms of Service</h1>
          <p className="muted">Last updated: 30 December 2026</p>
          <p>
            These terms apply to tryatlabs.com, the TryAtLabs tools on the pdf, image,
            text, dev and calc subdomains, and the Learning Universe at learn.tryatlabs.com. By using them you agree to
            these terms. If you do not agree, please do not use the services.
          </p>

          <h2>Using our tools</h2>
          <p>
            You may use the tools for personal, educational and business purposes, free of charge and without
            an account. You are responsible for the files and text you process, and for having the right to
            use them.
          </p>
          <p>Please do not:</p>
          <ul>
            <li>use the services for anything illegal, or to violate someone else&apos;s rights</li>
            <li>collect or use other people&apos;s contact details to send them spam</li>
            <li>try to break, overload or gain unauthorised access to the services</li>
            <li>copy the site and present it as your own</li>
          </ul>

          <h2>Your content</h2>
          <p>
            Your files and text remain yours. Our PDF and text tools process them in your browser. Our{" "}
            <Link to={URLS.privacy}>privacy policy</Link> explains what information the websites do collect.
          </p>

          <h2>Check your results</h2>
          <p>
            Keep a copy of your original file and check the result before you rely on it. Conversion and
            compression can change how a document looks. The services are provided as they are, without a
            guarantee that they will always be available, error-free or suitable for a particular purpose.
          </p>

          <h2>Learning content</h2>
          <p>
            Lessons are for general education. Completing them does not give you a recognised qualification.
          </p>

          <h2>Ads and links to other sites</h2>
          <p>
            We may show ads and link to websites we do not control, including client websites. Their owners are
            responsible for their content, products and policies.
          </p>

          <h2>Our responsibility</h2>
          <p>
            As far as the law allows, we are not responsible for losses that result from using these free
            services, such as lost data or a missed deadline. Nothing in these terms limits rights that cannot
            be limited by law.
          </p>

          <h2>Studio projects</h2>
          <p>Website projects are covered by the separate written agreement we make with each client.</p>

          <h2>Changes and contact</h2>
          <p>
            We may update these terms and will change the date above when we do. Questions? Use our{" "}
            <Link to={URLS.contact}>contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
