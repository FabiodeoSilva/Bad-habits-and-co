import { describe, expect, it } from "vitest";
import { filterProducts, products } from "./catalog";
describe("demo catalog",()=>{
 it("uses distinct slugs",()=>expect(new Set(products.map(p=>p.slug)).size).toBe(products.length));
 it("never fabricates prices or verified specs",()=>expect(products.every(p=>p.priceCents===null&&!p.verified)).toBe(true));
 it("supports URL filters and search",()=>{expect(filterProducts(products,"pool","games")).toHaveLength(1);expect(filterProducts(products,"","cinema")).toHaveLength(2);expect(filterProducts(products,"xyz","")).toHaveLength(0);});
});
