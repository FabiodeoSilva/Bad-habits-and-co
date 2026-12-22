"use client";
import {useState,useEffect} from "react";
import Link from "next/link";
import {products,departments} from "@/lib/catalog";
import {selections} from "@/lib/discovery";
import {price} from "@/lib/basket";
import {Actions} from "@/components/basket";

export function Compare({initial}:{initial:string[]}){
 const [ids,set]=useState(initial);
 useEffect(()=>{
   function back(){set(selections(new URLSearchParams(location.search).get("ids")??""))}
   window.addEventListener("popstate",back);
   return ()=>window.removeEventListener("popstate",back);
 },[]);
 function update(next:string[]){
   set(next);
   history.pushState(null,"",next.length?"/compare?ids="+next.join(","):"/compare");
 }
 const chosen=products.filter(p=>ids.includes(p.slug));
 return <main className="wrap shopping" id="main">
 <h1>Compare</h1>
 <fieldset><legend>Choose two to four products. Share this page to send your shortlist.</legend>
 <div className="tools choices">{products.map(p=>{
   const active=ids.includes(p.slug);
   const full=!active&&ids.length>=4;
   return <button key={p.slug} aria-pressed={active} aria-disabled={full}
   onClick={()=>!full&&update(active?ids.filter(x=>x!==p.slug):[...ids,p.slug])}>{p.title}</button>
 })}<button onClick={()=>update([])}>Clear all</button></div></fieldset>
 <p role="status">{ids.length} selected. {ids.length===4?"Remove one to add another.":ids.length<2?"Pick "+(2-ids.length)+" more to compare.":""}</p>
 {chosen.length>0&&<div className="match">{chosen.map(p=><article key={p.slug}>
 <h2><Link href={"/products/"+p.slug}>{p.title} ↗</Link></h2>
 <strong>{price(p.priceCents)}</strong>
 <p>{departments.find(d=>d.id===p.category)?.name}</p>
 <p>{p.blurb}</p>
 <p>Dimensions · Not confirmed</p><p>Availability · Not confirmed</p>
 {p.options.length ? <Link className="btn yellow-btn" href={"/products/"+p.slug+"#finishes"}>Choose options ↗</Link> : <Actions id={p.slug}/>}
 </article>)}</div>}
 </main>
}
