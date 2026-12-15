import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const assets = await readdir('dist/assets/clippings')
assert.deepEqual(assets.sort(), ['aeon-pay.jpg', 'svpchain-dex.webp'])
assert.deepEqual((await readdir('dist/assets/pardon-my-paws')).sort(), ['cover.webp', 'game.webp'])
const collage = await readdir('dist/assets/collage')
const cuts = collage.filter((f) => f.endsWith('.webp'))
assert.equal(cuts.length, 16)
assert.deepEqual(collage.filter((f) => f.endsWith('.png')).sort(), ['grain.png', 'wear.png'])
const files = await readdir('dist', { recursive: true })
assert.ok(!files.includes('404.html'))
assert.ok(files.includes('_headers'))
for (const file of files.filter((f) => /\.(html|js|css|txt)$/.test(f))) {
  const body = await readFile('dist/' + file, 'utf8')
  assert.doesNotMatch(body, /https?:[^"\s]*aeon/i)
}
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const issues = []
page.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) issues.push(m.text())
})
page.on('pageerror', (e) => issues.push(e.message))
page.setDefaultTimeout(5000)
const wait = (ms) => page.waitForTimeout(ms)
const click = (s) => page.locator(s).click()
await page.addInitScript(() => {
  window.audio = []
  window.AudioContext = class extends AudioContext {
    constructor() {
      super()
      window.audio.push(this)
    }
  }
})
await page.goto(process.env.REVIEW_URL || 'http://127.0.0.1:5318/')
await page.waitForFunction(() => window.__setCollageTime)
assert.equal(await page.evaluate(() => window.audio.length), 0)
await click('.sound')
for (const tag of ['title', 'description', 'image']) {
  const og = await page.locator('meta[property="og:' + tag + '"]').getAttribute('content')
  assert.ok(og)
  assert.equal(og, await page.locator('meta[name="twitter:' + tag + '"]').getAttribute('content'))
}
assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), '/og-cover.jpg')
assert.equal(
  await page.locator('meta[name="twitter:card"]').getAttribute('content'),
  'summary_large_image',
)
assert.equal(await page.locator('.replay').count(), 1)
assert.equal(await page.locator('.controls').count(), 0)
await page.evaluate(() => window.__setCollageTime(9.5))
await page.waitForFunction(() => document.querySelector('.eth').getBoundingClientRect().width > 60)
await click('.replay')
await page.waitForFunction(() => document.querySelector('.eth').getBoundingClientRect().width < 5)
await wait(2020)
assert.ok((await page.locator('.eth').boundingBox()).width > 60)
assert.equal(await page.evaluate(() => window.audio[0].state), 'running')
await click('.lid')
await wait(550)
assert.equal(await page.locator('.lid').getAttribute('aria-expanded'), 'false')
await click('.lid')
await wait(510)
const pose = () => page.locator('.art>*').evaluateAll((els) => els.map((e) => e.style.transform))
await page.evaluate(() => window.__setCollageTime(6.8))
await wait(100)
const at68 = await pose()
for (let i = 0; i < 3; i++) {
  await page.evaluate(() => window.__setCollageTime(2.1))
  await wait(50)
  await page.evaluate(() => window.__setCollageTime(6.8))
  await wait(50)
  assert.deepEqual(await pose(), at68)
}
const imageIssues = await page.evaluate(async (files) => {
  const issues = []
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  for (const name of files) {
    const img = new Image()
    img.src = '/assets/collage/' + name
    await img.decode()
    const w = (canvas.width = img.width)
    const h = (canvas.height = img.height)
    ctx.drawImage(img, 0, 0)
    const { data } = ctx.getImageData(0, 0, w, h)
    let visible = 0
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) continue
      visible++
      const x = (i / 4) % w,
        y = Math.floor(i / 4 / w)
      if (Math.min(x, y, w - x - 1, h - y - 1) < 2 || data[i + 1] > Math.max(data[i], data[i + 2])) {
        issues.push({ name, x, y })
        break
      }
    }
    if (!visible) issues.push(name)
  }
  return issues
}, cuts)
assert.deepEqual(imageIssues, [])
await click('.strips button:first-child')
await page.locator('.tear').waitFor()
for (let i of [2, 4, 1, 3]) {
  await click('#root .leaf .masthead nav button:nth-child(' + i + ')')
}
await page.locator('.tear').waitFor({ state: 'detached' })
assert.equal(await page.locator('.game').count(), 1)
await page.goBack()
await page.locator('.tear').waitFor({ state: 'detached' })
assert.equal(await page.locator('.profile').count(), 1)
await click('.sound')
assert.equal(await page.evaluate(() => window.audio[0].state), 'closed')
await page.emulateMedia({ reducedMotion: 'reduce' })
await click('.wordmark')
assert.equal(await page.locator('.tear').count(), 0)
const still = await pose()
await wait(400)
assert.deepEqual(await pose(), still)
for (const [width, height] of [
  [320, 568],
  [390, 844],
  [430, 932],
  [760, 900],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
]) {
  await page.setViewportSize({ width, height })
  for (let i = 0; i < 2; i++) {
    await click('.postmark')
    const inspect = async () => {
      const failed = await page.evaluate(() => {
        const targets = [
          ...document.querySelectorAll(
            'button, a, h1 span, h2,h3,.caption span,.notes p,.postmark .waves,.nonce,.avion',
          ),
        ]
        return targets
          .filter((e) => {
            const r = e.getBoundingClientRect()
            return r.width > 0 && (r.left < -2 || r.right > innerWidth + 2)
          })
          .map((e) => e.textContent)
      })
      if (failed.length) issues.push({ width, failed })
    }
    await inspect()
    const replay = await page.locator('.replay').boundingBox()
    const label = await page.locator('.caption').boundingBox()
    assert.ok(
      replay.y >= label.y + label.height || replay.x >= label.x + label.width,
      'Replay overlaps caption at ' + width,
    )
    assert.ok(replay.y + replay.height <= height)
    await click('.strips button:first-child')
    await inspect()
    for (let j = 2; j <= 4; j++) {
      await click('.masthead nav button:nth-child(' + j + ')')
      await inspect()
      if (j === 2)
        for (let n = 2; n <= 6; n++) {
          await click('.indices button:nth-child(' + n + ')')
          await inspect()
        }
    }
    await click('.wordmark')
  }
}
await browser.close()
console.log('Check results', issues)
assert.deepEqual(issues, [])
