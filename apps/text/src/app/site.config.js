export const SITE = {
  name: "TryAtLabs Text Tools",
  shortName: "Text Tools",
  url: import.meta.env.VITE_SITE_URL || "https://text.tryatlabs.com",
  brand: "TryAtLabs",
  description:
    "Free online text tools: count words, change case, remove extra spaces, compare texts, make URL slugs, extract emails and preview Markdown.",
  ogImage: "/assets/og-default.png",
  themeColor: "#624b6e"
};

export const ADSENSE = {
  client: import.meta.env.VITE_ADSENSE_CLIENT || ""
};
