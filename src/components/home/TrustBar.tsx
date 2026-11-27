const points = [
  { title: "Not paper prints", text: "Every piece is printed on real canvas." },
  { title: "Your size, in inches", text: "Standard sizes or a custom size on request." },
  { title: "Quality-checked uploads", text: "Every upload gets an automatic print-quality check." },
];

export function TrustBar() {
  return (
    <section className="border-y border-brand-line bg-[#faf7fc]">
      <ul className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-center sm:grid-cols-3 sm:px-6">
        {points.map((p) => (
          <li key={p.title}>
            <p className="font-display text-lg font-bold uppercase tracking-wide">{p.title}</p>
            <p className="mt-1 text-sm text-muted">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
