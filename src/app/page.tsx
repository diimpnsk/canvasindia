import Link from "next/link";
import { CustomDesignSection } from "@/components/custom/CustomDesignSection";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { CustomCanvasPromo } from "@/components/home/CustomCanvasPromo";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ProductGrid, ProductRow } from "@/components/product/ProductCard";
import { getProductsByCategory, products } from "@/lib/catalog";

export default function HomePage() {
  const trending = products.filter((p) => p.isTrending).slice(0, 8);

  return (
    <>
      <Hero />
      <CategoryCircles />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">Trending now</h2>
          <Link href="/products" className="text-sm font-semibold underline underline-offset-4 hover:text-brand">
            View all
          </Link>
        </div>
        <ProductGrid products={trending} />
      </section>

      <CustomCanvasPromo />

      <ProductRow title="Photo canvas" href="/category/photo-canvas" products={getProductsByCategory("photo-canvas")} />
      <ProductRow title="Wall art" href="/category/wall-art" products={getProductsByCategory("wall-art")} />

      <section className="bg-ink px-4 py-16 text-center text-white">
        <p className="font-display text-4xl font-bold tracking-[0.12em] sm:text-6xl">NO PAPER. PURE CANVAS.</p>
      </section>

      <TrustBar />
      <CustomDesignSection />
    </>
  );
}
