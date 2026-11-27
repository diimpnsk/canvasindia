import Link from "next/link";
import { categories } from "@/lib/catalog";

const chip = "rounded-full border px-4 py-2 text-sm font-medium";
const activeChip = "border-brand bg-brand text-white";
const idleChip = "border-brand-line hover:border-brand";

export function CategoryChips({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav aria-label="Categories" className="my-6 flex flex-wrap gap-2.5">
      <Link href="/products" className={`${chip} ${!activeSlug ? activeChip : idleChip}`}>
        All
      </Link>
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/category/${c.slug}`}
          className={`${chip} ${activeSlug === c.slug ? activeChip : idleChip}`}
        >
          {c.name}
        </Link>
      ))}
    </nav>
  );
}
