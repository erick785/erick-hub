import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const out = process.argv[2] || 'review/refinement'
await mkdir(out, { recursive: true })
const b = await chromium.launch({ channel: 'chrome' })
const base = process.env.REVIEW_URL || 'http://127.0.0.1:5318/'
const p = await b.newPage({ hasTouch: true })
const issues = []
p.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) issues.push(m.text())
})
p.on('pageerror', (e) => issues.push(e.message))
p.on('requestfailed', (r) => issues.push(r.url()))
p.on('response', (r) => {
  if (r.status() >= 400) issues.push(r.url())
})
await p.goto(base)
await p.waitForFunction(() => window.__setCollageTime)
await p.evaluate(async () => {
  window.__setCollageTime(9.5)
  await document.fonts.ready
  await Promise.all([...document.images].map((i) => i.decode()))
})
const wait = (ms) => p.waitForTimeout(ms)
const shot = (name) => p.screenshot({ path: out + '/' + name + '.png' })
const measure = () =>
  p.evaluate(() => {
    const hand = document.querySelector('.hand')
    const box = hand.getBoundingClientRect()
    const target = document.querySelector('.strips button[data-selected=true] b').getBoundingClientRect()
    const art = hand.parentElement.getBoundingClientRect()
    const style = getComputedStyle(hand)
    const [x, y] = style.transformOrigin.split(' ').map(parseFloat)
    const matrix = new DOMMatrixReadOnly(style.transform)
    return {
      x: Math.round(art.left + x + matrix.e),
      y: Math.round(art.top + y + matrix.f),
      number: Math.round(target.left),
      center: Math.round(target.top + target.height / 2),
      left: Math.round(box.left),
      right: Math.round(box.right),
      bottom: Math.round(box.bottom),
    }
  })
const buttons = p.locator('.strips button')
assert.equal(await p.locator('.art .hand').count(), 1)
await wait(370)
for (const [width, height] of [
  [1440, 900],
  [760, 900],
  [390, 844],
  [1024, 768],
  [700, 900],
  [320, 568],
]) {
  await p.setViewportSize({ width, height })
  await p.mouse.move(0, 0)
  await p.evaluate(() => {
    document.activeElement.blur()
    scrollTo(0, 0)
  })
  await wait(120)
  if (width === 1440) await shot('eth-cover')
  for (const i of [0, 1, 2, 3]) {
    const button = buttons.nth(i)
    if (i === 1 || i === 2) await button.focus()
    else {
      await p.evaluate(() => document.activeElement.blur())
      await button.hover()
    }
    await wait(360)
    const bounds = await measure()
    assert.equal(await button.getAttribute('data-selected'), 'true')
    console.log(width, i + 1, JSON.stringify(bounds))
    if (i === 0 || i === 3) await shot('point-' + width + '-0' + (i + 1))
    if (
      Math.abs(bounds.y - bounds.center) > 5 ||
      bounds.right >= bounds.number ||
      bounds.left < 0 ||
      bounds.bottom > height
    )
      issues.push({ width, i, bounds })
  }
}
// Keep keyboard focus on 04 as the layout crosses its stacking breakpoint.
await p.mouse.move(0, 0)
await buttons.last().focus()
for (const [width, height] of [
  [1440, 900],
  [760, 900],
  [390, 844],
]) {
  await p.setViewportSize({ width, height })
  await wait(350)
  const bounds = await measure()
  assert.ok(
    Math.abs(bounds.y - bounds.center) <= 5 &&
      bounds.left >= 0 &&
      bounds.right < bounds.number &&
      bounds.bottom <= height,
  )
}
await p.evaluate(() => document.activeElement.blur())

await p.touchscreen.tap(200, 490)
await p.locator('.tear').waitFor()
await p.locator('.tear').waitFor({ state: 'detached' })
assert.equal(await p.locator('.profile').count(), 1)
await b.close()
assert.deepEqual(issues, [])
