import { coverLayout } from "@/lib/print-quality";
import type { Pan, TextLayer, UploadedImage } from "./types";

/**
 * Draws the design (photo + text) into a small JPEG used as the cart thumbnail.
 * Uses exactly the same maths as <Artwork /> so it matches the preview.
 */
export function renderPreview(opts: {
  image: UploadedImage;
  frameW: number;
  frameH: number;
  zoom: number;
  pan: Pan;
  texts: TextLayer[];
  maxSide?: number;
}): string | undefined {
  const { image, frameW, frameH, zoom, pan, texts, maxSide = 360 } = opts;
  const scale = maxSide / Math.max(frameW, frameH);
  const cw = Math.round(frameW * scale);
  const ch = Math.round(frameH * scale);

  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return undefined;

  const layout = coverLayout(image.width / image.height, frameW / frameH, zoom);
  const dw = (layout.w / 100) * cw;
  const dh = (layout.h / 100) * ch;
  ctx.drawImage(image.element, (cw - dw) * pan.x, (ch - dh) * pan.y, dw, dh);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const layer of texts) {
    if (!layer.text) continue;
    ctx.font = `${layer.bold ? 700 : 400} ${layer.size * ch}px ${layer.font}`;
    ctx.fillStyle = layer.color;
    ctx.shadowColor = layer.shadow ? "rgba(0,0,0,.55)" : "transparent";
    ctx.shadowBlur = layer.shadow ? 8 * (ch / 500) : 0;
    ctx.shadowOffsetY = layer.shadow ? 2 * (ch / 500) : 0;
    ctx.fillText(layer.text, layer.x * cw, layer.y * ch);
  }

  try {
    return canvas.toDataURL("image/jpeg", 0.8);
  } catch {
    return undefined;
  }
}
