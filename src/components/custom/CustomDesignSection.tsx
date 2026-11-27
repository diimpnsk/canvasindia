import { CustomRequestForm } from "./CustomRequestForm";

/** Enquiry form for bulk orders, special sizes and other custom work. */
export function CustomDesignSection({
  title = "Bulk order or special size?",
}: {
  title?: string;
}) {
  return (
    <section id="custom-request" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-8 rounded-3xl bg-[#faf7fc] p-6 sm:p-10 md:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-3">
          <p className="text-xs font-semibold tracking-[0.25em] text-brand">CONNECT WITH US</p>
          <h2 className="font-display text-3xl font-bold uppercase">{title}</h2>
          <p className="max-w-sm text-muted">
            Collages, multi-panel sets, corporate gifts or a size we don&apos;t list — tell us
            what you need and we&apos;ll get back to you with a quote.
          </p>
        </div>
        <CustomRequestForm />
      </div>
    </section>
  );
}
