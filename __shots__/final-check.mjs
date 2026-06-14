import { chromium } from 'playwright'
const browser = await chromium.launch()
// desktop column crop
const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
await d.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await d.waitForTimeout(900)
await d.screenshot({ path: '__shots__/final-desktop.png' })
const lines = await d.evaluate(() => {
  const h = document.querySelector('.hotel-hero__title')
  const r = h.getBoundingClientRect()
  const lh = parseFloat(getComputedStyle(h).lineHeight)
  return { titleH: Math.round(r.height), approxLines: Math.round(r.height / lh) }
})
console.log('title', JSON.stringify(lines))
await d.close()
// mobile focused
const m = await browser.newPage({ viewport: { width: 390, height: 844 } })
await m.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await m.waitForTimeout(900)
await m.evaluate(() => window.scrollTo(0, 330))
await m.waitForTimeout(400)
await m.screenshot({ path: '__shots__/final-mobile.png' })
await m.close()
await browser.close()
console.log('done')
