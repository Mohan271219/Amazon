import {test,expect} from "@playwright/test"

test("select the dropdown",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")

    // await page.locator('//select[@id="country"]').selectOption("france")
    // await page.locator('//select[@id="country"]').selectOption("usa")


    //await page.locator('//select[@id="country"]').selectOption({index:6})
    // const cnt= await page.locator('//select[@id="country"]/option').count()
    // console.log("count is : ", cnt)

    // const text = await page.locator('//select[@id="country"]').textContent()
    // console.log("country: ", text)

    await page.locator('//select[@id="colors"]').selectOption(['red','blue','green'])
    await page.pause()
})