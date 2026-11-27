import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Wishlist" };

// TODO (Phase 9): saved products for logged-in customers.
export default function WishlistPage() {
  return <ComingSoon title="Your wishlist" text="Save your favourite canvases here — coming soon." />;
}
