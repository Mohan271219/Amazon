const {test,expect} = require("@playwright/test")

test("windows handling",async({page,context})=>{
await page.goto("")
    const [newpage]=await promise.all([
        context.waitForEvent("page"),
        await page.click("")

        await expect(phone).tocontain("")
    ])

    await expect(newpage).toHaveURL("")
})