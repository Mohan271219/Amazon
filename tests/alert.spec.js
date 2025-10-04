 import {test,expect} from "@playwright/test"

 test ("alert message",async({page})=>{
     await page.goto("https://demo.automationtesting.in/Alerts.html")

     page.on('dialog',async dialog =>{
        console.log(dialog.type())
         console.log(dialog.message())
         expect(dialog.message("I am an alert box!"))
         await dialog.accept()

     })
   await page.click('//button[@class="btn btn-danger"]')
   await page.waitForTimeout(6000)
})



page.on('dialog',async dialog =>{
        console.log(dialog.type())
         console.log(dialog.message())
         expect(dialog.message("Product added."))
         await dialog.accept()
  })