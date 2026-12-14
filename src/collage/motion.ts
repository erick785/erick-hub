import { noise } from '../shared'
import { cue } from './cueSheet'

function slap(frame: number, delay: number) {
  const age = frame - delay
  if (age < 0) return 'scale(0)'
  return (
    ['translate(-2%, -6%) rotate(-4deg) scale(1.12)', 'scale(.97)', 'rotate(1deg) scale(1.01)'][age] ??
    ''
  )
}

// The camera runs at 12 fps. Objects placed on twos hold a pose for two frames.
export function pose(
  stage: HTMLElement,
  frame: number,
  opening: number,
  aim: number,
  still: boolean,
  reach: number,
) {
  const f = still ? 0 : frame
  const hold = Math.floor(f / 2)
  function set(name: string, value: string) {
    stage.querySelector<HTMLElement>('.' + name)!.style.transform = value
  }
  function jitter(seed: number, fast = false) {
    if (still) return ''
    const n = (fast ? f : hold) + seed * 314
    return `translate(${noise(n) * 1.9}px,${noise(n + 94) * 1.8}px) rotate(${noise(n + 29) * 0.58}deg)`
  }
  const swing = (phase: number, amount: number) =>
    `rotate(${still ? 0 : Math.sin(f * 0.38 + phase) * amount}deg)`
  set('press', slap(frame, cue.paper))
  set('nameplate', slap(frame, cue.title))
  set('coin', slap(frame, cue.coin) + jitter(1))
  set('portrait', slap(frame, cue.portrait) + jitter(2))
  set('rays', slap(frame, cue.rays))
  const talk = [0, 2, 4, 2, 0, 3, 0][f - cue.snip + 1] ?? 0
  set('jaw', `translateY(${talk * 0.24}%) rotate(${talk * 0.45}deg)`)
  set('mouth', `scaleY(${talk * 0.25})`)
  set('lid', `rotate(${42 * (1 - opening)}deg)`)
  function burst(name: string, delay: number, id: number, extra = '') {
    const age = frame - delay
    const scale = Math.max(0, Math.min(opening, age < 0 ? 0 : ([0.23, 0.71, 1.09, 0.97][age] ?? 1)))
    const el = stage.querySelector<HTMLElement>('.' + name)!
    const fromHead = 1 - scale
    const dx =
      fromHead === 0 ? 0 : (stage.clientWidth * 0.39 - el.offsetLeft - el.offsetWidth * 0.5) * fromHead
    const dy =
      fromHead === 0 ? 0 : (stage.clientHeight * 0.59 - el.offsetTop - el.offsetHeight * 0.5) * fromHead
    el.style.transform =
      `translate(${dx}px,${dy}px) scale(${scale}) rotate(${fromHead * 18}deg)` +
      jitter(id, id === 4 || id === 5) +
      extra
  }
  burst('space', cue.space, 3)
  burst('spaceTape', cue.space + 3, 3)
  burst('chain', cue.chain, 4, swing(2, 2.2))
  burst('key', cue.key, 5, swing(0, 4))
  burst('ribbon', cue.ribbon, 6, `skewX(${[0, 1.5, -1, 0][hold % 4]}deg)`)
  burst('globe', cue.globe, 7, swing(2, 1))
  burst('dial', cue.dial, 8, `rotate(${hold * 3 + (f >= cue.tick ? 18 : 0)}deg)`)
  const tap = [0, 0, 0, 3, 0, -2][hold % 6]
  // The printed finger already points slightly upwards relative to its wrist.
  const track = (second: boolean) => {
    if (aim < 0) return ''
    const angle = (second ? [4, -5, 21, 39] : [21, 20, 10, 13])[aim] * reach
    const distance = (second ? [0, 50, 102, 176] : [10, 0, 0, 0])[aim] * reach
    return `rotate(${angle}deg) translateX(${distance}em)`
  }
  burst('first', cue.hand, 9, track(false) + `rotate(${tap}deg)`)
  burst('second', cue.secondHand, 10, track(true) + `rotate(${-tap}deg)`)
  const feature = aim < 0 && opening > 0 && frame >= cue.feature && frame < cue.peel + 4
  set(
    'feature',
    !feature
      ? 'scale(0)'
      : frame < cue.peel
        ? slap(frame, cue.feature) + jitter(21)
        : `translate(-${(frame - cue.peel + 1) ** 2 * 10}%, -10%) rotate(-16deg)`,
  )
}

export function hinge(age: number) {
  return age < 0 ? 0 : ([-0.06, 0.24, 0.8, 1.14, 0.95][age] ?? 1)
}
