import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import {
  drawBandTexture,
  bandTexture,
  drawBraidedTexture,
  braidedTexture,
} from "./bandTexture.js";

// ---------------------------------------------------------------------------
// DOM references
// ---------------------------------------------------------------------------
const video = document.getElementById("video");
const overlay = document.getElementById("overlay");
const statusEl = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const switchCameraBtn = document.getElementById("switchCameraBtn");
const captureBtn = document.getElementById("captureBtn");
const captureFlash = document.getElementById("captureFlash");
const bandTextInput = document.getElementById("bandText");
const textPresetButtons = document.querySelectorAll(".chip[data-text]");
const textSizeInput = document.getElementById("textSize");
const textSizeValue = document.getElementById("textSizeValue");
const swatches = document.querySelectorAll(".swatch");
const styleButtons = document.querySelectorAll(".chip[data-style]");
const bandSizeInput = document.getElementById("bandSize");
const bandSizeValue = document.getElementById("bandSizeValue");
const bandFitInput = document.getElementById("bandFit");
const bandFitValue = document.getElementById("bandFitValue");

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
let stream = null;
let handLandmarker = null;
let rafId = null;
let running = false;

// "user" = front/selfie camera (mirrored, like a mirror), "environment" =
// back camera (shown un-mirrored, like a normal camera viewfinder). All the
// mirroring math below reads this so switching cameras stays correct.
let currentFacingMode = "user";

let currentColor = "#e53935";
let currentText = bandTextInput.value;
let currentFontSize = parseFloat(textSizeInput.value);
// "smooth" (silicone), "braided", or "beaded" — which alternate band mesh
// is currently visible, in both the AR view and the 3D preview.
let currentBandStyle = "smooth";

// User-adjustable fit controls (see the "Band size" / "Slide on arm" sliders).
// The defaults below are already corrected for typical hand proportions, but
// camera distance and individual arm thickness vary enough that a single
// hardcoded constant can't nail it for everyone on a depth-less monocular
// feed — these let the user dial in an exact fit live.
let sizeMultiplier = parseFloat(bandSizeInput.value);
let fitOffset = parseFloat(bandFitInput.value);

// Smoothed transform state (null until first detection each session).
let smoothedPosition = null; // THREE.Vector3
let smoothedQuaternion = null; // THREE.Quaternion
let smoothedRadius = null; // number
const SMOOTH_FACTOR = 0.28;

// Rotation gets its own, much steadier smoothing. Sliding your hand around
// the frame (pure translation, no real wrist twist) still perturbs the
// estimated 3D world landmarks a little — monocular pose estimation isn't
// perfectly translation-invariant — and at the same SMOOTH_FACTOR as
// position, that noise reads as the band visibly spinning as you move your
// hand. A slower rotation smoothing factor absorbs that per-frame wobble,
// and the ROTATION_DEADZONE below additionally ignores frame-to-frame
// orientation changes too small to be a deliberate twist. A real wrist
// rotation happens gradually over many frames, well past the deadzone, so
// it still tracks correctly — just without the jitter from movement alone.
const ROTATION_SMOOTH_FACTOR = 0.1;
const ROTATION_DEADZONE_RAD = THREE.MathUtils.degToRad(1.5);

// ---------------------------------------------------------------------------
// three.js scene setup
// ---------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({
  canvas: overlay,
  alpha: true,
  antialias: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
// ACES filmic tone mapping is what makes PBR highlights/reflections (below)
// roll off believably instead of just clipping to flat white — a big part
// of why plainly-lit three.js materials tend to look "flat" or "plasticky".
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 0, 5);
camera.lookAt(0, 0, 0);

// A generic, procedural "room" used as an environment map so the band
// picks up soft, believable reflections and specular highlights instead of
// being lit by flat directional lights alone — this is most of what makes
// a PBR material read as an actual physical (semi-glossy silicone) object
// rather than a flat-shaded shape. No external HDR asset needed.
const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
pmremGenerator.dispose();

// Lighting is intentionally lighter than before now that scene.environment
// supplies soft ambient-ish fill on its own; the key light remains to give
// the band a clear, directional specular highlight as it rotates.
const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
scene.add(ambientLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
keyLight.position.set(2, 3, 4);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
fillLight.position.set(-3, -1, 2);
scene.add(fillLight);

// Unit-scale torus; per-frame we scale the whole mesh via setScalar(radius)
// rather than rebuilding geometry every frame. Radial segments bumped up
// (20 -> 32) for a rounder cross-section — with real reflections now in
// play (via scene.environment), a coarser tube shows up as faceting in the
// specular highlight as the band rotates.
const bandGeometry = new THREE.TorusGeometry(1, 0.16, 32, 100);
// MeshPhysicalMaterial's clearcoat layer is what sells "silicone/rubber":
// a mostly-matte base color with a thin, separately-rough glossy top coat,
// which is exactly how real silicone wristbands actually look and behave
// under light — MeshStandardMaterial alone can't represent that second
// layer.
const bandMaterial = new THREE.MeshPhysicalMaterial({
  map: bandTexture,
  roughness: 0.6,
  metalness: 0,
  clearcoat: 0.35,
  clearcoatRoughness: 0.25,
  envMapIntensity: 0.85,
});
const bandMesh = new THREE.Mesh(bandGeometry, bandMaterial);
bandMesh.visible = true; // "Smooth" is the default style; toggled by applyBandStyle()

// Braided style: same torus geometry, a woven two-tone texture instead of
// a solid color + text (real braided bracelets are pattern-based, not
// printed), and a more matte/fabric-like finish — higher roughness, barely
// any clearcoat, since embroidery floss doesn't have silicone's glossy sheen.
const braidedMaterial = new THREE.MeshPhysicalMaterial({
  map: braidedTexture,
  roughness: 0.85,
  metalness: 0,
  clearcoat: 0.05,
  clearcoatRoughness: 0.6,
  envMapIntensity: 0.5,
});
const braidedMesh = new THREE.Mesh(bandGeometry, braidedMaterial);
braidedMesh.visible = false;

// Beaded style: a genuinely different shape rather than a re-skinned torus
// — a ring of individual beads. Plain round color beads share one
// geometry/material (so recoloring is just updating beadMaterial.color
// once); when there's band text, alphabet tile beads spelling it out are
// interspersed between them, like a real "name bracelet" made of letter
// pony beads. Because the sequence of letters-vs-spacers depends on the
// text itself, this group's contents get rebuilt (not just recolored)
// whenever text or color changes — see rebuildBeadedGroups() below.
const BEAD_COUNT = 26;
const beadGeometry = new THREE.SphereGeometry(0.2, 16, 16);
const beadMaterial = new THREE.MeshPhysicalMaterial({
  color: currentColor,
  roughness: 0.35,
  metalness: 0,
  clearcoat: 0.5,
  clearcoatRoughness: 0.15,
  envMapIntensity: 0.9,
});

// Barrel-shaped beads for letters: a cylinder pre-rotated so its flat caps
// face local +Z/-Z (instead of the default +Y/-Y), so each one only needs a
// rotation that points +Z outward along the ring's radius. Thickness is
// close to the round beads' own diameter (0.4) rather than a thin disc —
// a thin tile reads as a flat coin stuck onto the ring wherever it appears,
// clashing with the round beads' actual volume right next to it.
const LETTER_BEAD_RADIUS = 0.22;
const letterBeadGeometry = new THREE.CylinderGeometry(
  LETTER_BEAD_RADIUS,
  LETTER_BEAD_RADIUS,
  0.34,
  20
);
letterBeadGeometry.rotateX(Math.PI / 2);

// One small canvas texture per unique character, generated on demand and
// cached (redrawn in place, not regenerated, when the color changes) so
// repeated letters and repeated rebuilds reuse the same GPU texture.
const LETTER_TEX_SIZE = 128;
const letterMaterialCache = new Map(); // char -> { canvas, ctx, texture, material }

function getLetterEntry(char) {
  let entry = letterMaterialCache.get(char);
  if (!entry) {
    const canvas = document.createElement("canvas");
    canvas.width = LETTER_TEX_SIZE;
    canvas.height = LETTER_TEX_SIZE;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.4,
      metalness: 0,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.9,
    });
    entry = { canvas, ctx, texture, material };
    letterMaterialCache.set(char, entry);
  }
  return entry;
}

function drawLetterTexture(char) {
  const { ctx, texture } = getLetterEntry(char);
  ctx.fillStyle = currentColor;
  ctx.beginPath();
  ctx.arc(LETTER_TEX_SIZE / 2, LETTER_TEX_SIZE / 2, LETTER_TEX_SIZE / 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.font = `bold ${LETTER_TEX_SIZE * 0.62}px 'Arial Black', Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cx = LETTER_TEX_SIZE / 2;
  const cy = LETTER_TEX_SIZE / 2 + LETTER_TEX_SIZE * 0.03;

  ctx.lineWidth = LETTER_TEX_SIZE * 0.06;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
  ctx.strokeText(char, cx, cy + 2);

  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.fillText(char, cx, cy);
  ctx.restore();

  texture.needsUpdate = true;
}

// Cycles through the label, alternating a letter (or a spacer for a space)
// with a plain spacer bead, repeating until BEAD_COUNT slots are filled —
// the same "tile to fill the circumference" idea as the smooth band's
// text, just in discrete bead slots instead of continuous pixels. `null`
// entries are plain round beads.
function buildBeadSequence(label) {
  if (label.length === 0) {
    return new Array(BEAD_COUNT).fill(null);
  }
  const sequence = [];
  let i = 0;
  while (sequence.length < BEAD_COUNT) {
    const ch = label[i % label.length];
    sequence.push(ch === " " ? null : ch);
    if (sequence.length < BEAD_COUNT) {
      sequence.push(null); // spacer bead between letters
    }
    i++;
  }
  return sequence.slice(0, BEAD_COUNT);
}

// Negative Z (rather than positive) so each letter bead's "up" is flipped
// 180° from the torus-based styles' text, matching the same upside-down
// orientation there.
const BEAD_RING_AXIS = new THREE.Vector3(0, 0, -1);

function populateBeadGroup(group) {
  while (group.children.length > 0) {
    group.remove(group.children[0]);
  }

  const label = currentText.trim().toUpperCase();
  const sequence = buildBeadSequence(label);

  sequence.forEach((ch, i) => {
    const angle = (i / sequence.length) * Math.PI * 2;
    const radial = new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0);

    let bead;
    if (ch === null) {
      bead = new THREE.Mesh(beadGeometry, beadMaterial);
    } else {
      drawLetterTexture(ch);
      bead = new THREE.Mesh(letterBeadGeometry, getLetterEntry(ch).material);
      // Orient so the textured face points radially outward, with "up"
      // fixed to the ring's own axis (not world space) so every letter
      // reads upright relative to the band itself as it rotates — a
      // lookAt() here would flip unpredictably at some angles since its
      // default up-vector heuristic breaks down at the top/bottom of a
      // full 360° ring.
      const tangent = new THREE.Vector3()
        .crossVectors(BEAD_RING_AXIS, radial)
        .normalize();
      const basis = new THREE.Matrix4().makeBasis(tangent, BEAD_RING_AXIS, radial);
      bead.quaternion.setFromRotationMatrix(basis);
    }
    // Same unit circle (radius 1, local XY plane) the smooth torus's main
    // ring lies on, so all three styles line up under the same transform.
    bead.position.copy(radial);
    group.add(bead);
  });
}

const beadedGroup = new THREE.Group();
beadedGroup.visible = false;

// The three styles share one parent group so the per-frame hand-tracked
// transform (position/quaternion/scale) only needs to be applied once, to
// the group — applyBandStyle() below just toggles which child is visible.
const bandGroup = new THREE.Group();
bandGroup.add(bandMesh, braidedMesh, beadedGroup);
bandGroup.visible = false;
scene.add(bandGroup);

// Invisible stand-in for the real arm, used purely to occlude the far half
// of the band. A monocular webcam gives us no real depth data, so without
// this the whole torus just draws on top of the video and both the near
// and far side of the ring show through — it reads as a flat ring floating
// in front of the arm rather than something actually worn. This cylinder
// is shaped/positioned/scaled identically to the band every frame; its
// material writes to the depth buffer but not the color buffer
// (colorWrite: false), and it renders first (renderOrder -1). So when the
// band draws afterward, whichever of its fragments are farther from the
// camera than this invisible "arm" fail the depth test and never reach the
// screen, while the genuinely nearer fragments still do — faking real
// occlusion by the arm.
const ARM_OCCLUDER_RADIUS = 1; // fraction of the band's own radius
const armOccluderGeometry = new THREE.CylinderGeometry(
  ARM_OCCLUDER_RADIUS,
  ARM_OCCLUDER_RADIUS,
  4,
  32,
  1,
  false
);
armOccluderGeometry.rotateX(Math.PI / 2); // cylinder axis Y -> Z, matching the torus's hole axis
const armOccluderMaterial = new THREE.MeshBasicMaterial({ colorWrite: false });
const armOccluderMesh = new THREE.Mesh(armOccluderGeometry, armOccluderMaterial);
armOccluderMesh.renderOrder = -1;
armOccluderMesh.visible = false;
scene.add(armOccluderMesh);

// ---------------------------------------------------------------------------
// Standalone 3D preview — a small always-on viewer (no camera required)
// where the user can drag to spin the band 360° and see exactly how the
// current color/text/size customization looks. It reuses bandGeometry and
// bandMaterial directly (not clones), so any customization change updates
// both this preview and the AR view together automatically.
// ---------------------------------------------------------------------------
const previewCanvas = document.getElementById("previewCanvas");
const previewWrap = previewCanvas.parentElement;

const previewRenderer = new THREE.WebGLRenderer({
  canvas: previewCanvas,
  antialias: true,
  alpha: true,
});
previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
previewRenderer.toneMapping = THREE.ACESFilmicToneMapping;
previewRenderer.toneMappingExposure = 1.1;
previewRenderer.outputColorSpace = THREE.SRGBColorSpace;

const previewScene = new THREE.Scene();
previewScene.environment = scene.environment; // reuse the same generated environment map

const previewCamera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
previewCamera.position.set(0, 0.2, 3.2);
previewCamera.lookAt(0, 0, 0);

const previewAmbient = new THREE.AmbientLight(0xffffff, 0.35);
previewScene.add(previewAmbient);
const previewKeyLight = new THREE.DirectionalLight(0xffffff, 1.1);
previewKeyLight.position.set(2, 3, 4);
previewScene.add(previewKeyLight);
const previewFillLight = new THREE.DirectionalLight(0xffffff, 0.3);
previewFillLight.position.set(-3, -1, 2);
previewScene.add(previewFillLight);

// Same three style meshes/materials as the AR band (not clones — recolor or
// retext once, and both this preview and the AR view update together), just
// a fixed, pleasant display size/tilt here instead of the hand-tracked
// transform. Wrapped in a group for the same reason as bandGroup above:
// drag/auto-rotate only needs to touch the group, applyBandStyle() toggles
// which child is visible.
const previewSmoothMesh = new THREE.Mesh(bandGeometry, bandMaterial);
const previewBraidedMesh = new THREE.Mesh(bandGeometry, braidedMaterial);
previewBraidedMesh.visible = false;
const previewBeadedGroup = new THREE.Group();
previewBeadedGroup.visible = false;

const previewBandGroup = new THREE.Group();
previewBandGroup.add(previewSmoothMesh, previewBraidedMesh, previewBeadedGroup);
previewBandGroup.rotation.x = THREE.MathUtils.degToRad(75); // tilt so the ring isn't viewed flat-on/edge-on
previewScene.add(previewBandGroup);

function resizePreview() {
  const rect = previewWrap.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width));
  const height = Math.max(1, Math.round(rect.height));
  previewRenderer.setSize(width, height, false);
  previewCamera.aspect = width / height;
  previewCamera.updateProjectionMatrix();
}
window.addEventListener("resize", resizePreview);
resizePreview();

// Drag-to-rotate (pointer events cover mouse + touch + pen in one), with a
// gentle auto-spin that runs by default and resumes a moment after the
// user lets go — so the band is always slowly showing itself off even
// without interaction, per the "let me see it turn around" ask.
let previewAutoRotate = true;
let previewDragging = false;
let previewLastPointerX = 0;
let previewLastPointerY = 0;
let previewResumeTimeoutId = null;

previewCanvas.addEventListener("pointerdown", (e) => {
  previewDragging = true;
  previewAutoRotate = false;
  previewLastPointerX = e.clientX;
  previewLastPointerY = e.clientY;
  previewCanvas.setPointerCapture(e.pointerId);
  if (previewResumeTimeoutId !== null) clearTimeout(previewResumeTimeoutId);
});

previewCanvas.addEventListener("pointermove", (e) => {
  if (!previewDragging) return;
  const dx = e.clientX - previewLastPointerX;
  const dy = e.clientY - previewLastPointerY;
  previewLastPointerX = e.clientX;
  previewLastPointerY = e.clientY;
  previewBandGroup.rotation.y += dx * 0.012;
  previewBandGroup.rotation.x += dy * 0.012;
});

function endPreviewDrag() {
  if (!previewDragging) return;
  previewDragging = false;
  previewResumeTimeoutId = setTimeout(() => {
    previewAutoRotate = true;
  }, 1500);
}
previewCanvas.addEventListener("pointerup", endPreviewDrag);
previewCanvas.addEventListener("pointercancel", endPreviewDrag);
previewCanvas.addEventListener("pointerleave", endPreviewDrag);

// Runs continuously regardless of camera state — it's just showing the
// current customization, not anything hand-tracked.
function previewRenderLoop() {
  if (previewAutoRotate) {
    previewBandGroup.rotation.y += 0.006;
  }
  previewRenderer.render(previewScene, previewCamera);
  requestAnimationFrame(previewRenderLoop);
}
requestAnimationFrame(previewRenderLoop);

// ---------------------------------------------------------------------------
// Resize handling — keep renderer + camera aspect + video/canvas in sync.
// ---------------------------------------------------------------------------
function resize() {
  const rect = overlay.parentElement.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width));
  const height = Math.max(1, Math.round(rect.height));

  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

// ---------------------------------------------------------------------------
// Hand landmarker setup
// ---------------------------------------------------------------------------
async function createHandLandmarker() {
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.17/wasm"
  );
  return HandLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
      delegate: "GPU",
    },
    runningMode: "VIDEO",
    numHands: 1,
  });
}

// ---------------------------------------------------------------------------
// Math helpers
// ---------------------------------------------------------------------------

// Projects a point given in normalized device coordinates (-1..1) onto the
// world plane z=0, given our fixed camera setup. We don't have real depth
// calibration from a single webcam, so we anchor everything to this plane
// and derive on-screen position/size from the 2D landmarks — the standard,
// pragmatic approach for monocular hand-AR.
function ndcToWorldPlane(ndcX, ndcY, cam) {
  const depth = cam.position.z;
  const vFov = (cam.fov * Math.PI) / 180;
  const halfHeight = depth * Math.tan(vFov / 2);
  const halfWidth = halfHeight * cam.aspect;
  return new THREE.Vector3(ndcX * halfWidth, ndcY * halfHeight, 0);
}

// Mirrors (front camera only) and converts a world (hand-relative,
// metric-ish) landmark into a THREE.Vector3, matching the video
// presentation for whichever camera is currently active.
function worldLandmarkToVector(lm) {
  const mirrorX = currentFacingMode === "user" ? -1 : 1;
  return new THREE.Vector3(mirrorX * lm.x, -lm.y, lm.z);
}

// ---------------------------------------------------------------------------
// Per-frame band placement
// ---------------------------------------------------------------------------
function updateBandFromLandmarks(landmarks, worldLandmarks) {
  const wrist2d = landmarks[0];
  const indexMcp2d = landmarks[5];
  const middleMcp2d = landmarks[9];
  const pinkyMcp2d = landmarks[17];

  // --- Position -----------------------------------------------------------
  // Mirror X manually (front camera's video is CSS-mirrored, canvas is
  // not; back camera is un-mirrored) so positions line up with what the
  // user sees, on whichever camera is currently active.
  const mirrorX = currentFacingMode === "user" ? -1 : 1;
  const toNdc = (lm) => ({ x: mirrorX * (lm.x * 2 - 1), y: -(lm.y * 2 - 1) });

  const wristNdc = toNdc(wrist2d);
  const indexNdc = toNdc(indexMcp2d);
  const middleNdc = toNdc(middleMcp2d);
  const pinkyNdc = toNdc(pinkyMcp2d);

  const wristWorld = ndcToWorldPlane(wristNdc.x, wristNdc.y, camera);
  const indexWorld = ndcToWorldPlane(indexNdc.x, indexNdc.y, camera);
  const middleWorld = ndcToWorldPlane(middleNdc.x, middleNdc.y, camera);
  const pinkyWorld = ndcToWorldPlane(pinkyNdc.x, pinkyNdc.y, camera);

  const handMidWorld = indexWorld.clone().add(pinkyWorld).multiplyScalar(0.5);
  const forearmDir = wristWorld.clone().sub(handMidWorld).normalize();

  // Small push toward the forearm past the wrist landmark, adjustable live
  // via the "Slide on arm" slider (fitOffset) so the band can be nudged up
  // toward the hand or down toward the elbow until it sits on the wrist.
  const PUSH_FACTOR = 0.18 + fitOffset;
  const knuckleSpan = indexWorld.distanceTo(pinkyWorld);
  const targetPosition = wristWorld
    .clone()
    .add(forearmDir.multiplyScalar(knuckleSpan * PUSH_FACTOR));

  // --- Size -----------------------------------------------------------
  // Wrist radius approximated from hand proportions. We deliberately take
  // TWO independent 2D measurements — knuckle span (across the hand) and
  // palm length (wrist to middle-knuckle, along the hand) — and use
  // whichever is currently LARGER:
  //
  //   - Twisting the wrist (rotating around the forearm axis, the natural
  //     motion for showing the band off) foreshortens the knuckle span
  //     toward zero as it's viewed edge-on, while palm length barely
  //     changes, since that rotation happens around an axis roughly
  //     parallel to it.
  //   - Tilting the forearm toward/away from the camera does the reverse:
  //     palm length foreshortens while knuckle span is largely unaffected.
  //
  // A single measurement shrinks the band under one of those rotations even
  // though the real wrist hasn't gotten smaller. Taking the max of two
  // roughly-perpendicular measurements means at least one stays close to
  // its true, un-foreshortened value in both cases, so the band holds its
  // size as the hand rotates instead of visibly shrinking.
  const KNUCKLE_TO_RADIUS = 0.76; // applied to knuckleSpan / 2
  const PALM_LENGTH_TO_RADIUS = 0.29; // applied to palmLength directly
  const palmLength = wristWorld.distanceTo(middleWorld);
  const radiusFromKnuckles = (knuckleSpan / 2) * KNUCKLE_TO_RADIUS;
  const radiusFromPalmLength = palmLength * PALM_LENGTH_TO_RADIUS;
  // `sizeMultiplier` (the "Band size" slider) scales this live so it can be
  // matched exactly to the user's arm and camera distance.
  const targetRadius =
    Math.max(radiusFromKnuckles, radiusFromPalmLength) * sizeMultiplier;

  // --- Rotation -------------------------------------------------------
  // Built from true 3D world landmarks (hand-relative metric coordinates),
  // not a 2D image angle + depth hack — this is what makes the ring's
  // orientation correct as the wrist turns in any direction.
  const wristW = worldLandmarkToVector(worldLandmarks[0]);
  const indexMcpW = worldLandmarkToVector(worldLandmarks[5]);
  const pinkyMcpW = worldLandmarkToVector(worldLandmarks[17]);
  const handMidW = indexMcpW.clone().add(pinkyMcpW).multiplyScalar(0.5);

  const zAxis = wristW.clone().sub(handMidW).normalize(); // forearm axis = torus's through-hole axis
  const xRaw = pinkyMcpW.clone().sub(indexMcpW).normalize(); // across the wrist
  const xAxis = xRaw
    .clone()
    .sub(zAxis.clone().multiplyScalar(xRaw.dot(zAxis)))
    .normalize();
  const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
  const xAxisOrtho = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();

  const basis = new THREE.Matrix4().makeBasis(xAxisOrtho, yAxis, zAxis);
  const targetQuat = new THREE.Quaternion().setFromRotationMatrix(basis);

  // --- Smoothing --------------------------------------------------------
  if (smoothedPosition === null) {
    smoothedPosition = targetPosition.clone();
    smoothedQuaternion = targetQuat.clone();
    smoothedRadius = targetRadius;
  } else {
    smoothedPosition.lerp(targetPosition, SMOOTH_FACTOR);
    smoothedRadius += (targetRadius - smoothedRadius) * SMOOTH_FACTOR;

    // See ROTATION_DEADZONE_RAD above: ignore orientation changes too small
    // to be a deliberate wrist twist (translation-induced jitter), and ease
    // into real ones slowly so quick hand movement can't read as spinning.
    if (smoothedQuaternion.angleTo(targetQuat) > ROTATION_DEADZONE_RAD) {
      smoothedQuaternion.slerp(targetQuat, ROTATION_SMOOTH_FACTOR);
    }
  }

  bandGroup.position.copy(smoothedPosition);
  bandGroup.quaternion.copy(smoothedQuaternion);
  bandGroup.scale.setScalar(smoothedRadius);
  bandGroup.visible = true;

  armOccluderMesh.position.copy(smoothedPosition);
  armOccluderMesh.quaternion.copy(smoothedQuaternion);
  armOccluderMesh.scale.setScalar(smoothedRadius);
  armOccluderMesh.visible = true;
}

function hideBand() {
  bandGroup.visible = false;
  armOccluderMesh.visible = false;
  smoothedPosition = null;
  smoothedQuaternion = null;
  smoothedRadius = null;
}

// ---------------------------------------------------------------------------
// Render loop
// ---------------------------------------------------------------------------
function renderLoop() {
  if (!running) return;

  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    const nowMs = performance.now();
    const result = handLandmarker.detectForVideo(video, nowMs);

    if (
      result.landmarks &&
      result.landmarks.length > 0 &&
      result.worldLandmarks &&
      result.worldLandmarks.length > 0
    ) {
      updateBandFromLandmarks(result.landmarks[0], result.worldLandmarks[0]);
      statusEl.style.display = "none";
    } else {
      hideBand();
      statusEl.style.display = "block";
      statusEl.textContent =
        "No hand detected — show your whole hand (fingers included) to the camera.";
    }
  }

  renderer.render(scene, camera);
  rafId = requestAnimationFrame(renderLoop);
}

// ---------------------------------------------------------------------------
// Camera controls
// ---------------------------------------------------------------------------

// Requests a stream for the given facing mode, swaps it in as the active
// video source, and keeps the mirroring/aspect-ratio in sync. Shared by
// startCamera() and switchCamera() so both go through the exact same setup.
//
// Releases any existing stream FIRST, before requesting the new one. Most
// phones only expose a single active camera pipeline, so asking for a new
// stream while the old one is still open can succeed at the permission
// level yet deliver no actual frames — a black video element — because the
// hardware is still held by the first stream. Releasing before requesting
// avoids that.
async function openStream(facingMode) {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
    video.srcObject = null;
  }

  stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode },
    audio: false,
  });
  currentFacingMode = facingMode;
  // Only the front/selfie camera should be mirrored — the back camera is a
  // normal, un-mirrored viewfinder. See worldLandmarkToVector/toNdc, which
  // read currentFacingMode to keep the hand-tracking math consistent with
  // whichever way the video is actually being shown.
  video.classList.toggle("mirrored", facingMode === "user");

  video.srcObject = stream;
  await video.play();

  // MediaPipe's landmarks are normalized against the camera's *native*
  // frame, but the display box was a fixed 4:3 CSS aspect ratio. If the
  // real camera stream is a different ratio (most webcams default to
  // 16:9), object-fit:cover crops the video to fill that box — and then
  // the landmark coordinates (relative to the full, uncropped frame) no
  // longer line up with what's actually visible on screen, so the band
  // renders offset from the real wrist. Matching the box to the stream's
  // real dimensions means nothing gets cropped, so they stay in sync.
  if (video.videoWidth && video.videoHeight) {
    overlay.parentElement.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
    resize();
  }
}

async function startCamera() {
  startBtn.disabled = true;
  statusEl.style.display = "block";
  statusEl.textContent = "Requesting camera access...";

  try {
    await openStream(currentFacingMode);
  } catch (err) {
    statusEl.textContent =
      "Camera access was denied or unavailable. Please allow camera permission and try again.";
    startBtn.disabled = false;
    return;
  }

  if (!handLandmarker) {
    statusEl.textContent = "Loading hand tracking model...";
    try {
      handLandmarker = await createHandLandmarker();
    } catch (err) {
      statusEl.textContent =
        "Failed to load the hand tracking model. Check your connection and try again.";
      stopCamera();
      startBtn.disabled = false;
      return;
    }
  }

  resize();
  statusEl.textContent =
    "Show your whole hand (fingers included) to the camera.";

  running = true;
  stopBtn.disabled = false;
  switchCameraBtn.disabled = false;
  captureBtn.disabled = false;
  rafId = requestAnimationFrame(renderLoop);
}

async function switchCamera() {
  if (!running) return;
  const previousFacingMode = currentFacingMode;
  const nextFacingMode =
    currentFacingMode === "user" ? "environment" : "user";

  switchCameraBtn.disabled = true;
  statusEl.style.display = "block";
  statusEl.textContent = "Switching camera...";

  try {
    await openStream(nextFacingMode);
  } catch (err) {
    // openStream() already released the old stream before trying the new
    // one, so on failure there's no active camera at all — try to restore
    // the one that was working rather than leaving a dead video element.
    try {
      await openStream(previousFacingMode);
      statusEl.textContent =
        "Couldn't switch camera — this device may only have one.";
    } catch (err2) {
      statusEl.textContent =
        'Lost camera access. Click "Stop Camera" then "Open Camera" to reconnect.';
      captureBtn.disabled = true;
    }
    switchCameraBtn.disabled = false;
    return;
  }

  // The old smoothed transform was tracking a hand in the previous camera's
  // view; carrying it over would make the band jump/snap oddly on the first
  // frame of the new one, so start fresh instead.
  hideBand();
  statusEl.textContent = "Show your whole hand (fingers included) to the camera.";
  switchCameraBtn.disabled = false;
}

function stopCamera() {
  running = false;
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
  video.srcObject = null;

  hideBand();
  renderer.render(scene, camera);

  startBtn.disabled = false;
  stopBtn.disabled = true;
  switchCameraBtn.disabled = true;
  captureBtn.disabled = true;
  statusEl.style.display = "block";
  statusEl.textContent = 'Click "Open Camera" to start.';
}

// ---------------------------------------------------------------------------
// Photo capture — composites the real video frame with the band overlay
// into a single downloadable image, matching what's actually on screen.
// ---------------------------------------------------------------------------
function capturePhoto() {
  if (!running) return;

  // The renderer's WebGL drawing buffer isn't guaranteed to still hold the
  // last-presented frame by the time this click handler runs (we don't set
  // preserveDrawingBuffer, for performance) — so render once more,
  // synchronously, immediately before reading pixels from it. This just
  // re-draws the same already-computed band transform; it doesn't advance
  // hand tracking.
  renderer.render(scene, camera);

  const outWidth = overlay.width;
  const outHeight = overlay.height;
  const captureCanvas = document.createElement("canvas");
  captureCanvas.width = outWidth;
  captureCanvas.height = outHeight;
  const ctx = captureCanvas.getContext("2d");

  // Draw the real camera frame first, mirrored to match what's on screen
  // when using the front camera (the <video> element's mirror is done via
  // CSS transform, which drawImage doesn't see, so it's reproduced here).
  ctx.save();
  if (currentFacingMode === "user") {
    ctx.translate(outWidth, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(video, 0, 0, outWidth, outHeight);
  ctx.restore();

  // Band overlay on top — already in screen-space, no extra mirroring needed.
  ctx.drawImage(overlay, 0, 0, outWidth, outHeight);

  captureCanvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `friendship-band-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, "image/png");

  // Camera-shutter flash for feedback: snap to white instantly (the "flash"
  // class disables the transition), then remove it a frame later so the
  // base rule's transition fades it back out smoothly.
  captureFlash.classList.add("flash");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      captureFlash.classList.remove("flash");
    });
  });
}

startBtn.addEventListener("click", startCamera);
stopBtn.addEventListener("click", stopCamera);
switchCameraBtn.addEventListener("click", switchCamera);
captureBtn.addEventListener("click", capturePhoto);

// ---------------------------------------------------------------------------
// Band customization UI
// ---------------------------------------------------------------------------

// Re-applies the current color/text/font-size to all three band styles at
// once (smooth's texture, the braided weave + its text, the beads' color,
// and — since the letter/spacer sequence depends on the text itself — a
// full rebuild of both bead groups). Called from every input listener
// below; regenerating all three on any single change is simpler and safer
// than tracking which specific style(s) a given change actually affects,
// and cheap enough (a few small canvas redraws, ~26 bead meshes) that
// there's no real cost to doing it unconditionally.
function applyBandCustomization() {
  drawBandTexture(currentColor, currentText, currentFontSize);
  drawBraidedTexture(currentColor, currentText, currentFontSize);
  beadMaterial.color.set(currentColor);
  populateBeadGroup(beadedGroup);
  populateBeadGroup(previewBeadedGroup);
}
applyBandCustomization();

// Switches which of the three band meshes is visible, in both the AR view
// and the standalone preview at once (they're built in lockstep, one child
// per style, so the same style name applies to both).
function applyBandStyle(style) {
  currentBandStyle = style;
  const isSmooth = style === "smooth";
  const isBraided = style === "braided";
  const isBeaded = style === "beaded";

  bandMesh.visible = isSmooth;
  braidedMesh.visible = isBraided;
  beadedGroup.visible = isBeaded;

  previewSmoothMesh.visible = isSmooth;
  previewBraidedMesh.visible = isBraided;
  previewBeadedGroup.visible = isBeaded;
}

// Highlights whichever preset chip (if any) matches the current text, so
// typing a custom value clears the highlight and clicking a chip sets it —
// both stay in sync with the same source of truth (currentText).
function syncTextPresetSelection() {
  const normalized = currentText.trim().toUpperCase();
  textPresetButtons.forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.text === normalized);
  });
}

bandTextInput.addEventListener("input", (e) => {
  currentText = e.target.value;
  syncTextPresetSelection();
  applyBandCustomization();
});

textPresetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentText = btn.dataset.text;
    bandTextInput.value = currentText;
    syncTextPresetSelection();
    applyBandCustomization();
  });
});

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    swatches.forEach((s) => s.classList.remove("selected"));
    swatch.classList.add("selected");
    currentColor = swatch.dataset.color;
    applyBandCustomization();
  });
});

styleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    styleButtons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    applyBandStyle(btn.dataset.style);
  });
});

bandSizeInput.addEventListener("input", (e) => {
  sizeMultiplier = parseFloat(e.target.value);
  bandSizeValue.textContent = `${Math.round(sizeMultiplier * 100)}%`;
});

bandFitInput.addEventListener("input", (e) => {
  fitOffset = parseFloat(e.target.value);
  bandFitValue.textContent = fitOffset.toFixed(2);
});

textSizeInput.addEventListener("input", (e) => {
  currentFontSize = parseFloat(e.target.value);
  textSizeValue.textContent = `${currentFontSize}px`;
  applyBandCustomization();
});

// ---------------------------------------------------------------------------
// Cleanup
// ---------------------------------------------------------------------------
window.addEventListener("beforeunload", () => {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
  }
});
