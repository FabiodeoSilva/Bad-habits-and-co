"use client";
import Link from "next/link";
import { useSyncExternalStore, useState, useRef } from "react";
import { products } from "@/lib/catalog";
import { type Basket, empty, restore, price, quantity, subtotal } from "@/lib/basket";

const key = "showroom:v1:basket";
let memory: Basket | undefined;
let temporary = false;
const listeners = new Set<() => void>();
function snapshot() {
  try { return memory ??= restore(localStorage.getItem(key)); }
  catch { temporary = true; return memory = empty; }
}
function refresh(e: StorageEvent) {
  if (!temporary && (!e.key || e.key === key)) {
    memory = undefined;
    listeners.forEach(fn => fn());
  }
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", refresh);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) window.removeEventListener("storage", refresh);
  };
}
function write(next: Basket) {
  memory = next;
  try { localStorage.setItem(key, JSON.stringify(next)); }
  catch { temporary = true; }
  listeners.forEach(fn => fn());
}
function useBasket() {
  return useSyncExternalStore(subscribe, snapshot, () => empty);
}
export function BasketLinks() {
  const {cart,saved} = useBasket();
  return <div className="tools">
    <Link href="/saved">Saved ({saved.length})</Link>
    <Link href="/cart">Cart ({Object.values(cart).reduce((a,b)=>a+b,0)})</Link>
    {temporary && <small>Changes only last in this tab.</small>}
  </div>;
}
export function Actions({id,onUnsave}:{id:string;onUnsave?:()=>void}) {
  const state = useBasket();
  const saved = state.saved.includes(id);
  const count = state.cart[id] ?? 0;
  const [message, announce] = useState("");
  return <div className="tools">
    <button className="btn yellow-btn" aria-disabled={count===99} onClick={()=>{
      if(count===99) return;
      write(quantity(state,id,count+1));
      announce("Added to cart. Quantity "+(count+1));
    }}>{count===99?"Limit reached":count?"Add another":"Add to cart"}</button>
    <button className="btn" aria-pressed={saved} onClick={()=>{
      write({...state,saved:saved?state.saved.filter(x=>x!==id):[...state.saved,id]});
      if(saved) onUnsave?.();
      announce(saved?"Removed from saved items":"Saved on this device");
    }}>{saved?"♥ Saved":"♡ Save"}</button>
    <span className="sr-only" role="status">{message}</span>
  </div>;
}
export function List({saved=false}:{saved?:boolean}) {
  const state = useBasket();
  const heading = useRef<HTMLHeadingElement>(null);
  const items = products.filter(p=>saved?state.saved.includes(p.slug):state.cart[p.slug]);
  return <main id="main" className="wrap shopping">
    <h1 tabIndex={-1} ref={heading}>{saved?"Saved items":"Your cart"}</h1>
    {!items.length && <p>{saved?"Nothing saved yet.":"A worrying display of self-control. Your cart is empty."}</p>}
    {items.map(({slug,title,priceCents})=>{
      const count = state.cart[slug] ?? 0;
      return <article className="line" key={slug} aria-label={title}>
        <Link href={"/products/"+slug}>{title}</Link>
        <span>{price(priceCents)} each</span>
        {saved?<Actions id={slug} onUnsave={()=>heading.current?.focus()}/>:<>
          <div className="tools">
            <button aria-label={"Decrease "+title} aria-disabled={count===1} onClick={()=>count>1 && write(quantity(state,slug,count-1))}>−</button>
            <output>{count}</output>
            <button aria-label={"Increase "+title} aria-disabled={count===99} onClick={()=>write(quantity(state,slug,count+1))}>+</button>
          </div>
          <strong>{price(priceCents*count)}</strong>
        </>}
        {!saved && <button className="underlink" onClick={()=>{
          write(quantity(state,slug,0));
          heading.current?.focus();
        }}>Remove</button>}
      </article>;
    })}
    {!saved && <div className="summary">
      <p aria-live="polite">Subtotal · {price(subtotal(state))}</p>
      <button disabled className="btn dark-btn">Checkout unavailable in demo</button>
    </div>}
    <Link href="/shop" className="underlink">Continue shopping →</Link>
  </main>;
}
