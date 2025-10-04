import {test,expect} from "@playwright/test"

test("open youtube page",async({page}) => {
    await page.goto("https://www.facebook.com/")
    await page.locator('[name="email"]").fill("dummay@gmail.com')
    await page.locator('[class="inputtext _55r1 inputtext _9npi inputtext _9npi"]').fill("1234567")
    await page.locator("//h2[text()= 'Facebook helps you connect and share with the people in your life.']")


})