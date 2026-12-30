// Worked example under each tool. Outputs are what the tool really gives for the input.
export const EXAMPLES = {
  "base64-tool": {
    intro: "Encode a short text with an accent and a symbol, which break many simple encoders.",
    input: "Café ☕",
    output: "Q2Fmw6kg4piV",
    note: "Six characters became twelve. é takes two bytes and ☕ takes three, and Base64 then writes every three bytes as four characters.",
    mistakes: [
      "Pasting a full data URI. Remove the part up to and including base64, before decoding.",
      "Decoding the URL-safe version. Replace - with + and _ with / first.",
      "Using Base64 to hide a password. Anyone can decode it.",
    ],
  },
  "hash-generator": {
    intro: "The SHA-256 hash of the word hello, without a space or line break after it.",
    input: "hello",
    output: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
    note: "Add one space at the end and the hash becomes 5e3235a8346e…, with nothing in common. That is what makes hashes good at showing changes.",
    mistakes: [
      "Comparing with a command such as echo hello | sha256sum. echo adds a line break, so the hash differs. Use printf hello instead.",
      "Storing passwords as plain SHA-256. It is too fast to compute. Use bcrypt, scrypt or Argon2.",
      "Comparing hashes made with different algorithms. SHA-256 gives 64 characters and SHA-512 gives 128.",
    ],
  },
  "jwt-decoder": {
    intro: "A sample token made for this page. It is not used by any real service.",
    input:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJBc2hhIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.CbYywa4icTiiHUXkiQXe2sj2D9F92McNuvLNUrL_l0g",
    output: '{\n  "sub": "42",\n  "name": "Asha",\n  "iat": 1767225600,\n  "exp": 1767229200\n}',
    note: "iat is when the token was issued and exp is when it stops working. Here they are 3,600 seconds apart, so the token lasted one hour from 1 January 2026, 00:00 UTC.",
    mistakes: [
      "Pasting the word Bearer along with the token. Copy only the part after it.",
      "Trusting a token because it decodes. Your server must check the signature.",
      "Reading exp as milliseconds. It is in seconds, so multiply by 1,000 before using it with a JavaScript Date.",
    ],
  },
  "timestamp-generator": {
    intro: "Paste a timestamp from a log or a database into Timestamp → Date.",
    input: "1767225600",
    output: "2026-01-01T00:00:00.000Z",
    note: "The Z means UTC. In India the same moment is 5:30 in the morning on 1 January 2026, and the Human line shows your own local time.",
    mistakes: [
      "Mixing seconds and milliseconds. A date in 1970 usually means seconds were read as milliseconds.",
      "Typing a date without a time zone and expecting UTC. It is read as your local time. Add Z for UTC.",
      "Storing local time in a database. Store UTC and convert when you show it.",
    ],
  },
  "url-encode-decode": {
    intro: "Make a search phrase safe to put after ?q= in a link.",
    input: "tea & coffee, 50% off",
    output: "tea%20%26%20coffee%2C%2050%25%20off",
    note: "Without encoding, the & would start a new parameter and the server would receive only “tea ”.",
    mistakes: [
      "Encoding a whole address. The : and / are encoded too, and the link stops working. Encode only the values.",
      "Encoding twice. %20 turns into %2520, which shows up as %20 on the page.",
      "Expecting + to decode to a space. Forms use + for spaces, but this tool leaves it as +.",
    ],
  },
  "uuid-generator": {
    intro: "Every run gives new values. This is what one version 4 UUID looks like.",
    input: "Count: 1",
    output: "3f2b8c1e-9d47-4a6b-8e15-7c0a2d5f9b34",
    note: "The 4 at the start of the third group shows the version. The first character of the fourth group is always 8, 9, a or b. The other 122 bits are random.",
    mistakes: [
      "Storing UUIDs as text in a large table. A native uuid type or 16 bytes is smaller and faster.",
      "Using a UUID as a secret link by itself. Check permissions as well.",
      "Expecting them to sort by time. Version 4 is random; version 7 was designed for sorting.",
    ],
  },
  "json-formatter": {
    intro: "A compact API response, formatted with two spaces.",
    input: '{"order":17,"items":["pen","notebook"],"paid":true}',
    output: '{\n  "order": 17,\n  "items": [\n    "pen",\n    "notebook"\n  ],\n  "paid": true\n}',
    note: "Only the spacing changes. Minify turns it back into the single line.",
    mistakes: [
      "Using single quotes. JSON needs double quotes around names and text.",
      "Leaving a comma after the last item. Auto-fix removes it.",
      "Very large whole numbers. Above 9,007,199,254,740,991 the last digits can change, so send long IDs as text.",
    ],
  },
  "regex-tester": {
    intro: "Find two email addresses and split each into name and domain. The pattern is on the first line and the text on the second.",
    input: "(\\w+)@(\\w+)\\.com\nWrite to asha@example.com or ravi@shop.com",
    output:
      "2 matches\n1. asha@example.com   [position 9]\n   group 1: asha\n   group 2: example\n2. ravi@shop.com   [position 29]\n   group 1: ravi\n   group 2: shop",
    note: "Positions start at 0. This short pattern is for learning: it misses real addresses such as first.last@example.co.in.",
    mistakes: [
      "Writing . for a real dot. An unescaped dot matches any character, so use \\.",
      "Using .* where .*? is needed. The first takes as much text as it can.",
      "Forgetting ^ and $ when checking input. Without them, part of the text is enough to match.",
    ],
  },
  "lorem-ipsum-generator": {
    intro: "This is the text in the box when you open the page. Generate makes new random text each time.",
    input: "Opening text",
    output: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    note: "For a card or a button, choose words. For an article layout, choose paragraphs.",
    mistakes: [
      "Testing only with tidy filler. Try a very long name and an empty value too.",
      "Forgetting to replace it. Search your project for “lorem” before you publish.",
      "Judging a design with it alone. Real headings and numbers often need more room.",
    ],
  },
  "random-string-generator": {
    intro: "Every run is different. This shows the format with the opening settings.",
    input: "Length 32, a–z, A–Z and 0–9",
    output: "q7Zt2LmXc9RbV4nHs8KwEy3GpUd6JfTa",
    note: "There are 62 possible characters in each place, so 32 places give about 190 bits of randomness. Do not use the string printed here; generate your own.",
    mistakes: [
      "Using Math.random() for tokens in your own code. Use crypto.getRandomValues() or your language’s secure generator.",
      "Putting a real secret in code that goes to GitHub. Keep it in an environment variable.",
      "Adding symbols to a string that goes in a URL. Characters such as & and # have a meaning there.",
    ],
  },
  "url-parser": {
    intro: "A shop link with a filter, a repeated parameter and a section name.",
    input: "https://shop.example.com:8080/shoes?size=9&tag=red&tag=new%20in#reviews",
    output:
      '{\n  "protocol": "https:",\n  "hostname": "shop.example.com",\n  "host": "shop.example.com:8080",\n  "port": "8080",\n  "pathname": "/shoes",\n  "search": "?size=9&tag=red&tag=new%20in",\n  "params": [\n    {\n      "name": "size",\n      "value": "9"\n    },\n    {\n      "name": "tag",\n      "value": "red"\n    },\n    {\n      "name": "tag",\n      "value": "new in"\n    }\n  ],\n  "hash": "#reviews"\n}',
    note: "The value new%20in is shown decoded. The part after # stays in the browser and is never sent to the server.",
    mistakes: [
      "Leaving out https://. The browser cannot tell a domain from a path without it.",
      "Expecting a port for normal links. It is empty when the default, 443 or 80, is used.",
      "Judging a link by its first words. In example.com.login.test the real site is login.test.",
    ],
  },
  "nanoid-generator": {
    intro: "Every run is different. This shows the format with the default length.",
    input: "Length 21, one ID",
    output: "V1StGXR8_Z5jdHi6B-myT",
    note: "Each character is one of 64 (letters, digits, _ and -), so 21 characters carry 126 bits, slightly more than a version 4 UUID in 15 fewer characters.",
    mistakes: [
      "Shortening too far. Eight characters are fine for a demo, but a repeat becomes as likely as not after about 20 million IDs.",
      "Changing letters to lowercase later. NanoIDs are case-sensitive, so two different IDs could become the same.",
      "Using them as passwords for people. They are hard to type.",
    ],
  },
};
