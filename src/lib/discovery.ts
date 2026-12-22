import {departments, products} from "./catalog";

export const rooms = departments.map((d,i)=>({
  id:d.id, mark:d.mark, line:d.line,
  name:["The Game Hall","The Arcade Annex","The Picture Palace","The Listening Lounge","The Social Parlor","The Curiosity Cabinet","The Light Booth","The Hall of Fame","The Drawing Office"][i],
  items:products.filter(p=>p.category===d.id)
}));
export const collections = [
  {id:"game-night",name:"Winner does the dishes",mark:"8",line:"Pool, darts and chess. Agree on house rules before anyone starts losing.",ids:["pool-table","dartboard","chess-set"]},
  {id:"double-feature",name:"The double feature",mark:"▶",line:"Dim the lights. Give the popcorn its own intermission.",ids:["home-projector","popcorn-machine","bar-cart"]},
  {id:"analog",name:"Off the clock",mark:"♫",line:"Put on a record, roll out the cart and leave your phone in the kitchen.",ids:["record-player","bar-cart","chess-set"]},
].map(c=>({...c,items:products.filter(p=>c.ids.includes(p.slug))}));

export function selections(ids:string){
  return [...new Set(ids.split(","))].filter(id=>products.some(p=>p.slug===id)).slice(0,4);
}
export const interests = ["Competition","Movie nights","Hosting","Music"];
const tags:Record<string,string[]> = {
  games:["Competition"], arcade:["Competition"], cinema:["Movie nights"],
  audio:["Music"], bar:["Hosting"], oddities:["Competition"], lighting:["Hosting"], sports:["Competition"], planning:[], 
};
export function gifts(max:number,room:string,interest:string){
  return products.filter(p=>p.priceCents<=max).map(product=>{
    const reasons=[];
    if(product.category===room) reasons.push("Matches your room");
    if(product.slug==="pocket-matinee-gift-box" ? interest==="Movie nights" : tags[product.category].includes(interest)) reasons.push("Good for "+interest.toLowerCase());
    return {product,reasons};
  }).sort((a,b)=>b.reasons.length-a.reasons.length||a.product.priceCents-b.product.priceCents).slice(0,3);
}
