import { chromium } from 'playwright'

const URL = process.env.URL || 'http://localhost:5210/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

const shots = [
  { y: 0,    name: 'split-0-start' },
  { y: 520,  name: 'split-1-mid'   },
  { y: 1100, name: 'split-2-end'   },
]

for (const s of shots) {
  await page.evaluate((y) => window.scrollTo(0, y), s.y)
  await page.waitForTimeout(500)
  const info = await page.evaluate(() => {
    const w = document.querySelector('.hotel-hero__media-wrap')
    const c = document.querySelector('.hotel-hero__content')
    const wr = w?.getBoundingClientRect()
    const cr = c?.getBoundingClientRect()
    return {
      scrollY: Math.round(window.scrollY),
      videoLeft: wr ? Math.round(wr.left) : null,
      videoRight: wr ? Math.round(wr.right) : null,
      copyRight: cr ? Math.round(cr.right) : null,
      overlap: wr && cr ? Math.round(cr.right - wr.left) : null,
    }
  })
  console.log(s.name, JSON.stringify(info))
  await page.screenshot({ path: `__shots__/${s.name}.png` })
}

await browser.close()
console.log('done')
