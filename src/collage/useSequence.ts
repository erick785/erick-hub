import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cue, duration, fps, hits } from './cueSheet'
import { hinge, pose } from './motion'
import { sound } from './audio'

export const reduced = matchMedia('(prefers-reduced-motion: reduce)')
declare global {
  interface Window {
    __setCollageTime?: (t: number) => void
    __triggerTearPreview?: (sectionId: string, progress: number) => void
  }
}
type Mode = 'once' | 'loop' | 'scroll' | 'pause'
export function useSequence() {
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef(reduced.matches ? cue.hold : 0)
  const [mode, play] = useState<Mode>(reduced.matches ? 'pause' : 'once')
  const [aim, point] = useState(-1)
  const [lid, flip] = useState({ open: true, start: -1 })
  const [manual, setManual] = useState(false)

  useLayoutEffect(() => {
    let raf = 0
    let last = -1,
      previousStep = -1,
      previousReach = -1
    const start = performance.now()
    const base = frame.current
    function draw(now: number) {
      const elapsed = Math.floor(((now - start) * fps) / 1000)
      let n = base
      if (mode === 'loop') n = (base + elapsed) % duration
      if (mode === 'once') n = base + elapsed
      if (mode === 'scroll')
        n = Math.floor(
          (duration * scrollY) / Math.max(1, document.documentElement.scrollHeight - innerHeight),
        )
      const step = lid.start < 0 || reduced.matches ? 6 : Math.floor(((now - lid.start) * fps) / 1000)
      const reach = aim < 0 || reduced.matches ? 0 : elapsed
      if (n !== last || reach !== previousReach || (step !== previousStep && previousStep < 5)) {
        previousReach = reach
        previousStep = step
        const exposure = n >= cue.gap && n < cue.flip ? cue.gap : n
        const open = lid.start < 0 ? hinge(n - cue.flip) : lid.open ? hinge(step) : 1 - hinge(step)
        pose(stage.current!, exposure, open, aim, reduced.matches && !manual, reach)
        if (last !== -1 && last !== n && mode !== 'pause' && mode !== 'scroll') {
          for (const [beat, hit] of hits) {
            if (n < last ? beat <= n : last < beat && beat <= n) sound(hit)
          }
        }
        last = frame.current = n
      }
      if (mode !== 'pause' || step < 5 || (aim >= 0 && !reduced.matches))
        raf = requestAnimationFrame(draw)
    }
    draw(start)
    const refresh = () => {
      last = -1
      cancelAnimationFrame(raf)
      draw(performance.now())
    }
    const observer = new ResizeObserver(refresh)
    observer.observe(stage.current!)
    observer.observe(stage.current!.parentElement!.querySelector('.strips')!)
    window.addEventListener('resize', refresh)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', refresh)
    }
  }, [mode, lid, aim, manual])
  function select(next: Mode, at?: number) {
    if (at !== undefined) frame.current = at
    setManual(false)
    if (next !== 'pause') flip({ open: true, start: -1 })
    play(next)
  }
  useEffect(() => {
    window.__setCollageTime = (t) => {
      select('pause', Math.floor(Math.max(0, Math.min(10, t)) * fps))
      setManual(true)
      flip({ open: true, start: -1 })
      point(-1)
    }
    const change = () => select(reduced.matches ? 'pause' : 'once', cue.hold)
    reduced.addEventListener('change', change)
    return () => {
      delete window.__setCollageTime
      reduced.removeEventListener('change', change)
    }
  }, [])
  function toggle() {
    sound('pop')
    if (frame.current < cue.hand + 6 || (frame.current < cue.hold && frame.current >= cue.feature))
      frame.current = cue.hold
    if (mode !== 'pause') play(reduced.matches ? 'pause' : 'once')
    flip({ open: !lid.open, start: performance.now() })
  }
  return { stage, mode, point, select, toggle, aim, open: lid.open }
}
