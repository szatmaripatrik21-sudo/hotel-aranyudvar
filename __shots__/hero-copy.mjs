import { chromium } from 'playwright'
const browser = await chromium.launch()
// desktop start
const d = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await d.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await d.waitForTimeout(900)
await d.screenshot({ path: '__shots__/copy-desktop.png' })
// check content height vs viewport (cramped?)
const info = await d.evaluate(() => {
  const c = document.querySelector('.hotel-hero__content')
  const r = c.getBoundingClientRect()
  return { top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), vh: window.innerHeight }
})
console.log('desktop content', JSON.stringify(info))
await d.close()
// mobile
const m = await browser.newPage({ viewport: { width: 390, height: 844 } })
await m.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await m.waitForTimeout(900)
await m.screenshot({ path: '__shots__/copy-mobile.png', fullPage: true })
await m.close()
await browser.close()
console.log('done')
