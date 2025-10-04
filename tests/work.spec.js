import {test,expect} from "@playwright/test"
import { url } from "inspector"

test("login the page",async({page}) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('//input[@id="username"]').fill('student')
    await page.locator('//input[@id="password"]').fill('Password123')
    await page.locator('//button[@class="btn"]').click()

    const currentUrl = page.url();
    expect(currentUrl).toContain("logged-in-successfully");
   

    await page.locator('//a[@style="color:#ffffff"]').click()
    await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")
})
test("username invalid",async({page}) => {
await page.goto("https://practicetestautomation.com/practice-test-login/")

await page.locator('//input[@id="username"]').fill('studen')
await page.locator('//input[@id="password"]').fill('Password123')
await page.locator('//button[@class="btn"]').click()

const currentUrl = page.url();
await page.locator('//div[@class="show"]')

})
test("pass invalid",async({page}) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('//input[@id="username"]').fill('student')
    await page.locator('//input[@id="password"]').fill('Password12')
    await page.locator('//button[@class="btn"]').click()


    const currentUrl = page.url();
    await page.locator('//div[@id="error"]')
   
})