import { chromium } from 'playwright'

const URL = 'http://localhost:5173/'
const browser = await chromium.launch()

// 1) reduced-motion emulation
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const page = await ctx.newPage()
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
const info = await page.evaluate(() => {
  const card = document.querySelector('.hotel-hero__card')
  const expand = document.querySelector('.hotel-hero__expand')
  const cardVid = card ? card.querySelector('video') : null
  return {
    hasExpand: !!expand,
    hasStaticCard: !!card,
    cardVideo: cardVid ? { readyState: cardVid.readyState, paused: cardVid.paused, vw: cardVid.videoWidth, vh: cardVid.videoHeight, currentSrc: cardVid.currentSrc, preload: cardVid.preload, error: cardVid.error ? cardVid.error.code : null } : 'NO CARD VIDEO',
  }
})
console.log('REDUCED-MOTION:', JSON.stringify(info))
console.log('RM errors:', JSON.stringify(errors))
await page.screenshot({ path: '__shots__/rm-hero.png' })
await ctx.close()

// 2) small laptop viewport, normal motion
const ctx2 = await browser.newContext({ viewport: { width: 1366, height: 768 } })
const p2 = await ctx2.newPage()
await p2.goto(URL, { waitUntil: 'networkidle' })
await p2.waitForTimeout(1000)
await p2.evaluate(() => window.scrollTo(0, 0));      await p2.waitForTimeout(400)
await p2.screenshot({ path: '__shots__/sm-0.png' })
await p2.evaluate(() => window.scrollTo(0, 520));     await p2.waitForTimeout(500)
await p2.screenshot({ path: '__shots__/sm-mid.png' })
await ctx2.close()

await browser.close()
console.log('done')
