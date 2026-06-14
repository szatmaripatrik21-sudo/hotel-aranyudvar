import { chromium } from 'playwright'

const URL = 'http://localhost:5220/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)

const shots = [
  { y: 0,    name: 'p0-start'  },
  { y: 600,  name: 'p-mid'     },
  { y: 1180, name: 'p1-full'   },
]

for (const s of shots) {
  await page.evaluate((y) => window.scrollTo(0, y), s.y)
  await page.waitForTimeout(500)
  const info = await page.evaluate(() => {
    const ex = document.querySelector('.hotel-hero__expand')
    return {
      clip: ex ? getComputedStyle(ex).clipPath : 'NO EXPAND EL',
      scrollY: window.scrollY,
    }
  })
  console.log(s.name, '→ scrollY', info.scrollY, '| clip:', info.clip)
  await page.screenshot({ path: `__shots__/${s.name}.png` })
}

await browser.close()
console.log('done')
