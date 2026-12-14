import { noise } from '../shared'

type Sound = 'stamp' | 'snip' | 'tick' | 'pop' | 'paper' | 'tear'
let ctx: AudioContext | undefined
let enabled = false
let dust: AudioBuffer
export function toggleAudio() {
  if (!ctx) {
    ctx = new AudioContext()
    dust = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const samples = dust.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = noise(i)
    // A continuous, very quiet vinyl bed. Muting destroys the graph.
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = noise(i) * 0.002 + (noise(3 * i) > 0.999 ? 0.04 : 0)
    const loop = ctx.createBufferSource()
    loop.buffer = buffer
    loop.loop = true
    loop.connect(ctx.destination)
    loop.start()
  }
  enabled = !enabled
  if (enabled) {
    void ctx.resume()
    sound('stamp')
  } else {
    // Discard tails, otherwise resuming the graph can replay half a tear.
    void ctx.close()
    ctx = undefined
  }
  return enabled
}
export function sound(id: Sound) {
  if (!ctx || !enabled) return
  const c = ctx
  const now = c.currentTime
  function tone(hz: number, end: number, seconds: number, level: number) {
    const source = c.createOscillator()
    const gain = c.createGain()
    source.frequency.setValueAtTime(hz, now).exponentialRampToValueAtTime(end, now + seconds)
    gain.gain.setValueAtTime(level, now).exponentialRampToValueAtTime(0.0001, now + seconds)
    source.connect(gain).connect(c.destination)
    source.start(now)
    source.stop(now + seconds)
  }
  function burst(offset: number, length: number, hz: number, level: number) {
    const start = now + offset
    const source = c.createBufferSource()
    source.buffer = dust
    const filter = c.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(hz, start).exponentialRampToValueAtTime(hz * 0.54, start + length)
    const gain = c.createGain()
    gain.gain.setValueAtTime(level, start).exponentialRampToValueAtTime(0.0001, start + length)
    const pan = c.createStereoPanner()
    pan.pan.value = id === 'tear' ? 0.65 - offset * 2.4 : noise(offset * 100) * 0.12
    source.connect(filter).connect(gain).connect(pan).connect(c.destination)
    source.start(start, offset, length)
  }
  if (id === 'pop') tone(280, 1050, 0.15, 0.09)
  if (id === 'stamp') {
    tone(160, 45, 0.18, 0.23)
    burst(0, 0.16, 1760, 0.36)
  }
  if (id === 'tick') burst(0, 0.06, 3200, 0.24)
  if (id === 'snip') {
    burst(0, 0.12, 4950, 0.18)
    burst(0.083, 0.09, 2600, 0.26)
  }
  if (id === 'paper' || id === 'tear') {
    const count = id === 'tear' ? 21 : 7
    for (let i = 0; i < count; i++) {
      const accent = i % 3 === 0 ? 0.07 : 0
      burst(i * 0.026, 0.115, 2480 + noise(i) * 1150, 0.13 + noise(i + 51) * 0.06 + accent)
    }
    if (id === 'tear') burst(0.51, 0.22, 710, 0.32)
  }
}
