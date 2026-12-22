import Link from "next/link";
import {gifts,interests,rooms} from "@/lib/discovery";
import {ProductCard} from "@/components/product-card";
export const metadata={title:"Gift finder"};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const q=await searchParams;
 const room=rooms.find(x=>x.id===q.room);
 const interest=interests.find(x=>x===q.interest);
 const budget=typeof q.budget==="string"?q.budget:"";
 const valid=/^[0-9]{1,6}$/.test(budget);
 const results=gifts(budget?Number(budget)*100:Infinity,room?.id??"",interest??"");
 return <main id="main" className="wrap shopping">
 <h1>Gift finder</h1><p>For the guy who says he wants nothing. We checked. He’s wrong.</p>
 <form className="picker" action="/gift-finder" method="get">
 <label>Budget in USD<input type="number" min="0" max="999999" step="1" name="budget" placeholder="Any budget" defaultValue={valid?budget:""}/></label>
 <label>Room<select name="room" defaultValue={room?.id??""}><option value="">Any room</option>{rooms.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
 <label>Interest<select name="interest" defaultValue={interest??""}><option value="">Surprise me</option>{interests.map(x=><option key={x}>{x}</option>)}</select></label>
 <button className="btn yellow-btn" name="find" value="1">Find gifts</button>
 <Link className="underlink" href="/gift-finder">Reset</Link>
 </form>
 {q.find==="1" && (budget&&!valid?<p>Enter a whole dollar budget from 0 to 999999.</p>:results.length?<><h2>Our picks</h2>
 <div className="product-grid">{results.map(({product,reasons},i)=><div key={product.slug}>
 <p className="reason">{reasons.join(" · ")||(budget?"Another option within budget":"A wildcard pick")}</p>
 <ProductCard product={product} index={i}/></div>)}</div></>:<p>No demo gifts fit that budget. Try a higher limit.</p>)}
 </main>
}
