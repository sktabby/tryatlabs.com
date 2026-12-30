import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import About from "../pages/About.jsx";
import CalculatorPage from "../pages/CalculatorPage.jsx";
import Home from "../pages/Home.jsx";
import { CURRENCIES } from "./format.js";
import { CALCULATORS } from "./calculators.js";

const KEY = "tryatlabs-currency";
function savedCurrency() {
  try {
    const c = localStorage.getItem(KEY);
    return c in CURRENCIES ? c : "INR";
  } catch {
    return "INR"; // storage can be blocked
  }
}

export default function App() {
  const { pathname } = useLocation();
  const [currency, setCurrency] = useState(savedCurrency);

  useEffect(() => window.scrollTo(0, 0), [pathname]);

  const change = (c) => {
    setCurrency(c);
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* the choice still works for this visit */
    }
  };

  return (
    <>
      <header className="top">
        <div className="wrap top__row">
          <Link to="/" className="brand">
            <img src="/assets/logo.png" alt="" width="40" height="35" />
            <span>TryAtLabs <b>Calculators</b></span>
          </Link>
          <label className="currency">
            <span>Currency</span>
            <select value={currency} onChange={(e) => change(e.target.value)}>
              {Object.keys(CURRENCIES).map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
      </header>

      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/:slug" element={<CalculatorPage currency={currency} />} />
          <Route path="*" element={<CalculatorPage currency={currency} />} />
        </Routes>
      </main>

      <footer className="foot">
        <div className="wrap">
          <nav aria-label="All calculators" className="foot__links">
            {CALCULATORS.map((c) => <Link key={c.slug} to={`/${c.slug}`}>{c.name}</Link>)}
          </nav>
          <nav aria-label="TryAtLabs" className="foot__links">
            <Link to="/about">About and method</Link>
            <a href="https://tryatlabs.com">TryAtLabs</a>
            <a href="https://pdf.tryatlabs.com">PDF tools</a>
            <a href="https://image.tryatlabs.com">Image tools</a>
            <a href="https://tryatlabs.com/contact">Contact</a>
            <a href="https://tryatlabs.com/privacy">Privacy</a>
            <a href="https://tryatlabs.com/terms">Terms</a>
          </nav>
          <p>Results are estimates for planning, not financial, tax or legal advice. Check important figures with your bank or an adviser.</p>
        </div>
      </footer>
    </>
  );
}
