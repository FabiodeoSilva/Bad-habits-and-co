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
it("restores legacy defaults and separates finishes without trusting unknown values",()=>{
 const base="hushmere-turntable";
 const black=base+"~Black";
 const invalid=base+"~Blue";
 const state=restore(JSON.stringify({cart:{[base]:1,[black]:2,[invalid]:3},saved:[black,invalid,base]}));
 expect(state.saved).toEqual([base,black]);
 expect(subtotal(state)).toBe(207000);
 expect(quantity(state,black,0).cart).toEqual({[base]:1});
 expect(quantity(state,invalid,1)).toBe(state);
});
