//import {test,expect} from '@playwright/test'

// test("radio button",async({page})=>{
//     await page.goto('https://testautomationpractice.blogspot.com/')
    
//     await page.locator('//input[@id="male"]').check()

//     await expect(page.locator('//input[@id="male"]')).toBeChecked()

//     await expect(page.locator('//input[@id="male"]')).unCheck()

//     await page.locator('//input[@value="wednesday"]').check()

//     await expect(page.locator('//input[@value="wednesday"]')).toBeChecked()

//     await expect(page.locator('//input[@value="wednesday"]')).unCheck()
// })


// loop


import {test,expect} from '@playwright/test'

test("radio button",async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    const locat=['//input[@value="wednesday"]','//input[@value="tuesday"]','//input[@value="thursday"]']

    for(let print of locat){
        await page.locator(print).check()
        await expect(page.locator(print)).toBeChecked()
    }

    await page.pause()
})