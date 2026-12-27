import {it,expect} from "vitest";
import {restoreSelection,lineLimit} from "./selection";
const items=Array.from({length:101},(_,i)=>({id:"v"+i,available:true}));
it("keeps eligible quantities only, never old prices or unavailable lines",()=>{
 const current=[...items,{id:"gone",available:false}];
 expect(restoreSelection('{"v1":2,"gone":3,"old":4,"v2":100,"v3":0.5,"price":1}',current)).toEqual({v1:2});
 expect(restoreSelection("invalid",items)).toEqual({});
});
it("caps distinct selections while allowing 99 units per option",()=>{
 const restored=restoreSelection(JSON.stringify(Object.fromEntries(items.map(v=>[v.id,99]))),items);
 expect(Object.keys(restored)).toHaveLength(lineLimit);
 expect(restored.v99).toBe(99);
});
