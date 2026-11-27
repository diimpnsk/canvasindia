"use client";

import Link from "next/link";
import { formatINR } from "@/lib/format";
import { cart, useCart } from "@/store/cart";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function CartView() {
  const { items, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-brand-soft p-10 text-center">
        <p className="text-lg font-semibold">Your cart is empty.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Shop canvas prints
          </Link>
          <Link
            href="/custom-canvas"
            className="rounded-full border-2 border-brand px-6 py-2.5 font-semibold text-brand hover:bg-white"
          >
            Design your own
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <ul className="flex flex-col divide-y divide-brand-line rounded-2xl border border-brand-line">
        {items.map((item) => (
          <li key={item.variantId} className="flex gap-4 p-4">
            {item.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element -- generated preview (data URL)
              <img
                src={item.thumbnail}
                alt={`Preview of your ${item.productName}`}
                className="size-24 shrink-0 rounded-xl bg-brand-soft object-contain"
              />
            ) : (
              <ImagePlaceholder label="Image" className="size-24 shrink-0 rounded-xl" />
            )}
            <div className="flex flex-1 flex-col gap-1">
              <Link
                href={item.href ?? `/products/${item.productSlug}`}
                className="font-semibold hover:text-brand"
              >
                {item.productName}
              </Link>
              <span className="text-sm text-muted">Size: {item.sizeLabel} inch</span>
              {item.details && <span className="text-sm text-muted">{item.details}</span>}
              <span className="text-sm font-semibold text-brand">{formatINR(item.price)}</span>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex items-center rounded-full border border-brand-line">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.productName}`}
                    onClick={() => cart.setQuantity(item.variantId, item.quantity - 1)}
                    className="size-10 rounded-full text-lg hover:bg-brand-soft"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium" aria-live="polite">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.productName}`}
                    onClick={() => cart.setQuantity(item.variantId, item.quantity + 1)}
                    className="size-10 rounded-full text-lg hover:bg-brand-soft"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => cart.remove(item.variantId)}
                  className="text-sm text-muted underline hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            </div>
            <span className="font-semibold">{formatINR(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-2xl bg-brand-soft p-6">
        <h2 className="mb-4 font-display text-xl font-bold">Order summary</h2>
        <div className="flex justify-between text-sm">
          <span>Subtotal (incl. GST)</span>
          <span className="font-semibold">{formatINR(subtotal)}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm text-muted">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <button
          type="button"
          disabled
          className="mt-6 min-h-12 w-full rounded-full bg-brand font-semibold text-white opacity-60"
        >
          Checkout — coming soon
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          Online payment will be added in a later step.
        </p>
      </aside>
    </div>
  );
}
