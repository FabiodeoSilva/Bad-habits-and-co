import {test,expect} from "@playwright/test";
test("demo cannot enter hosted accounts or checkout",async({page,request})=>{
 await page.goto("/account");
 await expect(page.locator("main")).toContainText("Sign-in is unavailable");
 await page.goto("/store");
 await expect(page.locator("main")).toContainText("Demo showroom");
 expect((await request.post("/store/checkout")).status()).toBe(404);
});
