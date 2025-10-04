import {test,expect} from "@playwright/test"

test("amazon login",async({page}) =>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("nothing")
    await 
})