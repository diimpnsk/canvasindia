# The Canvas India

Canvas prints and custom wall art — a new website for Digital Impressions, built with
**Next.js + TypeScript + Tailwind CSS**.

## Run it on your PC

```
cd C:\Users\User\canvasindia
npm run dev
```

Then open http://localhost:3000. Press `Ctrl + C` to stop.

## Where things are

| Path | What it is |
|---|---|
| `src/app/page.tsx` | Home page |
| `src/app/products/[slug]/page.tsx` | Product page |
| `src/app/products/page.tsx` | All products |
| `src/app/category/[slug]/page.tsx` | Category page |
| `src/app/cart/page.tsx` | Cart |
| `src/components/` | Reusable pieces (header, footer, product card…) |
| `src/lib/site.ts` | Site settings: announcements, stats, contact details |
| `src/lib/catalog.ts` | Sample products and prices (moves to the database later) |
| `src/store/cart.ts` | Cart saved in the browser |
| `src/app/globals.css` | Brand colours and fonts |

## Git workflow

- `main` — live site
- `develop` — work in progress
- `feature/<name>` — one branch per feature, merged into `develop` with a pull request

Commit messages start with `feat:`, `fix:`, `style:`, `chore:` or `docs:`.

## Roadmap

1. ✅ Setup + design system (header, footer, home, product, cart)
2. Database (PostgreSQL + Prisma)
3. Login (customers + admin)
4. Admin: products and images (Cloudinary)
5. Custom design requests saved and emailed
6. Checkout with Razorpay
7. Orders, reviews, wishlist, SEO
8. Deploy to Vercel and connect the domain
