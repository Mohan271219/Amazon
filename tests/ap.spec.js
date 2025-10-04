import {test , expect} from '@playwright/test'

test("open page",async({page})=>{
    await page.goto("https://www.amazon.in/")

  const searchBoxSelector = 'input[id="twotabsearchtextbox"]';
  await page.waitForSelector(searchBoxSelector);
  await page.fill(searchBoxSelector, 'reebok shoe for men');
  await page.keyboard.press('Enter');

  const resultsSelector = 'div.s-main-slot div[data-component-type="s-search-result"]';
  await page.waitForSelector(resultsSelector);

  const productHandles = await page.$$(resultsSelector);

  const titles = [];
  for (const product of productHandles) {
    const titleHandle = await product.$('h2 a span');
    if (titleHandle) {
      const title = (await titleHandle.innerText()).trim();
      titles.push(title);
    }
  }
console.log(`Found ${titles.length} products on the first page:`);
  titles.forEach((t, i) => console.log(`${i + 1}. ${t}`));

  await browser.close();
})
  

