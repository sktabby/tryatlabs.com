// Explanations shown under each tool. Keep them in step with what the tool does.
// Shape: { seoTitle, seoDescription, intro, steps[], table?, tips[], faq[{ q, a }] }

export const TOOL_CONTENT = {
  "compress-image": {
    seoTitle: "Compress Image to 20KB, 50KB, 100KB or Any Size",
    seoDescription: "Make a JPG, PNG or WebP photo smaller. Choose an exact size such as 20 KB, 50 KB or 100 KB for online forms. Free, and the photo is not uploaded.",
    intro: "Online forms often refuse a photo that is over 50 KB or 100 KB, while a phone photo can be several thousand KB. Pick the limit your form gives and this tool finds the best quality that fits under it.",
    steps: [
      "Choose a picture or drop it on the box.",
      "For a form, select JPG and then Target size. Tap 20, 50, 100 or 200 KB, or type your own limit.",
      "Select Compress, check the size and dimensions, then download.",
    ],
    table: {
      title: "Which setting to use",
      head: ["You need", "Setting"],
      rows: [
        ["A photo for an exam or job form", "JPG, Target size, the limit on the form"],
        ["Pictures for your website", "WebP, Quality about 75%"],
        ["An email attachment", "JPG, Target size 200 KB or more"],
        ["About half the file size", "Reduce %, 50"],
      ],
    },
    tips: [
      "Crop the photo first. Removing empty background leaves more of the file size for the face.",
      "Many forms accept only JPG or JPEG, so do not leave the output on WebP for them.",
      "Compress the original photo. Compressing an already compressed copy adds blur each time.",
    ],
    faq: [
      { q: "Why did my photo become smaller in width and height?", a: "Lower quality alone was not enough to reach your target, so the tool reduced the dimensions too. Choose a larger target if the photo must keep its size." },
      { q: "My form also asks for a minimum size, such as 20 KB to 50 KB. What should I do?", a: "Set the target to the upper limit. The tool goes as close to it as it can. A very simple or tiny picture can still end up below the minimum." },
      { q: "Why is the result not smaller than my original?", a: "The original was already compressed well. Keep it, or choose a lower quality or a smaller maximum width." },
    ],
  },
  "resize-image": {
    seoTitle: "Resize Image in Pixels or by Percentage",
    seoDescription: "Change the width and height of a photo in pixels or by percent. Keep the shape or set both sides. Free, with no upload or sign-up.",
    intro: "Use this when a website, form or printer asks for a certain number of pixels, such as 600 wide or 300 × 80 for a signature.",
    steps: [
      "Pick an image. Its current size appears next to the button.",
      "Type the new width. The height follows if Keep ratio is on.",
      "Choose a format and select Resize & Download.",
    ],
    table: {
      title: "Pixels for printing at 300 dots per inch",
      head: ["Print size", "Pixels"],
      rows: [
        ["4 × 6 inch photo", "1200 × 1800"],
        ["5 × 7 inch photo", "1500 × 2100"],
        ["A4 page", "2480 × 3508"],
        ["35 × 45 mm photo", "413 × 531"],
      ],
    },
    tips: [
      "Making a small picture larger does not add detail. It only spreads the same detail over more pixels.",
      "If you turn off Keep ratio, people can look stretched. Crop to the right shape first, then resize.",
      "PNG suits logos and screenshots. JPG gives a much smaller file for photos.",
    ],
    faq: [
      { q: "What is the difference between pixels and KB?", a: "Pixels measure width and height. KB measures how much space the file takes. Use this page for pixels and Compress Image for KB." },
      { q: "How do I convert centimetres to pixels?", a: "Divide the centimetres by 2.54 and multiply by the DPI. For 5 cm at 300 DPI: 5 ÷ 2.54 × 300 is about 591 pixels." },
    ],
  },
  "crop-image": {
    seoTitle: "Crop Image Online — Square, Passport, Portrait or Free",
    seoDescription: "Crop a photo by dragging a box, or use a square, passport 35:45, portrait or wide shape. Free, and your photo stays on your device.",
    intro: "Cut away what you do not need, or get the exact shape a form or social app asks for. The number beside the shapes shows how many pixels the result will have.",
    steps: [
      "Pick an image. A white box appears over it.",
      "Drag the box to move it and drag its corner to resize it, or choose a shape such as Square.",
      "Choose the format and select Crop & Download.",
    ],
    tips: [
      "Passport 35:45 gives the shape only. Check your country’s rules for head size, background and photo age.",
      "Moving the box keeps its shape. Dragging the corner changes it, so choose the shape again if you need it exact.",
      "The sliders do the same as dragging and are easier for small changes.",
    ],
    faq: [
      { q: "Does cropping reduce quality?", a: "The part you keep has the same pixels as before. Saving as JPG or WebP compresses it slightly. Choose PNG to avoid that, with a larger file." },
      { q: "How do I get a photo of 3.5 × 4.5 cm?", a: "Crop here with Passport 35:45. Then open Resize Image and set the width to 413 pixels, which is 3.5 cm at 300 DPI." },
    ],
  },
  "convert-image": {
    seoTitle: "Convert Image — PNG to JPG, WebP to JPG, JPG to WebP",
    seoDescription: "Convert WebP to JPG, PNG to JPG or JPG to WebP in your browser. Free, with no upload, no sign-up and no watermark.",
    intro: "Saved a picture as WebP and your app will not open it? Turn it into JPG. Building a website? Go the other way for smaller files.",
    steps: ["Pick an image. Its current type is shown.", "Choose WebP, JPG or PNG.", "Set the quality for JPG or WebP, then select Convert & Download."],
    table: {
      title: "Which format is best?",
      head: ["Format", "Good for", "Transparent background"],
      rows: [
        ["JPG", "Photos, forms, email", "No"],
        ["PNG", "Logos, screenshots, drawings", "Yes"],
        ["WebP", "Websites", "Yes"],
      ],
    },
    tips: [
      "Transparent areas become white in a JPG, because JPG cannot store transparency.",
      "Changing a JPG to PNG makes the file larger and does not bring back lost detail.",
      "Animated GIFs become a still picture of the first frame.",
    ],
    faq: [
      { q: "Can I convert iPhone HEIC photos?", a: "Only if your browser can open HEIC. Safari on recent Apple devices can. Chrome and Firefox usually cannot, and the tool will tell you." },
      { q: "Is the location in my photo kept?", a: "No. The picture is drawn again, so camera details and GPS location are not copied to the new file." },
    ],
  },
  "batch-processor": {
    seoTitle: "Batch Image Resizer and Converter — Many Photos at Once",
    seoDescription: "Compress, resize or convert many images together and download one ZIP file. Free, private and without sign-up.",
    intro: "Use one set of settings for a whole folder of product photos, event pictures or website images instead of opening them one by one.",
    steps: ["Pick several images together.", "Choose Compress, Resize or Convert, then the format, quality and maximum width.", "Select Process batch, check the sizes in the table and download the ZIP."],
    tips: [
      "Try two or three pictures first. When the quality looks right, run the full set.",
      "Phones have less memory. Process large photos in groups of about 20.",
      "If a file cannot be opened, it is skipped and named, and the others still finish.",
    ],
    faq: [
      { q: "Will it make small pictures larger?", a: "No. Maximum width only reduces wider pictures. Smaller ones keep their dimensions." },
      { q: "What if two photos have the same name?", a: "A number is added to the second one, so both are in the ZIP." },
    ],
  },
  "social-presets": {
    seoTitle: "Social Media Image Resizer — Instagram, YouTube, WhatsApp",
    seoDescription: "Resize one photo for Instagram posts and stories, YouTube thumbnails, WhatsApp, Facebook and LinkedIn. Free, with no upload.",
    intro: "Each app shows pictures in a different shape and cuts off the rest. Choose where the picture will go and get a file with the right size.",
    steps: ["Pick an image.", "Choose a preset, such as Instagram Post.", "Choose Cover to fill the frame or Contain to keep the whole picture, then export."],
    table: {
      title: "Sizes used by this tool",
      head: ["Where", "Pixels"],
      rows: [
        ["Instagram square post", "1080 × 1080"],
        ["Instagram portrait post", "1080 × 1350"],
        ["Instagram story or reel cover", "1080 × 1920"],
        ["YouTube thumbnail", "1280 × 720"],
        ["Facebook page cover", "851 × 315"],
        ["LinkedIn personal banner", "1584 × 396"],
        ["X header", "1500 × 500"],
        ["WhatsApp profile photo", "640 × 640"],
      ],
    },
    tips: [
      "Cover keeps the middle and cuts the edges. If a face is near the edge, crop the picture first.",
      "Keep text away from the edges of stories and banners, where buttons and profile photos cover it.",
      "Apps change their sizes from time to time. Check the app’s help page for an important campaign.",
    ],
    faq: [
      { q: "Why does my WhatsApp photo get cut?", a: "The profile photo is shown as a circle. Use the WhatsApp preset with Contain, so the whole picture fits, and keep the subject in the centre." },
      { q: "Is there a limit for YouTube thumbnails?", a: "YouTube has long asked for custom thumbnails under 2 MB. If yours is larger, choose JPG or run it through Compress Image." },
    ],
  },
};
