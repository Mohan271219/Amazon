//Flipkart Project

import{ test, expect } from '@playwright/test'
let context
let page
test.beforeAll(async({browser})=>
{

  context = await browser.newContext()
  console.log("Browser Launched")

})
test.afterAll(async()=>
{
 await context.close()
 console.log("Browser Closed")
})
test.beforeEach(async()=>
{
    page = await context.newPage()
     await page.goto("https://www.flipkart.com/")
      console.log("The new URL launched")
})
test.afterEach(async()=>
{
    await page.close()
     console.log("Page is Closed")
})

test("Visible", async () => 
{
  await expect(page.locator('//div[@class="_16ZfEv"]')).toBeVisible()
  await expect(page.locator('//a[@title="Cart"][1]')).toBeVisible()
})  
test("Product Select",async()=>
{
  await page.locator('//input[@name="q"]').fill("Iphone15")
  await page.click('//button[@type="submit"]')
})


