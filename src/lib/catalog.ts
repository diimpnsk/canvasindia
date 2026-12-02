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
    image: "/images/products/abstract-wall-art-card.jpg",
    gallery: [
      "/images/products/abstract-wall-art-gallery-light-v2.jpg",
      "/images/products/abstract-wall-art-bedroom-v2.jpg",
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
    image: "/images/products/pet-portrait-canvas-card.jpg",
    gallery: [
      "/images/products/pet-portrait-canvas-gallery-light-v2.jpg",
      "/images/products/pet-portrait-canvas-bedroom-v2.jpg",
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
    image: "/images/products/travel-collage-canvas-card.jpg",
    gallery: [
      "/images/products/travel-collage-canvas-gallery-light-v2.jpg",
      "/images/products/travel-collage-canvas-bedroom-v2.jpg",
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
    image: "/images/products/spiritual-art-canvas-card.jpg",
    gallery: [
      "/images/products/spiritual-art-canvas-gallery-light-v2.jpg",
      "/images/products/spiritual-art-canvas-bedroom-v2.jpg",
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
  {
    slug: "wedding-photo-canvas",
    name: "Wedding Photo Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/photo-canvas-wedding.jpg",
    gallery: [
      "/images/products/wedding-photo-canvas-gallery-light-v2.jpg",
      "/images/products/wedding-photo-canvas-bedroom-v2.jpg",
      "/images/products/wedding-photo-canvas-spotlight.jpg",
    ],
    description:
      "Your wedding day, printed on real canvas. Send us your favourite photo and we turn it into a gallery-quality keepsake.",
    isTrending: false,
    variants: standardVariants("wpc"),
  },
  {
    slug: "pet-photo-canvas",
    name: "Pet Photo Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/photo-canvas-cats-3.jpg",
    gallery: [
      "/images/products/pet-photo-canvas-white-gallery.jpg",
      "/images/products/pet-photo-canvas-bedroom.jpg",
      "/images/products/pet-photo-canvas-spotlight.jpg",
    ],
    description:
      "Your furry best friend, framed forever. Send us a photo of your pet and we print it on real canvas.",
    isTrending: false,
    variants: standardVariants("ppc"),
  },
  {
    slug: "vietnam-travel-collage",
    name: "Vietnam Travel Collage",
    categorySlug: "photo-canvas",
    image: "/images/products/vietnam-travel-collage-card.jpg",
    gallery: [
      "/images/products/vietnam-travel-collage-gallery-light-v2.jpg",
      "/images/products/vietnam-travel-collage-bedroom-v2.jpg",
      "/images/products/vietnam-travel-collage-spotlight.jpg",
    ],
    description:
      "Rice terraces, turquoise bays and the Golden Bridge in one vibrant collage. Send us your own trip photos and we make your collage too.",
    isTrending: false,
    variants: standardVariants("vtc"),
  },
  {
    slug: "vintage-phones-canvas",
    name: "Vintage Phones Canvas",
    categorySlug: "wall-art",
    image: "/images/products/vintage-phones-canvas-card.jpg",
    gallery: [
      "/images/products/vintage-phones-canvas-gallery-light-v2.jpg",
      "/images/products/vintage-phones-canvas-bedroom-v2.jpg",
      "/images/products/vintage-phones-canvas-spotlight.jpg",
    ],
    description:
      "Retro rotary phones in bold blue and yellow brushstrokes. A playful statement piece for your living room, studio or café.",
    isTrending: false,
    variants: standardVariants("vph"),
  },
  {
    slug: "shiv-shakti-canvas",
    name: "Shiv Shakti Canvas",
    categorySlug: "wall-art",
    image: "/images/products/shiv-shakti-canvas-card.jpg",
    gallery: [
      "/images/products/shiv-shakti-canvas-gallery-light-v2.jpg",
      "/images/products/shiv-shakti-canvas-bedroom-v2.jpg",
      "/images/products/shiv-shakti-canvas-spotlight.jpg",
    ],
    description:
      "Shiva and Shakti, two halves of one soul, in rich blue and gold brushstrokes. A powerful spiritual piece for your home or pooja corner.",
    isTrending: false,
    variants: standardVariants("ssc"),
  },
  {
    slug: "battle-mode-canvas",
    name: "Battle Mode Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/battle-mode-canvas.jpg",
    gallery: [
      "/images/products/battle-mode-canvas-gallery-light.jpg",
      "/images/products/battle-mode-canvas-bedroom.jpg",
      "/images/products/battle-mode-canvas-spotlight.jpg",
    ],
    description:
      "Two tigers, zero chill. A bold wildlife statement piece for your gym, office or gaming room.",
    isTrending: false,
    variants: standardVariants("bmc"),
  },
  {
    slug: "bimmer-car-canvas",
    name: "Car Lover Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/bimmer-car-canvas.jpg",
    gallery: [
      "/images/products/bimmer-car-canvas-gallery-light.jpg",
      "/images/products/bimmer-car-canvas-bedroom.jpg",
      "/images/products/bimmer-car-canvas-spotlight.jpg",
    ],
    description:
      "Your dream ride, framed in moody studio light. Send us your own car or bike photo and add your words.",
    isTrending: false,
    variants: standardVariants("clc"),
  },
  {
    slug: "lion-pride-canvas",
    name: "Lion Pride Canvas",
    categorySlug: "wall-art",
    image: "/images/products/lion-pride-canvas.jpg",
    gallery: [
      "/images/products/lion-pride-canvas-gallery-light.jpg",
      "/images/products/lion-pride-canvas-bedroom.jpg",
      "/images/products/lion-pride-canvas-spotlight.jpg",
    ],
    description:
      "A lion and his cubs at the water's edge. Strength, family and calm in one powerful wildlife canvas.",
    isTrending: false,
    variants: standardVariants("lpc"),
  },
  {
    slug: "egypt-travel-collage",
    name: "Egypt Travel Collage",
    categorySlug: "photo-canvas",
    image: "/images/products/egypt-travel-collage.jpg",
    gallery: [
      "/images/products/egypt-travel-collage-gallery-light.jpg",
      "/images/products/egypt-travel-collage-bedroom.jpg",
      "/images/products/egypt-travel-collage-spotlight.jpg",
    ],
    description:
      "Pyramids, desert forts and the Nile in one golden collage. Send us your own trip photos and we make your collage too.",
    isTrending: false,
    variants: standardVariants("etc"),
  },
  {
    slug: "football-star-canvas",
    name: "Football Fan Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/football-star-canvas.jpg",
    gallery: [
      "/images/products/football-star-canvas-gallery-light.jpg",
      "/images/products/football-star-canvas-bedroom.jpg",
      "/images/products/football-star-canvas-spotlight.jpg",
    ],
    description:
      "For the football obsessed. Send us your favourite player or your own match-day photo and we print it on real canvas.",
    isTrending: false,
    variants: standardVariants("ffc"),
  },
  {
    slug: "dog-cover-canvas",
    name: "Dog Cover Star Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/dog-cover-canvas.jpg",
    gallery: [
      "/images/products/dog-cover-canvas-gallery-light.jpg",
      "/images/products/dog-cover-canvas-bedroom.jpg",
      "/images/products/dog-cover-canvas-spotlight.jpg",
    ],
    description:
      "Your dog, but make it a magazine cover. Send us your pet's photo and we turn it into a bold, fashion-style canvas.",
    isTrending: false,
    variants: standardVariants("dcs"),
  },
  {
    slug: "horse-canvas",
    name: "Wild Spirit Horse Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/horse-canvas.jpg",
    gallery: [
      "/images/products/horse-canvas-gallery-light.jpg",
      "/images/products/horse-canvas-bedroom.jpg",
      "/images/products/horse-canvas-spotlight.jpg",
    ],
    description:
      "A proud horse in rich brown and cream brushstrokes. Calm, strong and timeless for your living room or study.",
    isTrending: false,
    variants: standardVariants("hsc"),
  },
  {
    slug: "parvati-portrait-canvas",
    name: "Devi Portrait Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/parvati-portrait-canvas.jpg",
    gallery: [
      "/images/products/parvati-portrait-canvas-gallery-light.jpg",
      "/images/products/parvati-portrait-canvas-bedroom.jpg",
      "/images/products/parvati-portrait-canvas-spotlight.jpg",
    ],
    description:
      "A classic Indian portrait in rich gold and silk tones, painted in the timeless Ravi Varma style. Graceful for any home.",
    isTrending: false,
    variants: standardVariants("dpc"),
  },
  {
    slug: "guitar-canvas",
    name: "Soul Strings Canvas",
    categorySlug: "wall-art",
    image: "/images/products/guitar-canvas.jpg",
    gallery: [
      "/images/products/guitar-canvas-gallery-light.jpg",
      "/images/products/guitar-canvas-bedroom.jpg",
      "/images/products/guitar-canvas-spotlight.jpg",
    ],
    description:
      "Hands on the strings in thick, warm oil brushstrokes. Made for music lovers, studios and cosy corners.",
    isTrending: false,
    variants: standardVariants("ssg"),
  },
  {
    slug: "mountain-ride-canvas",
    name: "Mountain Ride Canvas",
    categorySlug: "wall-art",
    image: "/images/products/mountain-ride-canvas.jpg",
    gallery: [
      "/images/products/mountain-ride-canvas-gallery-light.jpg",
      "/images/products/mountain-ride-canvas-bedroom.jpg",
      "/images/products/mountain-ride-canvas-spotlight.jpg",
    ],
    description:
      "A lone rider on a mountain road at sunset. For the wanderers, the bikers and anyone chasing the next horizon.",
    isTrending: false,
    variants: standardVariants("mrc"),
  },
  {
    slug: "tiger-panther-canvas",
    name: "Tiger & Panther Canvas",
    categorySlug: "wall-art",
    image: "/images/products/tiger-panther-canvas.jpg",
    gallery: [
      "/images/products/tiger-panther-canvas-gallery-light.jpg",
      "/images/products/tiger-panther-canvas-bedroom.jpg",
      "/images/products/tiger-panther-canvas-spotlight.jpg",
    ],
    description:
      "A tiger and a black panther face off in swirling blue water, painted in thick, textured oil strokes. Wild energy for any wall.",
    isTrending: false,
    variants: standardVariants("tpc"),
  },
  {
    slug: "born-to-ride-canvas",
    name: "Born To Ride Canvas",
    categorySlug: "wall-art",
    image: "/images/products/born-to-ride-canvas.jpg",
    gallery: [
      "/images/products/born-to-ride-canvas-gallery-light.jpg",
      "/images/products/born-to-ride-canvas-bedroom.jpg",
      "/images/products/born-to-ride-canvas-spotlight.jpg",
    ],
    description:
      "Bold grunge type and a red cruiser bike on matte black. Made for riders, garages and man caves.",
    isTrending: false,
    variants: standardVariants("btr"),
  },
  {
    slug: "coffee-canvas",
    name: "Coffee? Canvas",
    categorySlug: "wall-art",
    image: "/images/products/coffee-canvas.jpg",
    gallery: [
      "/images/products/coffee-canvas-gallery-light.jpg",
      "/images/products/coffee-canvas-bedroom.jpg",
      "/images/products/coffee-canvas-spotlight.jpg",
    ],
    description:
      "A slow espresso pour in warm, painterly tones. Made for kitchens, cafés and every coffee lover's wall.",
    isTrending: false,
    variants: standardVariants("cof"),
  },
  {
    slug: "gentleman-portrait-canvas",
    name: "Painted Portrait Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/gentleman-portrait-canvas.jpg",
    gallery: [
      "/images/products/gentleman-portrait-canvas-gallery-light.jpg",
      "/images/products/gentleman-portrait-canvas-bedroom.jpg",
      "/images/products/gentleman-portrait-canvas-spotlight.jpg",
    ],
    description:
      "Bold, painterly portrait in rich green and red. Send us your photo and we turn it into a gallery-style painted canvas.",
    isTrending: false,
    variants: standardVariants("ppt"),
  },
  {
    slug: "newborn-photo-canvas",
    name: "Newborn Photo Canvas",
    categorySlug: "photo-canvas",
    image: "/images/products/newborn-photo-canvas.jpg",
    gallery: [
      "/images/products/newborn-photo-canvas-gallery-light.jpg",
      "/images/products/newborn-photo-canvas-bedroom.jpg",
      "/images/products/newborn-photo-canvas-spotlight.jpg",
    ],
    description:
      "Those tiny first days, kept forever. Send us your baby's photo and we print it on soft, gallery-quality canvas.",
    isTrending: false,
    variants: standardVariants("nbc"),
  },
  {
    slug: "family-playtime-canvas",
    name: "Family Playtime Canvas",
    categorySlug: "family-portraits",
    image: "/images/products/family-playtime-canvas.jpg",
    gallery: [
      "/images/products/family-playtime-canvas-gallery-light.jpg",
      "/images/products/family-playtime-canvas-bedroom.jpg",
      "/images/products/family-playtime-canvas-spotlight.jpg",
    ],
    description:
      "Laughter, grass stains and grandparents in the middle of it all. Turn your happiest family moment into a canvas.",
    isTrending: false,
    variants: standardVariants("fpt"),
  },
  {
    slug: "forever-hands-canvas",
    name: "Forever Hands Canvas",
    categorySlug: "family-portraits",
    image: "/images/products/forever-hands-canvas.jpg",
    gallery: [
      "/images/products/forever-hands-canvas-gallery-light.jpg",
      "/images/products/forever-hands-canvas-bedroom.jpg",
      "/images/products/forever-hands-canvas-spotlight.jpg",
    ],
    description:
      "Two hands, a lifetime together. A touching gift for parents' and grandparents' anniversaries.",
    isTrending: false,
    variants: standardVariants("fhc"),
  },
  {
    slug: "studio-family-canvas",
    name: "Studio Family Portrait Canvas",
    categorySlug: "family-portraits",
    image: "/images/products/studio-family-canvas.jpg",
    gallery: [
      "/images/products/studio-family-canvas-gallery-light.jpg",
      "/images/products/studio-family-canvas-bedroom.jpg",
      "/images/products/studio-family-canvas-spotlight.jpg",
    ],
    description:
      "A clean, timeless studio portrait of your little family. Send us your photo and we print it gallery-style.",
    isTrending: false,
    variants: standardVariants("sfc"),
  },
  {
    slug: "three-generations-canvas",
    name: "Three Generations Canvas",
    categorySlug: "family-portraits",
    image: "/images/products/three-generations-canvas.jpg",
    gallery: [
      "/images/products/three-generations-canvas-gallery-light.jpg",
      "/images/products/three-generations-canvas-bedroom.jpg",
      "/images/products/three-generations-canvas-spotlight.jpg",
    ],
    description:
      "Grandparents, parents and kids, the whole family in one frame. Perfect for Diwali, anniversaries and family homes.",
    isTrending: false,
    variants: standardVariants("tgc"),
  },
  {
    slug: "retro-music-canvas",
    name: "Retro Mixtape Canvas",
    categorySlug: "gifts",
    image: "/images/products/retro-music-canvas.jpg",
    gallery: [
      "/images/products/retro-music-canvas-gallery-light.jpg",
      "/images/products/retro-music-canvas-bedroom.jpg",
      "/images/products/retro-music-canvas-spotlight.jpg",
    ],
    description:
      "Cassettes, vinyl and pure nostalgia in warm retro tones. The perfect gift for every music lover.",
    isTrending: false,
    variants: standardVariants("rmc"),
  },
  {
    slug: "just-married-canvas",
    name: "Just Married Canvas",
    categorySlug: "gifts",
    image: "/images/products/just-married-canvas.jpg",
    gallery: [
      "/images/products/just-married-canvas-gallery-light.jpg",
      "/images/products/just-married-canvas-bedroom.jpg",
      "/images/products/just-married-canvas-spotlight.jpg",
    ],
    description:
      "Wind, waves and that first ride as newlyweds. Turn your wedding day joy into a canvas they'll keep forever.",
    isTrending: false,
    variants: standardVariants("jmc"),
  },
  {
    slug: "sky-lanterns-canvas",
    name: "Sky Lanterns Canvas",
    categorySlug: "gifts",
    image: "/images/products/sky-lanterns-canvas.jpg",
    gallery: [
      "/images/products/sky-lanterns-canvas-gallery-light.jpg",
      "/images/products/sky-lanterns-canvas-bedroom.jpg",
      "/images/products/sky-lanterns-canvas-spotlight.jpg",
    ],
    description:
      "Two people, one wish, a sky full of lanterns. A dreamy gift for anniversaries, proposals and Valentine's Day.",
    isTrending: false,
    variants: standardVariants("slc"),
  },
  {
    slug: "birthday-picnic-canvas",
    name: "Birthday Picnic Canvas",
    categorySlug: "gifts",
    image: "/images/products/birthday-picnic-canvas.jpg",
    gallery: [
      "/images/products/birthday-picnic-canvas-gallery-light.jpg",
      "/images/products/birthday-picnic-canvas-bedroom.jpg",
      "/images/products/birthday-picnic-canvas-spotlight.jpg",
    ],
    description:
      "Balloons, cake and golden-hour vibes. Turn their birthday photo into a canvas they'll love every day.",
    isTrending: false,
    variants: standardVariants("bpc"),
  },
  {
    slug: "football-legend-3panel",
    name: "Football Legend 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/football-legend-3panel.jpg",
    gallery: [
      "/images/products/football-legend-3panel-gallery-light.jpg",
      "/images/products/football-legend-3panel-bedroom.jpg",
      "/images/products/football-legend-3panel-spotlight.jpg",
    ],
    description:
      "Stadium lights and match-night focus, split across three canvas panels. A bold statement for every football fan's wall.",
    isTrending: false,
    variants: standardVariants("fl3"),
  },
  {
    slug: "cold-dominion-3panel",
    name: "Cold Dominion 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/cold-dominion-3panel.jpg",
    gallery: [
      "/images/products/cold-dominion-3panel-gallery-light.jpg",
      "/images/products/cold-dominion-3panel-bedroom.jpg",
      "/images/products/cold-dominion-3panel-spotlight.jpg",
    ],
    description:
      "A tiger walking through falling snow, split across three canvas panels. Calm, powerful and made for big walls.",
    isTrending: false,
    variants: standardVariants("cd3"),
  },
  {
    slug: "dominance-3panel",
    name: "Dominance 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/dominance-3panel.jpg",
    gallery: [
      "/images/products/dominance-3panel-gallery-light.jpg",
      "/images/products/dominance-3panel-bedroom.jpg",
      "/images/products/dominance-3panel-spotlight.jpg",
    ],
    description:
      "A young lion on the prowl, split across three canvas panels. Bold, focused energy for your office, gym or living room.",
    isTrending: false,
    variants: standardVariants("dm3"),
  },
  {
    slug: "football-celebration-3panel",
    name: "Goal Celebration 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/football-celebration-3panel.jpg",
    gallery: [
      "/images/products/football-celebration-3panel-gallery-light.jpg",
      "/images/products/football-celebration-3panel-bedroom.jpg",
      "/images/products/football-celebration-3panel-spotlight.jpg",
    ],
    description:
      "That goal-scoring joy, split across three canvas panels. Made for every football fan's room.",
    isTrending: false,
    variants: standardVariants("gc3"),
  },
  {
    slug: "flame-thrower-3panel",
    name: "Flame Thrower 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/flame-thrower-3panel.jpg",
    gallery: [
      "/images/products/flame-thrower-3panel-gallery-light.jpg",
      "/images/products/flame-thrower-3panel-bedroom.jpg",
      "/images/products/flame-thrower-3panel-spotlight.jpg",
    ],
    description:
      "A cat breathing fire in bold green and gold, split across three panels. Fun, fierce and a total conversation starter.",
    isTrending: false,
    variants: standardVariants("ft3"),
  },
  {
    slug: "emerald-era-3panel",
    name: "Emerald Era 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/emerald-era-3panel.jpg",
    gallery: [
      "/images/products/emerald-era-3panel-gallery-light.jpg",
      "/images/products/emerald-era-3panel-bedroom.jpg",
      "/images/products/emerald-era-3panel-spotlight.jpg",
    ],
    description:
      "A racing-green supercar on an open track, split across three canvas panels. Made for car lovers, garages and man caves.",
    isTrending: false,
    variants: standardVariants("ee3"),
  },
  {
    slug: "peak-freedom-3panel",
    name: "Peak Freedom 3-Panel Set",
    categorySlug: "multi-panel",
    image: "/images/products/peak-freedom-3panel.jpg",
    gallery: [
      "/images/products/peak-freedom-3panel-gallery-light.jpg",
      "/images/products/peak-freedom-3panel-bedroom.jpg",
      "/images/products/peak-freedom-3panel-spotlight.jpg",
    ],
    description:
      "Two horses galloping under an open blue sky, split across three canvas panels. Energy, freedom and good vibes for any wall.",
    isTrending: false,
    variants: standardVariants("pf3"),
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/** Optional custom list of products on a category page (by slug, in this order).
 *  When set, only these products show on that category page. */
const categoryOrder: Record<string, string[]> = {
  "photo-canvas": [
    "vietnam-travel-collage",
    "dog-cover-canvas",
    "horse-canvas",
    "parvati-portrait-canvas",
    "pet-photo-canvas",
    "football-star-canvas",
    "battle-mode-canvas",
    "bimmer-car-canvas",
  ],
  "family-portraits": [
    "family-playtime-canvas",
    "forever-hands-canvas",
    "studio-family-canvas",
    "three-generations-canvas",
  ],
  "multi-panel": [
    "dominance-3panel",
    "peak-freedom-3panel",
    "football-legend-3panel",
    "emerald-era-3panel",
  ],
  gifts: ["retro-music-canvas", "just-married-canvas", "sky-lanterns-canvas", "birthday-picnic-canvas"],
  "wall-art": [
    "guitar-canvas",
    "mountain-ride-canvas",
    "lion-pride-canvas",
    "tiger-panther-canvas",
  ],
};

export function getProductsByCategory(slug: string): Product[] {
  const items = products.filter((p) => p.categorySlug === slug);
  const order = categoryOrder[slug];
  if (!order) return items;
  return order
    .map((s) => items.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));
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
