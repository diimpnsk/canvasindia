import Link from "next/link";
import { CustomDesignSection } from "@/components/custom/CustomDesignSection";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { CustomCanvasPromo } from "@/components/home/CustomCanvasPromo";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ProductGrid, ProductRow } from "@/components/product/ProductCard";
import { type Product, getProduct, products } from "@/lib/catalog";

export default function HomePage() {
  const trending = products.filter((p) => p.isTrending).slice(0, 8);
  // Photo canvas row: its own products, different from Hot right now.
  const photoCanvasRow = ["wedding-photo-canvas", "egypt-travel-collage", "gentleman-portrait-canvas", "newborn-photo-canvas"]
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p));
  // Wall art row: its own pieces, different from Hot right now.
  const wallArtRow = ["vintage-phones-canvas", "shiv-shakti-canvas", "born-to-ride-canvas", "coffee-canvas"]
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      <Hero />
      <CategoryCircles />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">Hot right now 🔥</h2>
            <p className="mt-1 text-muted">Selling faster than your Wi-Fi.</p>
          </div>
          <Link href="/products" className="shrink-0 text-sm font-semibold underline underline-offset-4 hover:text-brand">
            View the heat →
          </Link>
        </div>
        <ProductGrid products={trending} />
      </section>

      <CustomCanvasPromo />

      <ProductRow title="Photo canvas" href="/category/photo-canvas" products={photoCanvasRow} />
      <ProductRow title="Wall art" href="/category/wall-art" products={wallArtRow} />

      <section className="bg-ink px-4 py-16 text-center text-white">
        <p className="font-display text-4xl font-bold tracking-[0.12em] sm:text-6xl">NO PAPER. PURE CANVAS.</p>
      </section>

      <TrustBar />
      <CustomDesignSection />
    </>
  );
}
