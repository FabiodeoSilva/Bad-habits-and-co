import { z } from "zod";
import { products } from "./catalog";
import { site } from "../config/site";

const schema = z.object({
  cart: z.record(z.string(), z.number().int().min(1).max(99)),
  saved: z.array(z.string()),
});
export type Basket = z.infer<typeof schema>;
export const empty: Basket = { cart: {}, saved: [] };
export function restore(raw: string | null): Basket {
  try {
    const data = schema.parse(JSON.parse(raw ?? "null"));
    const valid = products.map(p => p.slug);
    return {
      cart: Object.fromEntries(Object.entries(data.cart).filter(([id]) => valid.includes(id))),
      saved: valid.filter(id => data.saved.includes(id)),
    };
  } catch { return empty; }
}

export function quantity(state: Basket, id: string, count: number): Basket {
  if (!Number.isInteger(count) || !products.some(p => p.slug === id)) return state;
  const cart = { ...state.cart };
  if (count <= 0) delete cart[id];
  else cart[id] = Math.min(99, count);
  return { ...state, cart };
}
export function subtotal(state: Basket) {
  return products.reduce((sum, p) => sum + (state.cart[p.slug] ?? 0) * p.priceCents, 0);
}
const usd = new Intl.NumberFormat(site.locale, {style:"currency", currency:site.currency});
export function price(cents: number) { return "Demo " + usd.format(cents / 100); }
