import { z } from "zod";
import { products } from "./catalog";
import { site } from "../config/site";

// The original slug still identifies the first finish in existing baskets.
export function lineId(slug:string, options:string[], finish:string) {
  return options.indexOf(finish)>0 ? slug+"~"+finish : slug;
}
export const lines = products.flatMap(p =>
  (p.options.length ? p.options : [""]).map(finish => ({
    id:lineId(p.slug,p.options,finish),
    title:p.title+(finish?" · "+finish:""),
    href:"/products/"+p.slug+(finish?"?finish="+encodeURIComponent(finish):""),
    priceCents:p.priceCents,
  }))
);
const valid = lines.map(line=>line.id);

const schema = z.object({
  cart: z.record(z.string(), z.number().int().min(1).max(99)),
  saved: z.array(z.string()),
});
export type Basket = z.infer<typeof schema>;
export const empty: Basket = { cart: {}, saved: [] };
export function restore(raw: string | null): Basket {
  try {
    const data = schema.parse(JSON.parse(raw ?? "null"));
    return {
      cart: Object.fromEntries(Object.entries(data.cart).filter(([id]) => valid.includes(id))),
      saved: valid.filter(id => data.saved.includes(id)),
    };
  } catch { return empty; }
}

export function quantity(state: Basket, id: string, count: number): Basket {
  if (!Number.isInteger(count) || !valid.includes(id)) return state;
  const cart = { ...state.cart };
  if (count <= 0) delete cart[id];
  else cart[id] = Math.min(99, count);
  return { ...state, cart };
}
export function subtotal(state: Basket) {
  return lines.reduce((sum, p) => sum + (state.cart[p.id] ?? 0) * p.priceCents, 0);
}
const usd = new Intl.NumberFormat(site.locale, {style:"currency", currency:site.currency});
export function price(cents: number) { return "Demo " + usd.format(cents / 100); }
