export function niceBytes(bytes = 0) {
  const units = ["B", "KB", "MB", "GB"];
  let n = bytes;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function extFromMime(mime = "") {
  if (mime.includes("png")) return "png";
  if (mime.includes("jpeg") || mime.includes("jpg")) return "jpg";
  if (mime.includes("webp")) return "webp";
  return "img";
}

/** photo.png + "resized" + image/jpeg -> photo-resized.jpg */
export function outputName(fileName, suffix, mime) {
  return `${fileName.replace(/\.[^.]+$/, "")}-${suffix}.${extFromMime(mime)}`;
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export async function fileToImage(file) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  try {
    // Not img.decode(): that waits while the tab is in the background.
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
  } catch {
    throw new Error("This browser could not open that image. Try a JPG, PNG or WebP file.");
  } finally {
    URL.revokeObjectURL(url);
  }
  // An SVG without a fixed size reports 0.
  if (!img.naturalWidth || !img.naturalHeight) throw new Error("This image has no fixed size, so it cannot be processed.");
  return img;
}

/** JPG has no transparency, so transparent areas need a colour or they turn black. */
export function drawToCanvas(img, width, height, opts = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const { sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight, mime = "" } = opts;
  if (mime === "image/jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export async function canvasToBlob(canvas, mime, quality) {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, quality));
  if (!blob) throw new Error("The image is too large for this browser. Try a smaller size.");
  // Some browsers cannot write WebP and quietly return a PNG instead.
  if (blob.type !== mime) throw new Error("This browser cannot save that format. Choose JPG or PNG.");
  return blob;
}

/**
 * Best quality that fits in maxBytes. If even low quality is too big,
 * the picture is made smaller step by step.
 */
export async function fitToSize(img, width, height, mime, maxBytes) {
  let w = width;
  let h = height;
  for (let step = 0; step < 14; step++) {
    const canvas = drawToCanvas(img, w, h, { mime });
    const smallest = await canvasToBlob(canvas, mime, 0.4);
    if (smallest.size <= maxBytes) {
      let best = { blob: smallest, quality: 0.4, w: canvas.width, h: canvas.height };
      let low = 0.4;
      let high = 0.95;
      for (let i = 0; i < 6; i++) {
        const mid = (low + high) / 2;
        const blob = await canvasToBlob(canvas, mime, mid);
        if (blob.size <= maxBytes) {
          best = { ...best, blob, quality: mid };
          low = mid;
        } else {
          high = mid;
        }
      }
      return best;
    }
    const shrink = Math.min(0.9, Math.max(0.5, Math.sqrt(maxBytes / smallest.size)));
    if (w * shrink < 16 || h * shrink < 16) break;
    w *= shrink;
    h *= shrink;
  }
  throw new Error("That file size is too small for this image. Try a larger target.");
}

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}
