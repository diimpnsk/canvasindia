import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";
import { HeartIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/ui/icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop all" },
  { href: "/category/wall-art", label: "Themes" },
  { href: "/custom-canvas", label: "Custom canvas", highlight: true },
];

const iconButton =
  "flex size-11 items-center justify-center rounded-full text-ink hover:bg-brand-soft hover:text-brand";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-brand-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        {/* Mobile menu */}
        <details className="relative md:hidden">
          <summary className={`${iconButton} cursor-pointer list-none`} aria-label="Open menu">
            <MenuIcon />
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute left-0 top-12 z-20 flex w-60 flex-col rounded-xl border border-brand-line bg-white p-2 shadow-lg"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-3 font-medium hover:bg-brand-soft ${
                  link.highlight ? "text-brand" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>

        {/* Logo */}
        <Link href="/" className="font-display text-lg font-bold tracking-[0.16em] text-brand sm:text-xl">
          THE CANVAS INDIA
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="ml-6 hidden items-center gap-6 text-[15px] font-medium md:flex">
          {navLinks.map((link) =>
            link.highlight ? (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full bg-brand px-4 py-2 text-white hover:bg-brand-dark"
              >
                {link.label}
              </Link>
            ) : (
              <Link key={link.href} href={link.href} className="hover:text-brand">
                {link.label}
              </Link>
            ),
          )}
        </nav>

        {/* Utilities */}
        <div className="ml-auto flex items-center gap-0.5">
          <Link href="/products" aria-label="Search products" className={iconButton}>
            <SearchIcon className="size-[22px]" />
          </Link>
          <Link
            href="/account"
            className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-medium hover:bg-brand-soft hover:text-brand sm:flex"
          >
            <UserIcon className="size-[22px]" />
            <span className="hidden lg:inline">Login</span>
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className={iconButton}>
            <HeartIcon className="size-[22px]" />
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
