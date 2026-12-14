import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const output = process.argv[2] || 'review'
await mkdir(output, { recursive: true })
const base = process.env.REVIEW_URL || 'http://127.0.0.1:5318/'
const b = await chromium.launch({ channel: 'chrome', headless: true })
const issues = []
const p = await b.newPage({
  viewport: { width: 1440, height: 900 },
  permissions: ['clipboard-write', 'clipboard-read'],
})
p.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) issues.push(m.text())
})
p.on('pageerror', (e) => issues.push(e.message))
p.on('response', (r) => {
  if (r.status() >= 400) issues.push(r.url())
})
p.on('request', (r) => {
  if (!r.url().startsWith(base)) issues.push(r.url())
})
p.setDefaultTimeout(4500)
const click = (s) => p.locator(s).click()
const wait = (ms) => p.waitForTimeout(ms)
const ready = async () =>
  p.evaluate(async () => {
    await Promise.all([...document.images].map((i) => i.decode()))
    await document.fonts.ready
  })
async function time(t) {
  await p.waitForFunction(() => typeof window.__setCollageTime === 'function')
  await p.evaluate((t) => window.__setCollageTime(t), t)
  await wait(45)
}
async function shot(name, fullPage = false) {
  await ready()
  if (name !== 'point') await p.mouse.move(1, 1)
  const dims = await p.evaluate(() => [innerWidth, document.documentElement.scrollWidth])
  assert.equal(dims[0], dims[1], name)
  if (fullPage && (await p.evaluate(() => document.documentElement.scrollHeight > innerHeight))) {
    await p.screenshot({ path: output + '/' + name + '-full.png', fullPage: true })
  }
  await p.screenshot({ path: output + '/' + name + '.png' })
}
async function go(s) {
  await click(s)
  await wait(50)
  await p.locator('.tear').waitFor({ state: 'detached' })
}
await p.goto(base)
await wait(7100)
assert.equal(await p.locator('.cover .blueprint').count(), 0)
await shot('cover-7s')
await time(9.5)
await wait(380)
await shot('cover-zh')
await click('.postmark')
await wait(400)
await shot('cover-en')
await p.reload()
await time(9.5)
assert.equal(await p.locator('html').getAttribute('lang'), 'en')
await click('.postmark')
await wait(365)
for (const t of [
  0.16, 0.4, 0.67, 0.75, 0.84, 0.92, 1, 1.09, 1.17, 1.25, 1.34, 1.42, 1.58, 1.75, 3.5, 5.2, 6.8, 8.2,
  9.5,
]) {
  await time(t)
  await shot('frame-' + t)
}
await p.evaluate(() => window.__triggerTearPreview('experience', 0.5))
await wait(420)
await shot('tear')
for (const t of [0, 0.05, 0.15, 0.31, 0.71, 0.88]) {
  await p.evaluate((t) => window.__triggerTearPreview('experience', t), t)
  await shot('tear-' + t)
}
await p.goto(base + '#home')
await p.reload()
await time(9.5)
await click('.lid')
await wait(550)
await shot('closed')
await click('.lid')
await wait(550)
await p.locator('.strips button').last().hover()
await wait(350)
await shot('point')
await go('.strips button:nth-child(1)')
await shot('about', true)
await go('.masthead nav button:nth-child(2)')
await p.locator('.history .blueprint').waitFor()
await shot('svp', true)
await click('.indices button:nth-child(2)')
await wait(410)
await shot('pay', true)
assert.equal(await p.locator('.story a').count(), 0)
assert.equal(await p.locator('.archive img').count(), 1)
await click('.archive')
await wait(360)
await shot('archive')
await p.keyboard.press('Escape')
for (let i = 3; i <= 6; i++) {
  await click('.indices button:nth-child(' + i + ')')
  await wait(400)
  await shot('role-' + i, true)
}
await go('.masthead nav button:nth-child(3)')
await shot('projects', true)
await go('.masthead nav button:nth-child(4)')
await p.locator('.postage > img.cut[src$="avatar-stamp.jpg"]').waitFor()
await shot('contact-avatar', true)
for (let i = 0; i < 3; i++) {
  const button = p.locator('.address button').nth(i)
  await button.click()
  await button.locator('.stamp').waitFor()
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    ['yerick785@gmail.com', '@erick785', 'github.com/erick785'][i],
  )
}
await wait(400)
await shot('copied')
await go('.wordmark')
await p.setViewportSize({ width: 390, height: 844 })
await time(9.5)
await shot('mobile')
await time(6.8)
await shot('mobile-6.8')
await time(9.5)
await click('.postmark')
await wait(410)
await shot('mobile-en')
await click('.postmark')
await go('.strips button:nth-child(2)')
await shot('mobile-svp', true)
await click('.indices button:nth-child(2)')
await wait(410)
await shot('mobile-pay', true)
await click('.postmark')
for (const [i, name] of ['about', 'svp', 'projects', 'contact'].entries()) {
  await go('.masthead nav button:nth-child(' + (i + 1) + ')')
  await shot('mobile-' + name + '-en', true)
}
console.log('Chrome', b.version(), 'issues', issues)
await b.close()
assert.deepEqual(issues, [])
