// import {test,expect} from "@playwright/test"

// test ("alert message",async({page})=>{
//     await page.goto("https://letcode.in/alert")

//     //await page.locator('//button[@class="button is-link"]').

//     page.on('dialog',async dialog =>{
//         console.log(dialog.type())
//         console.log(dialog.message())
//         expect(dialog.message("Hey! Welcome to LetCode"))
//         await dialog.accept() dialog.dismiss
//     })
//   await page.click('//button[@id="accept"]')
//   await page.waitForTimeout(6000)
// })

// import {test,expect} from "@playwright/test"

// test ("confirm message",async({page})=>{
//     await page.goto("https://letcode.in/alert")

//     //await page.locator('//button[@class="button is-link"]').

//     page.on('dialog',async dialog =>{
//         console.log(dialog.type())
//         console.log(dialog.message())
//         expect(dialog.message("Are you happy with LetCode?"))
//         await dialog.accept()
//     })
//   await page.click('//button[@id="confirm"]')
//   await page.waitForTimeout(8000)
// })


// import {test,expect} from "@playwright/test"

//     test ("confirm message",async({page})=>{
//      await page.goto("https://testautomationpractice.blogspot.com/")
      
//      page.on('dialog',async dialog =>{
//         console.log(dialog.type())
//         console.log(dialog.message())
//         await dialog.dismiss()

//      })
     
//         await page.click('//button[@id="confirmBtn"]')
//         await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!')
//         await page.pause()
//     })


import {test,expect} from "@playwright/test"

test .only("prompt alert",async({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    page.on('dialog',async dialog =>{
   console.log(dialog.type())
   await dialog.accept('Harry Potter')

   })
  

   await page.click('//button[@id="promptBtn"]')
   await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello Harry Potter! How are you today?')

   await page.pause()
})

