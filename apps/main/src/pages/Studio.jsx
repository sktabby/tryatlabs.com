import { Link } from "react-router-dom";
import { SeoHead } from "../seo/SeoHead.jsx";
import { BRAND } from "../app/constants/brand.js";
import { URLS, LEARN_URL } from "../app/constants/urls.js";
import { MARKETPLACE } from "../app/constants/marketplace.js";
import "../styles/prose.css";

export default function Studio() {
  const sample = MARKETPLACE[0];
  return (
    <>
      <SeoHead
        title="Studio — Websites for Small Businesses"
        description="TryAtLabs Studio designs and builds fast, mobile-friendly websites for small businesses. See live work, how a project runs and what to prepare."
        canonical={`${BRAND.baseUrl}/studio`}
      />
      <section className="section">
        <div className="container prose">
          <h1>TryAtLabs Studio</h1>
          <p className="muted">
            We are Aqsa Shah and Tabish Shaikh. We build the tools on this site, and we design and build
            websites for small businesses.
          </p>

          <h2>What we build</h2>
          <ul>
            <li>
              <strong>Business websites.</strong> One clear site with your services, photos, opening hours,
              location and a quick way for customers to contact you.
            </li>
            <li>
              <strong>Product showcases.</strong> A catalogue customers can browse on a phone before they
              call or visit your shop.
            </li>
            <li>
              <strong>Browser tools.</strong> Small calculators, converters and forms, like the ones we run
              ourselves.
            </li>
          </ul>

          <h2>See our work</h2>
          <p>
            <a href={sample.url} target="_blank" rel="noreferrer">
              {sample.name}
            </a>{" "}
            is a furniture business in Mumbra. Its site presents sofas, recliners and custom upholstery, and
            customers can get in touch through WhatsApp. You can also try our{" "}
            <a href={URLS.pdf}>PDF tools</a> and the <a href={LEARN_URL}>Learning Universe</a>, both designed
            and built by us.
          </p>

          <h2>How a project runs</h2>
          <ol>
            <li>
              <strong>You tell us about the business.</strong> What you sell, who buys it, and the one thing a
              visitor should do on the site.
            </li>
            <li>
              <strong>We agree the scope in writing.</strong> Pages, features, price and timing are settled
              before any work starts.
            </li>
            <li>
              <strong>You review a working version.</strong> You see it on your own phone, not just as a
              picture, and tell us what to change.
            </li>
            <li>
              <strong>We put it online.</strong> It can go on a TryAtLabs address or on your own domain.
            </li>
          </ol>

          <h2>What to have ready</h2>
          <ul>
            <li>Your business name, address, phone number and opening hours</li>
            <li>A logo, if you have one</li>
            <li>Clear photos of your products, shop or team, taken in daylight</li>
            <li>A list of your services or products, with prices if you want to show them</li>
            <li>One or two websites you like, and what you like about them</li>
          </ul>
          <p>Missing some of these? Write to us anyway and we will work out what is needed.</p>

          <h2>What we care about</h2>
          <p>
            Most local customers will open your site on a phone, often on mobile data. So we keep pages light,
            text readable and the contact button easy to find. We also set page titles and descriptions
            properly so search engines can understand the site. Nobody can honestly promise a particular
            position on Google, and we do not.
          </p>

          <h2>Ask for a quote</h2>
          <p>
            The price depends on the number of pages and features. Send us a short description through the{" "}
            <Link to={URLS.contact}>contact page</Link> and we will reply with questions or a quote.
          </p>
        </div>
      </section>
    </>
  );
}
