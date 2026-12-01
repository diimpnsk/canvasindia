import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryChips } from "@/components/product/CategoryChips";
import { ProductGrid } from "@/components/product/ProductCard";
import { categories, getCategory, getProductsByCategory } from "@/lib/catalog";

type Params = PageProps<"/category/[slug]">["params"];

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategory(slug);
  return { title: category ? category.name : "Category not found" };
}

// The page shell renders instantly; the part that reads the URL (slug)
// sits inside <Suspense> so navigation never waits on it.
export default function CategoryPage(props: PageProps<"/category/[slug]">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Suspense fallback={<CategorySkeleton />}>
        <CategoryContent params={props.params} />
      </Suspense>
    </div>
  );
}

async function CategoryContent({ params }: { params: Params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = getProductsByCategory(slug);

  return (
    <>
      <h1 className="font-display text-4xl font-bold">{category.name}</h1>
      <CategoryChips activeSlug={slug} />
      {items.length ? (
        <ProductGrid products={items} />
      ) : (
        <p className="rounded-2xl border border-brand-line p-8 text-center text-muted">
          New products in this category are coming soon.
        </p>
      )}
    </>
  );
}

function CategorySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading category">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-brand-soft" />
      <div className="my-6 h-9 w-full max-w-xl animate-pulse rounded-full bg-brand-soft" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="aspect-[4/5] animate-pulse rounded-lg bg-brand-soft" />
        ))}
      </div>
    </div>
  );
}
