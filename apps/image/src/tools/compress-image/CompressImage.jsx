import { useEffect, useMemo, useRef, useState } from "react";
import ToolShell from "../shared/ToolShell.jsx";
import {
  canvasToBlob,
  downloadBlob,
  fileToImage,
  niceBytes,
  drawToCanvas,
  fitToSize,
  clamp,
} from "../shared/imageUtils.jsx";
import "./compress-image.css";

const TOOL_TITLE = "Compress Image";

export default function CompressImage() {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [info, setInfo] = useState(null);
  const [dragging, setDragging] = useState(false);

  const [format, setFormat] = useState("image/webp");

  // Modes: "quality" | "size" | "reduction"
  const [mode, setMode] = useState("quality");

  // quality mode
  const [quality, setQuality] = useState(0.8); // 0.35-0.95

  // target size mode
  const [targetSize, setTargetSize] = useState(300);
  const [targetUnit, setTargetUnit] = useState("KB"); // KB | MB

  // reduction mode (try to save X%)
  const [reduction, setReduction] = useState(50); // 1..95

  // resize
  const [maxW, setMaxW] = useState(2000);

  // cleanup preview URL (avoid memory leaks)
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const resetStateForNewFile = () => {
    setErr("");
    setInfo(null);
    setBusy(false);
  };

  const setPickedFile = (f) => {
    resetStateForNewFile();

    if (!f) return;

    if (!f.type?.startsWith("image/")) {
      setErr("Please choose an image file.");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);

    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
  };

  const clearFile = () => {
    resetStateForNewFile();
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const onInputPick = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    setPickedFile(f);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);

    const f = e.dataTransfer.files?.[0];
    setPickedFile(f);
  };

  const outName = useMemo(() => {
    if (!file) return "";
    const base = file.name.replace(/\.[^.]+$/, "");
    const ext = format.includes("webp") ? "webp" : "jpg";
    return `${base}-compressed.${ext}`;
  }, [file, format]);

  const qPct = useMemo(() => {
    // used only for slider fill UI
    const pct = ((quality - 0.35) / (0.95 - 0.35)) * 100;
    return `${clamp(pct, 0, 100)}%`;
  }, [quality]);

  const toBytes = (n, unit) => {
    const v = Number(n) || 0;
    return unit === "MB" ? Math.round(v * 1024 * 1024) : Math.round(v * 1024);
  };

  const compress = async () => {
    if (!file) return;
    setBusy(true);
    setErr("");
    setInfo(null);

    try {
      const img = await fileToImage(file);
      const ow = img.naturalWidth;
      const oh = img.naturalHeight;

      const mw = clamp(Number(maxW) || ow, 64, 8000);
      const down = ow > mw ? mw / ow : 1;
      const tw = Math.max(1, Math.round(ow * down));
      const th = Math.max(1, Math.round(oh * down));

      let result;
      if (mode === "quality") {
        const q = clamp(Number(quality) || 0.8, 0.35, 0.95);
        result = { blob: await canvasToBlob(drawToCanvas(img, tw, th, { mime: format }), format, q), quality: q, w: tw, h: th };
      } else {
        const limit = mode === "size"
          ? toBytes(targetSize, targetUnit)
          : Math.round(file.size * (1 - clamp(Number(reduction) || 50, 1, 95) / 100));
        if (limit < 2048) throw new Error("Choose a target of at least 2 KB.");
        result = await fitToSize(img, tw, th, format, limit);
      }

      setInfo({
        blob: result.blob,
        name: outName,
        before: file.size,
        after: result.blob.size,
        dims: `${result.w}×${result.h}`,
        usedQuality: result.quality,
        shrunk: result.w < tw,
      });
    } catch (e) {
      setErr(e?.message || "Failed to compress.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolShell
      title={TOOL_TITLE}
      description="Make a photo smaller by quality, by an exact file size such as 50 KB, or by a percentage."
    >
      <div className="ci-tool" onChange={() => info && setInfo(null)}>
        {/* Dropzone */}
        <div
          className={`ci-drop ${dragging ? "is-drag" : ""} ${file ? "has-file" : ""}`}
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDragging(true);
          }}
          onDragEnter={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDragging(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            // Only end drag if leaving the drop container (not moving over children)
            if (e.currentTarget === e.target) setDragging(false);
          }}
          onDrop={onDrop}
        >
          <input
            ref={inputRef}
            className="ci-fileInput"
            type="file"
            accept="image/*"
            onChange={onInputPick}
          />

          <div className="ci-dropInner">
            <div className="ci-hintRow">
              <div className="ci-dropIcon">⬆</div>

              <div className="ci-dropText">
                <div className="ci-dropTitle">{file ? "Image selected" : "Drop image here"}</div>
                <div className="ci-dropSub">
                  {file ? `${file.name} • ${niceBytes(file.size)}` : "or click to browse • stays private"}
                </div>
              </div>

              {file ? (
                <button
                  type="button"
                  className="ci-clearBtn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    clearFile();
                  }}
                  disabled={busy}
                >
                  Remove
                </button>
              ) : null}
            </div>

            <div className="ci-fileMeta">
              {file ? <span className="ci-pill">Before: {niceBytes(file.size)}</span> : null}
              <span className="ci-pill">{format.includes("webp") ? "WEBP" : "JPG"} output</span>
              <span className="ci-pill">Client-side</span>
            </div>
          </div>
        </div>

        {/* Preview */}
        {previewUrl ? (
          <div className="ci-preview">
            <img src={previewUrl} alt="Preview" />
          </div>
        ) : null}

        <div className="ci-divider" />

        {/* Controls */}
        <div className="ci-controls">
          {/* Output */}
          <div className="ci-card">
            <div className="ci-cardTitle">Output</div>
            <div className="ci-control">
              <select className="ci-select" value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="image/webp">WEBP (recommended)</option>
                <option value="image/jpeg">JPG</option>
              </select>
              <div className="ci-help">WEBP is smaller for most images.</div>
            </div>
          </div>

          {/* Mode */}
          <div className="ci-card">
            <div className="ci-cardTitle">Compression mode</div>

            <div className="ci-toggleRow ci-toggleRow--3">
              <button
                type="button"
                className={`ci-toggle ${mode === "quality" ? "is-on" : ""}`}
                onClick={() => { setMode("quality"); setInfo(null); }}
              >
                Quality
              </button>

              <button
                type="button"
                className={`ci-toggle ${mode === "size" ? "is-on" : ""}`}
                onClick={() => { setMode("size"); setInfo(null); }}
              >
                Target size
              </button>

              <button
                type="button"
                className={`ci-toggle ${mode === "reduction" ? "is-on" : ""}`}
                onClick={() => { setMode("reduction"); setInfo(null); }}
              >
                Reduce %
              </button>
            </div>

            {mode === "quality" ? (
              <div className="ci-control">
                <div className="ci-rangeTop">
                  <span className="ci-pill">Quality (visual)</span>
                  <span className="ci-rangeVal">{Math.round(quality * 100)}%</span>
                </div>
                <input
                  className="ci-range"
                  style={{ "--pct": qPct }}
                  type="range"
                  min="0.35"
                  max="0.95"
                  step="0.01"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  disabled={!file || busy}
                />
                <div className="ci-help">
                  Quality controls appearance (not “saved %”). Use Reduce % to target savings.
                </div>
              </div>
            ) : null}

            {mode === "size" ? (
              <div className="ci-control">
                <div className="ci-targetRow">
                  <input
                    className="ci-input"
                    type="number"
                    min="2"
                    step="1"
                    value={targetSize}
                    onChange={(e) => setTargetSize(e.target.value)}
                    disabled={!file || busy}
                  />
                  <select
                    className="ci-select"
                    value={targetUnit}
                    onChange={(e) => setTargetUnit(e.target.value)}
                    disabled={!file || busy}
                  >
                    <option value="KB">KB</option>
                    <option value="MB">MB</option>
                  </select>
                </div>
                <div className="sizeQuick" role="group" aria-label="Common file sizes">
                  {[20, 50, 100, 200].map((kb) => (
                    <button
                      key={kb}
                      type="button"
                      className="btn btn--tiny"
                      disabled={busy}
                      onClick={() => { setTargetSize(kb); setTargetUnit("KB"); setInfo(null); }}
                    >
                      {kb} KB
                    </button>
                  ))}
                </div>
                <div className="ci-help">The result stays under this size. If lower quality is not enough, the picture is also made smaller.</div>
              </div>
            ) : null}

            {mode === "reduction" ? (
              <div className="ci-control">
                <div className="ci-rangeTop">
                  <span className="ci-pill">Target savings</span>
                  <span className="ci-rangeVal">{clamp(Number(reduction) || 50, 1, 95)}%</span>
                </div>
                <input
                  className="ci-range"
                  style={{ "--pct": `${clamp(Number(reduction) || 50, 1, 95)}%` }}
                  type="range"
                  min="1"
                  max="95"
                  step="1"
                  value={reduction}
                  onChange={(e) => setReduction(Number(e.target.value))}
                  disabled={!file || busy}
                />
                <div className="ci-help">
                  Tries to save about {clamp(Number(reduction) || 50, 1, 95)}% of the original size.
                </div>
              </div>
            ) : null}
          </div>

          {/* Max width */}
          <div className="ci-card">
            <div className="ci-cardTitle">Maximum width</div>
            <div className="ci-control">
              <div className="ci-numberWrap">
                <input
                  className="ci-input"
                  type="number"
                  min="64"
                  max="8000"
                  value={maxW}
                  onChange={(e) => setMaxW(e.target.value)}
                  disabled={!file || busy}
                />
                <span className="ci-suffix">px</span>
              </div>
              <div className="ci-help">Pictures wider than this are made smaller. Narrower ones keep their size.</div>
            </div>
          </div>
        </div>

        {/* Result */}
        {info ? (
          <div className="ci-note">
            <div className="ci-noteRow">
              <span className="ci-pill">Output: {info.dims}</span>
              <span className="ci-pill">After: {niceBytes(info.after)}</span>
              <span className="ci-pill">
                {info.after < info.before
                  ? `Saved ${Math.round((1 - info.after / info.before) * 100)}%`
                  : "Not smaller than the original"}
              </span>
              <span className="ci-pill">Quality used: {Math.round(info.usedQuality * 100)}%</span>
            </div>
          </div>
        ) : null}

        {info && info.after >= info.before ? (
          <p className="muted">Your original is already well compressed. Keep it, or choose a lower quality or smaller size.</p>
        ) : null}
        {info?.shrunk ? <p className="muted">The picture was made smaller to reach your target size.</p> : null}

        {err ? <div className="ci-error" role="alert">{err}</div> : null}

        <div className="ci-actions">
          <button className="btn btn--primary" onClick={compress} disabled={!file || busy}>
            {busy ? "Compressing…" : "Compress"}
          </button>
          {info ? (
            <button className="btn btn--primary" onClick={() => downloadBlob(info.blob, info.name)}>
              Download ({niceBytes(info.after)})
            </button>
          ) : null}
        </div>
      </div>
    </ToolShell>
  );
}
