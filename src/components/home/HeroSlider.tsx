"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

// TODO (Phase 5): slides will come from the Banner table, managed in admin.
const slides = [
  { label: "Living-room wall mockup" },
  { label: "Family portrait project" },
  { label: "Office wall installation" },
  { label: "Gift canvas unboxing" },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance every 5 seconds unless the user is hovering/focusing.
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <div
        className="flex flex-col overflow-hidden rounded-3xl bg-brand-soft md:flex-row"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="flex flex-1 flex-col justify-center gap-5 px-6 py-12 sm:px-12">
          <span className="text-xs font-semibold tracking-[0.2em] text-brand">
            PROJECT {index + 1} OF {slides.length}
          </span>
          <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
            Your moments, printed on pure canvas.
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Gallery-quality canvas prints in any size — made from your photos or from our curated
            collection.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-full bg-brand px-6 py-3.5 font-semibold text-white hover:bg-brand-dark"
            >
              Shop canvas
            </Link>
            <Link
              href="/#custom"
              className="rounded-full border-2 border-brand px-6 py-3 font-semibold text-brand hover:bg-white"
            >
              Create custom
            </Link>
          </div>
        </div>

        <div className="relative min-h-80 flex-1 md:min-h-[460px]">
          <ImagePlaceholder
            label={slides[index].label}
            showIcon
            className="absolute inset-0 bg-[#dccfe8] font-semibold text-brand"
          />
          <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="flex size-11 items-center justify-center rounded-full bg-white text-xl text-brand shadow"
            >
              ‹
            </button>
            {slides.map((slide, i) => (
              <button
                key={slide.label}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-7 bg-brand" : "w-2.5 bg-white"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="flex size-11 items-center justify-center rounded-full bg-white text-xl text-brand shadow"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
