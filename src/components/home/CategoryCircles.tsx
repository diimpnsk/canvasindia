import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/catalog";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

// Circle images live in /public/images, named category-<slug>.jpg
const categoryImages: Record<string, string> = {
  "photo-canvas": "/images/category-photo-canvas.jpg",
  "wall-art": "/images/category-wall-art-2.jpg",
  "family-portraits": "/images/category-family.jpg",
  gifts: "/images/category-gifts.jpg",
  "multi-panel": "/images/category-multi-3.jpg",
};

export function CategoryCircles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h2 className="text-center font-display text-3xl font-bold uppercase tracking-wide">Find your mood</h2>
      <p className="mb-8 mt-2 text-center text-muted">Pick a vibe, we&apos;ll handle the wall.</p>
      <ul className="flex flex-wrap justify-center gap-6 sm:gap-8">
        {categories.map((category) => {
          const src = categoryImages[category.slug];
          return (
            <li key={category.slug}>
              <Link
                href={`/category/${category.slug}`}
                className="group flex w-32 flex-col items-center gap-3 sm:w-36"
              >
                <div className="relative size-28 overflow-hidden rounded-full border-[3px] border-white shadow-[0_0_0_2px_#dccfe8] sm:size-36">
                  {src ? (
                    <Image
                      src={src}
                      alt={category.name}
                      fill
                      sizes="144px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <ImagePlaceholder
                      label="Image"
                      className="size-full transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="text-center font-semibold group-hover:text-brand">{category.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
