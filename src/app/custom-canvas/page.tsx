import type { Metadata } from "next";
import { CanvasDesigner } from "@/components/custom-canvas/CanvasDesigner";
import { getProduct } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Design your own canvas",
  description:
    "Upload your photo, pick a size, add your own text and preview your custom canvas before you order.",
};

export default function CustomCanvasPage() {
  // Sizes and prices come from the Custom Photo Canvas product.
  const sizes = getProduct("custom-photo-canvas")?.variants ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand">CUSTOM CANVAS</p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Design your own canvas</h1>
        <p className="mt-3 text-lg text-muted">
          Upload a photo, choose a size, add your own words — and see exactly how it will look
          before you order. We check every photo for print quality automatically.
        </p>
      </header>
      <CanvasDesigner sizes={sizes} />
    </div>
  );
}
