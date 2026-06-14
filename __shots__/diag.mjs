import { chromium } from 'playwright'

const URL = 'http://localhost:5173/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))

await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)

const ys = [0, 300, 600, 900, 1180]
for (const y of ys) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y)
  await page.waitForTimeout(450)
  const info = await page.evaluate(() => {
    const ex = document.querySelector('.hotel-hero__expand')
    const vid = document.querySelector('.hotel-hero__expand-video')
    const track = document.querySelector('.hotel-hero-track')
    const r = ex ? ex.getBoundingClientRect() : null
    return {
      hasExpandEl: !!ex,
      clip: ex ? getComputedStyle(ex).clipPath : 'NO EXPAND EL',
      exRect: r ? { w: Math.round(r.width), h: Math.round(r.height) } : null,
      trackH: track ? Math.round(track.getBoundingClientRect().height) : null,
      heroPos: (() => { const h = document.querySelector('.hotel-hero'); return h ? getComputedStyle(h).position : null })(),
      video: vid ? {
        readyState: vid.readyState,        // 4 = enough data
        paused: vid.paused,
        vw: vid.videoWidth, vh: vid.videoHeight,
        currentSrc: vid.currentSrc,
        error: vid.error ? vid.error.code : null,
      } : 'NO VIDEO EL',
      scrollY: window.scrollY,
    }
  })
  console.log(`y=${y}`, JSON.stringify(info))
}

await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(500)
await page.screenshot({ path: '__shots__/diag-0.png' })
await page.evaluate(() => window.scrollTo(0, 600))
await page.waitForTimeout(600)
await page.screenshot({ path: '__shots__/diag-mid.png' })
await page.evaluate(() => window.scrollTo(0, 1180))
await page.waitForTimeout(600)
await page.screenshot({ path: '__shots__/diag-full.png' })

console.log('CONSOLE_ERRORS:', JSON.stringify(errors, null, 2))
await browser.close()
console.log('done')
