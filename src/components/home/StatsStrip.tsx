import { site } from "@/lib/site";

export function StatsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <dl className="grid divide-y divide-brand-line rounded-2xl border border-brand-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {site.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col p-6 text-center">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="order-first font-display text-3xl font-bold text-brand">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
