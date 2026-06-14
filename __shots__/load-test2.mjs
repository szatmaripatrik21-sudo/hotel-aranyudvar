import { chromium } from 'playwright'
const browser = await chromium.launch()

async function run(label, mbps) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    downloadThroughput: mbps * 1024 * 1024 / 8,
    uploadThroughput: 750 * 1024 / 8,
    latency: 100,
  })
  const t0 = Date.now()
  await page.goto('http://localhost:4180/', { waitUntil: 'domcontentloaded' })
  const marks = {}
  for (let i = 0; i < 200; i++) {
    const s = await page.evaluate(() => {
      const img = document.querySelector('.hotel-hero__bg-img')
      const v = document.querySelector('.hotel-hero__video')
      // is the headline text painted?
      const h = document.querySelector('.hotel-hero__title')
      return {
        textShown: !!h && h.getBoundingClientRect().width > 0,
        posterComplete: img ? img.complete && img.naturalWidth > 0 : false,
        playing: v ? (!v.paused && v.currentTime > 0) : false,
      }
    })
    const now = Date.now() - t0
    if (s.textShown && !marks.text) marks.text = now
    if (s.posterComplete && !marks.poster) marks.poster = now
    if (s.playing && !marks.videoPlaying) marks.videoPlaying = now
    if (marks.text && marks.poster && marks.videoPlaying) break
    await page.waitForTimeout(100)
  }
  console.log(`[${label} @ ${mbps}Mbps]`, JSON.stringify(marks))
  await ctx.close()
}

await run('Fast 3G', 1.6)
await run('Regular 4G', 4)
await run('Cable', 12)
await browser.close()
