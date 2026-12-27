import { Actions } from "./basket";
import { price } from "@/lib/basket";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
export function ProductCard({ product, index }: { product: Product; index: number }) {
  return <article className="product-card"><Link href={"/products/" + product.slug} aria-label={"View " + product.title}>
    <div className={"product-image " + product.color}><span className="corner-star" aria-hidden="true">✳</span>{product.illustrated ? <Image className="showroom-print object-contain" width={800} height={600} alt="" src={"/demo/"+product.slug+".svg"} unoptimized loading="lazy"/> : <span className="motif" aria-hidden="true">{product.motif}</span>}<span className="product-index">Demo / {String(index + 1).padStart(2,"0")}</span></div>
    <div className="product-info"><span className="eyebrow">{product.eyebrow}</span><h3>{product.title}</h3><p>{product.blurb}</p><span className="card-link">HAVE A LOOK <span className="diagonal" aria-hidden="true">↗</span></span></div>
  </Link><div className="purchase"><strong>{price(product.priceCents)}</strong>{product.options.length ? <Link className="btn yellow-btn" href={"/products/"+product.slug+"#finishes"}>Choose options <span className="diagonal" aria-hidden="true">↗</span></Link> : <Actions id={product.slug}/>}<Link className="underlink" href={"/compare?ids="+product.slug}>Compare <span className="diagonal" aria-hidden="true">↗</span></Link></div></article>;
}
