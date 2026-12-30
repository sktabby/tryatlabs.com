// Explanations shown under each tool. Keep them in step with what the tool does.
// Shape: { seoTitle, seoDescription, intro, steps[], example { before, after, note }, tips[], faq[{ q, a }] }

export const TOOL_CONTENT = {
  "text-case-converter": {
    seoTitle: "Text Case Converter — UPPERCASE, lowercase, Title Case",
    seoDescription: "Change text to uppercase, lowercase, title case or sentence case in one click. Free, no sign-up, and your text stays in your browser.",
    intro: "Left Caps Lock on, or copied a heading that is all capitals? Paste the text here and change its case without typing it again.",
    steps: ["Paste or type your text.", "Choose a case. The text in the box changes straight away.", "Read it through, then select Copy."],
    example: { before: "PLEASE SUBMIT THE REPORT. THANK YOU.", after: "Please submit the report. Thank you.", note: "Sentence case capitalises the first letter of the text and the first letter after a full stop, question mark or exclamation mark." },
    tips: [
      "Sentence case makes everything else lowercase, so names such as Mumbai and short forms such as PDF need fixing by hand.",
      "Title Case here capitalises every word. Many style guides keep short words such as “of” and “the” lowercase in titles.",
      "Each button changes the text in the box. Keep a copy of the original if you may need it.",
    ],
    faq: [
      { q: "Which case should I use for a heading?", a: "Sentence case is easier to read and common on websites. Title Case is common for book and film titles. The important thing is to use one style throughout." },
      { q: "Does it work with other languages?", a: "Uppercase and lowercase work with accented letters such as é. Scripts without capital letters, such as Hindi, Urdu and Arabic, stay as they are." },
    ],
  },
  "word-counter": {
    seoTitle: "Word Counter — Count Words, Characters and Sentences",
    seoDescription: "Count words, characters, sentences and paragraphs as you type. Useful for essays, applications and posts. Free and private.",
    intro: "Check whether an essay, application answer or caption fits its limit. The counts update while you type, so you can edit here until it fits.",
    steps: ["Paste or type your text.", "Read the counts below the box.", "Edit until you reach the limit, then select Copy."],
    example: { before: "Hello there! This is a test.", after: "6 words · 28 characters · 23 without spaces · 2 sentences · 1 paragraph", note: "Spaces and punctuation count as characters. Check which kind of limit your form uses." },
    tips: [
      "A word is anything between spaces, so “well-known” counts as one word and “well - known” counts as three.",
      "Sentences are counted by their ending marks. Short forms such as “Dr.” and decimals such as “3.5” can push the number up.",
      "Paragraphs are separated by a blank line. A single line break does not start a new paragraph.",
    ],
    faq: [
      { q: "Why does Word show a different number?", a: "Programs treat dashes, symbols, footnotes and text boxes differently. If a limit is strict, stay a few words below it." },
      { q: "How can I cut words without losing meaning?", a: "Remove repeated points first. Then replace phrases such as “in order to” with “to”, and “due to the fact that” with “because”." },
    ],
  },
  "remove-extra-spaces": {
    seoTitle: "Remove Extra Spaces and Blank Lines from Text",
    seoDescription: "Clean up text copied from PDFs, emails and websites. Remove double spaces, trim lines and collapse blank lines. Free and private.",
    intro: "Text copied from a PDF, email or website often brings double spaces, indents and large gaps with it. This tool tidies all of them at once.",
    steps: ["Paste the messy text.", "Choose what to clean: repeated spaces, spaces at the ends of lines, or extra blank lines.", "Select Clean text, then Copy."],
    example: { before: "   Name:    Asha\n   City:   Pune   ", after: "Name: Asha\nCity: Pune", note: "This uses the first two options, which are already on when you open the page." },
    tips: [
      "Turn off Trim each line for code or poems, where the spaces at the start of a line matter.",
      "Remove extra empty lines keeps one blank line between paragraphs, so your text does not turn into one block.",
      "Tabs count as spaces. Columns lined up with tabs will move together.",
    ],
    faq: [
      { q: "Does it join lines that were broken in the middle of a sentence?", a: "No. It cleans spaces and blank lines but keeps your line breaks, because it cannot know which ones you meant to keep." },
      { q: "Why do double spaces cause problems?", a: "They are hard to see but make searches and comparisons fail. “Asha  Khan” with two spaces does not match “Asha Khan” with one." },
    ],
  },
  "slug-generator": {
    seoTitle: "Slug Generator — Turn a Title into a Clean URL",
    seoDescription: "Create clean, readable URL slugs from any title. Choose dashes or underscores and copy the result. Free, with no sign-up.",
    intro: "A slug is the readable end of a web address, such as easy-dal-recipe in example.com/easy-dal-recipe. Type a title and get a slug that is safe to use in a link.",
    steps: ["Type or paste your title.", "Choose lowercase and a separator.", "Select Copy slug and paste it into your website editor."],
    example: { before: "10 Best Cafés in Pune (2026)!", after: "10-best-cafes-in-pune-2026", note: "Accents are simplified, symbols are removed and spaces become dashes." },
    tips: [
      "Prefer dashes. Google recommends hyphens over underscores for separating words in web addresses.",
      "Keep it short. Remove words that add no meaning, and leave out the year if you plan to update the page.",
      "Do not change the slug of a published page without setting up a redirect, or old links will stop working.",
    ],
    faq: [
      { q: "Why is my slug empty?", a: "The tool keeps English letters, numbers and dashes. A title written entirely in Hindi, Urdu or another script leaves nothing, so type an English or romanised version." },
      { q: "Do capital letters matter?", a: "On many servers, /About and /about are different addresses. Using only lowercase avoids the problem." },
    ],
  },
  "markdown-preview": {
    seoTitle: "Markdown Preview — Live Online Markdown Viewer",
    seoDescription: "Write Markdown and see the formatted result as you type, including tables and task lists. Free, with no account needed.",
    intro: "Markdown is a simple way to format text using ordinary characters. It is used for README files, notes and many chat apps. Type on one side and see the result on the other.",
    steps: ["Paste or type Markdown in the editor.", "Watch the preview update. Both sides scroll together.", "Select Copy Markdown when you are done."],
    example: { before: "## Shopping\n- Rice\n- **Two** lemons", after: "A heading that says “Shopping”, followed by a bulleted list in which “Two” is bold.", note: "Use one # for the biggest heading and up to six for the smallest." },
    tips: [
      "Use *one star* for italics, **two stars** for bold and `backticks` for code.",
      "Write links as [text](https://example.com).",
      "Tables work too: separate columns with | and put a row of dashes under the headings.",
      "A single line break is kept in this preview. Some other apps need a blank line, so check where you plan to publish.",
    ],
    faq: [
      { q: "Why does it look different on another website?", a: "Each website uses its own fonts and its own version of Markdown. This preview follows GitHub-style Markdown for things like tables, but not every GitHub feature." },
      { q: "Is my text saved?", a: "No. It disappears when you close or reload the page, so copy your work first." },
    ],
  },
  "diff-checker": {
    seoTitle: "Compare Two Texts Online — Free Diff Checker",
    seoDescription: "Paste two versions of a text and see added words in green and removed words in red. Free, and your text stays in your browser.",
    intro: "Did someone edit your paragraph, or send a contract that is “almost the same”? Paste both versions to see exactly which words changed.",
    steps: ["Paste the older version under Original.", "Paste the newer version under Updated.", "Read the result: green was added, red was removed."],
    example: { before: "Original: The fee is 500 rupees.\nUpdated: The fee is 650 rupees.", after: "The fee is [500 removed] [650 added] rupees.", note: "Small changes to a number or date are easy to miss by eye, and are often the ones that matter most." },
    tips: [
      "Put the older text on the left. Swapping the sides swaps the colours.",
      "Text copied from a PDF often has odd spacing. Run both versions through Remove Extra Spaces first.",
      "Capital letters count: “Fee” and “fee” show up as a change.",
    ],
    faq: [
      { q: "Can I compare two Word or PDF files?", a: "Not directly. Open each file, copy the text and paste it here. Pictures and formatting are not compared." },
      { q: "Is it safe for private documents?", a: "The comparison happens in your browser and the text is not uploaded. On a shared computer, clear the boxes or close the page when you finish." },
    ],
  },
  "email-extractor": {
    seoTitle: "Email Extractor — Find Email Addresses in Text",
    seoDescription: "Paste any text to pull out the email addresses with exact duplicates removed. Free, and processed in your browser.",
    intro: "Need the addresses from a long email thread, a sign-up sheet or a set of notes? Paste the text and get a clean list, one address per line.",
    steps: ["Paste the text.", "Check the list of addresses found.", "Select Copy Emails."],
    example: { before: "Write to asha@example.com or Ravi <ravi@example.org>. Asha: asha@example.com", after: "asha@example.com\nravi@example.org", note: "An address that appears twice is listed once." },
    tips: [
      "Duplicates are matched exactly, so Asha@example.com and asha@example.com both appear.",
      "Addresses written as “name at example dot com” are not detected.",
      "The tool checks that an address looks right, not that the mailbox exists.",
    ],
    faq: [
      { q: "May I email everyone on the list?", a: "Only if they agreed to hear from you or you have another lawful reason. Many countries restrict unsolicited marketing email, and it can also get your account blocked." },
      { q: "Can it read a web page or a PDF?", a: "It reads only the text you paste. Copy the text from the page or document first." },
    ],
  },
  "find-replace-remove-duplicates": {
    seoTitle: "Find and Replace Text, Remove Duplicate Lines Online",
    seoDescription: "Replace a word everywhere in your text, or remove repeated lines from a list. Free, instant and private in your browser.",
    intro: "Change a name everywhere in a document, or tidy a list that has repeats. The result appears in a second box, so your original text is not touched.",
    steps: ["Paste your text.", "Type what to find and what to replace it with.", "Turn on Remove duplicate lines if you need it, then select Copy Result."],
    example: { before: "apple\nbanana\napple", after: "apple\nbanana", note: "With Remove duplicate lines turned on, the first copy of each line stays in place." },
    tips: [
      "Leave Replace with empty to delete every match.",
      "Matching is case-sensitive: searching for “cat” does not change “Cat”.",
      "Parts of words match too. Replacing “art” also changes “start”. Add a space on each side to target a whole word.",
      "Two lines that differ by one space are not duplicates. Clean the spaces first.",
    ],
    faq: [
      { q: "Does removing duplicates sort my list?", a: "No. The lines keep their original order." },
      { q: "Can I search for symbols such as brackets or a full stop?", a: "Yes. Symbols are treated as ordinary characters and matched exactly as you type them." },
    ],
  },
};

export const getToolContent = (slug) => TOOL_CONTENT[slug] || null;
