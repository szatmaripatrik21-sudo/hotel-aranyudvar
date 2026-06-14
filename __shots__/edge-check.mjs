import { chromium } from 'playwright'

const URL = process.env.URL || 'http://localhost:5210/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

const shots = [
  { y: 0,   name: 'edge-0-start' },
  { y: 360, name: 'edge-1-mid'   },
  { y: 640, name: 'edge-2-end'   },
  { y: 900, name: 'edge-3-past'  },
]

for (const s of shots) {
  await page.evaluate((y) => window.scrollTo(0, y), s.y)
  await page.waitForTimeout(500)
  const info = await page.evaluate(() => {
    const w = document.querySelector('.hotel-hero__media-wrap')
    const e = document.querySelector('.hotel-hero__media-edges')
    const wr = w?.getBoundingClientRect()
    return {
      scrollY: Math.round(window.scrollY),
      videoLeft: wr ? Math.round(wr.left) : null,
      videoRight: wr ? Math.round(wr.right) : null,
      videoW: wr ? Math.round(wr.width) : null,
      edgeOpacity: e ? getComputedStyle(e).opacity : null,
    }
  })
  console.log(s.name, JSON.stringify(info))
  await page.screenshot({ path: `__shots__/${s.name}.png` })
}

await browser.close()
console.log('done')
