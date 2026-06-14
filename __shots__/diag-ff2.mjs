import { firefox } from 'playwright'
const browser = await firefox.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)

async function scrollSettle(y) {
  // disable smooth-scroll for deterministic jump, then settle
  await page.evaluate((yy) => {
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, yy)
  }, y)
  // poll until scrollY stable
  let prev = -1, cur = 0, tries = 0
  while (tries++ < 20) {
    await page.waitForTimeout(120)
    cur = await page.evaluate(() => Math.round(window.scrollY))
    if (cur === prev) break
    prev = cur
  }
  return await page.evaluate(() => {
    const ex = document.querySelector('.hotel-hero__expand')
    return { scrollY: Math.round(window.scrollY), clip: ex ? getComputedStyle(ex).clipPath : 'NONE' }
  })
}

for (const y of [0, 540, 1080, 1200]) {
  console.log(`target ${y} →`, JSON.stringify(await scrollSettle(y)))
}
await page.screenshot({ path: '__shots__/ff-full.png' })
await browser.close()
console.log('done')
