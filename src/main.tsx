import { PizzaDay, Postmark, useTripleClick } from './Imprints'
import { coverLine } from './profile'
import { createRoot } from 'react-dom/client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { English, paper, pages, useCopy, type Page } from './shared'
import { Cover } from './Cover'
import { Spread } from './Spreads'
import { reduced } from './collage/useSequence'
import { tear } from './collage/tear'
import { sound, toggleAudio, setMusic } from './collage/audio'
import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import './style.css'

function Stamps({ toggle }: { toggle: () => void }) {
  const t = useCopy()
  const [on, setOn] = useState(false)
  const [music, setBgm] = useState(true)
  return (
    <div className="stamps">
      <Postmark toggle={toggle} />
      <div className="mix">
        <small className="record" lang="en">
          BLOCK #0 RECORDS · 90 BPM
        </small>
        <button
          className="stamp sound"
          aria-pressed={on}
          onClick={() => {
            setBgm(true)
            setOn(toggleAudio())
          }}
        >
          {on ? t('音效 开', 'SOUND ON') : t('音效 关', 'SOUND OFF')}
        </button>
        {on && (
          <button
            aria-pressed={music}
            className="stamp music"
            onClick={() => {
              setBgm(!music)
              setMusic(!music)
              sound('tick')
            }}
          >
            ♪ {t('音乐', 'BGM')}
          </button>
        )}
      </div>
    </div>
  )
}
function route(id = location.hash.slice(1) || location.pathname.replace(/^\/|\/$/g, '')) {
  return pages.find((p, i) => p === id || i === Number(id)) ?? 'home'
}
function App() {
  const [en, set] = useState(() => {
    try {
      return localStorage.getItem('language') === 'en'
    } catch {
      return false
    }
  })
  const [edition, print] = useState(0)
  const celebrate = () => print((v) => v + 1)
  const countMark = useTripleClick(celebrate)
  const [page, show] = useState(route())
  const current = useRef<HTMLDivElement>(null)
  const transition = useRef<ReturnType<typeof tear> | null>(null)
  useLayoutEffect(() => {
    document.documentElement.lang = en ? 'en' : 'zh-CN'
    document.title = en ? 'Erick Yan · 10 Years On-Chain' : 'Erick Yan · 十载链上剪报'
    document
      .querySelector('meta[name=description]')!
      .setAttribute('content', 'Erick Yan · ' + coverLine[en ? 1 : 0])
    try {
      localStorage.setItem('language', en ? 'en' : 'zh')
    } catch {
      /* Storage may be disabled. */
    }
  }, [en])
  function go(next: Page, preview?: number, push = true) {
    if (preview !== undefined && page === next && transition.current) {
      transition.current.draw(preview)
      return
    }
    transition.current?.remove()
    transition.current = null
    if (page === next) return
    if (!reduced.matches || preview !== undefined) transition.current = tear(current.current!, preview)
    if (push) history.pushState(null, '', '#' + next)
    show(next)
    window.scrollTo(0, 0)
  }
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const back = () => go(route(), undefined, false)
    window.__triggerTearPreview = (id, p) => go(route(id), Math.max(0, Math.min(1, p)), false)
    addEventListener('popstate', back)
    return () => {
      delete window.__triggerTearPreview
      removeEventListener('popstate', back)
    }
  })
  return (
    <English.Provider value={en}>
      <div className="leaf" ref={current}>
        {page === 'home' ? <Cover go={go} celebrate={celebrate} /> : <Spread page={page} go={go} />}
        <Stamps
          toggle={() => {
            countMark()
            sound('stamp')
            set(!en)
          }}
        />
      </div>
      <PizzaDay edition={edition} />
      <div className="print" />
    </English.Provider>
  )
}
for (let i = 0; i < 3; i++) document.documentElement.style.setProperty('--edge' + i, paper(100 * i))
createRoot(document.getElementById('root')!).render(<App />)
