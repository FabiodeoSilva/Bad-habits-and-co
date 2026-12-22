# Bad Habits & Co — webstore (built under the working name Odd Hours Society)

A responsive home-entertainment store built on Next.js 16 (App Router), React 19, TypeScript (strict),
Tailwind CSS 4 and zod. It runs in **demo mode** with 24 fictional products until Shopify credentials are
configured. The brand name is not cleared: change it in one place, `src/config/site.ts`.

## Requirements

- Node.js 20.9+ (tested on 22.23)
- npm 10+
- For E2E tests: Playwright's Chromium (`npx playwright install chromium`) or any local Chrome via
  `PLAYWRIGHT_CHROME_PATH=/path/to/chrome`

## Install and run

```bash
npm install
npm run dev            # http://localhost:3000
```

Production:

```bash
npm run build
npm start              # http://localhost:3000
```

Live mode (Shopify): copy `.env.example` to `.env.local`, fill in all four Shopify values and follow
[SHOPIFY_SETUP.md](./SHOPIFY_SETUP.md). With any value missing the store stays in demo mode.

## Test

```bash
npm run typecheck      # tsc --noEmit
npm run lint           # eslint
npm test               # Vitest unit tests (catalog, query, cart, money, fit, layout, recommend, storage, Shopify mapping)
npm run build && npm run test:e2e   # Playwright journeys + axe scans + overflow checks (starts `next start` on :3100)
npm run check:brand    # AT-19: swaps the brand name, checks pages, restores site.ts
npm run contrast       # WCAG contrast of every colour pairing
npm start & CHROME_PATH=... npm run lighthouse   # lab-only Lighthouse (LH_BASE_URL defaults to :3000)
```

`npm run test:all` runs typecheck, lint, unit, build and E2E in order.

## Deploy

Any Node host that runs `next start` (or Vercel). Set `NEXT_PUBLIC_SITE_URL` to the public origin. In demo mode every
page is `noindex` and `robots.txt` disallows crawling; live mode flips both (set `SITE_INDEXING=off` on staging).
Upgrade Next.js to each security patch as it ships (a release is scheduled for 2026-11-03).

## Where things are

```
src/config/site.ts               brand, tagline, locale, currency, contact, policy links, commerce mode
src/app/(store)/…                pages: foyer, rooms, shop, products, compare, build-my-space, concierge,
                                 collections, wishlist, cart, policy pages
src/app/api/catalog/slim         minimal product data for cart / wishlist / compare (prices from catalog)
src/app/api/cart, …/checkout     live-mode cart and hosted-checkout redirect (404 / redirect in demo)
src/app/search/route.ts          308 → /shop?q=
src/lib/catalog/                 types, zod schema, taxonomy, demo data, query engine, demo + Shopify sources
src/lib/commerce/                money (integer cents), demo provider, Shopify client + provider
src/lib/planner/                 units, fit, layout (shelf packing), recommend, plan URL/state
src/lib/state/                   versioned localStorage stores, cart / wishlist / compare providers
src/lib/analytics.ts             allow-listed track(); console in dev, no-op until a provider + consent exist
src/components/                  layout, commerce, shop, planner, world (doors, rooms, signatures)
src/styles/                      tokens, room themes, materials (enamel, plaque, ticket, paper, timber, switch)
scripts/                         placeholder art generator, contrast checker, AT-19 brand swap, Lighthouse runner
tests/unit, tests/e2e            Vitest and Playwright suites
```

## Changing the brand

Edit `name` (and, if you like, `tagline` / `fictionName`) in `src/config/site.ts`. Header, footer, page titles,
metadata, the demo brand label and the footer statement all follow. `npm run check:brand` verifies it.

## Demo data

`src/lib/catalog/demo-data.ts` holds the 24 products and 5 collections. Placeholder art is generated with
`npm run placeholders` into `public/demo/`. Every demo product, price and stock state is labelled Demo, a site-wide
banner says no orders are taken, and checkout is disabled.

See [IMPLEMENTATION_LOG.md](./IMPLEMENTATION_LOG.md) for decisions, assumptions, test results and deferrals.
