import {test,expect} from "@playwright/test";
for(const width of [320,390,768,1440]){
 test("Browse and search at "+width,async({page})=>{
 await page.setViewportSize({width,height:850});
 const check=async()=>{
 await expect(page.locator(".notice")).toContainText("Demo");
 await page.evaluate(()=>document.fonts.ready);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 };
 await page.goto("/");
 await check();
 await page.getByText("ENTER THE EMPORIUM",{exact:false}).click();
 await check();
 await page.getByRole("navigation",{name:"Departments"}).getByText("Games").click();
 await page.getByRole("searchbox").fill("pool");
 await page.getByRole("searchbox").press("Enter");
 await expect(page).toHaveURL(/category=games&q=pool/);
 await expect(page.locator("article")).toHaveCount(1);
 await page.getByRole("link",{name:"View The Pool Table"}).click();
 await expect(page.getByRole("button",{name:/checkout/i})).toBeDisabled();
 await check();
 });
}
