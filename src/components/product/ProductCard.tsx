import Image from "next/image";
import Link from "next/link";
import { type Product, startingPrice } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { HeartIcon } from "@/components/ui/icons";

const badgeTone = {
  brand: "bg-brand text-white",
  light: "bg-white/85 text-ink backdrop-blur-sm",
  dark: "bg-ink/85 text-white backdrop-blur-sm",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col gap-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder
            label="Room mockup image"
            className="size-full transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.badge && (
          <span
            className={`absolute left-2.5 top-2.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide shadow-sm ${badgeTone[product.badge.tone]}`}
          >
            {product.badge.label}
          </span>
        )}
        {/* Hover strip (desktop only) */}
        <span className="absolute inset-x-0 bottom-0 hidden translate-y-full items-center justify-between bg-ink/75 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0 md:flex">
          <span>{product.variants.length} sizes · in inches</span>
          <span className="font-semibold">See the vibe →</span>
        </span>
        <span className="absolute right-2.5 top-2.5 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          <HeartIcon className="size-[18px]" />
        </span>
      </div>
      <span className="mt-1 text-[11px] font-medium tracking-[0.15em] text-muted">THE CANVAS INDIA</span>
      <span className="text-sm font-bold uppercase tracking-wide group-hover:text-brand">{product.name}</span>
      {product.tagline && <span className="text-xs text-muted">{product.tagline}</span>}
      <span className="text-sm">From {formatINR(startingPrice(product))}</span>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}

/** A titled, horizontally scrolling row of products with a "View all" link. */
export function ProductRow({
  title,
  href,
  products,
}: {
  title: string;
  href: string;
  products: Product[];
}) {
  if (products.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">{title}</h2>
        <Link href={href} className="shrink-0 text-sm font-semibold underline underline-offset-4 hover:text-brand">
          View all
        </Link>
      </div>
      <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:gap-6 sm:px-6">
        {products.map((product) => (
          <div key={product.slug} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[23%]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
