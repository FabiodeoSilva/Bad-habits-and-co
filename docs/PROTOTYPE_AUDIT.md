# Bad Habits & Co. — prototype audit

26 December 2026 • [Draft b5b948f](https://github.com/FabiodeoSilva/Bad-habits-and-co/tree/b5b948f76b355a9181ba7e6e8a8ce64461b53fef) • [Original index.html](../prototype/index.html)

The draft covers the main destinations. It loses the connections between them. In the prototype, a shopper measures a room once and carries that information through search, comparison, the cart and the plan. The draft keeps measurements inside the planner. It also replaces the distinct room experiences with category grids.

Keep the newer lived-in tabletop, den snapshot, dry humor and restrained red and yellow accents. The visual change does not require removing these interactions. Keep demo claims separate from verified inventory, shipping promises and live accounts.

## What I reproduced in Chromium

| Journey | Original | Draft |
|---|---|---|
| Click Game Hall from home | TV listings appear. Escape skips to Game Hall. | Plain navigation to a category grid |
| Search for “snooker” | 8 results | 0 |
| Search for “turntabel” | Explains correction to “turntable” and shows 1 result | 0 |
| Open the Ledger pool table | Drawing and footprint, zoom, sample specs and fit information | One illustration, generic unknowns, budget only |
| Switch to Room in Build My Space | Five floor shapes, draggable walls, doors, windows and metric units | Rectangle with width, depth and ceiling in feet |
| Select Velvet Row in Moss | Catalog marks it discontinued and purchase logic excludes it | Added it at 320px and saw $2,980 in the demo subtotal |
| Track an order | Help page explaining the demo and where to find delivery status | /track-order shows the 404 page |

The stock rule was checked in the original data and purchase code. No orders, emails or payments were submitted. Remaining findings below are source comparisons unless identified as observed.

## 1. Restore the data that other screens depend on

Original data script and lines 3020–3125. Compare [catalog](../src/lib/catalog.ts), [imported data](../src/lib/showroom.json), [discovery](../src/lib/discovery.ts) and [geometry](../src/lib/plan.ts).

- All 24 original product slugs and minimum prices are present. Eight more demo listings bring the draft to 32. Similar names can hide materially different items. The $3,499 generic pool table has geometry while the $3,890 Ledger does not. Keep separate IDs until existing carts and saved plans can be migrated.
- Ten original types became nine departments. Seating & Furniture lost its own filter. Rooms and categories were separate relationships. Thirteen original products belong to multiple rooms. A single category field cannot express that.
- The original has 30 variants across 24 products. Four products still have finish controls. Preserve those links and distinct cart lines. Restore variant IDs, option pricing, stock rules and messaging for low stock, backorder, made to order and discontinued. A stale discontinued cart line should remain explainable and removable but contribute zero. Test the Moss recliner separately from the valid Moss pool felt.
- The prototype references 46 product images. The draft retained one drawing per original item. Restore the additional views and meaningful descriptions. Carry through long descriptions, specifications, materials, compatibility, related IDs, styles, ranking, dates and delivery data.
- There are 22 sample dimension and clearance records and 11 minimum doorway values. The draft's four geometry fixtures belong only to newly added listings. All 24 original products are budget-only in the planner. Restore the original sample records under explicit Demo labels. Missing values stay “Not confirmed”. Never infer clearance from an image or substitute a similar product.

## 2. Recover the character and navigation

Original lines 3280–3323, 3483–3666, 4239–4284 and 4625–4967. Compare [homepage](../src/app/page.tsx), [header](../src/components/header.tsx), [room template](../src/components/discover.tsx) and [styles](../src/app/club.css).

- **Channel mode.** Shop, seven rooms and the drafting room have channel identities. On eligible entries 1, 4, 7 and so on per destination, the old picture breaks up, the CRT guide steps through listings and the selected preview fills the screen. Other visits use a shorter channel indicator. Shop skips the full sequence. Back uses PREV CH. Restore the clock, time-based joke programming, previews, Now/Next banner, channel up/down, pause on focus or hover, Escape and immediate input skip.
- **Shop filters are different.** They reposition matching cards. They do not run the full TV sequence on every filter click. Preserve the header, forward/back/lateral travel, shared product art, room-door expansion, scroll restoration and main focus. Fall back immediately when motion is reduced or the browser lacks the transition API.
- **Other effects.** Foyer doors, arcade screen split, cinema curtains, Game Hall felt and ball, spinning record, bar lamp, display glass, curiosity drawers and drafting sheet/ruler. The prototype footer exposes Channel, Channel every time, Themed rooms, Simple, Off and reset counts. The controls were explicitly prototype-only. Decide their public placement separately.
- **Home.** Missing the room facade, responsive featured shelf, quick length/width/use form, collection shortcuts, delivery and fit explanation, consultation and “Right where you left it” with recent items, plan, cart and saved counts. Retain the current tabletop as the cover.
- **Navigation.** Restore room menu, global search, mobile search, saved room and access editor, basket drawer, footer shortcuts and contextual return paths. Keep the compact mobile header. Preserve focus on dialog close, including Escape. Restore the themed no-signal 404 if consistent with the new art.
- **Rooms.** The draft generates nine pages from departments and cycles three styles. The prototype has seven shopping rooms plus the planner. Restore room-specific artwork, copy, mix of product types, sorting, type filters, room-filtered shop links, buying advice, related collections and planning links. Preserve old identifiers with redirects where practical.

| Original room | Missing experience |
|---|---|
| Arcade Annex | Scrollable shelf and switchboard shortcuts to filtered selections |
| Picture Palace | Ticket-style cinema setup steps and cinema plan |
| Game Hall | Scoreboard comparing actual table size against space needed to play |
| Listening Lounge | Equipment stack and compatibility links |
| Social Parlor | Guest-count arrangements and their product selections |
| Fan Vault | Display dimensions on cards and room-specific presentation |
| Curiosity Cabinet | Opening drawers linked to pieces and collections |

## 3. Restore shopping decisions

Original lines 3126–3202, 3452–3482, 3667–3798, 3897–3966, 4145–4185 and 4558–4624. Compare [shop](../src/app/shop/page.tsx), [product](../src/app/products/%5Bslug%5D/page.tsx), [comparison](../src/app/compare/picker.tsx) and [gift finder](../src/app/gift-finder/page.tsx).

- **Search.** Replace single substring matching with token matching, synonyms, typo recovery, correction notices and the corrected-query action. Recover recent searches, popular prompts, ranked product/room/category suggestions, highlighted matches and keyboard selection.
- **Filtering.** Query and one department survive. Restore multi-select room, type, price, availability and style, fit by room, counts that account for other filters, removable chips, clear all, mobile sheet, unknown-size group and useful empty states. Restore featured, price both ways, alphabetical and newest sorts. Keep state in shareable URLs. Check Back undoes one change.
- **Product pages.** Restore category breadcrumbs, drawing/footprint gallery and zoom, quantity before add, stock-aware actions, sticky quick add, item versus service copy, compatibility, alternatives and recently viewed. Restore searchable product Q&A grounded in specs, a clearly inactive demo inquiry and honest empty reviews. No synthetic reviews.
- **Delivery.** Recover assembled and packaged sizes, weight, directional clearances, doorway, stairs, power, assembly, lead-time ranges, delivery class, returns, warranty and preparation guidance. Label sample terms as demo. A room-fit result cannot establish delivery access.
- **Compare.** A card now opens a new single-ID comparison. The original maintained a local tray across pages with a phone expansion control, one eligible type, four-item cap, remove/clear and an explanation when blocked. Restore difference markers, aligned desktop rows, stacked mobile rows, fit/access, dimensions, clearance, weight, power, delivery, assembly and warranty. Keep the draft's shareable finish-aware URLs. The current mixed-type browser test needs a new expectation if restoring that rule.
- **Collections.** All five original slugs are missing. Restore cinema-night, tournament-night, listening-corner, neon-arcade and gifts-under-100 with their specified products, intros and cross-links. The three new collections can coexist.
- **Gift finder.** Recover the Concierge Bell, five budget choices including unrestricted, six multi-select interests, multi-room matches, stock and featured scoring, explanations, exclusion of services and discontinued items, and up to six relevant picks. Today it uses one of four interests, a maximum budget and up to three results, with unrelated fallback picks. Preserve the useful custom maximum and reset link.

## 4. Make one room follow the shopper

Original lines 3065–3125, 3280–3451 and 4097–4144, plus the bundled OHSPlan editor. Compare [planner](../src/app/build-my-space/planner.tsx) and [plan model](../src/lib/plan.ts).

- **Your room.** Restore the shared editor for length, width, narrowest passage and stairs, validation, local persistence, edit and forget. Use it across product cards, filters, room pages, saved items, comparison, cart and planner. Distinguish Fits, Tight, Too big and Unknown. A piece can fit once inside and still fail the doorway check.
- **Room editing.** I opened the original Room tab. It offers Rectangle, L, T, U and Two rooms, adding rooms, dragging walls, entering lengths, bends, doors and windows, feet/meters and optional ceiling. The draft edits one rectangle with required ceiling. Preserve the draft's budget and numeric positioning as accessible alternatives.
- **Furnishing.** Restore the two editing modes, category tabs, furniture search, drag or click placement, a separate too-large section with the precise shortfall, multiple instances, selection, arrangement, undo/redo, zoom and fit-to-view. The draft supports a grid, one instance per slug, numeric coordinates, 90-degree rotation, automatic placement and basic conflict checks on its four fixtures. Test non-rectangular boundaries and openings explicitly. A drawn door is not proof that a delivery or swing-clearance check ran.
- **Continuity.** The draft remembers one plan locally and shares its own JSON URL. Product detours now work. Restore saved-room reuse, saved-plan preview and forget, room and cart entry points, plan-to-cart, and compatibility with original builder share parameters. Keep personal access notes out of public links. Opening an older link should not silently discard a newer plan.
- **Scope.** The active prototype mounts a bundled editor. Older step-by-step functions also exist in the file. Do not treat every old handler as a second required planner. Verify entry points against what users can reach. The consultation is an online service and should not occupy floor space.

## 5. Restore decisions between visits

Original lines 3204–3326, 3390–3451 and 3800–3896. Compare [cart and saved UI](../src/components/basket.tsx) and [stored lines](../src/lib/basket.ts).

- **Saved.** Keep saved finishes and add-to-cart. Restore dates, notes up to 140 characters, newest/price/type sorting, grouped sections, total, price and availability changes, unavailable options, undo, moving one or all eligible pieces, same-type comparison and plan shortcuts. Restore recently viewed with clear history. The original previews a snapshot link containing only items and options. Never include notes. The draft has no reader for that /wishlist link.
- **Cart.** Restore the drawer alongside the full page, imagery, direct quantity input, save for later, stock-aware lines, unavailable warnings, delivery groups, estimated ship window, prep list and compatible accessories. The original caps demo quantities at 10 and the draft at 99. Decide explicitly before changing existing quantities.
- **Will it all fit?** Restore combined layout and route checks with multiplicities. Distinguish oversized alone, fits alone but not together, too narrow at entry and unknown. Link into the same plan. Keep indicative results separate from guarantees.
- **Storage.** The draft's showroom keys and schemas differ from the prototype's ohs keys. Existing prototype data does not automatically migrate. If both run on the same origin, validate old IDs and versions before importing. A local file and deployed domain do not share browser storage.

## 6. Separate absent UI from unbuilt services

- The prototype sign-in control opens an animated “Who’s knocking?” email-code prompt. I opened the dialog without submitting. It is not evidence of functioning authentication. The draft shows unavailable in demo and links to hosted Shopify accounts when configured. Restore the character of the entrance without pretending a code was sent.
- Restore the informational order-help page and footer link. It explains where order status lives and delivery types. No fake tracker. The original question button also describes a future contact action. It does not deliver a message.
- The draft's optional /store reads the first 24 Shopify products and 10 variants each. The main shop, room plan, saved items and cart use demo data. This split is documented in [current setup](SHOPIFY_SETUP.md). Integrated live browsing, pagination and a local customer session are separate scope from prototype parity. Do not enable live checkout to fix presentation.
- Historical notes describe no-JS fallbacks, a search redirect, canonical URLs, wider accessibility tests and different Shopify cart persistence. They describe a lost build. With JavaScript disabled at 320px the draft still renders 32 shop cards, but the planner renders no item controls and the collapsed menu requires JavaScript. The prototype itself requires JavaScript.
- Name and tagline are centralized. Several headings, jokes, empty states and calls to action are still inline in pages and components. Audit the copy against the request to keep brand strings in [site config](../src/config/site.ts).

## Recommended restoration and acceptance tests

1. **Catalog and stock.** Assert all original IDs, prices in cents, variant states, relationships, product views, dimensions and unknown fields against the prototype fixture. The discontinued recliner cannot enter the subtotal through a URL, saved line or stale basket.
2. **Navigation and rooms.** Verify first and fourth channel entries, repeat indicator, Back, skip, reduced motion, unsupported APIs and missing art. Test a filter reflow separately. Exercise one distinctive control per room. Keep the tabletop.
3. **Shared room and planner.** Enter measurements once, compare two tables, change the doorway, take a cart to the planner and reopen a shared layout. Test a second chair, wall bend, metric entry, undo and keyboard-only placement.
4. **Shop and product detail.** Run the two search examples above. Combine filters and sort, reload, step Back, open a footprint, change a finish and check related items. Verify every collection and no unrelated gifts for a restrictive query.
5. **Saved, cart and account.** Check private notes never appear in shared links, undo removal, price/stock changes, combined fit and demo restrictions. Test help and hosted handoff without accepting card details.
6. **Release checks.** Test keyboard focus, visible labels, 44px controls, 320px overflow, motion preferences, zoom, contrast, screen readers and cross-browser behavior. Add feature tests before using the green suite as evidence of parity.

## Evidence limits

Compared the draft source, tests and documentation against GitHub, and verified the original HTML by its Git blob ID 8e58b1c. Used a local production build and Chromium for selected journeys. The eight draft views sampled at 320px had no horizontal page overflow. This was not a pixel-by-pixel comparison, a full WCAG assessment, a test of every branch of the bundled editor, or a live Shopify test. No application code changed. The previous 25 unit and 22 Chromium results belong to the earlier build run. They do not cover the gaps above.
