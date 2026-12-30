# AR Friendship Band

A browser-based AR app that opens your webcam, tracks your hand in real time,
and renders a realistic 3D silicone wristband wrapped around your wrist —
customizable with embossed text and a solid color, just like a real
friendship/awareness band.

## Tech stack

- [Vite](https://vitejs.dev/) — dev server & bundler
- [three.js](https://threejs.org/) — 3D rendering (WebGL)
- [`@mediapipe/tasks-vision`](https://developers.google.com/mediapipe/solutions/vision/hand_landmarker)
  — real-time hand landmark detection (modern `HandLandmarker` API)

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`) in a
browser that supports `getUserMedia` and WebGL (Chrome, Edge, or Firefox
recommended). The dev server needs to run over `http://localhost` or HTTPS
for camera access to be permitted by the browser.

## Usage

1. Click **Open Camera** and allow camera access when prompted.
2. Hold your hand up so your whole hand — fingers included, not just your
   forearm — is visible in frame. The tracker needs to see your hand shape
   to figure out where your wrist is.
3. A 3D wristband will appear wrapped around your wrist and follow it as you
   move and rotate your hand.
4. Use the text field to change the embossed text on the band, and the color
   swatches to change the band's silicone color. Changes apply instantly.
5. If the band looks too small/large or floats above your arm instead of
   wrapping around it, drag **Band size** until the ring's hole matches your
   arm's thickness, then use **Slide on arm** to move it up/down your
   forearm until it sits right on your wrist. A single hardcoded size can't
   be perfect for every camera distance and arm size on a depth-less
   monocular feed, so these are meant to be tuned live per-session.
6. Click **Stop Camera** to end the session.

## How it works (brief)

- Hand tracking runs via MediaPipe's `HandLandmarker` in `VIDEO` running
  mode, producing both 2D image-space `landmarks` and metric-ish 3D
  `worldLandmarks` for the detected hand every frame.
- The band is a real 3D mesh (`THREE.TorusGeometry`), not a flat 2D overlay,
  so it self-occludes and shades correctly as it rotates.
- Position and size are derived from the 2D landmarks, projected onto a
  fixed world plane (no real depth calibration from a single webcam is
  attempted — this is the standard pragmatic approach for monocular
  hand-AR).
- Rotation is derived from an orthonormal basis built out of the 3D world
  landmarks each frame, so the band's orientation tracks true wrist rotation
  in any direction.
- The band's surface texture (color + repeating embossed text) is drawn on
  an offscreen 2D canvas and applied as a `CanvasTexture`; see
  `src/bandTexture.js` for the UV mapping details specific to
  `TorusGeometry`.
- Position/rotation/size are smoothed frame-to-frame (lerp/slerp) to reduce
  landmark jitter.

## Project structure

```
index.html          Page shell: video/canvas overlay + controls UI
src/main.js          Camera + hand tracking + three.js scene + render loop
src/bandTexture.js   Offscreen canvas texture generator for the band surface
src/style.css        Page styling
```
