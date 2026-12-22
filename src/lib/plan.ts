import {z} from "zod";
import {products} from "./catalog";

// Illustration fixtures in inches, never used as verified product specs.
// Horizontal span, depth, height, symmetric horizontal and vertical clearance.
const samples = new Map<string,number[]>([
  ["pool-table",[96,54,31,60,60]],
  ["arcade-cabinet",[30,36,78,6,24]],
  ["bar-cart",[36,18,35,6,12]],
  ["popcorn-machine",[24,20,54,6,12]],
]);
export function hasGeometry(slug:string){return samples.has(slug)}
const inch=z.number().int().min(0).max(1200);
const item=z.object({
  id:z.string().refine(id=>products.some(p=>p.slug===id)),
  x:inch,y:inch,turned:z.boolean()
});
export const room=z.object({
  width:inch.min(48),depth:inch.min(48),height:inch.min(48),
  budget:z.number().int().min(0).max(99999999)
});
export const schema=room.extend({items:z.array(item).max(products.length).refine(xs=>new Set(xs.map(x=>x.id)).size===xs.length)});
export type Plan=z.infer<typeof schema>;
export type Piece=z.infer<typeof item>;
export const start:Plan={width:240,depth:192,height:96,budget:500000,items:[]};
export function box(p:Piece){
  const s=samples.get(p.id);
  if(!s)return null;
  const [w,d,h,a,b]=s;
  return {x:p.x,y:p.y,h,w:p.turned?d:w,d:p.turned?w:d,
    a:p.turned?b:a,b:p.turned?a:b};
}
type Rect=NonNullable<ReturnType<typeof box>>;
function overlaps(l:Rect,r:Rect){
  return l.x-l.a<r.x+r.w+r.a && r.x-r.a<l.x+l.w+l.a &&
    l.y-l.b<r.y+r.d+r.b && r.y-r.b<l.y+l.d+l.b;
}
export function issue(plan:Plan,p:Piece){
  const r=box(p);
  if(!r)return "Not confirmed";
  if(r.h>plan.height)return "Above ceiling";
  if(r.x+r.w>plan.width||r.y+r.d>plan.depth)return "Outside room";
  if(r.x<r.a||r.y<r.b||r.x+r.w+r.a>plan.width||r.y+r.d+r.b>plan.depth)return "Needs wall clearance";
  for(const other of plan.items){
    const t=box(other);
    if(other.id!==p.id && t && overlaps(r,t))return "Space conflicts with "+products.find(x=>x.slug===other.id)?.title;
  }
  return "";
}
export function place(plan:Plan,id:string):Piece{
  const p={id,x:0,y:0,turned:false};
  for(const turned of [false,true]){
    const r=box({...p,turned});
    if(!r) return p;
    const others=plan.items.map(box).filter((b):b is Rect=>!!b);
    for(const y of [r.b,...others.map(t=>t.y+t.d+t.b+r.b)])
      for(const x of [r.a,...others.map(t=>t.x+t.w+t.a+r.a)]){
        const candidate={id,x,y,turned};
        if(!issue(plan,candidate))return candidate;
      }
  }
  return p;
}
export function total(plan:Plan){
  return products.reduce((sum,p)=>sum+(plan.items.some(i=>i.id===p.slug)?p.priceCents:0),0);
}
export function decode(raw:string){
  try{return schema.parse(JSON.parse(raw))}catch{return null}
}
