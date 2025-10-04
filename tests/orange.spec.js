import {test,expect} from "@playwright/test"

test("open orange page", async({page}) =>{
    await page.goto ("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page).toHaveTitle("")

    const logo = await page.locator("")

    await expect(logo).toBeVisible()

    })