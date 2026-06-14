import { chromium } from 'playwright'
const browser = await chromium.launch()
const d = await browser.newPage({ viewport: { width: 1440, height: 700 } })
await d.goto('http://localhost:5210/', { waitUntil: 'networkidle' })
await d.waitForTimeout(900)
const note = await d.evaluate(() => {
  const n = document.querySelector('.hotel-offers__note')
  if (!n) return null
  n.scrollIntoView({ block: 'center' })
  return n.textContent.trim().slice(0, 40)
})
await d.waitForTimeout(700)
await d.screenshot({ path: '__shots__/note.png', clip: { x: 80, y: 380, width: 1000, height: 200 } })
console.log('note text:', note)
await browser.close()
