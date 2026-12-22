import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { departments, filterProducts, products } from "@/lib/catalog";
export const metadata: Metadata = { title: "The Emporium" };
type Query = {q?:string|string[];category?:string|string[]};
export default async function Shop({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.slice(0,120) : "";
  const category = typeof params.category === "string" ? params.category : "";
  const matches = filterProducts(products,q,category);
  return <main id="main" className="wrap shop-page"><section className="shop-banner"><span className="eyebrow">THE DEPARTMENT OF EXCELLENT DISTRACTIONS</span><h1>THE <em>EMPORIUM.</em></h1><p>Step right up. Your spare room has been expecting you.</p></section>
    <form action="/shop" method="get" role="search" className="search-form"><label htmlFor="product-search">Find your next bad habit</label><div className="search-row">
      {category && <input type="hidden" name="category" value={category}/>}
      <input id="product-search" name="q" type="search" defaultValue={q} maxLength={120} placeholder="Pool table, arcade, popcorn…"/><button type="submit">SEARCH ↗</button></div></form>
    <nav className="filters" aria-label="Departments"><Link aria-current={!category?"page":undefined} href={q?"/shop?q="+encodeURIComponent(q):"/shop"}>Everything</Link>
      {departments.map(d=><Link aria-current={category===d.id?"page":undefined} href={"/shop?category="+d.id+(q?"&q="+encodeURIComponent(q):"")} key={d.id}>{d.name}</Link>)}</nav>
    <p className="eyebrow result-count">{matches.length} DEMO {matches.length===1?"FIND":"FINDS"} · NO LIVE INVENTORY</p>
    {matches.length ? <div className="product-grid">{[...matches].sort((a,b)=>Number(!!b.illustrated)-Number(!!a.illustrated)).map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div> : <div className="empty"><h2>NOTHING IN THIS DRAWER.</h2><p>Try a different search. The good stuff is hiding somewhere.</p><Link className="btn dark-btn" href="/shop">SEE EVERYTHING ↗</Link></div>}
    <p className="demo-note">All catalog items are placeholders. No live inventory, checkout, payment or order functionality.</p>
  </main>;
}
