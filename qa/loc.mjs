import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await (await b.newContext({ viewport:{width:1280,height:900} })).newPage()
await p.goto('http://localhost:4177/', { waitUntil:'networkidle' })
await p.evaluate(() => document.querySelector('#location')?.scrollIntoView())
await p.waitForTimeout(2500)
await p.screenshot({ path:'qa/h_location.png' })
await b.close(); console.log('ok')
