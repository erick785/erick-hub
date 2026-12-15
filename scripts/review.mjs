import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const output = process.argv[2] || 'review/v6'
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
p.on('requestfailed', (r) => issues.push([r.url(), r.failure()?.errorText]))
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
  if (name !== 'point' && !name.includes('hover')) await p.mouse.move(1, 1)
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
  await wait(560)
}
await p.goto(base)
const card = await b.newPage({ viewport: { width: 1200, height: 630 } })
await card.goto(new URL('/og-cover.jpg', base).href)
const img = card.locator('img')
assert.deepEqual(await img.evaluate((el) => [el.naturalWidth, el.naturalHeight]), [1200, 630])
await img.screenshot({ path: output + '/og-cover-check.png' })
await card.close()
await wait(7100)
assert.equal(await p.locator('.cover img[src*="svpchain-dex"]').count(), 0)
await shot('cover-7s')
await time(9.5)
await wait(380)
await shot('cover-zh')
assert.match(await p.locator('meta[name=description]').getAttribute('content'), /独立游戏爱好者/)
async function checkPostmark() {
  const waves = await p.locator('.postmark .waves').boundingBox()
  assert.ok(waves.x + waves.width <= p.viewportSize().width)
  assert.match(await p.locator('.postmark').textContent(), /10,000 BTC · BLOCK #57043/)
}
await checkPostmark()
await p.screenshot({
  path: output + '/pizza-postmark.png',
  clip: { x: 1170, y: 22, width: 270, height: 265 },
})
assert.match(await p.locator('.genesis').textContent(), /The Times 03\/Jan\/2009/)
assert.match(await p.locator('.nonce').textContent(), /2083236893/)
assert.match(await p.locator('.record').textContent(), /90 BPM/)
await p.locator('.issue').click({ clickCount: 3, delay: 75 })
await wait(930)
assert.equal(await p.locator('.pizzaDay svg').count(), 10)
await shot('pizza-rain')
await p.locator('.pizzaDay').waitFor({ state: 'detached' })
await click('.postmark')
await wait(500)
assert.match(await p.locator('meta[name=description]').getAttribute('content'), /INDIE GAME FAN/)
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
await wait(1150)
await shot('tear')
for (const t of [0, 0.05, 0.15, 0.31, 0.71, 0.88]) {
  await p.evaluate((t) => window.__triggerTearPreview('experience', t), t)
  await shot('tear-' + t)
}
await p.goto(new URL('?review=interactions#home', base).href)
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
assert.equal(await p.locator('.bioArt .token').count(), 5)
assert.equal(await p.locator('.bust img[src$="satoshi-bust.webp"]').count(), 1)
assert.equal((await p.locator('.inside').textContent()).match(/ERICK YAN/g).length, 1)
await click('.postmark')
await wait(530)
await shot('about-en', true)
await click('.postmark')
await wait(530)
await click('.slip:nth-of-type(3) button')
await wait(430)
await shot('about-skills', true)
await click('.bust')
await wait(420)
assert.equal(await p.locator('.bust').getAttribute('aria-expanded'), 'true')
assert.match(await p.locator('.message').textContent(), /Running bitcoin\./)
await shot('satoshi-note', true)
await click('.bust')
assert.equal(await p.locator('.bust').getAttribute('aria-expanded'), 'false')
assert.equal(await p.locator('.message').count(), 0)
await go('.masthead nav button:nth-child(2)')
await p.locator('.story0 .archive img[src$="svpchain-dex.webp"]').waitFor()
assert.equal(await p.locator('.story a').count(), 0)
await shot('svp-zh', true)
await click('.archive .magnifier')
await wait(450)
await shot('svp-lightbox')
assert.equal(await p.locator('dialog img').evaluate((img) => img.naturalWidth), 3200)
await click('dialog [aria-pressed]')
assert.equal(
  await p.locator('dialog .viewPort').evaluate((e) => e.scrollWidth > e.clientWidth && e.scrollLeft > 0),
  true,
)
await p.keyboard.press('Escape')
await click('.postmark')
await wait(490)
await shot('svp-en', true)
await click('.postmark')
await wait(480)
await click('.indices button:nth-child(2)')
await wait(530)
await shot('pay', true)
assert.equal(await p.locator('.story a').count(), 0)
assert.equal(await p.locator('.archive img').count(), 1)
await click('.archive')
await wait(360)
await shot('archive')
await p.keyboard.press('Escape')
for (let i = 3; i <= 6; i++) {
  await click('.indices button:nth-child(' + i + ')')
  await wait(530)
  await shot('role-' + i, true)
}
await go('.masthead nav button:nth-child(3)')
await shot('projects', true)
assert.equal(await p.locator('.polaroid').count(), 2)
await click('.gamePrint .polaroid')
await wait(400)
await shot('projects-zoom')
await p.keyboard.press('Escape')
await click('.coverPrint .polaroid')
await wait(520)
await shot('projects-cover', true)
await click('.coverPrint .polaroid')
await wait(400)
await shot('cover-zoom')
await p.keyboard.press('Escape')
await click('.gamePrint .polaroid')
await wait(540)
assert.equal(await p.locator('.gamePrint').getAttribute('data-front'), 'true')
await go('.masthead nav button:nth-child(4)')
await p.locator('.postage > img.cut[src$="avatar-stamp.jpg"]').waitFor()
assert.equal(await p.locator('.avion').textContent(), 'PAR AVION · VIA MEMPOOL')
await shot('contact-avatar', true)
await p.locator('.address button').nth(1).hover()
await wait(240)
await shot('contact-hover')
assert.equal(await p.locator('.address button').nth(1).locator('.mailHand').count(), 1)
for (let i = 0; i < 3; i++) {
  const button = p.locator('.address button').nth(i)
  await button.click()
  await button.locator('.stamp').waitFor()
  assert.equal(await button.locator('.stamp em').textContent(), 'TX CONFIRMED · 0 GAS')
  assert.equal(
    await p.evaluate(() => navigator.clipboard.readText()),
    ['yerick785@gmail.com', '@erick785', 'github.com/erick785'][i],
  )
}
await wait(400)
await shot('contact-zh')
const links = p.locator('.contactRow a')
assert.equal(await p.locator('a').count(), 3)
const destinations = [
  'mailto:yerick785@gmail.com',
  'https://t.me/erick785',
  'https://github.com/erick785',
]
await p.locator('.address .stamp').waitFor({ state: 'detached' })
// Exercise pointer targeting without opening a mail client or contacting another host.
await p.evaluate(() =>
  document.addEventListener(
    'click',
    (e) => {
      if (e.target.closest('a')) e.preventDefault()
    },
    true,
  ),
)
for (const [i, url] of destinations.entries()) {
  const link = links.nth(i)
  assert.equal(await link.getAttribute('href'), url)
  assert.ok(await link.getAttribute('aria-label'))
  assert.ok(await link.getAttribute('title'))
  if (i > 0) {
    assert.equal(await link.getAttribute('target'), '_blank')
    assert.equal(await link.getAttribute('rel'), 'noopener noreferrer')
  }
  await link.click()
  assert.equal(await p.locator('.address .stamp').count(), 0)
}
assert.equal(await p.evaluate(() => navigator.clipboard.readText()), 'github.com/erick785')
await go('.wordmark')
await p.setViewportSize({ width: 760, height: 900 })
await time(9.5)
await shot('narrow')
await checkPostmark()
await p.locator('.postmark').click({ clickCount: 3, delay: 65 })
await wait(780)
assert.equal(await p.locator('html').getAttribute('lang'), 'en')
await shot('narrow-rain')
await p.locator('.pizzaDay').waitFor({ state: 'detached' })
await click('.postmark')
await wait(480)
await p.setViewportSize({ width: 390, height: 844 })
await time(9.5)
await shot('mobile-cover')
await checkPostmark()
await time(6.8)
await shot('mobile-6.8')
await time(9.5)
await click('.postmark')
await wait(530)
await shot('mobile-en')
await click('.postmark')
await go('.strips button:nth-child(1)')
await shot('mobile-about', true)
await click('.bust')
await wait(560)
await shot('mobile-note', true)
await go('.masthead nav button:nth-child(4)')
await shot('mobile-contact', true)
await p.locator('.address button').first().click()
await wait(480)
await shot('mobile-copied')
await go('.masthead nav button:nth-child(3)')
await shot('mobile-projects', true)
await go('.masthead nav button:nth-child(2)')
await shot('mobile-svp', true)
await click('.archive .magnifier')
await wait(420)
await click('dialog [aria-pressed]')
await shot('mobile-svp-detail')
assert.ok(await p.locator('.viewPort').evaluate((e) => e.scrollLeft > 0))
await click('dialog [aria-pressed]')
assert.equal(await p.locator('.viewPort').evaluate((e) => e.scrollLeft), 0)
await click('dialog header button:last-child')
await p.locator('dialog').waitFor({ state: 'detached' })
await click('.indices button:nth-child(2)')
await wait(530)
await shot('mobile-pay', true)
await click('.postmark')
for (const [i, name] of ['about', 'svp', 'projects', 'contact'].entries()) {
  await go('.masthead nav button:nth-child(' + (i + 1) + ')')
  await shot('mobile-' + name + '-en', true)
}
console.log('Chrome', b.version(), 'issues', issues)
await b.close()
assert.deepEqual(issues, [])
