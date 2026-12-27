import Link from "next/link";
import {headers} from "next/headers";
import {config,listings} from "@/lib/commerce";
import {site} from "@/config/site";
import {Order} from "./order";

export const metadata={title:"Shopify selection"};
export default async function Store({searchParams}:{searchParams:Promise<{retry?:string}>}){
 const store=config();
 const ip=process.env.VERCEL?(await headers()).get("x-vercel-forwarded-for")??undefined:undefined;
 const {retry}=await searchParams;
 const items=store?await listings(store,ip).catch(()=>null):null;
 return <main className="wrap shopping" id="main"><h1>Shopify selection</h1>
 {!store?<p>{site.banner}. <Link className="underlink" href="/shop">Browse demo products</Link></p>:<>
 <p>This selection comes directly from Shopify. Your demo cart stays separate.</p>
 {retry&&<p role="alert">Checkout unavailable or items changed. Review current prices and quantities before trying again.</p>}
 {!items?<p>Store unavailable. <Link className="underlink" href={retry?"/store?retry=1":"/store"}>Retry</Link></p>:!items.length?<p>No products available.</p>:<Order domain={store.domain} retry={retry==="1"} items={items} enabled={store.enabled}/>}
 </>}
 </main>
}
