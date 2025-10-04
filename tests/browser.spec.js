import {test,expect} from "@playwright/test"


test("open youtube page",async({page}) => {
    await page.goto("https://www.youtube.com/")

})