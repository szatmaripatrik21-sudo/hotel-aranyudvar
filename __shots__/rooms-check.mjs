import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/szobak', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
// scroll to first room card
await page.evaluate(() => {
  const el = document.querySelector('.hotel-rooms__grid')
  if (el) el.scrollIntoView({ block: 'center' })
})
await page.waitForTimeout(900)
await page.screenshot({ path: '__shots__/rooms-blur.png' })
await browser.close()
console.log('done')
