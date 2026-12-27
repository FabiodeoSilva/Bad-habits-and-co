import Link from "next/link";
import {notFound} from "next/navigation";
import {rooms,collections} from "@/lib/discovery";
import {ProductCard} from "./product-card";

export function Discover({type,slug}:{type:"rooms"|"collections";slug?:string}){
  const list=type==="rooms"?rooms:collections;
  const index=list.findIndex(x=>x.id===slug);
  const group=list[index];
  if(slug && !group) notFound();
  const title=type==="rooms"?"Shop by room":"Collections";
  return <main id="main" className="wrap shopping">
    {group?<><Link className="underlink" href={"/"+type}>← {title}</Link>
      <section className={"feature dep-"+index%3}>
        <span aria-hidden="true">{group.mark}</span>
        <h1>{group.name}</h1><p>{group.line}</p>
      </section>
      <div className="product-grid">{group.items.map((product,i)=><ProductCard key={product.slug} product={product} index={i}/>)}</div>
      <Link className="underlink" href={"/"+type+"/"+list[(index+1)%list.length].id}>Next up · {list[(index+1)%list.length].name} →</Link>
    </>:<><h1>{title}</h1>
      <div className="department-grid">{list.map((d,i)=><Link key={d.id} href={"/"+type+"/"+d.id} className={"department exhibit dep-"+i%3}>
        <span className="eyebrow">0{i+1} / {d.items.length} demo {d.items.length===1?"item":"items"}</span>
        <span className="department-mark" aria-hidden="true">{d.mark}</span>
        <div className="department-caption"><h2>{d.name}</h2><p>{d.line}</p><b aria-hidden="true"><span className="diagonal" aria-hidden="true">↗</span></b></div>
      </Link>)}</div></>}
  </main>
}
