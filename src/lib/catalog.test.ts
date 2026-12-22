import { describe, expect, it } from "vitest";
import { filterProducts, products } from "./catalog";
describe("demo catalog",()=>{
 it("uses distinct slugs",()=>expect(new Set(products.map(p=>p.slug)).size).toBe(products.length));
 it("uses integer demo cents and unverified specs",()=>expect(products.every(p=>Number.isSafeInteger(p.priceCents)&&!p.verified)).toBe(true));
 it("supports URL filters and search",()=>{expect(filterProducts(products,"pool","games")).toHaveLength(2);expect(filterProducts(products,"","cinema")).toHaveLength(4);expect(filterProducts(products,"xyz","")).toHaveLength(0);});
});
it("finds prototype art, finishes and alternate names",()=>{
 const illustrated=products.filter(p=>p.illustrated);
 expect(illustrated).toHaveLength(24);
 expect(filterProducts(illustrated,"moss","games")[0].priceCents).toBe(389000);
 expect(filterProducts(illustrated,"vinyl","audio")[0].slug).toBe("hushmere-turntable");
});
