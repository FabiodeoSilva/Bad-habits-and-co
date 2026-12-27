import {config} from "@/lib/commerce";
export const dynamic="force-dynamic";
export const metadata={title:"Account"};
export default function Account(){
 const store=config();
 return <main id="main" className="wrap shopping"><h1>Account</h1>
 {store?<><p>Sign in on Shopify to manage your account and see your orders. Demo saved items stay on this device.</p>
 <a className="btn yellow-btn" href={"https://"+store.domain+"/account"}>Sign in on Shopify <span className="diagonal" aria-hidden="true">↗</span></a></>:<p>Sign-in is unavailable in demo mode. Saved items stay on this device.</p>}
 </main>
}
