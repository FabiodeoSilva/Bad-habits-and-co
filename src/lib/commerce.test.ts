import {it,expect,vi,afterEach} from "vitest";
import {config,checkout,listings} from "./commerce";
const env={COMMERCE_MODE:"shopify",SHOPIFY_STORE_DOMAIN:"example.myshopify.com",SHOPIFY_API_VERSION:"2026-10",SHOPIFY_STOREFRONT_TOKEN:"test"};
const store=config({...env,SHOPIFY_CHECKOUT_ENABLED:"true"})!;
const id="gid://shopify/ProductVariant/123";
const form=new FormData();
form.set(id,"2");form.set("pick",id);form.set("price-"+id,"1234");
afterEach(()=>vi.unstubAllGlobals());
function mock(url:string,amount="12.34",warnings:string[]=[]){
 const variant={id,title:"Default Title",availableForSale:true,price:{amount,currencyCode:"USD"}};
 const api=vi.fn().mockResolvedValueOnce(Response.json({data:{products:{nodes:[{title:"Sample",variants:{nodes:[variant]}}]}}}))
 .mockResolvedValueOnce(Response.json({data:{cartCreate:{cart:{checkoutUrl:url,totalQuantity:2},warnings,userErrors:[]}}}));
 vi.stubGlobal("fetch",api);
 return api;
}
it("requires complete server settings and opt in",()=>{
 expect(config({})).toBeNull();
 expect(config({...env,SHOPIFY_STOREFRONT_TOKEN:""})).toBeNull();
 expect(config({...env,VERCEL_ENV:"preview"})).toBeNull();
 expect(config(env)?.enabled).toBe(false);
});
it("maps USD without floating point rounding",async()=>{
 mock("","12.3");
 expect((await listings(store))[0].cents).toBe(1230);
});
it("redirects only to the configured store",async()=>{
 const url="https://example.myshopify.com/checkouts/test";
 mock(url);
 expect((await checkout(store,form)).href).toBe(url);
});
it("rejects external checkout destinations",async()=>{
 mock("https://example.myshopify.com.invalid/");
 await expect(checkout(store,form)).rejects.toThrow("Unexpected");
});
it("stops before cart creation on changed prices",async()=>{
 const api=mock("","15");
 await expect(checkout(store,form)).rejects.toThrow("Refresh");
 expect(api).toHaveBeenCalledTimes(1);
});
it("blocks cart warnings",async()=>{
 mock("","12.34",["changed"]);
 await expect(checkout(store,form)).rejects.toThrow("Cart changed");
});
