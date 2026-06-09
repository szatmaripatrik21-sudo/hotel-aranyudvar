import { chromium } from 'playwright'
const BASE = process.env.BASE || 'http://localhost:4173'
const browser = await chromium.launch()
for (const [vp, width] of [['desktop', 1280], ['mobile', 390]]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(1200)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(400)
  await page.screenshot({ path: `qa/h_${vp}.png`, fullPage: true })
  // gallery viewport shot
  await page.evaluate(() => document.querySelector('#gallery')?.scrollIntoView())
  await page.waitForTimeout(900)
  await page.screenshot({ path: `qa/h_${vp}_gallery.png` })
  console.log('shot', vp)
  await ctx.close()
}
await browser.close()
console.log('done')
