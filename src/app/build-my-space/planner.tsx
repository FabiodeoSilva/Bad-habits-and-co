"use client";
import Link from "next/link";
import {useState,useEffect} from "react";
import {products} from "@/lib/catalog";
import {price} from "@/lib/basket";
import {decode,start,box,issue,place,room,total,type Plan,type Piece} from "@/lib/plan";
import "./plan.css";

const storageKey="showroom:latest-plan";
export function Planner({initial,add}:{initial:Plan|null;add?:string}){
 const [ready,load]=useState<Plan|null>(null);
 useEffect(()=>{
   let current=initial;
   try{current??=decode(localStorage.getItem(storageKey)??"")}catch{}
   current??=start;
   if(add&&!current.items.some(p=>p.id===add)){
     current={...current,items:[...current.items,place(current,add)]};
   }
   const plan=current;
   const frame=requestAnimationFrame(()=>load(plan));
   return ()=>cancelAnimationFrame(frame);
 },[initial,add]);
 return ready?<Editor initial={ready}/>:<p role="status">Opening your plan…</p>;
}

function Editor({initial}:{initial:Plan}){
 const [plan,set]=useState(initial);
 useEffect(()=>{
   try{localStorage.setItem(storageKey,JSON.stringify(plan))}catch{/* Sharing still works without storage. */}
 },[plan]);
 const [link,share]=useState("");
 const [error,warn]=useState("");
 const {items,width,depth,budget}=plan;
 const balance=budget-total(plan);
 function update(next:Plan){
   set(next);
   share("");
   history.replaceState(null,"","/build-my-space?plan="+encodeURIComponent(JSON.stringify(next)));
 }
 function edit(p:Piece,change:Partial<Piece>){
   update({...plan,items:items.map(i=>i.id===p.id?{...i,...change}:i)});
 }
 return <>
 <form className="picker measurements" onSubmit={e=>{
   e.preventDefault();
   const data=new FormData(e.currentTarget);
   const feet=(name:string)=>Math.round(Number(data.get(name))*12);
   const parsed=room.safeParse({width:feet("width"),depth:feet("depth"),height:feet("height"),budget:Math.round(Number(data.get("budget"))*100)});
   if(!parsed.success){warn("Check the measurements and budget.");return}
   warn("");
   update({...parsed.data,items});
 }}>
 {(["width","depth","height"] as const).map(k=><label key={k}>{k==="height"?"Ceiling":k==="width"?"Width":"Depth"} (ft)
 <input name={k} required type="number" step="any" min="4" max="100" defaultValue={plan[k]/12}/></label>)}
 <label>Budget (USD)<input name="budget" type="number" required min="0" max="999999.99" step="0.01" defaultValue={budget/100}/></label>
 <button className="btn yellow-btn">Apply measurements</button>
 </form>
 {error&&<p role="alert">{error}</p>}
 <div className="studio">
 <div>
 <figure className="blueprint">
 <figcaption>DEMO · {width} × {depth} in · Ceiling {plan.height} in</figcaption>
 <svg viewBox={"0 0 "+width+" "+depth} role="img" aria-label="Room plan, keyed to numbered items below">
 <defs><pattern id="grid" patternUnits="userSpaceOnUse" width="12" height="12"><path d="M0 12V0H12" stroke="#bbb" fill="none" strokeWidth=".6"/></pattern></defs>
 <rect width={width} height={depth} fill="url(#grid)" stroke="#171717" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
 {items.map((p,i)=>{
   const r=box(p);
   if(!r)return null;
   const ink=issue(plan,p)?"#ae1919":"#171717";
   return <g key={p.id}>
   <rect x={r.x-r.a} y={r.y-r.b} width={r.w+2*r.a} height={r.d+2*r.b} fill={ink} fillOpacity=".06" stroke={ink} strokeDasharray="3 2"/>
   <rect x={r.x} y={r.y} width={r.w} height={r.d} fill={ink}/>
   <text x={r.x+r.w/2} y={r.y+r.d/2} textAnchor="middle" dominantBaseline="central" fontSize="12" fill="#ffd444">{i+1}</text>
   </g>
 })}
 </svg>
 <p>Grid squares are 1 ft. Dashed lines reserve clearance. Red indicates a conflict. Items outside the room may be cropped.</p>
 </figure>
 <div className="bill" aria-live="polite">
 <strong>Subtotal · {price(total(plan))}</strong>
 <p>{balance<0?"Over budget":"Remaining"} · {price(Math.abs(balance))}</p>
 <p>{!items.length?"Pick your first piece.":items.some(p=>box(p)&&issue(plan,p))?"Layout needs attention":items.some(p=>!box(p))?"Fit not confirmed":"Fits the sample layout"}</p>
 </div>
 <div className="tools"><button onClick={()=>{update(plan);share(location.href)}}>Share plan</button>
 <button onClick={()=>update({...plan,items:[]})}>Clear items</button></div>
 {link&&<label>Copy plan link<input className="planLink" readOnly value={link} onFocus={e=>e.target.select()}/></label>}
 </div>
 <section><h2>Outfit the room</h2>
 <p>Room measurements round to the nearest inch. Positions are inches from the left and top walls. Each item reserves its own clearance.</p>
 {products.map(product=>{
   const id=product.slug;
   const index=items.findIndex(x=>x.id===id);
   const p=items[index];
   const r=p&&box(p);
   return <article key={id}>
    <div className="tools"><Link href={"/products/"+id}>{p&&index+1+". "}{product.title}</Link>
    <button aria-label={(p?"Remove ":"Add ")+product.title} onClick={()=>update({...plan,items:p?items.filter(x=>x.id!==id):[...items,place(plan,id)]})}>{p?"Remove":"+ Add"}</button></div>
    <p>{price(product.priceCents)}</p>
    {p && (r?<><p>Sample {r.w} × {r.d} × {r.h} in tall. Allow {r.a} in either side and {r.b} in front and back.</p>
      <div className="tools">
      {(["x","y"] as const).map(k=><label key={k}>{k==="x"?"Left":"Top"} (in)
      <input type="number" min={0} max={1200} value={p[k]} onFocus={e=>e.target.select()} onChange={e=>edit(p,{[k]:Math.min(1200,Math.max(0,Math.round(Number(e.target.value))))})}/></label>)}
      <button onClick={()=>edit(p,{turned:!p.turned})}>Rotate 90°</button>
      <button onClick={()=>edit(p,place(plan,id))}>Auto-place</button>
      </div>
      <strong role="status">{issue(plan,p)||"Fits sample clearances"}</strong>
    </>:<p>Dimensions · Not confirmed. Included in budget only.</p>)}
   </article>
 })}
 </section></div></>
}
