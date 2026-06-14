import { chromium } from 'playwright'

const browser = await chromium.launch()

// Mobile viewport — IS_MOBILE true at load → static card fallback
const m = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true })
await m.goto('http://localhost:5220/', { waitUntil: 'networkidle' })
await m.waitForTimeout(800)
const mInfo = await m.evaluate(() => ({
  hasCard:   !!document.querySelector('.hotel-hero__card'),
  hasSpacer: !!document.querySelector('.hotel-hero__spacer'),
  trackH:    document.querySelector('.hotel-hero-track')?.offsetHeight,
  vh:        window.innerHeight,
}))
console.log('MOBILE:', JSON.stringify(mInfo))
await m.screenshot({ path: '__shots__/mobile.png' })

// Reduced-motion desktop — applyScrollFx false → static card, no pin
const r = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await r.emulateMedia({ reducedMotion: 'reduce' })
await r.goto('http://localhost:5220/', { waitUntil: 'networkidle' })
await r.waitForTimeout(800)
const rInfo = await r.evaluate(() => ({
  hasCard:   !!document.querySelector('.hotel-hero__card'),
  hasSpacer: !!document.querySelector('.hotel-hero__spacer'),
  trackH:    document.querySelector('.hotel-hero-track')?.offsetHeight,
  vh:        window.innerHeight,
}))
console.log('REDUCED:', JSON.stringify(rInfo))

await browser.close()
