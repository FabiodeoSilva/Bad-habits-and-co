import {NextResponse} from "next/server";
import {checkout,config} from "@/lib/commerce";
export async function POST(req:Request){
 const store=config();
 if(!store?.enabled)return new Response(null,{status:404});
 // A reverse proxy or Next.js can expose an internal hostname to this route.
 let origin:string;
 try{
   origin=new URL(process.env.STOREFRONT_ORIGIN||req.url).origin;
 }catch{return new Response(null,{status:503})}
 if(origin==="null"||req.headers.get("origin")!==origin)return new Response(null,{status:403});
 try{
   const url=await checkout(store,await req.formData(),process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")??undefined:undefined);
   return NextResponse.redirect(url,303);
 }catch{
   return new Response(null,{status:303,headers:{Location:"/store?retry=1"}});
 }
}
