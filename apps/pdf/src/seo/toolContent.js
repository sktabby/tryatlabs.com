// Per-tool indexable content + SEO overrides.
// Privacy angle is emphasized everywhere: 100% in-browser, files never uploaded.
//
// Each entry:
//   seoTitle        -> <title> (brand suffix is appended by SeoHead)
//   seoDescription  -> <meta name="description"> (~150 chars, benefit-driven)
//   intro           -> short paragraph rendered below the tool
//   steps           -> "How to ..." ordered list (3–4 steps)
//   faq             -> [{ q, a }] long-tail questions (3–5), also emitted as FAQPage JSON-LD

export const TOOL_CONTENT = {
  "merge-pdf": {
    seoTitle: "Merge PDF Online — Free & Private, No Upload",
    seoDescription:
      "Merge PDF files into one document — free, fast and 100% in your browser. Your files never leave your device. No upload, no sign-up, no watermarks.",
    intro:
      "Combine two or more PDFs into a single file in seconds. Everything happens locally in your browser, so your documents never leave your device and nothing is uploaded to a server.",
    steps: [
      "Drag and drop your PDF files (or click to select them).",
      "Reorder the files until they are in the sequence you want.",
      "Click Merge to combine them into one PDF.",
      "Download your merged PDF — instantly and privately.",
    ],
    faq: [
      {
        q: "Is this PDF merger free to use?",
        a: "Yes. Merging PDFs here is completely free with no sign-up, no watermarks and no page limits.",
      },
      {
        q: "Are my files uploaded to a server?",
        a: "No. The whole merge runs inside your browser using JavaScript, so your files never leave your device.",
      },
      {
        q: "Can I change the order of pages before merging?",
        a: "Yes. You can reorder the files before merging so the final PDF follows the exact sequence you choose.",
      },
      {
        q: "Is there a limit on how many PDFs I can combine?",
        a: "There is no fixed limit. Very large files depend on your device's available memory since processing is local.",
      },
    ],
  },

  "split-pdf": {
    seoTitle: "Split PDF Online — Free & Private, No Upload",
    seoDescription:
      "Split a PDF by page ranges or extract single pages — free and fully in your browser. Your files never leave your device. No upload and no sign-up needed.",
    intro:
      "Pull the page ranges you need out of a large PDF and save them as a new file. Splitting happens entirely on your device, so your documents stay completely private.",
    steps: [
      "Select or drop the PDF you want to split.",
      "Choose the page ranges or individual pages to extract.",
      "Create the new PDF from the pages you selected.",
      "Download the results — no upload required.",
    ],
    faq: [
      {
        q: "How do I split a PDF into separate pages?",
        a: "Enter one page or range and create the PDF, then repeat for each part. Every run gives you one new PDF containing the pages you selected.",
      },
      {
        q: "Does splitting a PDF reduce its quality?",
        a: "No. Pages are copied exactly as they are, so text, images and formatting stay identical to the original.",
      },
      {
        q: "Is my document safe?",
        a: "Yes. Splitting runs 100% in your browser, so nothing is uploaded and your files never leave your device.",
      },
    ],
  },

  "reorder-pages": {
    seoTitle: "Reorder PDF Pages Online — Free & Private",
    seoDescription:
      "Rearrange PDF pages by dragging thumbnails — free and 100% in your browser. Your files never leave your device. No upload, no sign-up and no watermark.",
    intro:
      "Fix the order of a PDF by dragging page thumbnails into place. All processing is local, so your file stays private and is never uploaded anywhere.",
    steps: [
      "Upload the PDF whose pages you want to reorder.",
      "Drag and drop the page thumbnails into the order you want.",
      "Click Apply to rebuild the PDF with the new order.",
      "Download your reordered PDF.",
    ],
    faq: [
      {
        q: "Can I rearrange PDF pages without software?",
        a: "Yes. This tool runs in your browser, so you can reorder pages with no installs and no account.",
      },
      {
        q: "Will reordering change my content?",
        a: "No. Only the page order changes — the text, images and quality of each page stay exactly the same.",
      },
      {
        q: "Are my pages uploaded anywhere?",
        a: "No. Everything happens locally on your device, so your file never leaves your browser.",
      },
    ],
  },

  "extract-pages": {
    seoTitle: "Extract PDF Pages Online — Free & Private",
    seoDescription:
      "Extract the pages you need into a new PDF — free and entirely in your browser. Your files never leave your device. No upload, no sign-up, no watermarks.",
    intro:
      "Pick the pages that matter and save them as a clean new PDF. The extraction runs locally in your browser, keeping your document fully private.",
    steps: [
      "Open the PDF you want to extract pages from.",
      "Select the specific pages you need.",
      "Click Extract to build a new PDF from just those pages.",
      "Download your new file instantly.",
    ],
    faq: [
      {
        q: "How do I save only certain pages of a PDF?",
        a: "Select the pages you want and click Extract — the tool creates a new PDF containing only those pages.",
      },
      {
        q: "Is extracting pages free?",
        a: "Yes, it is completely free with no watermarks, no limits and no account required.",
      },
      {
        q: "Does my PDF get uploaded?",
        a: "No. Page extraction happens in your browser, so your files never leave your device.",
      },
    ],
  },

  "compress-pdf": {
    seoTitle: "Compress PDF Online — Free & Private, No Upload",
    seoDescription:
      "Reduce the size of scanned PDFs with quality and scale controls — free and 100% in your browser. Your files never leave your device. No upload and no sign-up.",
    intro:
      "Shrink a scanned or photo-heavy PDF so it is easier to email or upload elsewhere, with control over quality. Each page is saved as an image, so this suits scans better than typed documents. Compression runs on your device, so your file stays private the whole time.",
    steps: [
      "Drop in the PDF you want to make smaller.",
      "Set the quality and scale. Lower values make a smaller file.",
      "Select Continue and let your browser rebuild the file.",
      "Download your smaller PDF.",
    ],
    faq: [
      {
        q: "How can I reduce the size of a PDF for free?",
        a: "Upload your PDF, set the quality and scale, then select Continue. You can see the new size and download the file from the result page.",
      },
      {
        q: "Will compressing lower the quality?",
        a: "Yes, a little. Higher quality and scale keep text sharper; lower values save more space. Always check small print before you send the file."
      },
      {
        q: "Why did my PDF get bigger, or stop letting me select text?",
        a: "The tool turns each page into an image. A typed PDF is often smaller than images of its pages, so keep the original in that case. This tool works best on scans.",
      },
      {
        q: "Is it safe to compress confidential PDFs here?",
        a: "Yes. Compression is done entirely in your browser, so sensitive documents never leave your device.",
      },
    ],
  },

  "rotate-pages": {
    seoTitle: "Rotate PDF Pages Online — Free & Private",
    seoDescription:
      "Rotate PDF pages 90, 180 or 270 degrees — free and fully in your browser. Your files never leave your device. No upload, no sign-up and no watermark.",
    intro:
      "Fix sideways or upside-down scans by rotating pages to the correct orientation. The rotation is applied locally, so your PDF is never uploaded.",
    steps: [
      "Select the PDF with pages that need rotating.",
      "Choose the rotation angle (90°, 180° or 270°).",
      "Apply the rotation to your pages.",
      "Download the corrected PDF.",
    ],
    faq: [
      {
        q: "How do I permanently rotate a PDF?",
        a: "Pick the rotation angle and apply it — the downloaded PDF keeps the new orientation permanently.",
      },
      {
        q: "Can I rotate every page at once?",
        a: "Yes. You can rotate all pages together in a single step rather than one page at a time.",
      },
      {
        q: "Is my file uploaded to rotate it?",
        a: "No. Rotation happens in your browser, so your document never leaves your device.",
      },
    ],
  },

  "add-page-numbers": {
    seoTitle: "Add Page Numbers to PDF — Free & Private",
    seoDescription:
      "Add clean page numbers to any PDF with position and style options — free and in your browser. Your files never leave your device. No upload, no sign-up.",
    intro:
      "Insert neat, professional page numbers into your PDF and control where they appear. Numbering is applied locally, so your document stays private.",
    steps: [
      "Upload the PDF you want to paginate.",
      "Choose the position and style for your page numbers.",
      "Apply the numbering to the document.",
      "Download your numbered PDF.",
    ],
    faq: [
      {
        q: "How do I add page numbers to a PDF for free?",
        a: "Open your PDF, choose a position and style, then apply — the numbered PDF downloads for free.",
      },
      {
        q: "Can I choose where the numbers appear?",
        a: "Yes. You can place page numbers at the position you prefer, such as the bottom centre or a corner.",
      },
      {
        q: "Does my PDF leave my computer?",
        a: "No. Page numbers are added in your browser, so your file never leaves your device.",
      },
    ],
  },

  "add-watermark": {
    seoTitle: "Add Watermark to PDF — Free & Private",
    seoDescription:
      "Add a text watermark to your PDF with opacity and rotation control — free and in your browser. Your files never leave your device. No upload, no sign-up.",
    intro:
      "Stamp a custom text watermark such as “Confidential” or “Draft” across your PDF, with control over opacity and angle. It is all done locally, so your file stays private.",
    steps: [
      "Select the PDF you want to watermark.",
      "Type your watermark text and set opacity and rotation.",
      "Apply the watermark to every page.",
      "Download your watermarked PDF.",
    ],
    faq: [
      {
        q: "How do I add a confidential watermark to a PDF?",
        a: "Type your text (for example “Confidential”), set the opacity and angle, then apply it across the document.",
      },
      {
        q: "Can I control how transparent the watermark is?",
        a: "Yes. You can adjust opacity and rotation so the watermark is visible without hiding your content.",
      },
      {
        q: "Is my document uploaded to add a watermark?",
        a: "No. The watermark is applied in your browser, so your file never leaves your device.",
      },
    ],
  },

  "word-to-pdf": {
    seoTitle: "Word to PDF Converter — Free & Private, No Upload",
    seoDescription:
      "Convert Word DOCX to PDF — free, fast and 100% in your browser. Your files never leave your device. No upload, no sign-up and no watermarks added.",
    intro:
      "Turn a Word (.docx) document into a polished PDF without installing anything. The conversion runs entirely on your device, so your file is never uploaded.",
    steps: [
      "Select or drop your Word (.docx) file.",
      "Let the tool render the document in your browser.",
      "Click Convert to generate the PDF.",
      "Download your PDF — private and ready to share.",
    ],
    faq: [
      {
        q: "How do I convert Word to PDF for free?",
        a: "Drop in your .docx file and click Convert. The PDF is generated in your browser and downloads for free.",
      },
      {
        q: "Will my formatting be kept?",
        a: "The tool preserves your document layout as closely as possible while producing a clean, shareable PDF.",
      },
      {
        q: "Is my Word document uploaded anywhere?",
        a: "No. Conversion happens locally in your browser, so your document never leaves your device.",
      },
    ],
  },

  "crop-pdf": {
    seoTitle: "Crop PDF Online — Free & Private, No Upload",
    seoDescription:
      "Crop PDF margins and trim pages precisely — free and 100% in your browser. Your files never leave your device. No upload, no sign-up and no watermark.",
    intro:
      "Trim unwanted white space or margins from your PDF pages for a tighter, cleaner layout. Cropping runs locally, so your document stays completely private.",
    steps: [
      "Open the PDF you want to crop.",
      "Set the top, right, bottom and left margins to trim.",
      "Apply the crop to your pages.",
      "Download your cropped PDF.",
    ],
    faq: [
      {
        q: "How do I remove white margins from a PDF?",
        a: "Set how much to trim from each side and apply the crop — the tighter PDF downloads right away.",
      },
      {
        q: "Can I crop all pages the same way?",
        a: "Yes. You can apply the same margins across the document so every page is cropped consistently.",
      },
      {
        q: "Does cropping upload my file?",
        a: "No. Cropping is done in your browser, so your PDF never leaves your device.",
      },
    ],
  },
};

export const getToolContent = (slug) => TOOL_CONTENT[slug] || null;
