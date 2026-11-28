import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

// Hero artworks live in /public/images. Replace the files to change them.
const heroImages = [
  { src: "/images/hero-1.jpg", alt: "Luxury car canvas print on a white gallery wall" },
  { src: "/images/hero-chill.jpg", alt: "Cartoon canvas print with the word CHILL on a dark grey wall" },
];

const frame =
  "relative aspect-[3/4] overflow-hidden rounded-sm shadow-[8px_10px_0_-2px_#d9d0e3,0_25px_40px_-18px_rgba(27,20,36,.45)]";

/** Home hero: headline + stats on the left, two artworks on the right. */
export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
      <div className="flex flex-col gap-6">
        <p className="text-xs font-semibold tracking-[0.25em] text-brand">BEYOND DÉCOR</p>
        <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">
          Set the mood
          <br />
          on your walls.
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-muted">
          From calm landscapes to bold statement art, find the canvas that feels like you, or design
          one from your own photo.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-brand"
          >
            Shop the vibe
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
        {heroImages.map((img, i) => (
          <div key={img.src} className={`${frame} ${i === 1 ? "mt-16" : ""}`}>
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
