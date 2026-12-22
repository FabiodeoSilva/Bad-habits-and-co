import { z } from "zod";
export const categorySchema = z.enum(["games", "arcade", "cinema", "audio", "bar", "oddities"]);
export const productSchema = z.object({
  slug: z.string(), title: z.string(), category: categorySchema,
  eyebrow: z.string(), blurb: z.string(), motif: z.string(),
  color: z.enum(["red", "yellow", "black", "cream"]),
  priceCents: z.number().int().nonnegative().nullable(), verified: z.boolean(),
});
export type Product = z.infer<typeof productSchema>;
export const products: Product[] = z.array(productSchema).parse([
  { slug:"pool-table",title:"The Pool Table",category:"games",eyebrow:"FRIENDSHIP TESTING EQUIPMENT",blurb:"For friendly competition that turns suspiciously competitive.",motif:"8",color:"red",priceCents:null,verified:false },
  { slug:"arcade-cabinet",title:"The Arcade Cabinet",category:"arcade",eyebrow:"PRODUCTIVITY'S NATURAL ENEMY",blurb:"Just one more game. Famous last words.",motif:"★",color:"yellow",priceCents:null,verified:false },
  { slug:"popcorn-machine",title:"The Popcorn Machine",category:"cinema",eyebrow:"THEATRICALLY NECESSARY",blurb:"Because a saucepan lacks a sense of occasion.",motif:"POP!",color:"cream",priceCents:null,verified:false },
  { slug:"record-player",title:"The Record Player",category:"audio",eyebrow:"BEAUTIFULLY INCONVENIENT",blurb:"A delightfully elaborate way to listen to one album.",motif:"33⅓",color:"black",priceCents:null,verified:false },
  { slug:"dartboard",title:"The Dartboard",category:"games",eyebrow:"AIM LOWER. SCORE HIGHER.",blurb:"The excuse to have friends over writes itself.",motif:"180",color:"yellow",priceCents:null,verified:false },
  { slug:"bar-cart",title:"The Bar Cart",category:"bar",eyebrow:"THE HOUSE SPECIAL",blurb:"A conveniently mobile excuse to host.",motif:"↗",color:"red",priceCents:null,verified:false },
  { slug:"chess-set",title:"The Chess Set",category:"oddities",eyebrow:"INTELLECTUAL SHOWBOATING",blurb:"For strategic procrastination.",motif:"♞",color:"cream",priceCents:null,verified:false },
  { slug:"home-projector",title:"The Home Projector",category:"cinema",eyebrow:"BIG PICTURE THINKING",blurb:"Your living room deserves opening credits.",motif:"▶",color:"black",priceCents:null,verified:false },
]);
export const departments = [
  { id:"games",name:"Games",line:"Things are about to get competitive.",mark:"8" },
  { id:"arcade",name:"Arcade",line:"The glory days, without the coins.",mark:"★" },
  { id:"cinema",name:"Cinema",line:"Best seat in the house. Yours.",mark:"▶" },
  { id:"audio",name:"Listening",line:"One more spin won't hurt.",mark:"♫" },
  { id:"bar",name:"The Bar",line:"Your local. Considerably more local.",mark:"↗" },
  { id:"oddities",name:"Oddities",line:"Need is such an ugly word.",mark:"?" },
] as const;
export function filterProducts(all: readonly Product[], term: string, category: string) {
  const query = term.trim().toLocaleLowerCase("en-US");
  const parsed = categorySchema.safeParse(category);
  return all.filter(p => (!parsed.success || p.category === parsed.data) &&
    (!query || [p.title,p.blurb,p.eyebrow].some(v => v.toLocaleLowerCase("en-US").includes(query))));
}
