import { noise } from '../shared'
import { cue } from './cueSheet'

// Adapted from the MIT 06-collage exposure sheet. The cue is the impact,
// preceded by three airborne exposures and followed by one rebound.
function slap(el: HTMLElement, age: number) {
  const lift = age < 0 && age >= -3 ? -age / 3 : 0
  el.style.filter = lift
    ? `drop-shadow(${2 + 19 * lift}px ${3 + 29 * lift}px ${3 + 23 * lift}px #28130873)`
    : ''
  if (age < -3) return 'scale(0)'
  if (lift)
    return `translate(${-4 * lift}%,${-20 * lift}%) rotate(${-6 * lift}deg) scale(${1 + 0.38 * lift * lift + 0.05 * lift})`
  return ['translateY(1%) scale(1.02,.954)', 'scale(.994,1.018)'][age] ?? ''
}

// Anchor rotation at the engraved fingertip, 95% across and 12% down.
// Coordinates are relative to the translated artwork, even when the nav
// has moved below it and the entire sheet is being scrolled.
function pointHand(
  stage: HTMLElement,
  hand: HTMLElement,
  target: HTMLElement,
  step: number,
  still: boolean,
) {
  const origin = stage.getBoundingClientRect()
  const strip = target.getBoundingClientRect()
  const number = target.querySelector('b')!.getBoundingClientRect()
  const stacked = strip.top > origin.top + origin.height * 0.85
  const nominal = stage.parentElement!.clientWidth * (stacked ? 0.197 : 0.111)
  const width = Math.min(nominal, (number.left - 9) / 1.25)
  const beat = still ? -1 : step % 16
  const tap = beat === 2 || beat === 6
  const reach = still ? 0 : ([0.16, 0.08, 0, 0.05, 0.06, 0.04, 0][beat] ?? 0.06)
  const edge = Math.min(number.left - width * 0.15, strip.left + width * 0.13)
  const tipX = Math.max(width * 1.14 + 3, edge - width * reach)
  const tipY = number.top + number.height * 0.5
  const menu = target.parentElement!.getBoundingClientRect()
  const lean = ((tipY - menu.top) / menu.height - 0.5) * 26
  const angle = 12 + lean + (tap ? -3 : 0)
  hand.style.width = width + 'px'
  hand.style.transform = `translate(${tipX - origin.left}px,${tipY - origin.top}px) translate(-95%,-12%) rotate(${angle}deg) scale(${tap ? 1.04 : 1})`
}

// The camera runs at 12 fps. Objects placed on twos hold a pose for two frames.
export function pose(
  stage: HTMLElement,
  frame: number,
  opening: number,
  aim: number,
  still: boolean,
  step: number,
) {
  const f = still ? 0 : frame
  const hold = Math.floor(f / 2)
  const piece = (name: string) => stage.querySelector<HTMLElement>('.' + name)!
  function jitter(seed: number, fast = false) {
    if (still) return ''
    const n = (fast ? f : hold) + seed * 314
    return `translate(${noise(n) * 2}px,${noise(n + 94) * 2}px) rotate(${noise(n + 29) * 0.6}deg)`
  }
  const swing = (phase: number, amount: number) =>
    `rotate(${still ? 0 : Math.sin(f * 0.38 + phase) * amount}deg)`
  function drop(name: string, hit: number, extra = '') {
    const el = piece(name)
    el.style.transform = slap(el, frame - hit) + extra
  }
  drop('press', cue.paper)
  drop('nameplate', cue.title)
  drop('coin', cue.coin, jitter(1))
  drop('rays', cue.rays)

  const pop = f - cue.flip
  const rattle = [-4, 1, -8][f - cue.rattle] ?? 0
  const gasp = [1, 1, 0.5][pop] ?? 0
  const talk = gasp || ([0.5, 1, 0.5, 0, 0.5, 1, 0.5][f - cue.snip + 1] ?? 0)
  const bounce = [2.5, -1.7, 0.8][pop] ?? 0
  drop(
    'portrait',
    cue.portrait,
    jitter(2, talk > 0) + `translateY(${bounce * 1.1 - talk}%) rotate(${bounce - talk}deg)`,
  )
  piece('jaw').style.transform = `translateY(${talk * 1.5}%) rotate(${talk * 2.1}deg)`
  piece('mouth').style.transform = `scaleY(${talk * 1.3})`
  piece('lid').style.transform =
    `rotate(${42 * (1 - opening) + rattle + (opening === 1 && !still ? noise(hold) * 1.1 : 0)}deg)`

  function burst(name: string, delay: number, id: number, extra = '') {
    const age = frame - delay
    const el = piece(name)
    if (age < 0 || opening <= 0) {
      el.style.transform = 'scale(0)'
      el.style.filter = ''
      return
    }
    // Position and size separate at the apex so overshoot isn't clamped by the lid.
    const travel = Math.min(1, opening, [0.1, 0.36, 0.68, 0.91][age] ?? 1)
    const size = Math.min(1, opening) * ([0.33, 0.56, 0.83, 1, 1.11, 0.97][age] ?? 1)
    const lift = 1 - travel
    const dx = lift ? (stage.clientWidth * 0.39 - el.offsetLeft - el.offsetWidth * 0.5) * lift : 0
    const dy = lift
      ? (stage.clientHeight * 0.59 -
          el.offsetTop -
          el.offsetHeight * 0.5 -
          stage.clientHeight * 0.27 * travel) *
        lift
      : 0
    el.style.filter = lift ? `drop-shadow(4px ${5 + lift * 17}px ${4 + lift * 11}px #32180877)` : ''
    el.style.transform =
      `translate(${dx}px,${dy}px) scale(${size}) rotate(${lift * (id % 2 ? 27 : -25)}deg)` +
      jitter(id, id === 4 || id === 5 || id === 9) +
      extra
  }
  burst('space', cue.space, 3)
  burst('spaceTape', cue.space + 3, 3)
  burst('chain', cue.chain, 4, swing(2, 3.1))
  burst('key', cue.key, 5, swing(0, 6))
  burst('ribbon', cue.ribbon, 6, `skewX(${[0, 1.5, -1, 0][hold % 4]}deg)`)
  burst('globe', cue.globe, 7, swing(2, 1))
  const teeth = Math.floor(hold / 4) * 12 + [0, -2, 14, 12][hold % 4]
  burst('dial', cue.dial, 8, `rotate(${teeth + (f >= cue.tick ? 18 : 0)}deg)`)
  burst('eth', cue.eth, 9, swing(1, 3.5))
  const hand = piece('hand')
  const target = stage.parentElement!.querySelectorAll<HTMLElement>('.strips button')[aim]
  if (target) {
    hand.style.filter = ''
    pointHand(stage, hand, target, step, still)
  } else {
    hand.style.width = ''
    const tap = !still && [2, 6].includes((f - cue.hand) % 16)
    burst('hand', cue.hand, 10, `rotate(${tap ? 6 : 11}deg) translateX(${tap ? 15 : 0}em)`)
  }
  const feature = aim < 0 && opening > 0 && frame < cue.peel + 4
  const plan = piece('feature')
  plan.style.transform = !feature
    ? 'scale(0)'
    : frame < cue.peel
      ? slap(plan, frame - cue.feature) + jitter(21)
      : `translate(-${(frame - cue.peel + 1) ** 2 * 10}%, -10%) rotate(-16deg)`
}
export function hinge(age: number) {
  return age < 0 ? 0 : ([0.62, 1.28, 0.91, 1.07, 0.985][age] ?? 1)
}
