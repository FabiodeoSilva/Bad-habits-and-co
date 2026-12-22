import {products} from "@/lib/catalog";
import {decode,place,start} from "@/lib/plan";
import {Planner} from "./planner";
export const metadata={title:"Build My Space"};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const {plan,item}=await searchParams;
 const saved=typeof plan==="string"?decode(plan):null;
 const product=products.find(p=>p.slug===item);
 const initial=saved??(product?{...start,items:[place(start,product.slug)]}:start);
 return <main className="wrap shopping" id="main">
   <h1>Build My Space</h1>
   <p>Measure twice. Invite the guys over once.</p>
   <p className="demo-note">Demo geometry only. Sample sizes and clearances are illustrative. Actual fit, doorways, obstacles and delivery access are not confirmed.</p>
   {plan!==undefined&&!saved&&<p role="alert">Invalid link. Showing a fresh plan.</p>}
   <Planner key={JSON.stringify(initial)} initial={initial}/>
 </main>
}
