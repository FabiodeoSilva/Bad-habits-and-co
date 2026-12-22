import { z } from "zod";
export const commerceMode = z.enum(["demo", "shopify"]).parse(process.env.COMMERCE_MODE ?? "demo");
// Never silently activate checkout. A verified Shopify cart + hosted redirect is a future slice.
export const checkoutEnabled = false;
