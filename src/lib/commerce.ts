import {lineLimit} from "./selection";
import {z} from "zod";

const settings=z.object({
 COMMERCE_MODE:z.literal("shopify"),
 SHOPIFY_STORE_DOMAIN:z.string().regex(/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/),
 SHOPIFY_API_VERSION:z.literal("2026-10"),
 SHOPIFY_STOREFRONT_TOKEN:z.string().trim().min(1),
});
export function config(env:Record<string,string|undefined>=process.env){
 const parsed=settings.safeParse(env);
 if(!parsed.success || env.VERCEL_ENV==="preview")return null;
 const {SHOPIFY_STORE_DOMAIN:domain,SHOPIFY_API_VERSION:version,SHOPIFY_STOREFRONT_TOKEN:token}=parsed.data;
 const checkoutHost=env.SHOPIFY_CHECKOUT_HOST||domain;
 return {domain,version,token,checkoutHost,enabled:env.SHOPIFY_CHECKOUT_ENABLED==="true"};
}
type Store=NonNullable<ReturnType<typeof config>>;
async function request(store:Store,query:string,variables:object,ip?:string){
 const response=await fetch("https://"+store.domain+"/api/"+store.version+"/graphql.json",{
   method:"POST",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(8000),
   headers:{"Content-Type":"application/json","Shopify-Storefront-Private-Token":store.token,
     ...(ip?{"Shopify-Storefront-Buyer-IP":ip}:{})},
   body:JSON.stringify({query,variables})
 });
 if(!response.ok)throw Error("Store unavailable");
 const result=await response.json();
 if(result.errors?.length)throw Error("Store request failed");
 return result.data;
}
const variant=z.object({
 id:z.string().regex(/^gid:\/\/shopify\/ProductVariant\/\d+$/),
 title:z.string(),availableForSale:z.boolean(),
 price:z.object({currencyCode:z.literal("USD"),amount:z.string().regex(/^\d+(\.\d{1,2})?$/)})
});
const catalog=z.object({products:z.object({nodes:z.array(z.object({
 title:z.string(),variants:z.object({nodes:z.array(variant)})
}))})});
export async function listings(store:Store,ip?:string){
 const data=catalog.parse(await request(store,`query Selection @inContext(country: US) {
 products(first: 24) { nodes { title variants(first: 10) {
 nodes { id title availableForSale price { amount currencyCode } }
 } } } }`,{},ip));
 return data.products.nodes.flatMap(p=>p.variants.nodes.map(v=>{
   const [whole,fraction=""]=v.price.amount.split(".");
   const cents=z.number().int().nonnegative().parse(Number(whole+fraction.padEnd(2,"0")));
   return {id:v.id,cents,available:v.availableForSale,name:p.title+(v.title==="Default Title"?"":" · "+v.title)};
 }));
}
export async function checkout(store:Store,form:FormData,ip?:string){
 if(!store.enabled)throw Error("Disabled");
 const options=await listings(store,ip);
 const lines=options.flatMap(v=>{
   const quantity=z.coerce.number().int().min(0).max(99).parse(form.get(v.id)??0);
   if(!quantity)return [];
   if(!v.available||form.get("price-"+v.id)!==String(v.cents))throw Error("Refresh products");
   return [{merchandiseId:v.id,quantity}];
 });
 if(!lines.length||lines.length>lineLimit||form.getAll("pick").sort().join(",")!==lines.map(l=>l.merchandiseId).sort().join(","))throw Error("Invalid selection");
 const {cartCreate:r}=await request(store,`mutation Checkout($input: CartInput!) @inContext(country: US) {
 cartCreate(input:$input) { cart { checkoutUrl totalQuantity } userErrors { message } warnings { message } }
 }`,{input:{buyerIdentity:{countryCode:"US"},lines}},ip);
 if(r.userErrors.length||r.warnings.length||r.cart?.totalQuantity!==lines.reduce((a,l)=>a+l.quantity,0))throw Error("Cart changed");
 const url=new URL(r.cart.checkoutUrl);
 if(url.origin!=="https://"+store.checkoutHost||url.username||url.password)throw Error("Unexpected checkout");
 return url;
}
