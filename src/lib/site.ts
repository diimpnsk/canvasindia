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

  // Scrolling announcement bar under the header
  announcements: [
    "No paper — pure canvas",
    "Custom sizes in inches",
    "Made in India",
    "[Your key feature]", // TODO: replace
  ],

  // Stats strip on the home page
  stats: [
    { value: "[X]+", label: "Years of experience" }, // TODO: replace
    { value: "[N]+", label: "Orders fulfilled" }, // TODO: replace
    { value: "5.0 ★", label: "Google rating" },
  ],

  contact: {
    email: "biz@diimp.com",
    whatsapp: "[WhatsApp number]", // TODO: replace, e.g. "+91 98xxxxxxx"
    address: "Nashik, Maharashtra",
    instagram: "#", // TODO: Instagram profile link
  },
};
