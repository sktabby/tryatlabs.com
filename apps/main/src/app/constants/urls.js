// src/app/constants/urls.js


export const SUBDOMAINS = {
  pdf: "https://pdf.tryatlabs.com",
  text: "https://text.tryatlabs.com",
  image: "https://image.tryatlabs.com",
  dev: "https://dev.tryatlabs.com",
  calc: "https://calc.tryatlabs.com"
};

/** The Learning Universe (space-themed learning game) on its own subdomain. */
export const LEARN_URL = "https://learn.tryatlabs.com";


/** =========================
 * Primary site routes (used by Header/Footer)
 * ========================= */
export const URLS = {
  home: "/",
  tools: "/tools",

  // ✅ add these
  labs: "/labs",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  marketplace: "/marketplace",

  // subdomain entry points (optional but useful)
  pdf: SUBDOMAINS.pdf,
  text: SUBDOMAINS.text,
  image: SUBDOMAINS.image,
  dev: SUBDOMAINS.dev,
  calc: SUBDOMAINS.calc
};


/** =========================
 * Subdomains (absolute)
 * ========================= */

/** =========================
 * Tool links per category
 * ========================= */
export const PDF_TOOLS_LINKS = [
  { slug: "merge-pdf", name: "Merge PDF", description: "Combine multiple PDFs into one — fast, private, in-browser." },
  { slug: "split-pdf", name: "Split PDF", description: "Split by page ranges or extract pages cleanly." },
  { slug: "reorder-pages", name: "Reorder Pages", description: "Drag & drop pages to rearrange instantly." },
  { slug: "extract-pages", name: "Extract Pages", description: "Extract selected pages into a new PDF." },
  { slug: "compress-pdf", name: "Compress PDF", description: "Reduce PDF size without messy uploads." },
  { slug: "rotate-pages", name: "Rotate Pages", description: "Rotate pages and export a corrected PDF." },
  { slug: "add-page-numbers", name: "Add Page Numbers", description: "Number pages with clean, consistent placement." },
  { slug: "add-watermark", name: "Add Watermark", description: "Add text watermark to protect & brand PDFs." },
  { slug: "crop-pdf", name: "Crop PDF", description: "Crop margins and fix page framing." },
  { slug: "word-to-pdf", name: "Word to PDF", description: "Convert DOC/DOCX to PDF in a simple flow." }
];

export const TEXT_TOOLS_LINKS = [
  { slug: "text-case-converter", name: "Text Case Converter", description: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case and more." },
  { slug: "word-counter", name: "Word Counter", description: "Count words, characters, sentences, paragraphs — instantly." },
  { slug: "remove-extra-spaces", name: "Remove Extra Spaces", description: "Clean text by removing extra spaces, empty lines, and trimming edges." },
  { slug: "slug-generator", name: "Slug Generator", description: "Generate SEO-friendly URL slugs from any text." },
  { slug: "markdown-preview", name: "Markdown Preview", description: "Write Markdown and preview the rendered output live." },
  { slug: "diff-checker", name: "Compare Texts", description: "Compare two texts and see what changed." },
  { slug: "email-extractor", name: "Email Extractor", description: "Extract email addresses from text instantly." },
  { slug: "find-replace-remove-duplicates", name: "Find / Replace / Remove Duplicates", description: "Find and replace text or remove duplicate lines online." }
];

export const IMAGE_TOOLS_LINKS = [
  { slug: "compress-image", name: "Compress Image", description: "Get a photo under 20 KB, 50 KB or any size." },
  { slug: "resize-image", name: "Resize Image", description: "Change the size in pixels or by percent." },
  { slug: "convert-image", name: "Convert Image", description: "Convert to JPG, PNG or WebP." },
  { slug: "crop-image", name: "Crop Image", description: "Drag to crop, or use passport and square shapes." },
  { slug: "batch-processor", name: "Batch Processor", description: "Process many images and download one ZIP." },
  { slug: "social-presets", name: "Social Presets", description: "Ready-to-use sizes for social platforms." }
];

export const DEV_TOOLS_LINKS = [
  { slug: "json-formatter", name: "JSON Formatter", description: "Format, check and shorten JSON." },
  { slug: "regex-tester", name: "Regex Tester", description: "See matches, positions and groups." },
  { slug: "uuid-generator", name: "UUID Generator", description: "Generate UUIDs instantly." },
  { slug: "hash-generator", name: "Hash Generator", description: "Create SHA-1, SHA-256, SHA-384 and SHA-512 hashes." },
  { slug: "jwt-decoder", name: "JWT Decoder", description: "Decode JWTs locally in your browser." },
  { slug: "timestamp-generator", name: "Timestamp Generator", description: "Convert dates ↔ timestamps quickly." },
  { slug: "url-encode-decode", name: "URL Encode/Decode", description: "Encode or decode URLs safely." },
  { slug: "base64-tool", name: "Base64 Tool", description: "Encode/decode Base64 text instantly." },
  { slug: "url-parser", name: "URL Parser", description: "Split a URL into its parts and parameters." },
  { slug: "random-string-generator", name: "Random String", description: "Secure random strings of any length." },
  { slug: "nanoid-generator", name: "NanoID Generator", description: "Short, URL-safe unique IDs." },
  { slug: "lorem-ipsum-generator", name: "Lorem Ipsum", description: "Placeholder words, sentences or paragraphs." }
];

export const CALC_LINKS = [
  { slug: "emi-calculator", name: "EMI Calculator", description: "Monthly payment and total interest for a loan." },
  { slug: "loan-eligibility-calculator", name: "Loan Eligibility", description: "How large a loan your income can support." },
  { slug: "sip-calculator", name: "SIP Calculator", description: "What a monthly investment could grow to." },
  { slug: "lumpsum-calculator", name: "Lumpsum Calculator", description: "Growth of a one-time investment." },
  { slug: "fd-calculator", name: "FD Calculator", description: "Fixed deposit value at the end." },
  { slug: "rd-calculator", name: "RD Calculator", description: "Recurring deposit value from monthly savings." },
  { slug: "ppf-calculator", name: "PPF Calculator", description: "PPF balance after 15 years or more." },
  { slug: "gst-calculator", name: "GST Calculator", description: "Add GST to a price or take it out." },
  { slug: "discount-calculator", name: "Discount Calculator", description: "Final price after one or two discounts." },
  { slug: "percentage-calculator", name: "Percentage Calculator", description: "Marks, percent of a number and percent change." },
  { slug: "salary-hike-calculator", name: "Salary Hike Calculator", description: "New salary and the real raise after inflation." },
  { slug: "age-calculator", name: "Age Calculator", description: "Exact age on any date." }
];

/** =========================
 * Helper: build absolute tool url
 * ========================= */
export function toolUrl(category, slug) {
  const base = SUBDOMAINS[category];
  if (!base) return "/";
  if (!slug) return `${base}/`;
  // Each address must match the canonical one on that site.
  if (category === "text") return `${base}/tools/${slug}/`;
  if (category === "dev") return `${base}/tools/${slug}`;
  return `${base}/${slug}`;
}
