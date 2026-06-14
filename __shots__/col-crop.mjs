import { chromium } from 'playwright'
const browser = await chromium.launch()
const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
await d.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await d.waitForTimeout(900)
await d.screenshot({ path: '__shots__/col-crop.png', clip: { x: 60, y: 120, width: 620, height: 700 } })
await browser.close()
