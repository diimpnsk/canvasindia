import { site } from "@/lib/site";

/** Purple scrolling strip under the header. Phrases and symbols come from src/lib/site.ts */
export function AnnouncementBar() {
  // The list is repeated so the scroll loops seamlessly.
  const items = [...site.announcements, ...site.announcements, ...site.announcements, ...site.announcements];

  return (
    <div className="overflow-hidden bg-brand py-2.5 text-sm font-semibold uppercase tracking-[0.18em] text-white">
      <p className="sr-only">{site.announcements.map((a) => a.text).join(". ")}</p>
      <div aria-hidden className="flex w-max animate-marquee gap-8">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            {item.text}
            <span className="text-base text-[#d8c8ea]">{item.symbol}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
