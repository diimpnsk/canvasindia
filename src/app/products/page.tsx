import type { Metadata } from "next";
import { CategoryChips } from "@/components/product/CategoryChips";
import { ProductGrid } from "@/components/product/ProductCard";
import { products } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop all canvas prints",
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold">All canvas prints</h1>
      <CategoryChips />
      <ProductGrid products={products} />
    </div>
  );
}
