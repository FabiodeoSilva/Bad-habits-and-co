import { Actions } from "./basket";
import { price } from "@/lib/basket";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
export function ProductCard({ product, index }: { product: Product; index: number }) {
  return <article className="product-card"><Link href={"/products/" + product.slug} aria-label={"View " + product.title}>
    <div className={"product-image " + product.color}><span className="corner-star" aria-hidden="true">✳</span>{product.illustrated ? <div className="showroom-print" aria-hidden="true" style={{backgroundImage:"url(/demo/"+product.slug+".svg)"}}/> : <span className="motif" aria-hidden="true">{product.motif}</span>}<span className="product-index">Demo / {String(index + 1).padStart(2,"0")}</span></div>
    <div className="product-info"><span className="eyebrow">{product.eyebrow}</span><h3>{product.title}</h3><p>{product.blurb}</p><span className="card-link">HAVE A LOOK ↗</span></div>
  </Link><div className="purchase"><strong>{price(product.priceCents)}</strong>{product.options.length ? <Link className="btn yellow-btn" href={"/products/"+product.slug+"#finishes"}>Choose options ↗</Link> : <Actions id={product.slug}/>}<Link className="underlink" href={"/compare?ids="+product.slug}>Compare ↗</Link></div></article>;
}
