import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const assets = await readdir('dist/assets/clippings')
assert.deepEqual(assets.sort(), ['aeon-pay.jpg', 'svpchain-dex.webp'])
assert.deepEqual((await readdir('dist/assets/pardon-my-paws')).sort(), ['cover.webp', 'game.webp'])
const files = await readdir('dist', { recursive: true })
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
await click('.controls button:nth-child(2)')
await wait(2020)
assert.equal(await page.evaluate(() => window.audio[0].state), 'running')
await click('.lid')
await wait(550)
assert.equal(await page.locator('.lid').getAttribute('aria-expanded'), 'false')
await click('.lid')
await wait(510)
await click('.controls button:nth-child(3)')
await wait(200)
assert.equal(await page.locator('.controls button:nth-child(3)').getAttribute('aria-pressed'), 'true')
await click('.controls button:last-child')
await page.evaluate(() => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * 0.68))
await wait(230)
const pose = () => page.locator('.art>*').evaluateAll((els) => els.map((e) => e.style.transform))
const at68 = await pose()
assert.ok(Math.abs((await page.locator('.cover').boundingBox()).y) < 1)
await page.evaluate(() => window.__setCollageTime(6.8))
await wait(100)
assert.deepEqual(await pose(), at68)
for (let i = 0; i < 3; i++) {
  await page.evaluate(() => window.__setCollageTime(2.1))
  await wait(50)
  await page.evaluate(() => window.__setCollageTime(6.8))
  await wait(50)
  assert.deepEqual(await pose(), at68)
}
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
            'button, h1 span, h2,h3,.caption span,.notes p,.postmark .waves,.nonce,.avion',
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
