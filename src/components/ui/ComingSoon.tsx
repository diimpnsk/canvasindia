import Link from "next/link";

export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <h1 className="font-display text-4xl font-bold">{title}</h1>
      <p className="mt-4 text-lg text-muted">{text}</p>
      <Link
        href="/products"
        className="mt-8 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
      >
        Continue shopping
      </Link>
    </div>
  );
}
