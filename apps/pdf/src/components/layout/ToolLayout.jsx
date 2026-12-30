// Shell layout: header + main + footer.
// Per-page <head> (title/description/canonical/OG/JSON-LD) is owned by each
// page's <SeoHead>, so there is a single, unambiguous source of truth.
import Header from "../Header.jsx";
import Footer from "../Footer.jsx";

export default function ToolLayout({ children }) {
  return (
    <div className="appShell">
      <Header />

      <main className="main">
        <div className="container">{children}</div>
      </main>

      <Footer />
    </div>
  );
}
