# Bad Habits & Co

A home entertainment and leisure store: games-room tables, arcade cabinets, home-cinema seating,
listening gear, bar furniture, lighting, fan-room display, gifts, and a room-planning tool.
*For the fine art of staying in.*

During design the store ran under the working name **Odd Hours Society**. The prototype now uses
Bad Habits & Co; the build docs mention the old name only as history.

## What's here

| Path | What it is |
|---|---|
| `prototype/index.html` | The interactive prototype: one self-contained page (catalog, rooms, product pages, cart, compare, gift finder, Build My Space planner, sign-in). Open it in a browser; no build step. Demo mode only: sample products, no orders, no payments. |
| `docs/STORE_README.md` | README of the Next.js store build (install, run, test, deploy). |
| `docs/IMPLEMENTATION_LOG.md` | Decisions, assumptions, deferrals and test results from the store build. |
| `docs/SHOPIFY_SETUP.md` | How to switch the store from demo mode to a live Shopify store. |

## Status

The Next.js App Router implementation lives in src/. The default storefront uses demo data. See docs/IMPLEMENTATION_LOG.md for current coverage and docs/SHOPIFY_SETUP.md for optional hosted commerce. Earlier build notes are historical.

Run npm ci, then npm run dev. Verify with npm run typecheck, npm run lint, npm test, npm run build and npm run test:e2e after installing Chromium with npx playwright install chromium.

## Before launch

A cleared brand name, a real catalog with verified dimensions, clearance and lead times, product
photography with rights, a Shopify store and Storefront token, shipping, returns and legal policies,
an analytics and consent decision, and a domain.
