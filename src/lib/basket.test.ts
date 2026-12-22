import {expect,it} from "vitest";
import {restore,subtotal,quantity,empty,price} from "./basket";
it("ignores stored prices and unknown items",()=>{
 const data=restore(JSON.stringify({cart:{"chess-set":2,unknown:5},saved:["unknown","chess-set","chess-set"],price:1}));
 expect(data.saved).toEqual(["chess-set"]);
 expect(price(subtotal(data))).toBe("Demo $49.90");
});
it("bounds quantities and removes empty lines",()=>{
 const full=quantity(empty,"chess-set",100);
 expect(full.cart["chess-set"]).toBe(99);
 expect(quantity(full,"chess-set",0)).toEqual(empty);
});
it("handles corrupt data",()=>{
 expect(restore("{")).toEqual(empty);
 expect(restore('{"cart":{"chess-set":-2},"saved":[]}')).toEqual(empty);
});
