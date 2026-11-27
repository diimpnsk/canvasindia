import { useSyncExternalStore } from "react";

/**
 * A tiny cart store saved in the browser (localStorage).
 * Any component can read it with useCart() and change it with cart.add(), etc.
 * In Phase 7 the cart is synced to the database for logged-in customers.
 */

export type CartItem = {
  variantId: string;
  productSlug: string;
  productName: string;
  sizeLabel: string;
  price: number;
  quantity: number;
  /** Link back to the product (defaults to /products/<slug>). */
  href?: string;
  /** Small preview image (data URL) for custom designs. */
  thumbnail?: string;
  /** Extra details shown in the cart, e.g. "Portrait · 2 text layers". */
  details?: string;
};

const STORAGE_KEY = "tci-cart";
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    items = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY;
  } catch {
    items = EMPTY;
  }
}

function save(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); the cart still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  load();
  return items;
}

function getServerSnapshot() {
  return EMPTY;
}

export const cart = {
  add(item: Omit<CartItem, "quantity">, quantity = 1) {
    load();
    const existing = items.find((i) => i.variantId === item.variantId);
    if (existing) {
      save(
        items.map((i) =>
          i.variantId === item.variantId ? { ...i, quantity: i.quantity + quantity } : i,
        ),
      );
    } else {
      save([...items, { ...item, quantity }]);
    }
  },
  setQuantity(variantId: string, quantity: number) {
    load();
    if (quantity <= 0) {
      save(items.filter((i) => i.variantId !== variantId));
    } else {
      save(items.map((i) => (i.variantId === variantId ? { ...i, quantity } : i)));
    }
  },
  remove(variantId: string) {
    load();
    save(items.filter((i) => i.variantId !== variantId));
  },
  clear() {
    save(EMPTY);
  },
};

export function useCart() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = current.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = current.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { items: current, count, subtotal };
}
