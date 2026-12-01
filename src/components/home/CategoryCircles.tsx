import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/catalog";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

// Circle images live in /public/images, named category-<slug>.jpg
const categoryImages: Record<string, string> = {
  "photo-canvas": "/images/category-photo-canvas-3.jpg",
  "wall-art": "/images/category-wall-art-4.jpg",
  "family-portraits": "/images/category-family-3.jpg",
  gifts: "/images/category-gifts-3.jpg",
  "multi-panel": "/images/category-multi-4.jpg",
};

export function CategoryCircles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h2 className="text-center font-display text-3xl font-bold uppercase tracking-wide">Find your mood</h2>
      <p className="mb-8 mt-2 text-center text-muted">Pick a vibe, we&apos;ll handle the wall.</p>
      <ul className="flex flex-wrap justify-center gap-5 sm:gap-8 lg:gap-10">
        {categories.map((category) => {
          const src = categoryImages[category.slug];
          return (
            <li key={category.slug}>
              <Link
                href={`/category/${category.slug}`}
                className="group flex w-36 flex-col items-center gap-3 sm:w-44 lg:w-48"
              >
                <div className="relative size-36 overflow-hidden rounded-full border-4 border-white shadow-[0_0_0_2px_#dccfe8,0_12px_24px_-12px_rgba(27,20,36,.35)] transition-shadow duration-300 group-hover:shadow-[0_0_0_2px_#4e2d7b,0_16px_28px_-12px_rgba(27,20,36,.45)] sm:size-44 lg:size-48">
                  {src ? (
                    <Image
                      src={src}
                      alt={category.name}
                      fill
                      sizes="(min-width: 1024px) 192px, (min-width: 640px) 176px, 144px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <ImagePlaceholder
                      label="Image"
                      className="size-full transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="text-center text-[15px] font-semibold group-hover:text-brand sm:text-base">{category.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
