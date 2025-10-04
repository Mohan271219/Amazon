import { test, expect } from '@playwright/test'

test('Flipkart: Search iPhone 15 and validate product details', async ({ page,context }) => {

  await page.goto('https://www.flipkart.com')

 
  await page.fill('//input[@name="q"]', 'iPhone 15')
  await page.keyboard.press('Enter')
  await page.waitForLoadState('networkidle')

  const [iphone] =await Promise.all([
    context .waitForEvent("page"),
    await page.click('//div[@class="KzDlHZ"][1]'),
    

  ])
     await page.pause()
  

})