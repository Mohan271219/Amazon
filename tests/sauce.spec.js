import{test,expect} from "@playwright/test"

   test ("login",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('//input[@placeholder="Username"]').fill('standard_user')
    await page.locator('//input[@placeholder="Password"]').fill('secret_sauce')
    await page.click('//input[@type="submit"]')

    page.on('dialog',async dialog =>{
        console.log(dialog.type())
         console.log(dialog.message())
         await dialog.accept()

     })
        const a = await page.locator('//div[text()="Sauce Labs Backpack"]').click()
                  await page.locator('//button[@id="add-to-cart"]').click()

                  await page.click('//button[@data-test="back-to-products"]')

        const b = await page.locator('//div[text()="Sauce Labs Bike Light"]').click()
                  await page.locator('//button[@data-test="add-to-cart"]').click()
                  await page.click('//button[@data-test="back-to-products"]')

        const c =  await page.locator('//div[text()="Sauce Labs Bolt T-Shirt"]').click()
                   await page.locator('//button[@id="add-to-cart"]').click()
                   await page.locator('//a[@class="shopping_cart_link"]').click()
                   
        await page.locator('//button[@id="checkout"]').click()

        await page.locator('//input[@placeholder="First Name"]').fill('Mohan')
        await page.locator('//input[@placeholder="Last Name"]').fill('R')
        await page.locator('//input[@placeholder="Zip/Postal Code"]').fill('600049')
        await page.click('//input[@type="submit"]')

        await page.click('//button[@name="finish"]')
            
        await expect(page.getByText('Thank you for your order!')).toBeVisible()

        await page.click('//button[@id="back-to-products"]')

     })

