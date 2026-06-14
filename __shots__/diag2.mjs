import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
const hasLenis = await page.evaluate(() => !!window.lenis || !!document.documentElement.classList.contains('lenis'))
console.log('lenis?', hasLenis)
for (const y of [560, 600, 640, 700]) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y)
  await page.waitForTimeout(500)
  const r = await page.evaluate(() => {
    const e = document.querySelector('.hotel-hero__media-edges')
    const w = document.querySelector('.hotel-hero__media-wrap')
    const wr = w.getBoundingClientRect()
    return {
      scrollY: Math.round(window.scrollY),
      op: getComputedStyle(e).opacity,
      wPct: w.style.width, hVh: w.style.height,
      realW: Math.round(wr.width), realH: Math.round(wr.height),
    }
  })
  console.log('req='+y, JSON.stringify(r))
}
await browser.close()
