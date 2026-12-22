"use client";
import {useEffect,useState} from "react";
import {site} from "@/config/site";
import type {listings} from "@/lib/commerce";
import {lineLimit,restoreSelection,type Counts} from "@/lib/selection";

const usd=new Intl.NumberFormat(site.locale,{style:"currency",currency:site.currency});
type Props={
 items:Awaited<ReturnType<typeof listings>>;
 enabled:boolean;
 retry:boolean;
 domain:string;
};

export function Order({items,enabled,retry,domain}:Props){
 const key="checkout-retry:"+domain;
 const [counts,set]=useState<Counts>({});
 const [ready,setReady]=useState(!retry);
 const [storageError,setStorageError]=useState(false);
 useEffect(()=>{
   if(!retry)return;
   const frame=requestAnimationFrame(()=>{
     try{
       set(restoreSelection(sessionStorage.getItem(key),items));
     }catch{setStorageError(true)}
     setReady(true);
   });
   return ()=>cancelAnimationFrame(frame);
 },[items,key,retry]);

 const subtotal=items.reduce((sum,v)=>sum+v.cents*(counts[v.id]||0),0);
 const selected=items.filter(v=>counts[v.id]>0).length;
 const full=selected>=lineLimit;
 return <form method="post" action="/store/checkout" onSubmit={()=>{
   try{sessionStorage.setItem(key,JSON.stringify(counts))}catch{setStorageError(true)}
 }}>
 {storageError&&<p role="alert">Browser storage unavailable. Recheck quantities before checkout.</p>}
 <p role="status">{selected} of {lineLimit} options selected. {full&&"Set a quantity to zero to choose another option."}</p>
 {items.map(v=><div key={v.id} className="line">
 <label>{v.name} · {usd.format(v.cents/100)} · {v.available?"Quantity":"Unavailable"}
 <input className="border-2 min-h-11 p-2 ml-2" type="number" min="0" max="99" name={v.id}
 disabled={!ready||!v.available||(full&&!counts[v.id])}
 value={counts[v.id]??0} onFocus={e=>e.target.select()} onChange={e=>set({...counts,[v.id]:Number(e.target.value)})}/></label>
 <input type="hidden" name={"price-"+v.id} value={v.cents}/>
 {counts[v.id]>0&&<input type="hidden" name="pick" value={v.id}/>}
 </div>)}
 <p aria-live="polite">Subtotal · {usd.format(subtotal/100)}</p>
 <button className="btn dark-btn" disabled={!enabled||!ready||!selected||selected>lineLimit}>{enabled?"Checkout on Shopify":"Checkout disabled"}</button>
 </form>
}
