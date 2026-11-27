import Link from "next/link";
import { site } from "@/lib/site";

// TODO: create these policy pages before launch (needed for Razorpay approval too).
const policyLinks = [
  { href: "#", label: "Terms & conditions" },
  { href: "#", label: "Privacy policy" },
  { href: "#", label: "Refund & return policy" },
  { href: "#", label: "Shipping policy" },
];

const linkClass = "hover:text-white";

export function Footer() {
  return (
    <footer id="contact" className="mt-auto bg-ink text-[#d9d2e2]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold tracking-[0.16em] text-white">THE CANVAS INDIA</p>
          <p className="mt-4 text-sm leading-7">
            Canvas prints and custom wall art, made in Nashik by Digital Impressions.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <p className="mb-1 font-semibold uppercase tracking-wider text-white">Shop</p>
          <Link href="/products" className={linkClass}>All canvas prints</Link>
          <Link href="/custom-canvas" className={linkClass}>Design your own</Link>
          <Link href="/category/gifts" className={linkClass}>Gift ideas</Link>
          <Link href="/#custom-request" className={linkClass}>Bulk &amp; custom orders</Link>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <p className="mb-1 font-semibold uppercase tracking-wider text-white">Help</p>
          <Link href="/account" className={linkClass}>Track order</Link>
          {policyLinks.map((l) => (
            <Link key={l.label} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <p className="mb-1 font-semibold uppercase tracking-wider text-white">Contact</p>
          <a href={`mailto:${site.contact.email}`} className={linkClass}>
            {site.contact.email}
          </a>
          <span>WhatsApp: {site.contact.whatsapp}</span>
          <span>{site.contact.address}</span>
          <a href={site.contact.instagram} className={linkClass}>Instagram</a>
        </div>
      </div>
      <div className="border-t border-[#3a3145] px-4 py-5 text-center text-xs text-[#a79fb2]">
        © {site.copyrightYear} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
