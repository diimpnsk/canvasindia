"use client";

import Link from "next/link";
import { formatINR } from "@/lib/format";
import { useCart } from "@/store/cart";
import { CartIcon } from "@/components/ui/icons";

export function CartButton() {
  const { count, subtotal } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart, ${count} items, ${formatINR(subtotal)}` : "Cart, empty"}
      className="flex h-11 items-center gap-2 rounded-full px-2 text-ink hover:bg-brand-soft hover:text-brand sm:px-3"
    >
      <span className="relative">
        <CartIcon className="size-[22px]" />
        <span className="absolute -right-2 -top-1.5 min-w-[18px] rounded-full bg-brand px-1 text-center text-[11px] font-semibold leading-[18px] text-white">
          {count}
        </span>
      </span>
      <span className="hidden text-sm font-medium lg:inline">{formatINR(subtotal)}</span>
    </Link>
  );
}
