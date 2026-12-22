import {NextResponse} from "next/server";
import {checkout,config} from "@/lib/commerce";
export async function POST(req:Request){
 const store=config();
 if(!store?.enabled)return new Response(null,{status:404});
 if(req.headers.get("origin")!==new URL(req.url).origin)return new Response(null,{status:403});
 try{
   const url=await checkout(store,await req.formData(),process.env.VERCEL?req.headers.get("x-vercel-forwarded-for")??undefined:undefined);
   return NextResponse.redirect(url,303);
 }catch{
   return new Response(null,{status:303,headers:{Location:"/store?retry=1"}});
 }
}
