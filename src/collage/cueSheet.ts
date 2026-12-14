// All offsets are frames on a single 12 fps exposure sheet.
export const fps = 12
export const duration = 10 * fps
export const cue = {
  paper: 0,
  title: 1,
  coin: 2,
  portrait: 3,
  rays: 4,
  flip: 8,
  space: 10,
  ribbon: 11,
  chain: 12,
  key: 13,
  dial: 14,
  globe: 15,
  hand: 16,
  secondHand: 17,
  tick: 40,
  snip: 62,
  feature: 72,
  peel: 94,
  hold: 108,
}
export const hits = new Map([
  [cue.title, 'stamp'],
  [cue.rays, 'stamp'],
  [cue.flip, 'pop'],
  [cue.ribbon, 'paper'],
  [cue.secondHand, 'stamp'],
  [cue.tick, 'tick'],
  [cue.snip, 'snip'],
  [cue.feature, 'stamp'],
  [cue.peel, 'paper'],
] as const)
