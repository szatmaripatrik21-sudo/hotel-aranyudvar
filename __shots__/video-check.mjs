import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
await page.evaluate(() => window.scrollTo(0, 640))
await page.waitForTimeout(1200)
const v = await page.evaluate(() => {
  const vid = document.querySelector('.hotel-hero__video')
  return vid ? { src: vid.currentSrc, vw: vid.videoWidth, vh: vid.videoHeight, t: vid.currentTime.toFixed(1), paused: vid.paused } : null
})
console.log('video', JSON.stringify(v))
await page.screenshot({ path: '__shots__/video-final.png' })
await browser.close()
