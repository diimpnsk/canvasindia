import Link from "next/link";
import { type Product, startingPrice } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { HeartIcon } from "@/components/ui/icons";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group flex flex-col gap-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
        <ImagePlaceholder
          label="Room mockup image"
          className="size-full transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-2.5 top-2.5 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          <HeartIcon className="size-[18px]" />
        </span>
      </div>
      <span className="mt-1 text-[11px] font-medium tracking-[0.15em] text-muted">THE CANVAS INDIA</span>
      <span className="text-sm font-bold uppercase tracking-wide group-hover:text-brand">{product.name}</span>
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
