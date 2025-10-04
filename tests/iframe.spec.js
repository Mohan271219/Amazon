import {test,expect} from '@playwright/test'

test('frames',async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")

//     const frame = await page.frames()
//     console.log("frame length :",frame.length)

//     for(let URL of frame){
//         console.log("url of the page",URL.url())
//     }



// frame  -> name -->url

//frame locator   ===attribute and values


const frame=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html "})

await frame.locator('//input[@name="mytext1"]').fill("MOHAN")

await page.pause()
})


test.only("child frame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/")

    const frame=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html "})

    await frame.locator('//input[@name="mytext3"]').fill("MOHAN")

    const child=await frame.childFrames()

    await child[0].locator('')
})
