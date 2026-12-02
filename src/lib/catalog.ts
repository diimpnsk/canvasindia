/**
 * TEMPORARY sample catalogue.
 * In Phase 2 this data moves to the PostgreSQL database and is managed
 * from the admin panel. Until then, edit products here.
 *
 * ⚠️ Prices and stock below (except 18 x 24 = ₹2,999) are SAMPLE values.
 *    Replace them with your real prices before launch.
 */

export type Category = {
  slug: string;
  name: string;
};

export type Variant = {
  id: string;
  label: string; // shown to the customer, e.g. "18 x 24"
  widthInch: number;
  heightInch: number;
  price: number; // in rupees
  stock: number;
};

export type Product = {
  slug: string;
  name: string;
  /** Optional small line under the name, e.g. "Custom from your photo". */
  tagline?: string;
  categorySlug: string;
  description: string;
  isTrending: boolean;
  /** Main product image in /public, e.g. "/images/products/abc.jpg" (4:5 shape). */
  image?: string;
  /** Extra photos shown after the main image on the product page (slots 2–4). */
  gallery?: string[];
  /** Small label on the product image. Use on a few products only. */
  badge?: { label: string; tone: "brand" | "light" | "dark" };
  variants: Variant[];
};

export const categories: Category[] = [
  { slug: "photo-canvas", name: "Photo canvas" },
  { slug: "wall-art", name: "Wall art" },
  { slug: "family-portraits", name: "Family portraits" },
  { slug: "gifts", name: "Gifts" },
  { slug: "multi-panel", name: "Multi-panel" },
];

/** Standard sizes. Only 18 x 24 has a confirmed price. */
function standardVariants(prefix: string): Variant[] {
  return [
    { id: `${prefix}-12x18`, label: "12 x 18", widthInch: 12, heightInch: 18, price: 1999, stock: 10 },
    { id: `${prefix}-18x24`, label: "18 x 24", widthInch: 18, heightInch: 24, price: 2999, stock: 8 },
    { id: `${prefix}-24x36`, label: "24 x 36", widthInch: 24, heightInch: 36, price: 4499, stock: 5 },
    { id: `${prefix}-30x40`, label: "30 x 40", widthInch: 30, heightInch: 40, price: 5999, stock: 3 },
  ];
}

export const products: Product[] = [
  {
    slug: "custom-photo-canvas",
    name: "Custom Photo Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/custom-photo-canvas.jpg",
    gallery: [
      "/images/products/custom-photo-canvas-gallery-light.jpg",
      "/images/products/custom-photo-canvas-bedroom.jpg",
      "/images/products/custom-photo-canvas-spotlight.jpg",
    ],
    badge: { label: "Make it yours ✦", tone: "light" },
    description:
      "Turn your favourite photo into a gallery-quality canvas print. Printed on real canvas — never paper.",
    isTrending: true,
    variants: standardVariants("cpc"),
  },
  {
    slug: "family-portrait-canvas",
    name: "Family Portrait Canvas",
    categorySlug: "family-portraits",
    image: "/images/products/family-portrait-canvas.jpg",
    gallery: [
      "/images/products/family-portrait-canvas-gallery-light.jpg",
      "/images/products/family-portrait-canvas-bedroom.jpg",
      "/images/products/family-portrait-canvas-spotlight.jpg",
    ],
    badge: { label: "Make it yours ✦", tone: "light" },
    description: "Your whole crew in one frame. Send us a family photo and we turn it into a gallery-style canvas for your living room.",
    isTrending: true,
    variants: standardVariants("fpc"),
  },
  {
    slug: "couple-memory-canvas",
    name: "Couple Memory Canvas",
    categorySlug: "gifts",
    image: "/images/products/couple-memory-canvas.jpg",
    gallery: [
      "/images/products/couple-memory-canvas-gallery-light.jpg",
      "/images/products/couple-memory-canvas-bedroom.jpg",
      "/images/products/couple-memory-canvas-spotlight.jpg",
    ],
    badge: { label: "Hot rn 🔥", tone: "brand" },
    description: "The proposal, the first trip, the big day. Turn your favourite moment together into a canvas that lasts.",
    isTrending: true,
    variants: standardVariants("cmc"),
  },
  {
    slug: "abstract-wall-art",
    name: "Abstract Wall Art",
    categorySlug: "wall-art",
    image: "/images/products/abstract-wall-art-3.jpg",
    gallery: [
      "/images/products/abstract-wall-art-gallery-light.jpg",
      "/images/products/abstract-wall-art-bedroom.jpg",
      "/images/products/abstract-wall-art-spotlight.jpg",
    ],
    badge: { label: "Fresh drop", tone: "dark" },
    description: "A moody red-wine still life with rich, warm tones. Made for dining rooms, bars and cosy corners.",
    isTrending: true,
    variants: standardVariants("awa"),
  },
  {
    slug: "pet-portrait-canvas",
    name: "Pet Portrait Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/pet-portrait-canvas.jpg",
    gallery: [
      "/images/products/pet-portrait-canvas-gallery-light.jpg",
      "/images/products/pet-portrait-canvas-bedroom.jpg",
      "/images/products/pet-portrait-canvas-spotlight.jpg",
    ],
    badge: { label: "Fan fave ♡", tone: "light" },
    description: "A leopard dripping in diamonds: bold, luxe and impossible to ignore. A statement piece for any wall.",
    isTrending: true,
    variants: standardVariants("ppc"),
  },
  {
    slug: "travel-collage-canvas",
    name: "Travel Collage Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/travel-collage-canvas.jpg",
    gallery: [
      "/images/products/travel-collage-canvas-gallery-light.jpg",
      "/images/products/travel-collage-canvas-bedroom.jpg",
      "/images/products/travel-collage-canvas-spotlight.jpg",
    ],
    description: "India's icons in one golden-hour collage. A love letter to Bharat for your wall.",
    isTrending: true,
    variants: standardVariants("tcc"),
  },
  {
    slug: "spiritual-art-canvas",
    name: "Spiritual Art Canvas",
    categorySlug: "wall-art",
    image: "/images/products/spiritual-art-canvas-2.jpg",
    gallery: [
      "/images/products/spiritual-art-canvas-gallery-light.jpg",
      "/images/products/spiritual-art-canvas-bedroom.jpg",
      "/images/products/spiritual-art-canvas-spotlight.jpg",
    ],
    description: "A serene Buddha bathed in golden light. Brings calm to your home, office or meditation corner.",
    isTrending: true,
    variants: standardVariants("sac"),
  },
  {
    slug: "three-panel-landscape-set",
    name: "3-Panel Landscape Set",
    categorySlug: "multi-panel",
    image: "/images/products/three-panel-landscape-set.jpg",
    gallery: [
      "/images/products/three-panel-landscape-set-gallery-light.jpg",
      "/images/products/three-panel-landscape-set-bedroom.jpg",
      "/images/products/three-panel-landscape-set-spotlight.jpg",
    ],
    description: "The Taj Mahal at sunset, split across three canvas panels for a striking, gallery-style wall.",
    isTrending: true,
    variants: standardVariants("tpl"),
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug);
}

export function getSimilarProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug,
  );
  const others = products.filter(
    (p) => p.slug !== product.slug && p.categorySlug !== product.categorySlug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

/** Lowest price across variants, used on product cards ("from ₹1,999"). */
export function startingPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.price));
}
