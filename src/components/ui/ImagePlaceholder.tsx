import { ImageIcon } from "./icons";

/**
 * Temporary box shown where a real photo will go.
 * Replace with next/image once product photos are uploaded (Phase 5).
 */
export function ImagePlaceholder({
  label = "Image",
  className = "",
  showIcon = false,
}: {
  label?: string;
  className?: string;
  showIcon?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex flex-col items-center justify-center gap-2 bg-brand-soft text-center text-sm text-[#6b5a80] ${className}`}
    >
      {showIcon && <ImageIcon />}
      <span className="px-3">{label}</span>
    </div>
  );
}
