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
  await page.locator("main").getByRole("link",{name:"Compare",exact:true}).click();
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
  if(width===320) await page.getByRole("button",{name:"Menu"}).click();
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

test("comparison retains finishes through edits and reload",async({page})=>{
 await page.goto("/products/hushmere-turntable");
 await page.getByRole("radio",{name:"Black"}).click();
 await expect(page.getByRole("radio",{name:"Black"})).toBeChecked();
 await page.locator("main").getByRole("link",{name:"Compare",exact:true}).click();
 await page.getByRole("button",{name:"The Dartboard"}).click();
 await expect(page.locator("article")).toHaveCount(2);
 await page.reload();
 await expect(page.getByText("Selected option · Black")).toBeVisible();
 await page.locator("article h2 a").filter({hasText:"Hushmere"}).click();
 await expect(page.getByRole("radio",{name:"Black"})).toBeChecked();
});
