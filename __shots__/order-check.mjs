import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)
await page.evaluate(() => {
  const el = document.querySelector('#rooms')
  if (el) el.scrollIntoView({ block: 'start' })
})
await page.waitForTimeout(800)
// confirm trust strip gone
const hasTrust = await page.evaluate(() => !!document.querySelector('.hotel-truststrip'))
console.log('trustStripPresent:', hasTrust)
await page.screenshot({ path: '__shots__/order.png' })
await browser.close()
