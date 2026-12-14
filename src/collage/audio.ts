import { noise } from '../shared'

type Sound = 'crumple' | 'stamp' | 'snip' | 'tick' | 'tap' | 'pop' | 'paper' | 'tear' | 'slap'
const music = 'bgm-lofi-90bpm'
const samples = [music, 'slap-1', 'slap-2', 'slap-3', 'tear-pinch', 'tear-rip', 'snip', 'crumple']
const buffers = new Map<string, AudioBuffer>()
let ctx: AudioContext | undefined
let dust: AudioBuffer
let last = 0
let playMusic = true
let player: AudioBufferSourceNode | undefined
let level: GainNode
let duck: GainNode

async function load(c: AudioContext, name: string) {
  try {
    if (!buffers.has(name)) {
      const file = await fetch('./assets/audio/' + name + '.mp3')
      if (!file.ok) return
      const buffer = await c.decodeAudioData(await file.arrayBuffer())
      // MP3 ringing can reintroduce a small step at the seam. Pin the
      // outer millisecond of both channels to the same zero endpoints.
      if (name === music) {
        const fade = Math.round(buffer.sampleRate / 1000)
        for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
          const x = buffer.getChannelData(ch)
          for (let i = 0; i < fade; i++) {
            const weight = 0.5 - 0.5 * Math.cos((Math.PI * i) / fade)
            x[i] *= weight
            x[x.length - 1 - i] *= weight
          }
        }
      }
      buffers.set(name, buffer)
    }
    if (c !== ctx || name !== music) return
    player = c.createBufferSource()
    player.buffer = buffers.get(music)!
    player.loop = true
    player.loopEnd = Math.min(player.buffer.duration, (32 * 60) / 90)
    level = c.createGain()
    duck = c.createGain()
    level.gain.value = 0
    player.connect(duck).connect(level).connect(c.destination)
    player.start()
    setMusic(playMusic)
  } catch {
    // Synthesis remains available if the recording is missing or cannot decode.
  }
}

export function setMusic(on: boolean) {
  playMusic = on
  if (player && ctx) level.gain.setTargetAtTime(on ? 0.58 : 0, ctx.currentTime, 0.025)
}

function visibility() {
  if (!ctx) return
  const action = document.hidden ? ctx.suspend() : ctx.resume()
  void action.catch(() => {})
}

export function toggleAudio() {
  if (ctx) {
    document.removeEventListener('visibilitychange', visibility)
    void ctx.close()
    ctx = undefined
    player = undefined
    return false
  }
  if (!window.AudioContext) return false
  const c = new AudioContext()
  ctx = c
  playMusic = true
  dust = c.createBuffer(1, c.sampleRate, c.sampleRate)
  const data = dust.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = noise(i)
  document.addEventListener('visibilitychange', visibility)
  visibility()
  for (const name of samples) void load(c, name)
  sound('stamp')
  return true
}

function dip(c: AudioContext) {
  if (!player) return
  const now = c.currentTime
  const gain = duck.gain
  gain.cancelScheduledValues(now)
  gain.setValueAtTime(gain.value, now).linearRampToValueAtTime(0.52, now + 0.03)
  gain.setValueAtTime(0.52, now + 0.23).linearRampToValueAtTime(1, now + 0.54)
  const rate = player.playbackRate
  rate.cancelScheduledValues(now)
  rate
    .setValueAtTime(rate.value, now)
    .linearRampToValueAtTime(0.91, now + 0.065)
    .linearRampToValueAtTime(1, now + 0.17)
}

export function sound(id: Sound) {
  if (!ctx || document.hidden) return
  const c = ctx
  const now = c.currentTime
  function play(name: string, volume: number, from: number, to = from, delay = 0) {
    const buffer = buffers.get(name)
    if (!buffer) return false
    const source = c.createBufferSource()
    source.buffer = buffer
    const pan = c.createStereoPanner()
    pan.pan.setValueAtTime(from, now + delay).linearRampToValueAtTime(to, now + delay + buffer.duration)
    const gain = c.createGain()
    gain.gain.value = volume
    source.connect(gain).connect(pan).connect(c.destination)
    source.start(now + delay)
    return true
  }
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
  if (id === 'crumple') {
    if (!play('crumple', 0.5, -0.35, 0.35)) burst(0, 0.31, 1920, 0.25)
    play('snip', 0.3, 0.4, 0, 0.11)
  }
  if (id === 'pop') {
    tone(280, 1050, 0.15, 0.105)
    if (!play('crumple', 0.34, 0.12)) burst(0.01, 0.32, 1850, 0.2)
  }
  if (id === 'tap') {
    tone(748, 417, 0.09, 0.067)
    burst(0, 0.05, 2130, 0.14)
  }
  if (id === 'slap' || id === 'paper') {
    last = (last + 1 + (crypto.getRandomValues(new Uint8Array(1))[0] % 2)) % 3
    tone(125, 52, 0.135, 0.105)
    if (play('slap-' + (last + 1), id === 'slap' ? 0.52 : 0.36, (last - 1) * 0.36)) return
    burst(0, 0.18, 1600, 0.3)
  }
  if (id === 'tear') {
    dip(c)
    const pinch = play('tear-pinch', 0.54, 0.65, 0.44)
    const rip = play('tear-rip', 0.61, 0.5, -0.68, 0.137)
    if (pinch && rip) return
  }
  if (id === 'stamp') {
    play('slap-1', 0.27, 0.12)
    tone(160, 45, 0.18, 0.23)
    burst(0, 0.16, 1760, 0.36)
  }
  if (id === 'tick') burst(0, 0.06, 3200, 0.24)
  if (id === 'snip' && !play('snip', 0.38, 0.19)) {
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
