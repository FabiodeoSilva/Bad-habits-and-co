import { hasGeometry } from "@/lib/plan";
import { Suspense } from "react";
import { FinishPicker } from "@/components/finish-picker";
import { Actions } from "@/components/basket";
import { price } from "@/lib/basket";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/catalog";
export function generateStaticParams(){ return products.map(p=>({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:products.find(p=>p.slug===slug)?.title??"Not found"};}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const product=products.find(p=>p.slug===slug);
  if(!product) notFound();
  return <main id="main" className="wrap detail-page"><nav aria-label="Breadcrumb" className="breadcrumb"><Link href="/">Home</Link> / <Link href="/shop">The Emporium</Link> / <span aria-current="page">{product.title}</span></nav>
    <div className="detail-grid"><div className={"product-image detail-art "+product.color} role="img" aria-label={ "Demo illustration of "+product.title}><span className="corner-star" aria-hidden="true">✳</span>{product.illustrated ? <div className="showroom-print" aria-hidden="true" style={{backgroundImage:"url(/demo/"+product.slug+".svg)"}}/> : <span className="motif" aria-hidden="true">{product.motif}</span>}<span className="product-index">ILLUSTRATION ONLY</span></div>
    <div className="detail-info"><span className="eyebrow">{product.eyebrow}</span><h1>{product.title}</h1><p>{product.blurb}</p>
    <div className="specs"><strong>DEMO ITEM · NOT FOR SALE</strong><p>{price(product.priceCents)}</p>{product.options.length ? <Suspense fallback={<p>Loading options…</p>}>
      <FinishPicker slug={slug} options={product.options}/>
    </Suspense> : <Actions id={slug}/>}<Link className="underlink" href={"/build-my-space?item="+slug}>{hasGeometry(slug)?"Check fit →":"Add to room budget →"}</Link> {!product.options.length && <Link className="underlink" href={"/compare?ids="+slug}>Compare <span className="diagonal" aria-hidden="true">↗</span></Link>}<p>Dimensions: Not confirmed</p><p>Availability: Not confirmed</p><p>Shipping: Not confirmed</p></div>
    <button className="btn dark-btn" disabled>CHECKOUT UNAVAILABLE IN DEMO</button><p className="demo-note">No verified Shopify product data or payment collection.</p><Link className="underlink" href="/shop">← BACK TO THE EMPORIUM</Link></div></div>
  </main>;
}
