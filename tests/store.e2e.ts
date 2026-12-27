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
 await page.getByText("Come on in",{exact:false}).click();
 await check();
 await page.getByRole("navigation",{name:"Departments"}).getByText("Games").click();
 await expect(page.getByRole("navigation",{name:"Departments"}).getByText("Games")).toHaveAttribute("aria-current","page");
 await page.getByRole("searchbox").fill("pool");
 await page.getByRole("searchbox").press("Enter");
 await expect(page).toHaveURL(/category=games&q=pool/);
 await expect(page.locator("article")).toHaveCount(2);
 await page.getByRole("link",{name:"View The Pool Table"}).click();
 await expect(page.getByRole("button",{name:/checkout/i})).toBeDisabled();
 await check();
 });
}

for(const width of [320,1440]){
 test("Save, reload and edit the cart at "+width,async({page})=>{
 await page.setViewportSize({width,height:850});
 await page.goto("/products/chess-set");
 const button=(name:RegExp)=>page.getByRole("button",{name});
 await button(/♡ Save/).click();
 await expect(button(/♥ Saved/)).toBeFocused();
 await page.reload();
 await page.getByRole("link",{name:"Saved (1)"}).click();
 await expect(page.locator("h1")).toHaveText("Saved items");
 await button(/Add to cart/i).click();
 await expect(button(/Add another/i)).toBeFocused();
 await button(/♥ Saved/).click();
 await expect(page.locator("h1")).toBeFocused();
 await page.getByRole("link",{name:"Cart (1)"}).click();
 await button(/Increase/).press("Enter");
 await expect(button(/Increase/)).toBeFocused();
 await expect(page.locator(".summary")).toContainText("Demo $49.90");
 await page.reload();
 await expect(page.locator("output")).toHaveText("2");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 await button(/Decrease/).click();
 await expect(page.locator(".summary")).toContainText("Demo $24.95");
 await expect(button(/checkout/i)).toBeDisabled();
 await button(/Remove/).click();
 await expect(page.locator("h1")).toBeFocused();
 await expect(page.locator("main")).toContainText("cart is empty");
 });
}
test("Sports display at 320 with a working illustration",async({page})=>{
 await page.setViewportSize({width:320,height:820});
 await page.goto("/shop?category=sports&q=jersey");
 await page.getByRole("link",{name:"View Jersey Shadowbox Frame"}).click();
 await expect(page.locator("h1")).toHaveText("Jersey Shadowbox Frame");
 await expect(page.locator(".showroom-print")).toBeVisible();
 expect((await page.request.get("/demo/jersey-shadowbox-frame.svg")).ok()).toBe(true);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
for(const width of [320,1440]){
 test("Finish selection survives saved items and separate cart lines "+width,async({page})=>{
  await page.setViewportSize({width,height:860});
  await page.goto("/shop?q=hushmere");
  await page.getByText("Choose options").click();
  const walnut=page.getByRole("radio",{name:"Walnut"});
  const black=page.getByRole("radio",{name:"Black"});
  await expect(walnut).toBeChecked();
  await page.getByRole("button",{name:"Add to cart"}).click();
  await walnut.press("ArrowRight");
  await expect(black).toBeFocused();
  await expect(page).toHaveURL(/finish=Black/);
  await page.reload();
  await expect(black).toBeChecked();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.getByRole("button",{name:/♡ Save/}).click();
  await page.getByText("Saved (1)").click();
  await page.getByRole("button",{name:"Add to cart"}).click();
  await page.getByText("Cart (2)").click();
  await expect(page.locator("h1")).toHaveText("Your cart");
  await page.reload();
  await expect(page.locator("article")).toHaveCount(2);
  await page.getByRole("button",{name:/Increase .*Black/}).click();
  await expect(page.locator(".summary")).toContainText("Demo $2,070.00");
  await page.getByRole("link",{name:/Turntable · Black/}).click();
  await expect(black).toBeChecked();
 });
}

test("search handles Unicode boundaries, normalizes filters and keeps focus",async({page})=>{
 const response=await page.goto("/shop?category=invalid&q="+encodeURIComponent("a".repeat(119)+"🎱"));
 expect(response?.status()).toBe(200);
 await expect(page.locator(".filters [aria-current]")).toHaveText("Everything");
 const input=page.getByRole("searchbox");
 await input.fill("jersey");
 await input.press("Enter");
 await expect(page.locator(".result-count")).toContainText("1 DEMO FIND");
 await expect(input).toBeFocused();
 await page.getByRole("link",{name:"View Jersey Shadowbox Frame"}).click();
 await expect(page.getByText("Add to room budget →")).toBeVisible();
});

test("phone menu returns focus on Escape",async({page})=>{
 await page.setViewportSize({width:320,height:780});
 await page.goto("/");
 const button=page.getByRole("button",{name:"Menu"});
 await button.click();
 const plan=page.getByRole("link",{name:"Build My Space",exact:true});
 await expect(plan).toBeVisible();
 await plan.focus();
 await page.keyboard.press("Escape");
 await expect(button).toBeFocused();
 await expect(plan).toBeHidden();
});
