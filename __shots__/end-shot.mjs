import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
await page.evaluate(() => window.scrollTo(0, 660))
await page.waitForTimeout(600)
await page.screenshot({ path: '__shots__/end-final.png' })
await browser.close()
