
 import {test,expect} from "@playwright/test"

// test ("find dropdown",async({page})=>{
//     await page.goto("https://letcode.in/dropdowns")
//     // await page.locator('//select[@id="fruits"]').selectOption("Apple")
//     // await page.locator('//select[@id="fruits"]').selectOption("Orange")
 
//     await page.locator('//select[@id="fruits"]').selectOption({value:"0"})

//     await page.pause()
// })


test ("check radio",async({page})=>{
    await page.goto("https://letcode.in/radio")
    await page.locator('//input[@id="yes"]').click()
    await page.pause()

})


