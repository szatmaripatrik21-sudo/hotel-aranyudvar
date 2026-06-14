import { chromium } from 'playwright'
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()

// Throttle to ~Fast 3G-ish via CDP
const cdp = await ctx.newCDPSession(page)
await cdp.send('Network.enable')
await cdp.send('Network.emulateNetworkConditions', {
  offline: false,
  downloadThroughput: 1.6 * 1024 * 1024 / 8, // ~1.6 Mbps
  uploadThroughput: 750 * 1024 / 8,
  latency: 150,
})

const reqs = []
page.on('requestfinished', async (r) => {
  try {
    const resp = await r.response()
    const t = r.timing()
    const len = (await resp.headerValue('content-length')) || '?'
    const u = r.url().split('/').pop()
    if (/\.(mp4|webm|jpg|png|webp|css|js|woff2?)$/.test(u) || u === '' )
      reqs.push({ u, type: r.resourceType(), len, ms: Math.round(t.responseEnd) })
  } catch {}
})

const t0 = Date.now()
await page.goto('http://localhost:5210/', { waitUntil: 'domcontentloaded' })

// Poll: when is poster painted vs when does video have enough data to play?
const marks = {}
for (let i = 0; i < 120; i++) {
  const s = await page.evaluate(() => {
    const v = document.querySelector('.hotel-hero__video')
    const poster = document.querySelector('.hotel-hero__bg-img')
    return {
      posterComplete: poster ? poster.complete : null,
      readyState: v ? v.readyState : -1, // 4 = HAVE_ENOUGH_DATA
      playing: v ? (!v.paused && v.currentTime > 0) : false,
      buffered: v && v.buffered.length ? +v.buffered.end(0).toFixed(1) : 0,
    }
  })
  const now = Date.now() - t0
  if (s.posterComplete && !marks.poster) marks.poster = now
  if (s.readyState >= 3 && !marks.canplay) marks.canplay = now
  if (s.playing && !marks.playing) marks.playing = now
  if (marks.poster && marks.playing) break
  await page.waitForTimeout(150)
}
console.log('TIMING (ms from nav):', JSON.stringify(marks))
console.log('REQUESTS:')
for (const r of reqs.sort((a,b)=>a.ms-b.ms)) console.log(`  ${String(r.ms).padStart(6)}ms  ${(r.len+'').padStart(9)}B  ${r.type.padEnd(8)} ${r.u}`)
await browser.close()
