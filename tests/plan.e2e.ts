import {test,expect} from "@playwright/test";
for(const width of [320,1440]){
 test("Plan and restore "+width,async({page})=>{
 await page.setViewportSize({width,height:850});
 await page.goto("/products/pool-table");
 await page.getByText("Check fit →").click();
 const bill=page.locator(".bill");
 await expect(bill).toContainText("Fits the sample layout");
 await page.getByLabel("Budget (USD)").fill("3000");
 await page.getByRole("button",{name:"Apply measurements"}).click();
 await expect(bill).toContainText("Over budget · Demo $499.00");
 const rotate=page.getByRole("button",{name:"Rotate 90°"});
 await rotate.press("Enter");
 await expect(rotate).toBeFocused();
 await expect(bill).toContainText("needs attention");
 await page.getByText("Auto-place").click();
 await expect(bill).toContainText("Fits the sample layout");
 await page.getByRole("button",{name:"Add The Chess Set"}).click();
 await expect(bill).toContainText("Fit not confirmed");
 await page.getByText("Share plan").click();
 const url=await page.getByLabel("Copy plan link").inputValue();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await page.goto(url);
 await expect(bill).toContainText("Demo $3,523.95");
 await page.getByText("Clear items").click();
 await expect(bill).toContainText("Demo $0.00");
 });
}

test("a ninth item survives sharing and reloading",async({page})=>{
 await page.goto("/build-my-space");
 for(let i=0;i<9;i++){
  const row=page.locator(".studio article").nth(i);
  await row.getByRole("button",{name:/^Add /}).click();
  await expect(row.getByRole("button",{name:/^Remove /})).toBeVisible();
 }
 await page.getByText("Share plan").click();
 const link=await page.getByLabel("Copy plan link").inputValue();
 await page.goto(link);
 await page.reload();
 await expect(page.getByRole("button",{name:/^Remove /})).toHaveCount(9);
 await expect(page.locator(".bill")).toContainText("10,459.85");
});

test("a product detour preserves the active room",async({page})=>{
 await page.goto("/build-my-space?item=pool-table");
 await page.getByRole("link",{name:"The Chess Set",exact:true}).click();
 await page.getByText("Add to room budget").click();
 await expect(page.locator(".bill")).toContainText("3,523.95");
 await page.reload();
 await expect(page.locator(".bill")).toContainText("3,523.95");
});
