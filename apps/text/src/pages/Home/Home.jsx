import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SeoHead } from "../../seo/SeoHead.jsx";
import { websiteJsonLd } from "../../seo/jsonld.js";
import { SITE } from "../../app/site.config.js";
import { TEXT_TOOLS } from "../../tools/index.jsx";
import { TOOL_ICONS } from "../../tools/index.jsx";
import "./Home.css";


export default function Home() {
  const [params] = useSearchParams();
  const initialQ = params.get("q") || "";
  const [q, setQ] = useState(initialQ);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return TEXT_TOOLS;
    return TEXT_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.description.toLowerCase().includes(s) ||
        (t.keywords || "").toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <>
      <SeoHead
        title="Free Text Tools Online — Word Counter, Case Converter & More | TryAtLabs"
        description={SITE.description}
        canonical={`${SITE.url}/`}
        jsonLd={websiteJsonLd()}
      />

      <section className="hero">
        <div className="container heroGrid">
          <div className="heroLeft">
  <div className="pill" style={{ width: "fit-content" }}>
             Free to use tools, JUST FOR YOU!
            </div>
            <h1 className="heroTitle heroTitleAccent">
              <span className="heroSmall">
                Text ke chote-mote kaam,
              </span>
              <br />
              <span className="heroSmall"> yaad rakho</span>
              <span className="heroBrand">TryAtLabs</span>
              <span className="heroSmall"> ka naam!</span>
            </h1>


            <div className="searchRow">
              <div className="searchInputWrap">
                <input
                  className="searchInput"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search tools… (case, word, duplicates)"
                  aria-label="Search text tools"
                />

                <button
                  className="searchIconBtn"
                  onClick={() => setQ("")}
                  aria-label="Clear search"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="11"
                      cy="11"
                      r="7"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <line
                      x1="16.65"
                      y1="16.65"
                      x2="21"
                      y2="21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>



          </div>

        </div>
      </section>

      <section className="container section">
        <div className="sectionHead sectionHeadCard">
          <h2 className="sectionTitle">All Text Tools</h2>
        </div>

        <div className="gridCards">
          {filtered.map((t) => (
            <div key={t.slug} className="toolCard">

              <div className="toolCardTop">
                <div className="toolIcon" aria-hidden="true">
                  {TOOL_ICONS[t.icon]?.()}
                </div>

                <div className="toolTitleRow">
                  <div className="toolName">{t.name}</div>

                  <Link
                    to={`/tools/${t.slug}/`}
                    className="toolOpenBtn"
                  >
                    Open
                  </Link>
                </div>
              </div>

              <div className="toolDesc">{t.description}</div>

            </div>
          ))}
        </div>


        <div className="contentCard aboutCard">
  <h2 className="contentTitle">About TryAtLabs</h2>

  <ul className="aboutList">
    <li>
      A modern, browser-based productivity platform designed for fast, everyday digital tasks.
    </li>
    <li>
      Tools work instantly without downloads, registrations, or unnecessary setup.
    </li>
    <li>
      Built with a clean interface that stays consistent across desktop and mobile devices.
    </li>
  </ul>

  <h2 className="contentTitle" style={{ marginTop: 22 }}>Which tool do I need?</h2>
  <ul className="aboutList">
    <li>Writing to a limit? Use <Link to="/tools/word-counter/">Word Counter</Link> to check words and characters as you edit.</li>
    <li>Pasted from a PDF or email? <Link to="/tools/remove-extra-spaces/">Remove Extra Spaces</Link> clears double spaces and gaps.</li>
    <li>Typed with Caps Lock on? <Link to="/tools/text-case-converter/">Text Case Converter</Link> fixes it without retyping.</li>
    <li>Received an edited version? <Link to="/tools/diff-checker/">Compare Texts</Link> highlights the words that changed.</li>
    <li>Have a list with repeats? <Link to="/tools/find-replace-remove-duplicates/">Find, Replace &amp; Remove Duplicates</Link> keeps one copy of each line.</li>
    <li>Publishing a page? <Link to="/tools/slug-generator/">Slug Generator</Link> turns its title into a clean web address.</li>
  </ul>

  <h2 className="contentTitle" style={{ marginTop: 22 }}>What happens to your text</h2>
  <p>
    The tools work inside your browser. The text you enter is not uploaded to our servers or saved, and it
    disappears when you close or reload the page, so copy your result first. The website itself uses Google
    Analytics and may show ads, as explained in our{" "}
    <a href="https://tryatlabs.com/privacy">privacy policy</a>.
  </p>
</div>

      </section>
    </>


  );
}
