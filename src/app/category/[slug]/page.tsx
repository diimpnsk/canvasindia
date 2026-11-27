import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryChips } from "@/components/product/CategoryChips";
import { ProductGrid } from "@/components/product/ProductCard";
import { categories, getCategory, getProductsByCategory } from "@/lib/catalog";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategory(slug);
  return { title: category ? category.name : "Category not found" };
}

export default async function CategoryPage(props: PageProps<"/category/[slug]">) {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = getProductsByCategory(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold">{category.name}</h1>
      <CategoryChips activeSlug={slug} />
      {items.length ? (
        <ProductGrid products={items} />
      ) : (
        <p className="rounded-2xl border border-brand-line p-8 text-center text-muted">
          New products in this category are coming soon.
        </p>
      )}
    </div>
  );
}
