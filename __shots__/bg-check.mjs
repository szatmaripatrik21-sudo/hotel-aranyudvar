import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1800) // let video become is-ready and play
await page.screenshot({ path: '__shots__/bg-start.png' })
await browser.close()
console.log('done')
