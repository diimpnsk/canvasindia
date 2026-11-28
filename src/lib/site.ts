/**
 * Site-wide settings.
 * Later (Phase 2) these move into the database so you can edit them
 * from the admin panel. For now, edit them here.
 */
export const site = {
  name: "The Canvas India",
  tagline: "No paper. Pure canvas.",
  copyrightYear: 2026,
  description:
    "Gallery-quality canvas prints in any size — made from your photos or from our curated collection.",

  // Scrolling purple strip under the header.
  // Each phrase is followed by its own small symbol.
  announcements: [
    { text: "Canvas Crafted", symbol: "✦" },
    { text: "Made To Impress", symbol: "✺" },
    { text: "Beyond Décor", symbol: "❖" },
    { text: "Own The Space", symbol: "✸" },
    { text: "Mood On Your Walls", symbol: "❋" },
    { text: "For The Aesthetic", symbol: "✿" },
  ],

  // Stats strip on the home page
  stats: [
    { value: "5+", label: "Years of experience" },
    { value: "5,000+", label: "Orders fulfilled" },
    { value: "5.0 ★", label: "Google rating" },
  ],

  contact: {
    email: "biz@diimp.com",
    whatsapp: "[WhatsApp number]", // TODO: replace, e.g. "+91 98xxxxxxx"
    address: "Nashik, Maharashtra",
    instagram: "#", // TODO: Instagram profile link
  },
};
