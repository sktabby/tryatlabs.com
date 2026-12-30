// Written guides, each served at /<slug>. Plain data (no JSX) so that
// scripts/seo-build.mjs can import it too.
// Block types: p (text), h (heading), ul / ol (items), table (head + rows), note (text).
// The sizes in the compression guides were measured with this site's own tool.

export const GUIDES = [
  {
    slug: "compress-pdf-for-online-form",
    title: "How to Shrink a PDF for an Online Form",
    description:
      "Upload rejected for being too large? See which settings bring a scanned PDF under 500, 300, 200 or 100 KB, with sizes we measured ourselves.",
    updated: "30 December 2026",
    tools: ["compress-pdf", "extract-pages"],
    blocks: [
      { p: "Job portals, exam boards and government forms often reject files above a fixed size, such as 200 KB or 500 KB. The limit is usually printed next to the upload button. This guide shows how to get under it while keeping the page readable." },
      { h: "Settings that worked in our test" },
      { p: "We made a three-page A4 test scan at 300 DPI with 44 lines of text per page. It started at 8,980 KB. We then ran it through our Compress PDF tool with different settings:" },
      {
        table: {
          head: ["Quality", "Scale", "Size after", "Good for limits of"],
          rows: [
            ["0.70", "1.0×", "455 KB", "500 KB"],
            ["0.60", "0.8×", "280 KB", "300 KB"],
            ["0.50", "0.7×", "159 KB", "200 KB"],
            ["0.30", "0.6×", "96 KB", "100 KB (check it is readable)"],
          ],
        },
      },
      { p: "Your numbers will differ. Size depends mostly on the number of pages, and on how much photo detail or background texture each page has. Use the table as a starting point: a one-page scan needs far less compression than a ten-page one." },
      { h: "Step by step" },
      {
        ol: [
          "Read the form’s rules first. Note the maximum size, the accepted format, and whether there is a minimum size too.",
          "Remove pages the form does not ask for. This is the cheapest way to save space, because it costs no quality at all.",
          "Open Compress PDF and choose your file.",
          "Pick the row from the table that matches your limit, then select Continue.",
          "Check the new size on the result page. If it is still too large, lower the quality one step and try again from your original file.",
          "Open the result and zoom in on the smallest text, such as a roll number, date or stamp. If you cannot read it, the person checking your form cannot either.",
        ],
      },
      { h: "Do not compress a typed PDF this way" },
      { p: "Our tool turns every page into a picture. That works well for scans, which are pictures already. It is the wrong choice for a document exported from Word or Google Docs. In our test, a five-page typed PDF of 6 KB grew to 866 KB, and its text could no longer be selected or searched." },
      { p: "If your typed PDF is too large, the cause is almost always the images inside it. Go back to the original document, make the pictures smaller, and export it again." },
      { h: "If it still will not fit" },
      {
        ul: [
          "Scan again in greyscale at 150 to 200 DPI. A clean scan compresses better than a rescued one.",
          "Photograph the page flat, in even light. Shadows, wrinkles and patterned tablecloths all take up space.",
          "Crop away the desk or bed sheet around the page before you make the PDF.",
          "See whether the form lets you upload each document separately.",
        ],
      },
      { note: "Always compress from the original file. Compressing a file that has already been compressed makes the text blurrier each time." },
    ],
  },
  {
    slug: "why-is-my-pdf-so-large",
    title: "Why Is My PDF So Large?",
    description:
      "Two PDFs with the same number of pages can differ in size by a thousand times. Learn what takes up the space and which fix suits your file.",
    updated: "30 December 2026",
    tools: ["compress-pdf", "split-pdf"],
    blocks: [
      { p: "Page count tells you very little about file size. In our own test files, five typed pages took 6 KB, while three scanned pages took 8,980 KB. The difference is what the pages are made of." },
      { h: "Text is small, pictures are big" },
      { p: "A typed page stores letters, positions and a font. A scanned page stores a photograph of the paper: at 300 DPI, one A4 page is about 2,480 by 3,508 dots, or nearly 8.7 million of them. Even compressed as JPEG, that is a lot of data." },
      { h: "Find out which kind you have" },
      {
        ol: [
          "Open the PDF and try to select a sentence with your mouse or finger.",
          "If individual words highlight, the page contains real text.",
          "If nothing highlights, or the whole page is selected as one block, the page is a picture.",
        ],
      },
      { h: "Choose the right fix" },
      {
        table: {
          head: ["What you have", "What to do"],
          rows: [
            ["A scan or phone photos", "Compress it. Expect a large reduction."],
            ["Typed text with big photos", "Shrink the photos in the original document and export again."],
            ["Typed text with no pictures", "Embedded fonts may be the cause. Export again using common fonts."],
            ["Many pages, only a few needed", "Extract those pages. This keeps full quality."],
          ],
        },
      },
      { h: "What quality and scale mean" },
      { p: "Quality controls how much fine detail JPEG throws away. Lowering it first affects soft areas and the edges of letters. Scale controls how many dots the page has. Lowering it makes everything smaller, including small print." },
      { p: "For documents, lower both a little rather than one of them a lot. In our test scan, going from quality 0.70 and scale 1.0× to quality 0.60 and scale 0.8× cut the file from 455 KB to 280 KB." },
      { h: "When size does not matter" },
      { p: "Keep the original for printing and for your own records. Make a smaller copy only for the place that needs it, and give it a clear name such as marksheet-under-200kb.pdf so you never confuse the two." },
    ],
  },
  {
    slug: "combine-documents-into-one-pdf",
    title: "How to Combine Application Documents into One PDF",
    description:
      "Put certificates, ID and forms into a single PDF in the right order, with a checklist to use before you submit an application.",
    updated: "30 December 2026",
    tools: ["merge-pdf", "reorder-pages", "add-page-numbers"],
    blocks: [
      { p: "Many colleges and employers ask for one PDF holding all your documents. A tidy file is easier to check, and lowers the chance of someone missing a page. Here is a method that avoids redoing it at the last minute." },
      { h: "1. Collect and name your files" },
      { p: "Put everything in one folder and start each name with a number: 01-form.pdf, 02-id.pdf, 03-marksheet-10.pdf. The numbers record the order you want, and gaps in the sequence show what is missing." },
      { h: "2. Follow the order you were given" },
      { p: "If the instructions list the documents in a certain order, use exactly that. If they do not, a sensible order is the form or cover letter, identity proof, academic certificates from oldest to newest, then experience letters and anything extra." },
      { h: "3. Fix each file before merging" },
      {
        ul: [
          "Turn sideways scans upright. Our Rotate tool turns every page in a file, so do this while the documents are still separate.",
          "Remove blank pages and backs of pages that carry no information.",
          "Convert Word files to PDF first. The merge tool accepts PDFs only.",
        ],
      },
      { h: "4. Merge" },
      {
        ol: [
          "Open Merge PDF and add your files.",
          "Move them up or down until the order matches your list.",
          "Select the merge button, then download the result.",
        ],
      },
      { p: "Merging copies the pages as they are, so it does not reduce quality. The combined file will be roughly as big as all the parts together." },
      { h: "5. Compress last, and only if you must" },
      { p: "If there is a size limit, compress the scans before merging and leave typed documents alone. Compressing the merged file turns the typed pages into pictures, which can make them larger." },
      { h: "Checklist before you submit" },
      {
        ul: [
          "Open the final file and scroll through every page.",
          "Count the pages against your list.",
          "Check that names, dates and numbers are readable at normal zoom.",
          "Confirm that the file size and file name follow the instructions.",
          "Keep a copy of exactly what you sent.",
        ],
      },
    ],
  },
  {
    slug: "fix-sideways-scanned-pdf",
    title: "How to Fix a Sideways or Untidy Scanned PDF",
    description:
      "Turn sideways pages upright, trim dark edges and put pages in order, and learn why your PDF viewer’s rotate button does not save the change.",
    updated: "30 December 2026",
    tools: ["rotate-pages", "crop-pdf", "reorder-pages"],
    blocks: [
      { p: "Phone scans often come out sideways, with a strip of table along the edge or pages in the wrong order. You can fix all three without scanning again." },
      { h: "Why it goes back to being sideways" },
      { p: "The rotate button in many PDF viewers only changes how the page looks on your screen. The file itself stays the same, so the next person sees it sideways again. To fix it for everyone, you need a tool that saves a new file with the rotation stored inside." },
      { h: "If every page is sideways" },
      {
        ol: [
          "Open Rotate Pages and choose your PDF.",
          "Pick 90°, 180° or 270°. If the top of the text points left, 90° normally puts it right.",
          "Check the preview, then save the new file.",
        ],
      },
      { h: "If only some pages are sideways" },
      { p: "Our rotate tool turns all the pages together, so separate them first:" },
      {
        ol: [
          "Use Extract Pages to save the sideways pages as their own PDF.",
          "Use Extract Pages again to save the upright pages.",
          "Rotate the sideways file.",
          "Merge the two files, then use Reorder Pages to restore the original order.",
        ],
      },
      { h: "Trim the edges" },
      { p: "Crop PDF removes dark borders and desk edges from view. Use the same margins on all pages if they were scanned the same way, or crop a single page if just one is off. Leave a small margin, because some printers cut off anything close to the edge." },
      { note: "Cropping hides the edges; it does not erase them. Someone with a PDF editor can bring the hidden area back. Never use cropping to conceal private information." },
      { h: "Scan better next time" },
      {
        ul: [
          "Hold the phone directly above the page, not at an angle.",
          "Use daylight from the side and turn off the flash, which leaves a white glare.",
          "Place white paper on a dark, plain surface so the edges are easy to detect.",
          "Scan the pages in order and check the first one before doing the rest.",
        ],
      },
    ],
  },
  {
    slug: "share-only-some-pages-of-a-pdf",
    title: "How to Share Only Some Pages of a PDF Safely",
    description:
      "Send just the pages someone needs, choose between extract and split, and avoid hidden-information mistakes when sharing documents.",
    updated: "30 December 2026",
    tools: ["extract-pages", "split-pdf", "add-watermark"],
    blocks: [
      { p: "A bank asks for the first page of a statement. A landlord needs one page of your contract. Sending the whole document shares more than necessary, so make a new PDF that contains only the pages requested." },
      { h: "Extract or split?" },
      { p: "Both of our tools create one new PDF from the pages you choose. They differ in how you choose them:" },
      {
        table: {
          head: ["Tool", "Best when", "What you type"],
          rows: [
            ["Extract Pages", "You need a few separate pages", "1,3,5"],
            ["Split PDF", "You need ranges, or all odd or even pages", "1-3,5,7-9"],
          ],
        },
      },
      { p: "To cut a document into several files, run the tool once for each part." },
      { h: "Step by step" },
      {
        ol: [
          "Open the tool and choose your PDF.",
          "Use the preview to find the pages. The printed page number may not match the position in the file, because covers and contents pages count too.",
          "Enter the page numbers and create the new PDF.",
          "Open the result and make sure it contains only what you intended.",
        ],
      },
      { h: "Hiding information on a page you must send" },
      { p: "Removing pages is safe, because they are not copied into the new file. Hiding part of a page is harder. These methods look effective but may leave the information in the file:" },
      {
        ul: [
          "Drawing a black box over the text. In many programs, the text underneath can still be selected and copied.",
          "Cropping it out. The hidden part of the page usually stays in the file.",
          "Changing the text colour to white.",
        ],
      },
      { p: "Use proper redaction software for this. A simple alternative is to print the page, cover the details with a thick marker, check it against a bright light, and scan it again." },
      { h: "Add a purpose watermark" },
      { p: "When sending a copy of an identity document, consider marking it with the reason and date, for example “For rental application only, December 2026”. It does not prevent misuse, but it makes the copy harder to use for something else. Keep the original unmarked, and check that the organisation accepts watermarked copies." },
      { h: "Where your file goes" },
      { p: "Our tools work inside your browser and do not upload your PDF. Emailing the result does send it, of course, so check the address before you press send." },
    ],
  },
];

export const getGuide = (slug) => GUIDES.find((g) => g.slug === slug);
export const guidesForTool = (toolSlug) => GUIDES.filter((g) => g.tools.includes(toolSlug));
