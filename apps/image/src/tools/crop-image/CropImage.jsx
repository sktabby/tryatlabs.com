import { useMemo, useRef, useState } from "react";
import ToolShell from "../shared/ToolShell.jsx";
import {
  canvasToBlob,
  downloadBlob,
  fileToImage,
  niceBytes,
  drawToCanvas,
  clamp
} from "../shared/imageUtils.jsx";

import "./crop-image.css";

export default function CropImage() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const [orig, setOrig] = useState({ w: 0, h: 0 });

  // crop in percentages (0..100)
  const [x, setX] = useState(10);
  const [y, setY] = useState(10);
  const [wP, setWP] = useState(80);
  const [hP, setHP] = useState(80);

  const frameRef = useRef(null);
  const drag = useRef(null);

  // Keep the box inside the picture whatever moves it.
  const place = (nx, ny, nw, nh) => {
    const cw = clamp(nw, 5, 100);
    const ch = clamp(nh, 5, 100);
    setWP(cw);
    setHP(ch);
    setX(clamp(nx, 0, 100 - cw));
    setY(clamp(ny, 0, 100 - ch));
  };

  const setShape = (ratio) => {
    if (!orig.w) return;
    // Largest centred box with this width:height ratio.
    const r = ratio / (orig.w / orig.h);
    const nw = r >= 1 ? 100 : 100 * r;
    const nh = r >= 1 ? 100 / r : 100;
    place((100 - nw) / 2, (100 - nh) / 2, nw, nh);
  };

  const startDrag = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { kind: e.target.dataset.handle ? "size" : "move", px: e.clientX, py: e.clientY, x, y, wP, hP };
  };
  const moveDrag = (e) => {
    const d = drag.current;
    if (!d) return;
    const box = frameRef.current.getBoundingClientRect();
    const dx = ((e.clientX - d.px) / box.width) * 100;
    const dy = ((e.clientY - d.py) / box.height) * 100;
    if (d.kind === "size") place(d.x, d.y, Math.min(d.wP + dx, 100 - d.x), Math.min(d.hP + dy, 100 - d.y));
    else place(d.x + dx, d.y + dy, d.wP, d.hP);
  };
  const endDrag = () => {
    drag.current = null;
  };

  const [format, setFormat] = useState("image/jpeg");
  const [quality, setQuality] = useState(0.92);

  const onPick = async (e) => {
    setErr("");
    const f = e.target.files?.[0];
    if (!f) return;

    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));

    try {
      const img = await fileToImage(f);
      setOrig({ w: img.naturalWidth, h: img.naturalHeight });
      setX(10);
      setY(10);
      setWP(80);
      setHP(80);
    } catch (e2) {
      setFile(null);
      setPreviewUrl("");
      setErr(e2.message);
    }
  };

  const outName = useMemo(() => {
    if (!file) return "";
    const base = file.name.replace(/\.[^.]+$/, "");
    const ext = format.includes("png")
      ? "png"
      : format.includes("webp")
      ? "webp"
      : "jpg";
    return `${base}-cropped.${ext}`;
  }, [file, format]);

  const crop = async () => {
    if (!file) return;
    setBusy(true);
    setErr("");

    try {
      const img = await fileToImage(file);

      const sx = Math.round((clamp(x, 0, 95) / 100) * img.naturalWidth);
      const sy = Math.round((clamp(y, 0, 95) / 100) * img.naturalHeight);

      const sw = Math.round((clamp(wP, 5, 100) / 100) * img.naturalWidth);
      const sh = Math.round((clamp(hP, 5, 100) / 100) * img.naturalHeight);

      const safeW = Math.max(1, Math.min(sw, img.naturalWidth - sx));
      const safeH = Math.max(1, Math.min(sh, img.naturalHeight - sy));

      const canvas = drawToCanvas(img, safeW, safeH, {
        sx,
        sy,
        sw: safeW,
        sh: safeH,
        mime: format
      });

      const blob = await canvasToBlob(canvas, format, quality);
      if (!blob) throw new Error("Export failed");

      downloadBlob(blob, outName);
    } catch (e) {
      setErr(e?.message || "Failed to crop.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolShell
      title="Crop Image"
      description="Drag the box over the part you want, or choose a square, portrait, passport or wide shape."
    >
      <div className="tool">
        <div className="row">
          <label className="label">
            Pick image
            <input
              className="inputFile"
              type="file"
              accept="image/*"
              onChange={onPick}
            />
          </label>

          {file && (
            <div className="metaLine">
              <span className="chip">
                {orig.w}×{orig.h}
              </span>
              <span className="chip">{niceBytes(file.size)}</span>
            </div>
          )}
        </div>

        {previewUrl && (
          <div className="preview preview--crop">
            <div className="cropFrame" ref={frameRef}>
              <img src={previewUrl} alt="Image crop preview" />
              <div
                className="cropBox"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${wP}%`,
                  height: `${hP}%`
                }}
                onPointerDown={startDrag}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
              >
                <span className="cropHandle" data-handle="1" />
              </div>
            </div>
          </div>
        )}

        <div className="divider" />

        <div className="row grid2">
          <label className="labelSm">
            Output format
            <select
              className="select"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              <option value="image/jpeg">JPG</option>
              <option value="image/webp">WEBP</option>
              <option value="image/png">PNG</option>
            </select>
          </label>

          <label className="labelSm">
            Quality
            <input
              className="range"
              type="range"
              min="0.5"
              max="1"
              step="0.01"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              disabled={format === "image/png"}
            />
            <span className="rangeVal">
              {format === "image/png"
                ? "Lossless"
                : `${Math.round(quality * 100)}%`}
            </span>
          </label>
        </div>

        <div className="row">
          <div className="seg" role="group" aria-label="Crop shape">
            {[["Square 1:1", 1], ["Portrait 4:5", 4 / 5], ["Passport 35:45", 35 / 45], ["Wide 16:9", 16 / 9]].map(([label, r]) => (
              <button key={label} type="button" className="segBtn" disabled={!file} onClick={() => setShape(r)}>
                {label}
              </button>
            ))}
          </div>
          {file ? (
            <span className="chip">
              Result: {Math.round((wP / 100) * orig.w)}×{Math.round((hP / 100) * orig.h)}
            </span>
          ) : null}
        </div>

        <div className="row grid4">
          <label className="labelSm">
            X (%)
            <input
              className="range"
              type="range"
              min="0"
              max="95"
              step="1"
              value={x}
              onChange={(e) => place(Number(e.target.value), y, wP, hP)}
            />
            <span className="rangeVal">{Math.round(x)}%</span>
          </label>

          <label className="labelSm">
            Y (%)
            <input
              className="range"
              type="range"
              min="0"
              max="95"
              step="1"
              value={y}
              onChange={(e) => place(x, Number(e.target.value), wP, hP)}
            />
            <span className="rangeVal">{Math.round(y)}%</span>
          </label>

          <label className="labelSm">
            Width (%)
            <input
              className="range"
              type="range"
              min="5"
              max="100"
              step="1"
              value={wP}
              onChange={(e) => place(x, y, Number(e.target.value), hP)}
            />
            <span className="rangeVal">{Math.round(wP)}%</span>
          </label>

          <label className="labelSm">
            Height (%)
            <input
              className="range"
              type="range"
              min="5"
              max="100"
              step="1"
              value={hP}
              onChange={(e) => place(x, y, wP, Number(e.target.value))}
            />
            <span className="rangeVal">{Math.round(hP)}%</span>
          </label>
        </div>

        {err && <div className="error">{err}</div>}

        <button
          className="btn btn--primary"
          onClick={crop}
          disabled={!file || busy}
        >
          {busy ? "Cropping…" : "Crop & Download"}
        </button>
      </div>
    </ToolShell>
  );
}
