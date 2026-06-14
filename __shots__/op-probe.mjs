import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
for (const y of [300, 450, 520, 560, 590, 610, 625, 630, 640, 700]) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y)
  await page.waitForTimeout(350)
  const o = await page.evaluate(() => {
    const e = document.querySelector('.hotel-hero__media-edges')
    const w = document.querySelector('.hotel-hero__media-wrap')
    return { op: e ? getComputedStyle(e).opacity : null, h: w ? Math.round(w.getBoundingClientRect().height) : null }
  })
  console.log('y='+y, JSON.stringify(o))
}
await browser.close()
