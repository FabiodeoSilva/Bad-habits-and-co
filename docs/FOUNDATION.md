# Storefront foundation

This Next.js App Router app is a demo only. It preserves prototype/index.html unchanged.

## Local startup
Use Node.js 22. Run npm ci, npm run dev, npm run typecheck, npm run lint, npm test, and npm run build.


## Design
Red, yellow, black and off-white. Witty, theatrical and adult. Central brand strings in src/config/site.ts.

## Demo boundaries
All products are illustrative concepts with illustrative USD prices and unverified specs. No inventory or real orders. Checkout remains disabled. Pages are noindex. Keep private Shopify credentials server-side.

## Follow-up engineering
Run npm run test:e2e after building and installing Playwright Chromium. Next, audit WCAG 2.2 AA; implement a verified Shopify catalog and live inventory; then real cart and hosted Shopify checkout after merchant configuration and review. The ChatGPT Shopify connection does not provision Vercel environment variables.
