import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)
await page.mouse.move(720, 450)

// Screenshot initial state
await page.screenshot({ path: '__shots__/new-0-start.png' })
console.log('shot: start')

// Simulate wheel ticks
for (let i = 0; i < 10; i++) {
  await page.mouse.wheel(0, 120)
  await page.waitForTimeout(160)
}
await page.waitForTimeout(400)
const midInfo = await page.evaluate(() => {
  const wrap = document.querySelector('.hotel-hero__media-wrap')
  return { w: wrap?.style.width, h: wrap?.style.height, scrollY: window.scrollY }
})
await page.screenshot({ path: '__shots__/new-1-mid.png' })
console.log('shot: mid — media size:', midInfo)

// Keep scrolling to fully expand
for (let i = 0; i < 14; i++) {
  await page.mouse.wheel(0, 120)
  await page.waitForTimeout(120)
}
await page.waitForTimeout(600)
const fullInfo = await page.evaluate(() => {
  const wrap = document.querySelector('.hotel-hero__media-wrap')
  const footer = document.querySelector('.hotel-hero__footer')
  return {
    w: wrap?.style.width,
    h: wrap?.style.height,
    footerOpacity: footer ? window.getComputedStyle(footer).opacity : 'no footer',
  }
})
await page.screenshot({ path: '__shots__/new-2-full.png' })
console.log('shot: full — media size:', fullInfo)

// Mobile viewport
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } })
await mob.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await mob.waitForTimeout(800)
await mob.screenshot({ path: '__shots__/new-mobile.png' })
console.log('shot: mobile')
await mob.close()

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
console.log('done')
