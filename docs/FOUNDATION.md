# Storefront foundation

This Next.js App Router app is a demo only. It preserves prototype/index.html unchanged.

## Local startup
Use Node.js 22. Run npm install, npm run dev, npm run typecheck, npm run lint, npm test, and npm run build.

Generate and commit package-lock.json, then switch CI from npm install to npm ci.

## Design
Red, yellow, black and off-white. Witty, theatrical and adult. Central brand strings in src/config/site.ts.

## Demo boundaries
All products are illustrative concepts with null prices and unverified specs. No inventory or real orders. Checkout remains disabled. Pages are noindex. Keep private Shopify credentials server-side.

## Follow-up engineering
Add lockfile and confirm CI; add Playwright at 320, 390, 768 and 1440px; audit WCAG 2.2 AA; implement a verified Shopify catalog and live inventory; then real cart and hosted Shopify checkout after merchant configuration and review. The ChatGPT Shopify connection does not provision Vercel environment variables.
