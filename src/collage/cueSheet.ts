// Each exposure is 1/12 s. At 90 BPM a beat is eight frames.
export const fps = 12
export const duration = 10 * fps
export const cue = {
  paper: 2,
  title: 3,
  coin: 4,
  portrait: 5,
  rays: 6,
  rattle: 8,
  gap: 11,
  flip: 13,
  space: 13,
  ribbon: 13,
  chain: 14,
  eth: 14,
  key: 14,
  dial: 15,
  globe: 15,
  hand: 15,
  tick: 40,
  snip: 62,
  hold: 108,
}
export const hits = new Map([
  [cue.title, 'stamp'],
  [cue.coin, 'paper'],
  [cue.portrait, 'stamp'],
  [cue.rattle, 'tick'],
  [cue.rattle + 2, 'tick'],
  [cue.flip, 'pop'],
  [cue.chain, 'paper'],
  [cue.hand, 'stamp'],
  [cue.tick, 'tick'],
  [cue.snip, 'snip'],
] as const)
