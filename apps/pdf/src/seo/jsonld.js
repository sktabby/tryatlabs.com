import { SITE } from "../app/site.config.js";

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
});

export const breadcrumbJsonLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: it.name,
    item: it.url,
  })),
});

export const toolJsonLd = ({ name, description, url }) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name,
  description,
  url,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web browser",
  browserRequirements: "Requires JavaScript. Runs entirely in the browser.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  aggregateRating: undefined, // intentionally omitted (no fake ratings)
});

/**
 * FAQPage schema. Pass [{ q, a }] matching the on-page FAQ exactly.
 */
export const faqJsonLd = (faqs = []) => {
  const list = faqs.filter((f) => f && f.q && f.a);
  if (list.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
};
