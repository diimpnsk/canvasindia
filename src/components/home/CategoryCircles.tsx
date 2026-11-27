import Link from "next/link";
import { categories } from "@/lib/catalog";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function CategoryCircles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h2 className="mb-8 text-center font-display text-3xl font-bold">Curated for everyone</h2>
      <ul className="flex flex-wrap justify-center gap-6 sm:gap-8">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/category/${category.slug}`}
              className="group flex w-32 flex-col items-center gap-3 sm:w-36"
            >
              <div className="size-28 overflow-hidden rounded-full border-[3px] border-white shadow-[0_0_0_2px_#dccfe8] sm:size-36">
                <ImagePlaceholder
                  label="Image"
                  className="size-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-center font-semibold group-hover:text-brand">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
