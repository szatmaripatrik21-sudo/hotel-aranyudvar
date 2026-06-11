import { chromium } from 'playwright';

const base = process.env.URL || 'http://localhost:5180';
const path = process.env.PATHN || '/';
const prefix = process.env.PREFIX || 'bs';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(base + path, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);

const overflow = await page.evaluate(() => {
  const docW = document.documentElement.clientWidth;
  const offenders = [];
  for (const el of document.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (r.right > docW + 1 && r.width > 8) offenders.push({ tag: el.tagName, cls: (el.className?.toString?.() || '').slice(0, 50), right: Math.round(r.right) });
  }
  return { docW, scrollW: document.documentElement.scrollWidth, offenders: offenders.slice(0, 12) };
});
console.log('OVERFLOW:', JSON.stringify(overflow));

const total = await page.evaluate(() => document.documentElement.scrollHeight);
const step = 760;
let i = 0;
for (let y = 0; y < total && i < 16; y += step, i++) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `scripts/${prefix}-${String(i).padStart(2, '0')}.png` });
}
console.log(`✓ ${prefix} ${path}: ${i} slices, height ${total}px`);
await browser.close();
