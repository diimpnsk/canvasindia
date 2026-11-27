/**
 * Print-quality maths for the custom canvas designer.
 *
 * DPI (dots per inch) = how many photo pixels land on each inch of canvas.
 * Canvas is viewed from a distance, so it needs less DPI than paper:
 *   150+  excellent   ·  100–149 good   ·  72–99 fair   ·  below 72 too low
 */

export type Orientation = "portrait" | "landscape";
export type QualityLevel = "excellent" | "good" | "fair" | "low";

export const QUALITY: Record<
  QualityLevel,
  { label: string; description: string; badge: string }
> = {
  excellent: {
    label: "Excellent",
    description: "Sharp and print-ready.",
    badge: "bg-green-100 text-green-800",
  },
  good: {
    label: "Good",
    description: "Will look great on the wall.",
    badge: "bg-emerald-50 text-emerald-700",
  },
  fair: {
    label: "Fair",
    description: "May look slightly soft up close.",
    badge: "bg-amber-100 text-amber-800",
  },
  low: {
    label: "Too low",
    description: "Will look blurry. Choose a smaller size or a higher-resolution photo.",
    badge: "bg-red-100 text-red-700",
  },
};

/** Canvas width/height in inches for the chosen orientation. */
export function frameInches(
  size: { widthInch: number; heightInch: number },
  orientation: Orientation,
) {
  const short = Math.min(size.widthInch, size.heightInch);
  const long = Math.max(size.widthInch, size.heightInch);
  return orientation === "portrait" ? { w: short, h: long } : { w: long, h: short };
}

/**
 * Effective DPI when the photo fills the canvas ("cover").
 * Zooming in uses fewer pixels, so DPI drops by the zoom factor.
 */
export function effectiveDpi(
  imgW: number,
  imgH: number,
  frameW: number,
  frameH: number,
  zoom = 1,
) {
  return Math.min(imgW / frameW, imgH / frameH) / zoom;
}

export function qualityFor(dpi: number): QualityLevel {
  if (dpi >= 150) return "excellent";
  if (dpi >= 100) return "good";
  if (dpi >= 72) return "fair";
  return "low";
}

/** Percentage of the photo that gets cut off to fit the canvas shape. */
export function cropPercent(imgW: number, imgH: number, frameW: number, frameH: number) {
  const imgAspect = imgW / imgH;
  const frameAspect = frameW / frameH;
  const kept = imgAspect > frameAspect ? frameAspect / imgAspect : imgAspect / frameAspect;
  return Math.round((1 - kept) * 100);
}

/** Recommended minimum pixels for a "good" print. */
export function recommendedPixels(frameW: number, frameH: number, dpi = 100) {
  return { w: Math.ceil(frameW * dpi), h: Math.ceil(frameH * dpi) };
}

/**
 * Size of the photo inside the frame, as % of the frame, so it covers the
 * frame completely at zoom 1 and grows when zooming.
 */
export function coverLayout(imgAspect: number, frameAspect: number, zoom: number) {
  if (imgAspect > frameAspect) {
    return { w: (imgAspect / frameAspect) * 100 * zoom, h: 100 * zoom };
  }
  return { w: 100 * zoom, h: (frameAspect / imgAspect) * 100 * zoom };
}
