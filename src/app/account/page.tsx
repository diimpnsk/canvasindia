import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "My account" };

// TODO (Phase 3): login, orders, addresses.
export default function AccountPage() {
  return (
    <ComingSoon
      title="My account"
      text="Login, order tracking and saved addresses are coming soon."
    />
  );
}
