import {it,expect} from "vitest";
import {box,place,issue,start,total,decode} from "./plan";
const pool=place(start,"pool-table");
it("fits exact boundaries and rejects a missing inch",()=>{
 expect(issue({...start,width:216},pool)).toBe("");
 expect(issue({...start,width:215},pool)).toMatch(/clearance/);
});
it("rotates the object and its clearance",()=>{
 const room={...start,width:175,depth:220};
 expect(place(room,pool.id).turned).toBe(true);
 expect(box({...place(start,"bar-cart"),turned:true})).toMatchObject({a:12,b:6,w:18});
});
it("flags collisions and ceiling height",()=>{
 const room={...start,items:[pool]};
 const arcade=place(room,"arcade-cabinet");
 expect(issue(room,{...arcade,x:60,y:60})).toMatch(/conflicts/);
 expect(issue({...start,height:77},arcade)).toBe("Above ceiling");
});
it("keeps unknown measurements out of geometry",()=>{
 const chess=place(start,"chess-set");
 expect(box(chess)).toBeNull();
 expect(total({...start,items:[chess,pool]})).toBe(352395);
});
it("rejects bad plans",()=>{
 expect(decode("bad")).toBeNull();
 expect(decode(JSON.stringify({...start,items:[pool,pool]}))).toBeNull();
 expect(decode(JSON.stringify({...start,width:-1}))).toBeNull();
});

import {products} from "./catalog";
it("round trips every distinct catalog item including older plans above eight",()=>{
 const plan={...start,items:products.map(p=>place(start,p.slug))};
 expect(decode(JSON.stringify(plan))).toEqual(plan);
});
