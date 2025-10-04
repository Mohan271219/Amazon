
import {test,expect} from '@playwright/test'

test("login orange",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/")
    await page.locator('//input[@name="username"]').fill('Admin')
    await page.locator('//input[@name="password"]').fill('admin123')
    await page.click('//button[@type="submit"]')

    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    await page.locator('//li[@class="oxd-main-menu-item-wrapper"][1]').click()
    await page.locator("//label[text()='User Role']/following::div[contains(@class, 'oxd-select-text--after')][1]").fill('Admin')
    await page.locator('//input[@placeholder="Type for hints..."]').fill('manda user')
      
})