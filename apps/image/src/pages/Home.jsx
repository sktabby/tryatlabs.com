import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SITE } from "../app/site.config.js";
import { SeoHead } from "../seo/SeoHead.jsx";
import { websiteJsonLd } from "../seo/jsonld.js";
import { IMAGE_TOOLS } from "../tools/index.jsx";

export default function Home() {
  const [params] = useSearchParams();
  const initialQ = params.get("q") || "";
  const [q, setQ] = useState(initialQ);

  const featured = IMAGE_TOOLS.find((t) => t.key === "compress-image");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return IMAGE_TOOLS;
    return IMAGE_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.description.toLowerCase().includes(s) ||
        (t.keywords || "").toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <>
      <SeoHead
        title="Free Image Tools — Compress, Resize, Crop, Convert | TryAtLabs"
        description="Compress a photo to 20 KB or 50 KB, resize it in pixels, crop to passport shape or convert WebP to JPG. Free, and your photos are not uploaded."
        path="/"
        jsonLd={websiteJsonLd()}
      />

      <section className="hero">
        <div className="hero__inner">
          <div className="hero__left">
            <div className="pill">
              <span className="pill__dot" />
              <span>{SITE.brand.tagline}</span>
            </div>

            <h1 className="hero__title">
              Free <span className="grad">Image Tools</span> that keep your photos on your device.
            </h1>

            <p className="hero__text">
              Get a photo under 50 KB for a form, crop it to passport shape, change WebP to JPG, or prepare a whole folder at once.
            </p>

            <div className="hero__actions">
              <a href="#tools" className="btn btn--primary">Explore tools</a>
              <a className="btn btn--ghost" href="https://tryatlabs.com">TryAtLabs</a>
            </div>

            <div className="hero__meta">
              <div className="stat">
                <div className="stat__k">Client-side</div>
                <div className="stat__v">No uploads</div>
              </div>
              <div className="stat">
                <div className="stat__k">No watermark</div>
                <div className="stat__v">No sign-up</div>
              </div>
              <div className="stat">
                <div className="stat__k">Many photos</div>
                <div className="stat__v">One ZIP</div>
              </div>
            </div>
          </div>

          <div className="hero__right">
            <div className="card card--glass card--glow heroCard">
              <div className="heroCard__top">
                <div className="heroCard__icon">{featured.icon}</div>
                <div className="heroCard__txt">
                  <div className="heroCard__tag">Most needed</div>
                  <div className="heroCard__name">{featured.name}</div>
                </div>
              </div>

              <p className="muted">{featured.description}</p>

              <Link to={`/${featured.key}`} className="btn btn--primary btn--wide">
                Open {featured.name}
              </Link>

              <div className="heroCard__mini">
                {IMAGE_TOOLS.slice(0, 3).map((t) => (
                  <Link key={t.key} to={`/${t.key}`} className="miniLink">
                    <span className="miniIcon">{t.icon}</span>
                    <span className="miniText">{t.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* ✅ Sponsored removed completely */}
          </div>
        </div>
      </section>

      <section id="tools" className="tools">
        <div className="tools__top">
          <h2 className="h2">All Image Tools</h2>
          <div className="search">
            <input
              className="input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tools…"
              aria-label="Search tools"
            />
          </div>
        </div>

        <div className="gridCards">
          {filtered.map((t) => (
            <Link key={t.key} to={`/${t.key}`} className="card card--glass cardLink">
              <div className="cardLink__head">
                <div className="cardLink__icon">{t.icon}</div>
                <div className="cardLink__title">{t.name}</div>
              </div>
              <div className="cardLink__desc">{t.description}</div>
              <div className="cardLink__cta">Open tool →</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="card card--glass guide">
        <h2>Which tool do I need?</h2>
        <ul>
          <li><b>The form says the photo is too large:</b> use <Link to="/compress-image">Compress Image</Link> and choose the KB limit.</li>
          <li><b>The form asks for pixels, such as 300 × 80:</b> use <Link to="/resize-image">Resize Image</Link>.</li>
          <li><b>You need a passport-style or square photo:</b> start with <Link to="/crop-image">Crop Image</Link>.</li>
          <li><b>An app will not open the file:</b> change it to JPG with <Link to="/convert-image">Convert Image</Link>.</li>
        </ul>
        <h2>Preparing a photo for an online form</h2>
        <p>
          Do the steps in this order: crop, then resize, then compress. Cropping first removes background you do not
          need, so more of the allowed file size goes to the face or signature. Always start from the original photo
          and keep a copy of it.
        </p>
        <h2>Are my photos uploaded?</h2>
        <p>
          No. Your browser opens and changes the picture on your own device, and the finished file goes straight to
          your downloads. Camera details and GPS location are not copied into the new file. The website itself uses
          Google Analytics and Google ads, as explained in our <a href="https://tryatlabs.com/privacy">privacy policy</a>.
        </p>
      </section>
    </>
  );
}
