"use client";

import { useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

// TODO (Phase 5): receive real image URLs from the ProductImage table.
const IMAGE_COUNT = 6;

export function ProductGallery({ productName }: { productName: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <ImagePlaceholder
        label={`${productName} — image ${active + 1} of ${IMAGE_COUNT}`}
        showIcon
        className="aspect-[4/5] rounded-3xl font-semibold"
      />
      <div className="grid grid-cols-6 gap-2.5">
        {Array.from({ length: IMAGE_COUNT }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === active}
            className={`aspect-square rounded-xl text-xs ${
              i === active
                ? "border-2 border-brand bg-brand-tint text-brand"
                : "border-2 border-transparent bg-brand-soft text-[#6b5a80] hover:border-brand-tint"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
