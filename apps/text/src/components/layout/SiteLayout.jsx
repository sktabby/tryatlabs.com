import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function SiteLayout() {
  const loc = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <>
      <div className="appShell">
        <Header />
        <main className="mainWrap">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
