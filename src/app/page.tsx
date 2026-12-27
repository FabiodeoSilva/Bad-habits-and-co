import Link from "next/link";
import Image from "next/image";
import {site} from "@/config/site";
import {products} from "@/lib/catalog";
import {price} from "@/lib/basket";

const picks=["hushmere-turntable","lanternfish-upright-arcade","crossbar-foosball-table","brass-dice-tower"];
const copy=site.home;
export default function Home(){
 return <main id="main" className="club">
  <div className="desk">
   <section className="spread">
    <Image src="/den/table.webp" width={1600} height={800} unoptimized preload alt="" />
    <span className="scribble">{copy.note}</span>
    <div className="invitation">
     <h1>{copy.first}<br/>{copy.second}<br/><em>{copy.last}</em></h1>
     <p>{site.tagline}</p>
     <Link className="stub" href="/shop">{copy.enter}<i aria-hidden="true"/></Link>
    </div>
   </section>
   <section className="folio">
    <h2>{copy.selection}</h2>
    <div className="picks">{picks.map((slug)=>{
     const p=products.find(item=>item.slug===slug)!;
     return <Link key={slug} href={"/products/"+slug}>
      <Image className="cutout" src={"/demo/"+slug+".svg"} width={800} height={600} unoptimized alt=""/>
      <strong>{p.title}</strong><small>{price(p.priceCents)}</small>
     </Link>
    })}</div>
   </section>
   <section className="tickets"><h2>{copy.rooms}</h2>
    {copy.destinations.map(([label,path])=><Link key={path} href={path}>{label}</Link>)}
   </section>
   <div className="inserts">
    <Link href="/build-my-space"><h2>{copy.plan}</h2><p>{copy.measure}</p><b>{copy.start}</b></Link>
    <Link href="/gift-finder"><h2>{copy.gift}</h2><p>{copy.allegedly}</p><b>{copy.find}</b></Link>
   </div>
  </div>
 </main>;
}
