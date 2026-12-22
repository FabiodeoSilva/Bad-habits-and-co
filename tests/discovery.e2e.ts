import {test,expect} from "@playwright/test";
for(const width of [320,1440]){
 test("Departments and compare "+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  const check=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.goto("/rooms");
  await page.getByText("The Game Hall").click();
  await expect(page.locator("article")).toHaveCount(8);
  await check();
  await page.getByRole("link",{name:"View The Pool Table"}).click();
  await expect(page.locator("h1")).toHaveText("The Pool Table");
  await page.getByText("Compare ↗").click();
  await expect(page.locator("p[role=status]")).toContainText("1 selected");
  const dart=page.getByRole("button",{name:"The Dartboard"});
  await dart.press("Enter");
  await expect(dart).toBeFocused();
  await expect(page).toHaveURL(/ids=pool-table,dartboard/);
  await page.reload();
  await expect(page.locator("article")).toHaveCount(2);
  await check();
  await page.getByText("Clear all").click();
  await expect(page.locator("article")).toHaveCount(0);
  await page.goBack();
  await expect(page.locator("article")).toHaveCount(2);
 });
 test("Collections and gifts "+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  await page.goto("/collections");
  await page.getByText("The double feature").click();
  await expect(page.locator("article")).toHaveCount(3);
  await page.getByRole("link",{name:"Gift finder"}).click();
  await page.getByLabel("Budget in USD").fill("25");
  await page.getByLabel("Interest").selectOption("Competition");
  await page.getByRole("button",{name:"Find gifts"}).click();
  await expect(page.locator("article")).toHaveCount(1);
  await expect(page.locator("article")).toContainText("The Chess Set");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.getByText("Reset").click();
  await expect(page.getByLabel("Budget in USD")).toHaveValue("");
 });
}
