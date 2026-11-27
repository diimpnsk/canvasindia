import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomCanvasPromo } from "@/components/home/CustomCanvasPromo";
import { ProductGrid } from "@/components/product/ProductCard";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { RatingStars, ReviewsSection, type Review } from "@/components/review/ReviewsSection";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { getCategory, getProduct, getSimilarProducts, products } from "@/lib/catalog";

// Build a page for every product ahead of time (fast + good for SEO).
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description };
}

// TODO (Phase 9): load real reviews from the database.
const reviews: Review[] = [];

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const similar = getSimilarProducts(product);
  const average = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        {category && (
          <>
            {" / "}
            <Link href={`/category/${category.slug}`} className="hover:text-brand">
              {category.name}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Gallery + purchase box */}
      <section className="grid gap-10 md:grid-cols-2 lg:gap-14">
        <ProductGallery productName={product.name} />
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-4xl font-bold leading-tight">{product.name}</h1>
          <a href="#reviews" className="flex items-center gap-2 text-sm font-medium text-brand">
            <RatingStars rating={average} />
            {reviews.length ? `${average.toFixed(1)} · ${reviews.length} reviews` : "No reviews yet"}
          </a>
          <p className="leading-relaxed text-muted">{product.description}</p>
          <ProductPurchase product={product} />
        </div>
      </section>

      {/* Special offers */}
      <section className="pt-16">
        <h2 className="mb-5 font-display text-3xl font-bold">Special offers</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: "First order", text: "[Discount] with code [CODE]" },
            { title: "Buy 2 or more", text: "[Bundle offer details]" },
            { title: "Gift wrapping", text: "[Gift offer details]" },
          ].map((offer) => (
            <div key={offer.title} className="rounded-2xl bg-brand-soft p-6">
              <p className="font-bold text-brand">{offer.title}</p>
              <p className="mt-1.5 text-sm text-muted">{offer.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story images */}
      <section className="flex flex-col gap-5 pt-12">
        <ImagePlaceholder
          label="Lifestyle image — canvas on a living-room wall"
          className="h-72 rounded-3xl font-semibold"
        />
        <ImagePlaceholder
          label="Detail image — canvas texture and edges"
          className="h-72 rounded-3xl font-semibold"
        />
        <ImagePlaceholder
          label="Size guide — how each size looks on a wall"
          className="h-72 rounded-3xl font-semibold"
        />
      </section>

      {/* Similar products */}
      <section className="pt-16">
        <h2 className="mb-5 font-display text-3xl font-bold">Similar products</h2>
        <ProductGrid products={similar} />
      </section>

      <div className="-mx-4 sm:-mx-6">
        <CustomCanvasPromo />
      </div>

      <ReviewsSection reviews={reviews} />
    </div>
  );
}
