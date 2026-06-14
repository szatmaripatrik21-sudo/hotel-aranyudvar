import { firefox } from 'playwright'

const URL = 'http://localhost:5173/'
const browser = await firefox.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)

const m = await page.evaluate(() => {
  const track = document.querySelector('.hotel-hero-track')
  const hero = document.querySelector('.hotel-hero')
  // probe svh resolution
  const probe = document.createElement('div')
  probe.style.height = '100svh'; probe.style.position = 'absolute'; probe.style.visibility = 'hidden'
  document.body.appendChild(probe)
  const svh100 = probe.getBoundingClientRect().height
  probe.style.height = '100vh'; const vh100 = probe.getBoundingClientRect().height
  probe.style.height = '100dvh'; const dvh100 = probe.getBoundingClientRect().height
  probe.remove()
  return {
    innerHeight: window.innerHeight,
    docScrollHeight: document.documentElement.scrollHeight,
    maxScroll: document.documentElement.scrollHeight - window.innerHeight,
    trackH: track ? Math.round(track.getBoundingClientRect().height) : null,
    trackCSSheight: track ? getComputedStyle(track).height : null,
    heroH: hero ? Math.round(hero.getBoundingClientRect().height) : null,
    heroPos: hero ? getComputedStyle(hero).position : null,
    svh100, vh100, dvh100,
  }
})
console.log('FIREFOX MEASUREMENTS:', JSON.stringify(m, null, 2))
console.log('ERRORS:', JSON.stringify(errors))
await browser.close()
console.log('done')
