# Shopify setup for the current app

Keep COMMERCE_MODE=demo by default. Vercel previews always use demo mode. To test a development store, configure the following server variables in .env.local and restart or rebuild after changes.

- COMMERCE_MODE=shopify
- SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
- SHOPIFY_STOREFRONT_TOKEN set to the private Storefront API token with product access. Never expose it to browser code.
- SHOPIFY_API_VERSION=2026-10
- SHOPIFY_CHECKOUT_ENABLED=false until ready to test hosted checkout
- STOREFRONT_ORIGIN set to the exact public URL origin, including scheme and any nonstandard port. Use the browser-facing address when the server has a different internal hostname.

Publish products to the Headless channel and verify US prices in USD. Visit /store for the first 24 products with up to 10 variants each. Checkout retries recover available quantities from this tab when session storage is enabled. Prices are fetched again for review. Select up to 100 distinct options. The rest of the catalog and cart remain demo-only. Enable hosted customer accounts and check /account opens the correct store. There is no local sign-in session or saved-item sync.

Set SHOPIFY_CHECKOUT_ENABLED=true to allow cart creation. If Shopify hosts checkout on another domain, set SHOPIFY_CHECKOUT_HOST to that verified exact hostname without protocol or path. Test with a development store and verify the redirect and quantities before enabling production. Keep the public origin intact through any reverse proxy. Set the flag back to false and redeploy to disable checkout.

## Historical setup from the previous build (superseded)

The store runs in **demo mode** until every Shopify variable is set on the server. This guide takes it
to **live mode** with Shopify's Storefront API and Shopify's hosted checkout. The site never collects
card data and never renders a checkout, payment or confirmation page of its own.

Checked against shopify.dev on 2026-11-01. Shopify changes its admin UI; if a label differs, follow
the shopify.dev pages linked below.

## 1. Enable Storefront API access (Headless channel)

1. In the Shopify admin, install the **Headless** sales channel (Sales channels → search "Headless").
2. Under **Sales channels → Headless**, on **Storefronts**, choose **Add storefront**.
3. Open the storefront. In the **Storefront API tokens** card, copy the **private access token**.
   - Use the *private* token: this app calls the API only from server code.
   - Never use an **Admin API** token anywhere in this project.
4. Rotating later: **Rotate private access token → Generate new token**, deploy the new value, then
   delete the old token.

Reference: shopify.dev → Storefronts → Headless → *Manage Headless channels*.

## 2. Storefront API permissions

In the storefront's **Storefront API permissions** card choose **Edit** and make sure these are on:

| Permission | Why |
| --- | --- |
| Read products, variants and collections (`unauthenticated_read_product_listings`) | catalog, PDPs, collections |
| Read product tags (`unauthenticated_read_product_tags`) | category, room and style tags |
| Read and modify checkouts / carts (`unauthenticated_write_checkouts`, `unauthenticated_read_checkouts`) | `cartCreate`, `cartLinesAdd/Update/Remove`, `checkoutUrl` |
| Read metafields exposed to the Storefront API | Delivery & fit data (section 4) |

Permissions are shared across every storefront in the Headless channel.

## 3. Environment variables (server-side only)

Copy `.env.example` to `.env.local` (or set them in your host):

```bash
COMMERCE_MODE=shopify
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_TOKEN=<private access token>
SHOPIFY_API_VERSION=2026-10        # latest stable listed on shopify.dev when written
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

- If any of the four Shopify values is missing, the site stays in demo mode (`getCommerceMode()` in
  `src/config/site.ts`).
- None of these may start with `NEXT_PUBLIC_`; they must never reach the browser.
- Requests send `Shopify-Storefront-Private-Token` and, for buyer-initiated requests,
  `Shopify-Storefront-Buyer-IP` (from `x-forwarded-for`). Make sure your host forwards the real client IP.
- Bump `SHOPIFY_API_VERSION` each quarter; each version is supported for about a year.

Switching to live mode also: turns on indexing (unless `SITE_INDEXING=off`), allows crawling in
`robots.txt`, emits Product JSON-LD with only the fields that exist, and removes the demo banner.

## 4. Product data the store expects

### Tags (organization)

| Tag | Example | Maps to |
| --- | --- | --- |
| `category:<id>` | `category:billiards-table-games` | `categoryId` (one per product) |
| `room:<id>` | `room:game-hall` | `roomIds` (any number) |
| `style:<id>` | `style:mid-century` | `styles` |

Category ids: `arcade-gaming, home-cinema, billiards-table-games, audio-listening, sports-fan-rooms,
hosting-bar, seating-furniture, lighting-atmosphere, decor-gifts, planning-services`.
Room ids: `arcade-annex, picture-palace, game-hall, listening-lounge, social-parlor, fan-vault,
curiosity-cabinet, drafting-room`. Style ids: `modern, industrial, mid-century, traditional, retro, minimal`.

### Metafields (namespace `ohs`)

Create these product metafield definitions (Settings → Custom data → Products) and **expose them to
the Storefront API**. Anything left empty shows "Not confirmed — contact us before ordering." Values
are validated; malformed JSON is treated as missing, never as zero.

| Key | Type | Example |
| --- | --- | --- |
| `dimensions` | JSON | `{"lengthIn":100,"widthIn":56,"heightIn":31,"weightLb":750,"packaged":{"lengthIn":104,"widthIn":60,"heightIn":18,"weightLb":820}}` |
| `clearance` | JSON | `{"frontIn":60,"backIn":60,"leftIn":60,"rightIn":60,"note":"Five feet for a 58 in cue."}` |
| `min_doorway_in` | Integer | `32` |
| `power` | Single line text | `Standard 120V outlet` |
| `lead_time_days` | JSON | `{"min":14,"max":28}` |
| `delivery_note` | Multi-line text | `Ships in three crates.` |
| `shipping_class` | Single line text | `parcel`, `oversize`, `freight`, `white_glove` or `digital_service` |
| `assembly` | JSON | `{"required":true,"minutes":240,"tools":["Socket wrench"],"proInstallRecommended":true}` |
| `warranty` | Single line text | `5 years on frame and slate` |
| `returns` | JSON | `{"windowDays":30,"freightReturnPaidBy":"buyer"}` (return freight: `buyer`, `store` or `unknown`) |
| `stock_status` | Single line text (optional) | `made_to_order`, `backorder`, `low_stock` (overrides availableForSale) |
| `summary` | Single line text (optional) | 20 words or fewer |
| `featured_rank` | Integer (optional) | `1` = first in Featured sort |
| `compatible_handles` / `related_handles` | JSON list of product handles | `["pewter-bar-stools-set"]` |

Use **verified** measurements only. The planner and the `fits=` filter trust these numbers.

### Collections

Shopify collections with at least one product become `/collections/<handle>` pages; the collection
description is the intro paragraph.

## 5. How the cart works in live mode

- Browser → `POST /api/cart` (route handler) → Storefront API `cartCreate`, `cartLinesAdd`,
  `cartLinesUpdate`, `cartLinesRemove`, `cart`.
- The full cart id Shopify returns — **including its `?key=` parameter** — is stored in the httpOnly
  cookie `ohs_cart`. Never strip the key.
- `userErrors` and `warnings` on every mutation are shown to the buyer in plain words.
- The device keeps a mirror of the cart lines (`ohs:v1:cart`). If Shopify's cart has expired, the
  route rebuilds it from those lines and tells the buyer.
- **Checkout**: the button posts to `/api/cart/checkout`, which fetches a fresh `checkoutUrl` at that
  moment and redirects (303) to Shopify's hosted checkout. Only `https:` URLs are followed.
- If the store cannot be reached, the last known cart stays visible, Checkout is disabled and a Retry
  button appears.

## 6. Testing with Shopify's test payment gateway

1. Use a **development store** (Partner Dashboard) or a store on a trial.
2. Settings → Payments: activate the **Bogus Gateway** (development stores) or put your payment
   provider in **test mode**. New development stores can only take test payments.
3. Create a few products with the tags and metafields above; set inventory.
4. Set the env vars, `npm run build && npm start`, and walk through: add two variants, change a
   quantity, remove a line, reload, press Checkout → you should land on Shopify's checkout domain.
5. Place a test order with the gateway's test card details from Shopify's help page
   ("Placing a test order"). The order confirmation is Shopify's page, not this site's.
6. Simulate a network failure (e.g. a wrong `SHOPIFY_STORE_DOMAIN` after the cart loads): the cart
   should stay readable with Checkout disabled and a Retry button.

Acceptance test AT-20 covers this flow and runs **only** against a configured store; it is skipped in
demo mode. The unit tests in `tests/unit/shopify.test.ts` exercise the same code with a mocked API.
