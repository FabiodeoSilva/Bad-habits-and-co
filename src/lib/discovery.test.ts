import {expect,it} from "vitest";
import {rooms,collections,gifts,selections} from "./discovery";
import {products} from "./catalog";
it("drops unknown and repeated ids and limits comparisons",()=>{
 const ids=products.map(p=>p.slug);
 expect(selections(["unknown",ids[0],...ids].join(","))).toEqual(ids.slice(0,4));
});
it("keeps room and collection links useful",()=>{
 expect([...rooms,...collections].every(x=>x.items.length)).toBe(true);
 expect(rooms.flatMap(x=>x.items)).toHaveLength(products.length);
});
it("respects the exact budget even when the preferred item costs more",()=>{
 expect(gifts(2494,"games","Competition")).toEqual([]);
 expect(gifts(2495,"games","Competition")[0].product.slug).toBe("chess-set");
 expect(gifts(40000,"audio","Music")[0].reasons).toHaveLength(2);
});
