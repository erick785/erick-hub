import { noise, pic } from '../shared'
import { fps } from './cueSheet'
import { sound } from './audio'

// Freeze the actual outgoing edition, including its scroll offset and puppet pose.
// The live page behind the tear keeps accepting navigation while this prop peels off.
export function tear(page: HTMLElement, preview?: number) {
  const stage = document.createElement('div')
  stage.className = 'tear'
  stage.inert = true
  const sheet = page.cloneNode(true) as HTMLElement
  sheet.style.translate = '0 ' + -scrollY + 'px'
  const paper = document.createElement('div')
  paper.className = 'old'
  paper.append(sheet)
  const deck = document.createElement('div')
  deck.className = 'deck'
  const fibres = document.createElement('div')
  fibres.className = 'fibres'
  const curl = document.createElement('div')
  curl.className = 'curl'
  deck.append(fibres, paper, curl)
  stage.append(deck)
  const restingHand = sheet.querySelector<HTMLElement>('.art .hand')
  const grip = new Image()
  grip.src = pic('manicule-hand')
  grip.className = 'grip'
  grip.alt = ''
  stage.append(grip)
  const flecks = Array.from({ length: 3 }, () => {
    const piece = document.createElement('i')
    stage.append(piece)
    return piece
  })
  document.body.append(stage)
  const w = innerWidth,
    h = innerHeight
  const yCount = Math.ceil(h / 1.35)
  function draw(p: number) {
    // Catch the corner on the first two exposures, then yank it left.
    const catchCorner = Math.min(1, p / 0.15)
    const pull = Math.sin(p * Math.PI)
    const slope = 0.26 * pull + 0.21 * (1 - catchCorner) ** 2
    const center = w * (1 - p) + w * 0.045 * (1 - catchCorner)
    const width = Math.min(w * 0.16, 164) * (pull + 0.23 * (1 - catchCorner))
    const shake = p < 0.04 ? [5, -4] : p < 0.12 ? [-3, 2] : [0, 0]
    const lift = Math.min(w * 0.013, 14) * pull
    deck.style.filter = `drop-shadow(${4 + lift}px ${3 + lift * 0.7}px ${3 + lift * 0.8}px #220e00ad)`
    // Transfer the same hand from the selected menu strip to the curling rim.
    const pulling = p > 0 && p < 0.71
    if (restingHand) restingHand.style.visibility = p === 0 ? 'visible' : 'hidden'
    grip.hidden = !pulling
    grip.style.display = pulling ? 'block' : 'none'
    const gripY = h * (0.11 - 0.11 * p)
    const gripX = center + (gripY / h - 0.5) * slope * w - width * 0.13
    grip.style.transform = `translate(${gripX}px,${gripY}px) translate(-95%,-12%) rotate(${10 - 37 * p}deg) scale(${1 + p * 0.32},${p < 0.12 ? 0.94 : 1.04})`
    grip.style.filter = `drop-shadow(3px ${4 + lift}px ${3 + lift * 0.5}px #29110795)`
    const path: string[] = [],
      fold: string[] = [],
      paperEdge: string[] = []
    for (let i = 0; i <= yCount; i++) {
      const v = i / yCount
      const y = (v * h).toFixed(1) + 'px'
      const x = center + (v - 0.5) * slope * w
      const fuzz =
        Math.max(0.42, pull) *
        (noise(i) * 4 + noise(i >> 2) * 4 + noise(i >> 4) * 7 + Math.sin(v * 26) * 7)
      path.push((x + fuzz).toFixed(1) + 'px ' + y)
      paperEdge.push((x + fuzz - Math.max(0.44, pull) * (9 + noise(i + 11) * 5)).toFixed(1) + 'px ' + y)
      fold.push((x - width * (1.3 - v)).toFixed(1) + 'px ' + y)
    }
    fibres.style.clipPath = 'polygon(0 0,' + path.join(',') + ',0 100%)'
    paper.style.clipPath = 'polygon(0 0,' + paperEdge.join(',') + ',0 100%)'
    sheet.style.transform = `translate(${shake[0] - w * p * p * 0.23}px,${shake[1] - p * p * h * 0.085}px) rotate(${-p * 5}deg) scale(${1.016 + p * 0.14})`
    curl.style.clipPath = 'polygon(' + paperEdge.concat(fold.reverse()).join(',') + ')'
    const angle = 90 - (Math.atan((slope * w + width * 0.4) / h) * 180) / Math.PI
    const axis = w + slope * w + width * 0.4
    const start = 50 + ((center - w / 2) / axis) * 100
    const ridge = (width / axis) * 100
    curl.style.backgroundImage = `linear-gradient(${angle}deg, #563115b5 ${start - ridge * 1.19}%,#f1d5a5a0 ${start - ridge * 0.76}%,#fff8dfde ${start - ridge * 0.43}%,#d0a37990 ${start - ridge * 0.28}%,#734225bd ${start - 0.45}%, #ecdcc47a ${start}%),var(--kraft)`
    flecks.forEach((piece, i) => {
      piece.style.transform = `translate(${center + w * (0.085 * i + 0.055) * pull}px,${h * (i * 0.22 + p * p * 0.7)}px) rotate(${p * (300 + i * 210)}deg) scale(${pull})`
    })
  }
  let id = 0
  if (preview != null) draw(preview)
  else {
    sound('tear')
    const start = performance.now()
    let last = -1
    const tick = (now: number) => {
      const frame = Math.min(8, Math.floor((Math.max(0, now - start) * fps) / 1000))
      if (frame === 8) {
        stage.remove()
        return
      }
      if (frame !== last) draw([0, 0.05, 0.15, 0.31, 0.5, 0.71, 0.9, 0.986][frame])
      last = frame
      id = requestAnimationFrame(tick)
    }
    tick(start)
  }
  return {
    draw,
    remove() {
      cancelAnimationFrame(id)
      stage.remove()
    },
  }
}
