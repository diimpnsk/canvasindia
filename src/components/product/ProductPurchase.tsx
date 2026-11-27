"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { cart } from "@/store/cart";

/** Size picker, price, stock, Add to cart and Buy now. */
export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  // Start on 18 x 24 if it exists, otherwise the first size.
  const defaultIndex = Math.max(
    0,
    product.variants.findIndex((v) => v.label === "18 x 24"),
  );
  const [selected, setSelected] = useState(defaultIndex);
  const [added, setAdded] = useState(false);

  const variant = product.variants[selected];
  const outOfStock = variant.stock <= 0;

  function addToCart() {
    cart.add({
      variantId: variant.id,
      productSlug: product.slug,
      productName: product.name,
      sizeLabel: variant.label,
      price: variant.price,
    });
  }

  return (
    <div className="flex flex-col gap-5">
      {outOfStock ? (
        <span className="self-start rounded-full bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700">
          Out of stock
        </span>
      ) : variant.stock <= 10 ? (
        <span className="self-start rounded-full bg-[#fff4e0] px-3 py-1.5 text-sm font-semibold text-[#8a4b00]">
          Only {variant.stock} left in stock
        </span>
      ) : null}

      <div className="flex items-baseline gap-3">
        <span className="font-display text-4xl font-bold">{formatINR(variant.price)}</span>
        <span className="text-sm text-muted">incl. GST</span>
      </div>

      <div className="rounded-xl border border-dashed border-[#b9a6cf] bg-[#faf7fc] px-4 py-3.5 text-sm leading-relaxed">
        <span className="font-semibold text-brand">Payment offers</span>
        <br />
        [Bank / UPI offer details] · Pay with UPI, cards or net banking
      </div>

      <fieldset>
        <legend className="mb-2.5 text-sm">
          Size: <span className="font-semibold">{variant.label} inch</span>{" "}
          <span className="text-muted">(all sizes in inches)</span>
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {product.variants.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => {
                setSelected(i);
                setAdded(false);
              }}
              aria-pressed={i === selected}
              className={`min-h-11 rounded-xl px-4 font-medium ${
                i === selected
                  ? "border-2 border-brand bg-brand text-white"
                  : "border-[1.5px] border-[#d9d0e3] bg-white hover:border-brand"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-1 flex flex-col gap-2.5">
        <button
          type="button"
          disabled={outOfStock}
          onClick={() => {
            addToCart();
            setAdded(true);
          }}
          className="min-h-13 rounded-full border-2 border-brand bg-white py-3 text-base font-semibold text-brand hover:bg-brand-soft disabled:opacity-50"
        >
          {added ? "Added to cart ✓" : "Add to cart"}
        </button>
        <button
          type="button"
          disabled={outOfStock}
          onClick={() => {
            addToCart();
            router.push("/cart");
          }}
          className="min-h-13 rounded-full bg-brand py-3 text-base font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        >
          Buy now
        </button>
      </div>

      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <li>✓ Upload your photo after checkout</li>
        <li>✓ Secure online payment</li>
      </ul>
    </div>
  );
}
