import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)
await page.mouse.move(720, 450)

// emulate real wheel ticks
for (let i = 0; i < 12; i++) {
  await page.mouse.wheel(0, 120)
  await page.waitForTimeout(180)
  const s = await page.evaluate(() => {
    const ex = document.querySelector('.hotel-hero__expand')
    return { y: Math.round(window.scrollY), clip: ex ? getComputedStyle(ex).clipPath : 'NONE' }
  })
  console.log(`tick ${i + 1}: y=${s.y} clip=${s.clip}`)
}
await page.screenshot({ path: '__shots__/wheel-end.png' })
await browser.close()
console.log('done')
