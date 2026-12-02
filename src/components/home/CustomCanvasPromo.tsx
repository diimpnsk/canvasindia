import Link from "next/link";
import Image from "next/image";

const steps = [
  { n: "01", title: "Upload", text: "Add any photo from your phone or computer." },
  { n: "02", title: "Pick a size", text: "We instantly check which sizes will print sharply." },
  { n: "03", title: "Make it yours", text: "Add names, dates or a message right on the photo." },
];

export function CustomCanvasPromo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid overflow-hidden rounded-3xl bg-brand text-white md:grid-cols-2">
        <div className="flex flex-col gap-6 p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#d8c8ea]">CUSTOM CANVAS</p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight">
            Your photo.
            <br />
            Your size. Your words.
          </h2>
          <ol className="flex flex-col gap-4">
            {steps.map((step) => (
              <li key={step.n} className="flex gap-4">
                <span className="font-display text-xl font-bold text-[#d8c8ea]">{step.n}</span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="text-sm text-[#e4daee]">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link
            href="/custom-canvas"
            className="self-start rounded-full bg-white px-7 py-3.5 font-semibold text-brand hover:bg-brand-soft"
          >
            Start designing
          </Link>
        </div>
        <div className="relative min-h-80 bg-brand-dark">
          <Image
            src="/images/custom-canvas-example.jpg"
            alt="Custom canvas with the words Downtown Dream Drive, hanging above a bed"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
