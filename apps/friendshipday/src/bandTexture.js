import * as THREE from "three";

// Offscreen canvas used to build the band's surface texture.
const TEX_WIDTH = 1024;
const TEX_HEIGHT = 256;

const canvas = document.createElement("canvas");
canvas.width = TEX_WIDTH;
canvas.height = TEX_HEIGHT;
const ctx = canvas.getContext("2d");

// IMPORTANT UV note: THREE.TorusGeometry maps V=0 and V=1 (the canvas' top
// and bottom edges) to the tube's OUTER-facing surface, while V=0.5 (the
// canvas' vertical middle) maps to the INNER, hole-facing surface. If text
// were drawn across the full canvas height it would appear on both faces.
// So we only draw text in a middle horizontal band, leaving the top/bottom
// ~28% untouched — combined with `texture.offset.y = 0.5` (set once, on
// each texture below) this puts the middle text band on the outer visible
// face and the untouched edges on the inner hole-facing side. Shared by
// both the smooth and braided textures so both styles support embossed
// text the same way.
//
// `fontSize` (px) controls how large the repeated label is. Repeats are
// measured and tiled automatically to fill the band's circumference, so a
// smaller font naturally fits more repeats around — no separate "repeat
// count" setting needed.
function drawEmbossedRepeatingText(targetCtx, text, fontSize) {
  const label = (text || "").trim().toUpperCase();
  if (label.length === 0) return;

  const bandTop = TEX_HEIGHT * 0.28;
  const bandHeight = TEX_HEIGHT * 0.44;
  const bandCenterY = bandTop + bandHeight / 2;

  targetCtx.save();
  // Flip the whole repeating text strip 180° in place (rotate around its
  // own center) so it reads upside down.
  targetCtx.translate(TEX_WIDTH / 2, bandCenterY);
  targetCtx.rotate(Math.PI);
  targetCtx.translate(-TEX_WIDTH / 2, -bandCenterY);

  targetCtx.font = `bold ${fontSize}px 'Arial Black', Arial, sans-serif`;
  targetCtx.textBaseline = "middle";
  targetCtx.textAlign = "left";

  // Measure one repeat unit (text + gap) so it tiles seamlessly around
  // the full circumference of the band.
  const gap = "     •     ";
  const unit = label + gap;
  const unitWidth = targetCtx.measureText(unit).width;
  const repeats = Math.max(1, Math.ceil(TEX_WIDTH / unitWidth) + 1);

  // Stroke widths scale with font size so the embossed edge stays
  // proportional instead of looking like a thick blob at small sizes.
  const strokeScale = fontSize / 108;

  let x = 0;
  for (let i = 0; i < repeats; i++) {
    // Embossed look: dark stroke behind, bright fill on top.
    targetCtx.lineWidth = 6 * strokeScale;
    targetCtx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    targetCtx.strokeText(unit, x, bandCenterY + 3);

    targetCtx.fillStyle = "rgba(255, 255, 255, 0.92)";
    targetCtx.fillText(unit, x, bandCenterY);

    // Subtle highlight for a raised, embossed edge.
    targetCtx.lineWidth = 1.5 * strokeScale;
    targetCtx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    targetCtx.strokeText(unit, x, bandCenterY - 2);

    x += unitWidth;
  }
  targetCtx.restore();
}

/**
 * Redraw the smooth band texture with the given solid silicone color and
 * embossed text, then flag the texture for re-upload to the GPU.
 */
export function drawBandTexture(color, text, fontSize = 36) {
  // Solid silicone base color, full canvas.
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, TEX_WIDTH, TEX_HEIGHT);
  drawEmbossedRepeatingText(ctx, text, fontSize);
  bandTexture.needsUpdate = true;
}

export const bandTexture = new THREE.CanvasTexture(canvas);
bandTexture.wrapS = THREE.RepeatWrapping;
bandTexture.wrapT = THREE.RepeatWrapping;
bandTexture.colorSpace = THREE.SRGBColorSpace;
// Swaps outer/inner mapping so the middle text band lands on the visible
// outer face of the torus (see the UV note in drawBandTexture above).
bandTexture.offset.y = 0.5;

// ---------------------------------------------------------------------------
// Braided bracelet texture — a second, separate offscreen canvas/texture
// for the "Braided" band style, sharing the same torus geometry as the
// smooth style but with a woven pattern instead of a solid color + text
// (real braided friendship bracelets are pattern-based, not printed).
// ---------------------------------------------------------------------------
const braidedCanvas = document.createElement("canvas");
braidedCanvas.width = TEX_WIDTH;
braidedCanvas.height = TEX_HEIGHT;
const braidedCtx = braidedCanvas.getContext("2d");

// Lightens (positive percent) or darkens (negative) a "#rrggbb" color.
function shadeColor(hex, percent) {
  const num = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.min(255, Math.max(0, v));
  const r = clamp((num >> 16) + Math.round(2.55 * percent));
  const g = clamp(((num >> 8) & 0xff) + Math.round(2.55 * percent));
  const b = clamp((num & 0xff) + Math.round(2.55 * percent));
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Diagonal criss-cross weave in two shades of the chosen color, mimicking a
 * braided embroidery-floss friendship bracelet, with the same embossed
 * repeating text as the smooth style laid on top of the weave (real woven
 * friendship bracelets often do have a woven-in or embroidered word, so
 * this isn't unrealistic — just rendered as an overlay here rather than
 * actually woven into the pattern).
 */
export function drawBraidedTexture(color, text, fontSize) {
  const light = shadeColor(color, 24);
  const dark = shadeColor(color, -26);

  braidedCtx.fillStyle = dark;
  braidedCtx.fillRect(0, 0, TEX_WIDTH, TEX_HEIGHT);

  const stripe = 18;
  const step = stripe * 1.7;

  braidedCtx.strokeStyle = light;
  braidedCtx.lineWidth = stripe * 0.65;
  for (let offset = -TEX_HEIGHT; offset < TEX_WIDTH + TEX_HEIGHT; offset += step) {
    braidedCtx.beginPath();
    braidedCtx.moveTo(offset, 0);
    braidedCtx.lineTo(offset + TEX_HEIGHT, TEX_HEIGHT);
    braidedCtx.stroke();
  }

  // Cross-weave the other diagonal, darker, so the two passes read as
  // over-under threads rather than plain parallel stripes.
  braidedCtx.strokeStyle = "rgba(0, 0, 0, 0.22)";
  braidedCtx.lineWidth = stripe * 0.35;
  for (let offset = -TEX_HEIGHT; offset < TEX_WIDTH + TEX_HEIGHT; offset += step) {
    braidedCtx.beginPath();
    braidedCtx.moveTo(offset + TEX_HEIGHT, 0);
    braidedCtx.lineTo(offset, TEX_HEIGHT);
    braidedCtx.stroke();
  }

  drawEmbossedRepeatingText(braidedCtx, text, fontSize);

  braidedTexture.needsUpdate = true;
}

export const braidedTexture = new THREE.CanvasTexture(braidedCanvas);
braidedTexture.wrapS = THREE.RepeatWrapping;
braidedTexture.wrapT = THREE.RepeatWrapping;
braidedTexture.colorSpace = THREE.SRGBColorSpace;
// Same outer/inner swap as bandTexture above — required now that this
// texture also carries the same middle-band text (see the UV note above
// drawEmbossedRepeatingText).
braidedTexture.offset.y = 0.5;
