import { chromium } from 'playwright'

const URL = process.env.URL || 'http://localhost:5210/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
await page.evaluate(() => window.scrollTo(0, 700))
await page.waitForTimeout(600)

// right edge crop
await page.screenshot({ path: '__shots__/edge-crop-right.png', clip: { x: 1180, y: 120, width: 260, height: 520 } })
// left edge crop (where video meets copy)
await page.screenshot({ path: '__shots__/edge-crop-left.png', clip: { x: 540, y: 120, width: 260, height: 520 } })

await browser.close()
console.log('done')
