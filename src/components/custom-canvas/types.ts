export type TextLayer = {
  id: string;
  text: string;
  font: string; // CSS font-family
  size: number; // font size as a fraction of the canvas height (0.03–0.2)
  color: string;
  bold: boolean;
  shadow: boolean;
  x: number; // centre position, 0–1 across the canvas
  y: number; // centre position, 0–1 down the canvas
};

export type UploadedImage = {
  url: string; // temporary browser URL (blob:)
  name: string;
  width: number; // pixels
  height: number; // pixels
  bytes: number;
  element: HTMLImageElement;
};

export type Pan = { x: number; y: number }; // 0–1, 0.5 = centred

// Fonts that exist on almost every computer and phone, so the preview
// matches what the printing team sees.
export const TEXT_FONTS = [
  { label: "Classic serif", value: 'Georgia, "Times New Roman", serif' },
  { label: "Modern sans", value: "Arial, Helvetica, sans-serif" },
  { label: "Script", value: '"Brush Script MT", "Segoe Script", cursive' },
  { label: "Bold display", value: 'Impact, "Arial Black", sans-serif' },
  { label: "Typewriter", value: '"Courier New", Courier, monospace' },
];

export const TEXT_COLORS = ["#ffffff", "#1b1424", "#4e2d7b", "#c8a24a", "#d93a3a", "#2f6fdb"];
