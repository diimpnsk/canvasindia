import { StarIcon } from "@/components/ui/icons";

export type Review = {
  id: string;
  customerName: string;
  rating: number; // 1–5
  comment: string;
  date: string; // e.g. "12 Nov 2026"
  verified: boolean;
};

export function RatingStars({ rating, className = "size-5" }: { rating: number; className?: string }) {
  const rounded = Math.round(rating);
  return (
    <span className="flex text-star" role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} className={className} filled={n <= rounded} />
      ))}
    </span>
  );
}

/**
 * Customer reviews: average, star bars, photo collage and review cards.
 * TODO (Phase 9): reviews come from the Review table; customers add them after buying.
 */
export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const total = reviews.length;
  const average = total ? reviews.reduce((s, r) => s + r.rating, 0) / total : 0;
  const countFor = (stars: number) => reviews.filter((r) => r.rating === stars).length;

  return (
    <section id="reviews" className="scroll-mt-6 py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-3xl font-bold">Customer reviews</h2>
        <button
          type="button"
          className="min-h-11 rounded-full border-[1.5px] border-brand px-5 font-semibold text-brand hover:bg-brand-soft"
        >
          Write a review
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-6xl font-bold">{total ? average.toFixed(1) : "–"}</span>
            <span className="text-muted">
              / 5 · {total} {total === 1 ? "review" : "reviews"}
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = countFor(stars);
              const pct = total ? (count / total) * 100 : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-sm">
                  <span className="w-14">{stars} star</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-brand-line">
                    <div className="h-full bg-star" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-8 text-right text-muted">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2" aria-label="Customer photos">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="flex aspect-square items-center justify-center rounded-xl bg-brand-soft text-xs text-[#6b5a80]"
            >
              Photo
            </div>
          ))}
        </div>
      </div>

      {total === 0 ? (
        <p className="mt-8 rounded-2xl border border-brand-line p-6 text-center text-muted">
          No reviews yet. Be the first to review this product.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <article key={review.id} className="flex gap-4 rounded-2xl border border-brand-line p-5">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-xs text-[#6b5a80]">
                Photo
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="font-semibold">
                  {review.customerName}
                  {review.verified && (
                    <span className="ml-1 text-xs font-medium text-green-700">· Verified buyer</span>
                  )}
                </p>
                <RatingStars rating={review.rating} className="size-4" />
                <p className="text-sm leading-relaxed text-muted">{review.comment}</p>
                <span className="text-xs text-muted">{review.date}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
