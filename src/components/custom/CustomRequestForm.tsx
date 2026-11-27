"use client";

import { useState } from "react";

const inputClass =
  "mt-1 w-full rounded-xl border border-[#d9d0e3] bg-white px-3.5 py-3 text-[15px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

/**
 * "Connect with us" form for custom designs.
 * TODO (Phase 6): save to the CustomRequest table, upload the image to
 * Cloudinary and email the team. For now it only confirms on screen.
 */
export function CustomRequestForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-1 flex-col items-start justify-center gap-3 rounded-2xl bg-white p-8">
        <p className="font-display text-2xl font-bold text-brand">Thank you!</p>
        <p className="text-muted">
          We have received your request and will contact you shortly on phone or WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 font-semibold text-brand underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      className="flex flex-1 flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <p className="text-lg font-bold">Connect with us</p>
      <label className="text-sm font-medium">
        Name
        <input name="name" required autoComplete="name" className={inputClass} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Phone
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9+\s-]{10,15}"
            className={inputClass}
          />
        </label>
        <label className="text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="text-sm font-medium">
        Details (size, quantity, idea)
        <textarea name="details" rows={3} required className={`${inputClass} resize-y`} />
      </label>
      <label className="text-sm font-medium">
        Upload image (optional)
        <input name="image" type="file" accept="image/*,.pdf" className={inputClass} />
      </label>
      <button
        type="submit"
        className="mt-1 min-h-12 rounded-full bg-brand font-semibold text-white hover:bg-brand-dark"
      >
        Send request
      </button>
    </form>
  );
}
