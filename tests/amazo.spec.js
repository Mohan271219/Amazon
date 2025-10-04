// amazon project

import{test,expect} from '@playwright/test'

var context
var page

test.beforeAll(async({browser})=>{

    context = await browser.newContext()
    page = await context.newPage()
    console.log("amazon login")
    await page.goto("https://www.amazon.in/")
})

test.afterAll(async()=>{
     await context.close()
     console.log("amazon closed")
})

// test.beforeEach(async()=>{
//     page = await context.newPage() 
    
// })

test("new ",async()=>{
    await page.locator('//input[@id="twotabsearchtextbox"]').fill("reebok shoes for man")
    await page.click('//div[@class="nav-search-submit nav-sprite"]')
    await page.pause()
})

// test.afterEach(async()=>{
//     await page.close()
//     console.log("page closed")
// })

test("count of shoes",async()=>{
    const count = await page.locator('//div[@role="listitem"]')
    await expect(count).toHaveCount(170)

    console.log("count of reebok shoes")

})

test("scroll",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=reebok+shoes+for+man&crid=NO4NQSEEE0ZZ&sprefix=%2Caps%2C263&ref=nb_sb_ss_recent_1_0_recent")
    await page.locator('//h2[contains(@aria-label, "Courtflex - Badminton Shoe")]').click()

})

