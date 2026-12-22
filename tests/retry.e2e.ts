import {spawn} from "node:child_process";
import {test,expect} from "@playwright/test";

test("changed Shopify price restores quantities for review and limits distinct picks",async({page})=>{
 const url="http://127.0.0.1:3162/store";
 const server=spawn(process.execPath,["--import","./tests/mock-store.mjs","node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3162"],{
   env:{...process.env,STOREFRONT_ORIGIN:new URL(url).origin,VERCEL_ENV:"development",COMMERCE_MODE:"shopify",SHOPIFY_CHECKOUT_ENABLED:"true",
    SHOPIFY_API_VERSION:"2026-10",SHOPIFY_STORE_DOMAIN:"fixture.myshopify.com",SHOPIFY_STOREFRONT_TOKEN:"test"},
   stdio:["ignore","pipe","inherit"]
 });
 try{
   await new Promise<void>((resolve,reject)=>{
     server.stdout.on("data",chunk=>{if(chunk.toString().includes("Ready in"))resolve()});
     server.on("exit",()=>reject(Error("Mock store stopped")));
   });
   const rejected=await page.request.post(url+"/checkout",{headers:{Origin:"https://unrelated.example"}});
   expect(rejected.status()).toBe(403);
   await page.goto(url);
   const inputs=page.getByRole("spinbutton");
   await inputs.first().fill("3");
   await expect(page.locator("form p").last()).toContainText("$30.00");
   await page.getByRole("button",{name:"Checkout on Shopify"}).click();
   await expect(page).toHaveURL(url+"?retry=1");
   await expect(inputs.first()).toHaveValue("3");
   await expect(page.locator("form p").last()).toContainText("$36.00");
   for(let i=1;i<100;i++)await inputs.nth(i).fill("1");
   await expect(inputs.nth(100)).toBeDisabled();
   await inputs.first().fill("0");
   await expect(inputs.nth(100)).toBeEnabled();
 }finally{server.kill()}
});
