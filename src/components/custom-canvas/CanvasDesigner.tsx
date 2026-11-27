"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Variant } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import {
  QUALITY,
  type Orientation,
  cropPercent,
  effectiveDpi,
  frameInches,
  qualityFor,
  recommendedPixels,
} from "@/lib/print-quality";
import { cart } from "@/store/cart";
import { Artwork } from "./Artwork";
import { renderPreview } from "./render-preview";
import { TEXT_COLORS, TEXT_FONTS, type Pan, type TextLayer, type UploadedImage } from "./types";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 30 * 1024 * 1024; // 30 MB
const CENTRE: Pan = { x: 0.5, y: 0.5 };

const stepTitle = "flex items-center gap-3 font-display text-lg font-bold";
const stepNumber =
  "flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white";

function formatBytes(bytes: number) {
  return bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;
}

export function CanvasDesigner({ sizes }: { sizes: Variant[] }) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);

  const [image, setImage] = useState<UploadedImage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const defaultSize = Math.max(0, sizes.findIndex((s) => s.label === "18 x 24"));
  const [sizeIndex, setSizeIndex] = useState(defaultSize);
  const [orientation, setOrientation] = useState<Orientation>("portrait");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Pan>(CENTRE);
  const [view, setView] = useState<"canvas" | "wall">("canvas");

  const [texts, setTexts] = useState<TextLayer[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [acceptLowQuality, setAcceptLowQuality] = useState(false);
  const [added, setAdded] = useState(false);

  // Free the temporary browser URL when the photo changes or the page closes.
  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image.url);
    };
  }, [image]);

  const size = sizes[sizeIndex];
  const frame = frameInches(size, orientation);
  const dpi = image ? effectiveDpi(image.width, image.height, frame.w, frame.h, zoom) : 0;
  const level = image ? qualityFor(dpi) : null;
  const selected = texts.find((t) => t.id === selectedId) ?? null;

  /* ---------- Upload ---------- */

  function handleFile(file: File | undefined) {
    setError(null);
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP photo. (iPhone HEIC photos: export as JPG first.)");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("This file is larger than 30 MB. Please choose a smaller file.");
      return;
    }

    const url = URL.createObjectURL(file);
    const element = new Image();
    element.onload = () => {
      const width = element.naturalWidth;
      const height = element.naturalHeight;
      const nextOrientation: Orientation = width > height ? "landscape" : "portrait";

      // Pick the largest size that still prints at "good" quality or better.
      let best = 0;
      sizes.forEach((s, i) => {
        const f = frameInches(s, nextOrientation);
        if (effectiveDpi(width, height, f.w, f.h) >= 100) best = i;
      });

      setImage({ url, name: file.name, width, height, bytes: file.size, element });
      setOrientation(nextOrientation);
      setSizeIndex(best);
      setZoom(1);
      setPan(CENTRE);
      setAcceptLowQuality(false);
      setAdded(false);
    };
    element.onerror = () => {
      URL.revokeObjectURL(url);
      setError("We couldn't read this image. Please try a different file.");
    };
    element.src = url;
  }

  /* ---------- Text layers ---------- */

  function addText() {
    const layer: TextLayer = {
      id: crypto.randomUUID(),
      text: "Your text here",
      font: TEXT_FONTS[0].value,
      size: 0.07,
      color: "#ffffff",
      bold: true,
      shadow: true,
      x: 0.5,
      y: 0.85 - texts.length * 0.1,
    };
    setTexts((prev) => [...prev, layer]);
    setSelectedId(layer.id);
    setAdded(false);
  }

  function updateText(id: string, changes: Partial<TextLayer>) {
    setTexts((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
    setAdded(false);
  }

  function removeText(id: string) {
    setTexts((prev) => prev.filter((t) => t.id !== id));
    setSelectedId(null);
    setAdded(false);
  }

  /* ---------- Cart ---------- */

  const canAdd = !!image && (level !== "low" || acceptLowQuality);

  function addToCart() {
    if (!image || !canAdd) return;
    const thumbnail = renderPreview({ image, frameW: frame.w, frameH: frame.h, zoom, pan, texts });
    const textCount = texts.filter((t) => t.text.trim()).length;
    cart.add({
      // Each design is its own cart line.
      variantId: `custom-${size.id}-${orientation}-${Date.now()}`,
      productSlug: "custom-canvas",
      productName: "Custom Photo Canvas",
      sizeLabel: `${frame.w} x ${frame.h}`,
      price: size.price,
      href: "/custom-canvas",
      thumbnail,
      details: [
        orientation === "portrait" ? "Portrait" : "Landscape",
        textCount ? `${textCount} text ${textCount === 1 ? "line" : "lines"}` : null,
        `Quality: ${QUALITY[level ?? "good"].label}`,
      ]
        .filter(Boolean)
        .join(" · "),
    });
    setAdded(true);
  }

  /* ---------- Render ---------- */

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
      {/* ===== Preview ===== */}
      <div className="lg:sticky lg:top-6 lg:self-start">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-brand-soft p-1 text-sm font-semibold" role="group" aria-label="Preview mode">
            {(["canvas", "wall"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`rounded-full px-4 py-2 ${view === v ? "bg-white text-brand shadow-sm" : "text-muted"}`}
              >
                {v === "canvas" ? "Canvas preview" : "See it on a wall"}
              </button>
            ))}
          </div>
          <span className="text-sm text-muted">
            {frame.w} x {frame.h} inch
          </span>
        </div>

        {view === "canvas" ? (
          <div className="flex h-[440px] items-center justify-center rounded-3xl bg-[#f6f3f8] p-6 sm:h-[560px] sm:p-10">
            <div
              className="relative max-h-full max-w-full shadow-[10px_12px_0_-2px_#d9d0e3,0_30px_50px_-20px_rgba(27,20,36,.45)]"
              style={{
                aspectRatio: `${frame.w} / ${frame.h}`,
                height: orientation === "portrait" ? "100%" : "auto",
                width: orientation === "landscape" ? "100%" : "auto",
              }}
            >
              {image ? (
                <Artwork
                  image={image}
                  frameW={frame.w}
                  frameH={frame.h}
                  zoom={zoom}
                  pan={pan}
                  texts={texts}
                  interactive
                  selectedTextId={selectedId}
                  onPanChange={setPan}
                  onSelectText={setSelectedId}
                  onTextMove={(id, x, y) => updateText(id, { x, y })}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className="flex size-full flex-col items-center justify-center gap-2 bg-white p-4 text-center text-sm text-muted"
                >
                  <span className="font-semibold text-brand">Upload a photo</span>
                  to see your canvas here
                </button>
              )}
            </div>
          </div>
        ) : (
          <WallPreview frame={frame}>
            {image ? (
              <Artwork image={image} frameW={frame.w} frameH={frame.h} zoom={zoom} pan={pan} texts={texts} />
            ) : (
              <div className="size-full bg-white" />
            )}
          </WallPreview>
        )}

        {image && view === "canvas" && (
          <p className="mt-3 text-center text-sm text-muted">
            Drag the photo to reposition it. Drag text to move it.
          </p>
        )}
      </div>

      {/* ===== Steps ===== */}
      <div className="flex flex-col gap-8">
        {/* Step 1: Upload */}
        <section className="flex flex-col gap-3">
          <h2 className={stepTitle}>
            <span className={stepNumber}>1</span> Upload your photo
          </h2>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleFile(e.dataTransfer.files[0]);
            }}
            className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
              dragOver ? "border-brand bg-brand-soft" : "border-[#cdbfdc] bg-[#faf7fc]"
            }`}
          >
            <p className="font-semibold">{image ? "Change photo" : "Drag & drop your photo here"}</p>
            <p className="mt-1 text-sm text-muted">JPG, PNG or WebP · up to 30 MB</p>
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="mt-4 min-h-11 rounded-full bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
            >
              {image ? "Choose another photo" : "Choose photo"}
            </button>
            <input
              ref={fileInput}
              type="file"
              accept={ACCEPTED_TYPES.join(",")}
              className="sr-only"
              aria-label="Upload photo"
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          {image && (
            <p className="text-sm text-muted">
              <span className="font-medium text-ink">{image.name}</span> · {image.width} × {image.height} px ·{" "}
              {formatBytes(image.bytes)}
            </p>
          )}
        </section>

        {/* Step 2: Size + quality check */}
        <section className="flex flex-col gap-3">
          <h2 className={stepTitle}>
            <span className={stepNumber}>2</span> Choose size &amp; check quality
          </h2>

          <div className="inline-flex self-start rounded-full bg-brand-soft p-1 text-sm font-semibold" role="group" aria-label="Orientation">
            {(["portrait", "landscape"] as const).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => {
                  setOrientation(o);
                  setPan(CENTRE);
                  setAdded(false);
                }}
                aria-pressed={orientation === o}
                className={`rounded-full px-4 py-2 capitalize ${orientation === o ? "bg-white text-brand shadow-sm" : "text-muted"}`}
              >
                {o}
              </button>
            ))}
          </div>

          <ul className="flex flex-col gap-2">
            {sizes.map((s, i) => {
              const f = frameInches(s, orientation);
              const sDpi = image ? effectiveDpi(image.width, image.height, f.w, f.h, zoom) : 0;
              const sLevel = image ? qualityFor(sDpi) : null;
              const active = i === sizeIndex;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSizeIndex(i);
                      setAcceptLowQuality(false);
                      setAdded(false);
                    }}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left ${
                      active ? "border-2 border-brand bg-brand-soft" : "border-brand-line hover:border-brand"
                    }`}
                  >
                    <span>
                      <span className="font-semibold">
                        {f.w} x {f.h} inch
                      </span>
                      {sLevel && <span className="ml-2 text-xs text-muted">≈ {Math.round(sDpi)} DPI</span>}
                    </span>
                    <span className="flex items-center gap-3">
                      {sLevel && (
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${QUALITY[sLevel].badge}`}>
                          {QUALITY[sLevel].label}
                        </span>
                      )}
                      <span className="font-semibold">{formatINR(s.price)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {image && level ? (
            <div className="rounded-xl bg-[#faf7fc] p-4 text-sm leading-relaxed">
              <p>
                <span className={`mr-2 rounded-full px-2.5 py-1 text-xs font-semibold ${QUALITY[level].badge}`}>
                  {QUALITY[level].label}
                </span>
                {QUALITY[level].description}
              </p>
              <p className="mt-2 text-muted">
                About {cropPercent(image.width, image.height, frame.w, frame.h)}% of your photo is trimmed to fit{" "}
                {frame.w} x {frame.h}. For this size we recommend at least{" "}
                {recommendedPixels(frame.w, frame.h).w} × {recommendedPixels(frame.w, frame.h).h} px.
              </p>
              {level === "low" && (
                <label className="mt-3 flex items-start gap-2 font-medium text-red-700">
                  <input
                    type="checkbox"
                    checked={acceptLowQuality}
                    onChange={(e) => setAcceptLowQuality(e.target.checked)}
                    className="mt-1 size-4 accent-[#4e2d7b]"
                  />
                  I understand the print may look blurry and still want this size.
                </label>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted">Upload a photo and we&apos;ll check which sizes will print sharply.</p>
          )}
          <p className="text-sm text-muted">
            Need a size that isn&apos;t listed?{" "}
            <Link href="/#custom-request" className="font-semibold text-brand underline">
              Ask us for a custom size
            </Link>
          </p>
        </section>

        {/* Step 3: Adjust */}
        <section className="flex flex-col gap-3">
          <h2 className={stepTitle}>
            <span className={stepNumber}>3</span> Adjust your photo
          </h2>
          <label className="flex items-center gap-4 text-sm font-medium">
            Zoom
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              disabled={!image}
              onChange={(e) => {
                setZoom(Number(e.target.value));
                setAdded(false);
              }}
              className="flex-1 accent-[#4e2d7b]"
            />
            <span className="w-12 text-right text-muted">{Math.round(zoom * 100)}%</span>
          </label>
          <button
            type="button"
            disabled={!image}
            onClick={() => {
              setZoom(1);
              setPan(CENTRE);
            }}
            className="self-start text-sm font-semibold text-brand underline disabled:opacity-40"
          >
            Reset position
          </button>
        </section>

        {/* Step 4: Text */}
        <section className="flex flex-col gap-3">
          <h2 className={stepTitle}>
            <span className={stepNumber}>4</span> Add text <span className="text-sm font-normal text-muted">(optional)</span>
          </h2>

          {texts.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {texts.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  aria-pressed={selectedId === t.id}
                  className={`max-w-48 truncate rounded-full border px-3 py-1.5 text-sm ${
                    selectedId === t.id ? "border-brand bg-brand text-white" : "border-brand-line"
                  }`}
                >
                  {t.text || `Text ${i + 1}`}
                </button>
              ))}
            </div>
          )}

          {selected && (
            <div className="flex flex-col gap-3 rounded-2xl border border-brand-line p-4">
              <label className="text-sm font-medium">
                Text
                <input
                  value={selected.text}
                  maxLength={60}
                  onChange={(e) => updateText(selected.id, { text: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#d9d0e3] px-3.5 py-2.5 outline-none focus:border-brand"
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-sm font-medium">
                  Font
                  <select
                    value={selected.font}
                    onChange={(e) => updateText(selected.id, { font: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#d9d0e3] bg-white px-3 py-2.5"
                  >
                    {TEXT_FONTS.map((f) => (
                      <option key={f.label} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-medium">
                  Size
                  <input
                    type="range"
                    min={0.03}
                    max={0.2}
                    step={0.005}
                    value={selected.size}
                    onChange={(e) => updateText(selected.id, { size: Number(e.target.value) })}
                    className="mt-3 w-full accent-[#4e2d7b]"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-medium">Colour</span>
                {TEXT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => updateText(selected.id, { color: c })}
                    aria-label={`Colour ${c}`}
                    aria-pressed={selected.color === c}
                    className={`size-8 rounded-full border ${selected.color === c ? "ring-2 ring-brand ring-offset-2" : "border-brand-line"}`}
                    style={{ background: c }}
                  />
                ))}
                <input
                  type="color"
                  value={selected.color}
                  onChange={(e) => updateText(selected.id, { color: e.target.value })}
                  aria-label="Custom colour"
                  className="size-8 cursor-pointer rounded-full border-0 bg-transparent"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selected.bold}
                    onChange={(e) => updateText(selected.id, { bold: e.target.checked })}
                    className="size-4 accent-[#4e2d7b]"
                  />
                  Bold
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selected.shadow}
                    onChange={(e) => updateText(selected.id, { shadow: e.target.checked })}
                    className="size-4 accent-[#4e2d7b]"
                  />
                  Shadow (easier to read)
                </label>
                <button
                  type="button"
                  onClick={() => removeText(selected.id)}
                  className="ml-auto text-red-700 underline"
                >
                  Delete text
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={addText}
            disabled={!image || texts.length >= 5}
            className="min-h-11 self-start rounded-full border-2 border-brand px-5 font-semibold text-brand hover:bg-brand-soft disabled:opacity-40"
          >
            + Add text
          </button>
        </section>

        {/* Step 5: Summary */}
        <section className="flex flex-col gap-3 rounded-2xl bg-brand-soft p-5">
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">
              Custom canvas · {frame.w} x {frame.h} inch
            </span>
            <span className="font-display text-3xl font-bold">{formatINR(size.price)}</span>
          </div>
          <p className="text-xs text-muted">Incl. GST. Shipping calculated at checkout.</p>
          <button
            type="button"
            disabled={!canAdd}
            onClick={addToCart}
            className="min-h-13 rounded-full border-2 border-brand bg-white py-3 font-semibold text-brand hover:bg-white/70 disabled:opacity-40"
          >
            {added ? "Added to cart ✓" : "Add to cart"}
          </button>
          <button
            type="button"
            disabled={!canAdd}
            onClick={() => {
              if (!added) addToCart();
              router.push("/cart");
            }}
            className="min-h-13 rounded-full bg-brand py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-40"
          >
            Buy now
          </button>
          {!image && <p className="text-center text-sm text-muted">Upload a photo to continue.</p>}
        </section>
      </div>
    </div>
  );
}

/** A simple wall with a sofa so customers can judge the real size. */
function WallPreview({ frame, children }: { frame: { w: number; h: number }; children: React.ReactNode }) {
  const WALL_INCHES = 130; // width of wall shown
  const SOFA_INCHES = 84;
  return (
    <div className="relative h-[440px] overflow-hidden rounded-3xl bg-[#ece6df] sm:h-[560px]">
      <div className="absolute inset-x-0 bottom-0 h-[14%] bg-[#d8cfc4]" />
      {/* sofa */}
      <div
        className="absolute bottom-[14%] left-1/2 -translate-x-1/2"
        style={{ width: `${(SOFA_INCHES / WALL_INCHES) * 100}%` }}
        aria-hidden
      >
        <div className="mx-[4%] h-10 rounded-t-2xl bg-[#8f8396] sm:h-14" />
        <div className="h-8 rounded-xl bg-[#7a6e82] sm:h-10" />
      </div>
      {/* canvas */}
      <div
        className="absolute bottom-[calc(14%+120px)] left-1/2 -translate-x-1/2 shadow-[6px_8px_0_-2px_#c9bfb3,0_20px_30px_-12px_rgba(0,0,0,.4)] sm:bottom-[calc(14%+150px)]"
        style={{ width: `${(frame.w / WALL_INCHES) * 100}%`, aspectRatio: `${frame.w} / ${frame.h}` }}
      >
        {children}
      </div>
      <p className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs text-muted">
        Shown to scale above an 84-inch sofa
      </p>
    </div>
  );
}
