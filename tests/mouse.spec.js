import {test,expect} from "@playwright/test"

test("double and right click", async({page}) =>{
    await page.goto ("https://demo.guru99.com/test/simple_context_menu.html")
    await page.locator('//button[@ondblclick="myFunction()"]').dblclick()
    
    await expect(page).toHaveText('You double clicked me.. Thank You..')

    
   })