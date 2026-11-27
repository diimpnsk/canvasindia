import { site } from "@/lib/site";

/** Purple scrolling strip under the header. Text comes from src/lib/site.ts */
export function AnnouncementBar() {
  // The list is repeated twice so the scroll loops seamlessly.
  const items = [...site.announcements, ...site.announcements];

  return (
    <div className="overflow-hidden bg-brand py-2.5 text-sm font-medium tracking-wide text-white">
      <p className="sr-only">{site.announcements.join(". ")}</p>
      <div aria-hidden className="flex w-max animate-marquee gap-14">
        {items.map((text, i) => (
          <span key={i} className="flex items-center gap-14">
            {text}
            <span className="opacity-60">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
