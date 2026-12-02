"use client";

import Image from "next/image";
import { useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

/**
 * Product photos: the main image first, then any extra gallery photos.
 * Thumbnails appear only when there is more than one photo, one per photo.
 */
export function ProductGallery({
  productName,
  image,
  gallery = [],
}: {
  productName: string;
  image?: string;
  gallery?: string[];
}) {
  const [active, setActive] = useState(0);
  const photos = [image, ...gallery].filter((src): src is string => Boolean(src));
  const activePhoto = photos[active];

  return (
    <div className="flex flex-col gap-3">
      {activePhoto ? (
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#e9e6e3]">
          <Image
            src={activePhoto}
            alt={`${productName} — image ${active + 1}`}
            fill
            priority={active === 0}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      ) : (
        <ImagePlaceholder label={productName} showIcon className="aspect-[4/5] rounded-3xl font-semibold" />
      )}
      {photos.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 ${
                i === active ? "border-brand" : "border-transparent hover:border-brand-tint"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
