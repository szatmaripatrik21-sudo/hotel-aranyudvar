import { firefox, webkit } from 'playwright'

const URL = 'http://localhost:5173/'

for (const [name, type] of [['firefox', firefox], ['webkit', webkit]]) {
  let browser
  try {
    browser = await type.launch()
  } catch (e) {
    console.log(name, 'NOT INSTALLED:', e.message.split('\n')[0])
    continue
  }
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  try {
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 15000 })
    await page.waitForTimeout(1000)
    const sample = async (y) => {
      await page.evaluate((yy) => window.scrollTo(0, yy), y)
      await page.waitForTimeout(450)
      return await page.evaluate(() => {
        const ex = document.querySelector('.hotel-hero__expand')
        const hero = document.querySelector('.hotel-hero')
        const r = ex ? ex.getBoundingClientRect() : null
        return {
          heroPos: hero ? getComputedStyle(hero).position : null,
          heroTop: hero ? Math.round(hero.getBoundingClientRect().top) : null,
          clip: ex ? getComputedStyle(ex).clipPath : 'NONE',
          exTop: r ? Math.round(r.top) : null,
          scrollY: Math.round(window.scrollY),
        }
      })
    }
    console.log(`\n=== ${name} ===`)
    console.log('y=0   ', JSON.stringify(await sample(0)))
    console.log('y=600 ', JSON.stringify(await sample(600)))
    console.log('y=1180', JSON.stringify(await sample(1180)))
    await page.evaluate(() => window.scrollTo(0, 600)); await page.waitForTimeout(500)
    await page.screenshot({ path: `__shots__/xb-${name}-mid.png` })
  } catch (e) {
    console.log(name, 'ERROR', e.message.split('\n')[0])
  }
  await browser.close()
}
console.log('\ndone')
