import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home.jsx";
import Labs from "../pages/Labs.jsx";
import Studio from "../pages/Studio.jsx";
import Talent from "../pages/Tools.jsx";
import Contact from "../pages/Contact.jsx";
import Privacy from "../pages/Privacy.jsx";
import Terms from "../pages/Terms.jsx";
import Marketplace from "../pages/Marketplace.jsx";
import NotFound from "../pages/NotFound.jsx";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/labs" element={<Labs />} />
      <Route path="/studio" element={<Studio />} />
      <Route path="/partnerships" element={<Navigate to="/contact" replace />} />
      <Route path="/tools" element={<Talent />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
