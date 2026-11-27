import Link from "next/link";
import { site } from "@/lib/site";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

/** Home hero: headline + stats on the left, two artworks on the right. */
export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
      <div className="flex flex-col gap-6">
        <p className="text-xs font-semibold tracking-[0.25em] text-brand">CANVAS ART · MADE IN INDIA</p>
        <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">
          Art that
          <br />
          owns the wall.
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-muted">{site.description}</p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-brand"
          >
            Shop collection
          </Link>
          <Link
            href="/custom-canvas"
            className="rounded-full border-2 border-ink px-7 py-3 font-semibold hover:border-brand hover:text-brand"
          >
            Design your own
          </Link>
        </div>
        <dl className="mt-2 grid max-w-md grid-cols-3 gap-4 border-t border-brand-line pt-6">
          {site.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="text-xs text-muted">{stat.label}</dt>
              <dd className="order-first font-display text-2xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative grid grid-cols-2 items-start gap-5">
        <div className="shadow-[8px_10px_0_-2px_#d9d0e3,0_25px_40px_-18px_rgba(27,20,36,.45)]">
          <ImagePlaceholder label="Hero artwork 1" showIcon className="aspect-[3/4]" />
        </div>
        <div className="mt-16 shadow-[8px_10px_0_-2px_#d9d0e3,0_25px_40px_-18px_rgba(27,20,36,.45)]">
          <ImagePlaceholder label="Hero artwork 2" showIcon className="aspect-[3/4]" />
        </div>
      </div>
    </section>
  );
}
