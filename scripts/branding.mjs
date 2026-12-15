import { chromium } from 'playwright-core'
import { writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

// Run against the local production preview. All composition changes are confined to the capture.
const base = process.env.REVIEW_URL || 'http://127.0.0.1:5318/'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  })
  await page.goto(base)
  await page.waitForFunction(() => window.__setCollageTime)
  await page.addStyleTag({
    content: `
    .mix,.replay {display:none}
    .stage {width:1090px}
    .stamps {right:9%; top:6.5%}
    .caption {top:calc(50% + 309em);width:709em;left:310em;height:76em}
    .caption span {font-size:20em}
    .postmark svg {animation:none}
  `,
  })
  await page.evaluate(async () => {
    window.__setCollageTime(9.5)
    await document.fonts.ready
    await Promise.all([...document.images].map((i) => i.decode()))
  })
  await page.waitForFunction(() => document.querySelector('.eth').getBoundingClientRect().width > 60)
  await page.waitForTimeout(250)
  for (const selector of [
    '.issue',
    'h1 span',
    '.nameplate p',
    '.caption span',
    '.postmark',
    '.waves',
    '.strips',
  ]) {
    const box = await page.locator(selector).boundingBox()
    assert.ok(
      box && box.x >= 0 && box.y >= 0 && box.x + box.width <= 1200 && box.y + box.height <= 630,
      selector,
    )
  }
  for (let quality = 94; quality >= 78; quality -= 2) {
    const jpg = await page.screenshot({ type: 'jpeg', quality, scale: 'css' })
    if (jpg.length <= 350000) {
      await writeFile('public/og-cover.jpg', jpg)
      console.log('OG cover', quality, jpg.length)
      break
    }
    assert.ok(quality > 78, 'OG exceeds size budget')
  }

  for (const size of [32, 180]) {
    const icon = await browser.newPage({ viewport: { width: size, height: size } })
    await icon.setContent(
      `<!doctype html><style>body{margin:0;display:grid;place-items:center;height:100vh;background:${size === 32 ? 'transparent' : '#c7a683 url(' + base + 'assets/collage/kraft-paper.jpg) center/cover'}} img{width:${size === 32 ? 100 : 88}%}</style><img src="${base}favicon.svg" alt="">`,
    )
    await icon.locator('img').evaluate((el) => el.decode())
    await icon.screenshot({
      path: size === 32 ? 'public/favicon-32x32.png' : 'public/apple-touch-icon.png',
      omitBackground: size === 32,
    })
  }
} finally {
  await browser.close()
}
