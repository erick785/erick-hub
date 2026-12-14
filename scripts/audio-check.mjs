import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const base = process.env.REVIEW_URL || 'http://127.0.0.1:5318/'
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const errors = [],
  audio = []
p.on('pageerror', (e) => errors.push(e.message))
p.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) errors.push(m.text())
})
p.on('request', (r) => {
  if (r.url().includes('/audio/')) audio.push(r.url())
})
p.on('requestfailed', (r) => errors.push([r.url(), r.failure()?.errorText]))
p.on('response', (r) => {
  if (!r.ok() && r.status() !== 304) errors.push(r.url())
})
await p.addInitScript(() => {
  window.rejected = 0
  window.clips = []
  window.sources = []
  window.AudioContext = class extends AudioContext {
    constructor() {
      // Drive the real Web Audio clock without requiring an output device in headless Chrome.
      super({ sinkId: { type: 'none' }, sampleRate: 48000 })
      window.ac = this
    }
    async decodeAudioData(array) {
      let clip
      try {
        clip = await super.decodeAudioData(array)
      } catch (error) {
        window.rejected++
        throw error
      }
      window.clips.push(clip.duration)
      return clip
    }
    createBufferSource() {
      const source = super.createBufferSource()
      const start = source.start.bind(source)
      source.start = (...args) => {
        window.sources.push(source)
        start(...args)
      }
      const connect = source.connect.bind(source)
      source.connect = (...args) => {
        if (source.loop) window.duck = args[0]
        return connect(...args)
      }
      return source
    }
  }
})
await p.goto(base)
const click = (s) => p.locator(s).click()
const wait = (t) => p.waitForTimeout(t)
await wait(400)
assert.equal(audio.length, 0)
await click('.sound')
await p.waitForFunction(() => window.clips.length === 8, undefined, { timeout: 5000 })
await wait(1800)
await p.mouse.move(1, 1)
await p.screenshot({ path: 'review/v4/sound.png' })
const check = await p.evaluate(() => ({
  decoded: window.clips,
  rate: window.ac.sampleRate,
  loop: window.sources.find((s) => s.loop).loopEnd,
  state: window.ac.state,
  seam: [0, 1].map((i) => {
    const data = window.sources.find((s) => s.loop).buffer.getChannelData(i)
    return Math.abs(data[0] - data[data.length - 1])
  }),
}))
console.log(check)
assert.equal(check.state, 'running')
assert.deepEqual(check.seam, [0, 0])
assert.ok(Math.abs(check.loop - 64 / 3) < 0.001)
await click('.music')
assert.equal(await p.locator('.music').getAttribute('aria-pressed'), 'false')
await click('.music')
await click('.strips button:nth-child(3)')
await wait(105)
const dip = await p.evaluate(() => window.duck.gain.value)
await wait(1150)
const recovery = await p.evaluate(() => window.duck.gain.value)
console.log({ dip, recovery })
assert.ok(dip < 0.65 && recovery > 0.98)
await p.screenshot({ path: 'review/v4/music-projects.png' })
await click('.coverPrint button')
await wait(500)
await click('.coverPrint button')
await wait(400)
await p.keyboard.press('Escape')
const played = await p.evaluate(() =>
  window.sources.filter((s) => window.clips.includes(s.buffer.duration)).map((s) => s.buffer.duration),
)
console.log('decoded clips played', played)
assert.ok(played.length > 6)
await p.evaluate(() => {
  Object.defineProperty(document, 'hidden', { configurable: true, value: true })
  document.dispatchEvent(new Event('visibilitychange'))
})
await p.waitForFunction(() => window.ac.state === 'suspended')
await p.evaluate(() => {
  delete document.hidden
  document.dispatchEvent(new Event('visibilitychange'))
})
await p.waitForFunction(() => window.ac.state === 'running')
await click('.sound')
await p.waitForFunction(() => window.ac.state === 'closed')
console.log('Visibility suspend/resume and mute passed. Errors', errors)
// A failed decode must leave synthesized interactions usable.
await p.route('**/assets/audio/*.mp3', (route) =>
  route.fulfill({ contentType: 'audio/mpeg', body: 'unavailable' }),
)
// A hash-only navigation can retain audio buffers from the successful case.
await p.goto(new URL('?decode=fallback', base).href)
await p.waitForFunction(() => window.__setCollageTime)
await p.evaluate(async () => Promise.all([...document.images].map((i) => i.decode())))
await click('.sound')
await p.waitForFunction(() => window.rejected === 8, undefined, { timeout: 5000 })
assert.equal(await p.evaluate(() => window.clips.length), 0)
await click('.strips button:first-child')
await wait(1210)
await p.evaluate(async () => Promise.all([...document.images].map((i) => i.decode())))
const before = await p.evaluate(() => window.sources.length)
await click('.bust')
assert.ok((await p.evaluate(() => window.sources.length)) > before)
console.log('All eight failed decodes fell back to synthesized interactions')
assert.equal(await p.evaluate(() => window.ac.state), 'running')
await click('.sound')
await b.close()
assert.deepEqual(errors, [])
