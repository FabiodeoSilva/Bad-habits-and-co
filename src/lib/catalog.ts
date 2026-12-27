import showroom from "./showroom.json";
import { z } from "zod";
export const categorySchema = z.enum(["games", "arcade", "cinema", "audio", "bar", "oddities", "lighting", "sports", "planning"]);
export const productSchema = z.object({
  slug: z.string(), title: z.string(), category: categorySchema,
  eyebrow: z.string(), blurb: z.string(), motif: z.string().optional(), illustrated:z.boolean().optional(),
  tags:z.array(z.string()).default([]), options:z.array(z.string()).default([]),
  color: z.enum(["red", "yellow", "black", "cream"]),
  priceCents: z.number().int().nonnegative(), verified: z.boolean(),
});
export type Product = z.infer<typeof productSchema>;
export const products: Product[] = z.array(productSchema).parse([
  { slug:"pool-table",title:"The Pool Table",category:"games",eyebrow:"FRIENDSHIP TESTING EQUIPMENT",blurb:"For friendly competition that turns suspiciously competitive.",motif:"8",color:"red",priceCents:349900,verified:false },
  { slug:"arcade-cabinet",title:"The Arcade Cabinet",category:"arcade",eyebrow:"PRODUCTIVITY'S NATURAL ENEMY",blurb:"Just one more game. Famous last words.",motif:"★",color:"yellow",priceCents:179900,verified:false },
  { slug:"popcorn-machine",title:"The Popcorn Machine",category:"cinema",eyebrow:"THEATRICALLY NECESSARY",blurb:"Because a saucepan lacks a sense of occasion.",motif:"POP!",color:"cream",priceCents:12995,verified:false },
  { slug:"record-player",title:"The Record Player",category:"audio",eyebrow:"BEAUTIFULLY INCONVENIENT",blurb:"A delightfully elaborate way to listen to one album.",motif:"33⅓",color:"black",priceCents:29900,verified:false },
  { slug:"dartboard",title:"The Dartboard",category:"games",eyebrow:"AIM LOWER. SCORE HIGHER.",blurb:"The excuse to have friends over writes itself.",motif:"180",color:"yellow",priceCents:7995,verified:false },
  { slug:"bar-cart",title:"The Bar Cart",category:"bar",eyebrow:"THE HOUSE SPECIAL",blurb:"A conveniently mobile excuse to host.",motif:"BAR",color:"red",priceCents:18900,verified:false },
  { slug:"chess-set",title:"The Chess Set",category:"oddities",eyebrow:"INTELLECTUAL SHOWBOATING",blurb:"For strategic procrastination.",motif:"♞",color:"cream",priceCents:2495,verified:false },
  { slug:"home-projector",title:"The Home Projector",category:"cinema",eyebrow:"BIG PICTURE THINKING",blurb:"Your living room deserves opening credits.",motif:"▶",color:"black",priceCents:54900,verified:false },
  ...showroom,
]);
export const departments = [
  { id:"games",name:"Games",line:"Things are about to get competitive.",mark:"8" },
  { id:"arcade",name:"Arcade",line:"The glory days, without the coins.",mark:"★" },
  { id:"cinema",name:"Cinema",line:"Best seat in the house. Yours.",mark:"▶" },
  { id:"audio",name:"Listening",line:"One more spin won't hurt.",mark:"♫" },
  { id:"bar",name:"The Bar",line:"Your local. Considerably more local.",mark:"BAR" },
  { id:"oddities",name:"Oddities",line:"Need is such an ugly word.",mark:"?" },
  { id:"lighting",name:"Lighting",line:"Give the overhead light the night off.",mark:"✳" },
  { id:"sports",name:"Sports display",line:"Hang up the jersey. Keep the stories.",mark:"№" },
  { id:"planning",name:"Planning",line:"Before you take a door off its hinges.",mark:"?" },
] as const;
export function filterProducts(all: readonly Product[], term: string, category: string) {
  const query = term.trim().toLocaleLowerCase("en-US");
  const parsed = categorySchema.safeParse(category);
  return all.filter(p => (!parsed.success || p.category === parsed.data) &&
    (!query || [p.title,p.blurb,p.eyebrow,...p.tags,...p.options].some(v => v.toLocaleLowerCase("en-US").includes(query))));
}
