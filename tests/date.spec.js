import {test, expect} from "@playwright/test"

test("date login",async({page})=>{
await page.goto("https://air-datepicker.com/")
await page.locator("//div[@class='air-datepicker -inline-']//child::nav//child::div[@data-action='prev']").dblclick()
const date =  page.locator("//div[@class='air-datepicker--content']//descendant::div[text()='16']")
const datecontent = await date.innerText();
console.log(datecontent);
await page.locator("")
})




