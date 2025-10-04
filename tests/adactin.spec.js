import {test,expect} from "@playwright/test"

test("app login", async({page}) =>{
    await page.goto ("http://adactinhotelapp.com/")
    await page.locator('//input[@name="username"]').fill('Adminmohan')
    await page.locator('//input[@name="password"]').fill('Admin@123')
    await page.click('//input[@id="login"]')

    await page.locator('//select[@name="location"]').selectOption('Melbourne')
    await page.locator('//select[@name="hotels"]').selectOption('Hotel Cornice')
    await page.locator('//select[@name="room_type"]').selectOption('Super Deluxe')
    await page.locator('//select[@name="room_nos"]').selectOption('3 - Three')
    await page.locator('//input[@name="datepick_in"]').fill('27/12/2025')
    await page.locator('//input[@name="datepick_out"]').fill('31/12/2025')
    await page.locator('//select[@name="adult_room"]').selectOption('3 - Three')
    await page.locator('//select[@name="child_room"]').selectOption('0 - None')
    await page.click('//input[@type="submit"]')
    await page.locator('//input[@name="radiobutton_0"]').click()
    await page.locator('//input[@id="continue"]').click()
    
    await page.locator('//input[@name="first_name"]').fill('Mohan')
    await page.locator('//input[@name="last_name"]').fill('R')

    await page.locator('//textarea[@name="address"]').fill('Chennai')

    await page.locator('//input[@name="cc_num"]').fill("1234567891234567")
    await page.locator('//select[@id="cc_type"]').selectOption('VISA')
    await page.locator('//select[@name="cc_exp_month"]').selectOption('February')
    await page.locator('//select[@name="cc_exp_year"]').selectOption('2027')
    await page.locator('//input[@name="cc_cvv"]').fill("123")
    await page.locator('//input[@name="book_now"]').click()
    await page.locator('//input[@id="logout"]').click()
})

