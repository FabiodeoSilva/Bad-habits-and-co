"use client";
import {useState} from "react";
import {site} from "@/config/site";
import type {listings} from "@/lib/commerce";
const usd=new Intl.NumberFormat(site.locale,{style:"currency",currency:site.currency});
export function Order({items,enabled}:{items:Awaited<ReturnType<typeof listings>>,enabled:boolean}){
 const [counts,set]=useState<Record<string,number>>({});
 const subtotal=items.reduce((sum,v)=>sum+v.cents*(counts[v.id]||0),0);
 return <form method="post" action="/store/checkout">
 {items.map(v=><div key={v.id} className="line">
 <label>{v.name} · {usd.format(v.cents/100)} · {v.available?"Quantity":"Unavailable"}
 <input className="border-2 min-h-11 p-2 ml-2" type="number" min="0" max="99" name={v.id} disabled={!v.available}
 value={counts[v.id]??0} onFocus={e=>e.target.select()} onChange={e=>set({...counts,[v.id]:Number(e.target.value)})}/></label>
 <input type="hidden" name={"price-"+v.id} value={v.cents}/>
 {counts[v.id]>0&&<input type="hidden" name="pick" value={v.id}/>}
 </div>)}
 <p aria-live="polite">Subtotal · {usd.format(subtotal/100)}</p>
 <button className="btn dark-btn" disabled={!enabled||!Object.values(counts).some(n=>n>0)}>{enabled?"Checkout on Shopify":"Checkout disabled"}</button>
 </form>
}
