import { createRoot } from 'react-dom/client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { English, paper, pages, useCopy, type Page } from './shared'
import { Cover } from './Cover'
import { Spread } from './Spreads'
import { reduced } from './collage/useSequence'
import { tear } from './collage/tear'
import { sound, toggleAudio } from './collage/audio'
import '@fontsource/anton/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import './style.css'

function Stamps({ toggle }: { toggle: () => void }) {
  const t = useCopy()
  const [on, setOn] = useState(false)
  return (
    <div className="stamps">
      <button
        key={t('中', '英')}
        className="postmark"
        onClick={toggle}
        aria-label={t('切换到英语', 'Switch to Chinese')}
      >
        <span lang={t('en', 'zh-CN')}>{t('EN', '中文')}</span>
        <svg viewBox="0 0 100 55" aria-hidden="true">
          {[1, 11, 21, 31, 41].map((y) => (
            <path key={y} d={`M 0 ${y + 5} q 18 7 35 0 t 35 0 t 35 0`} />
          ))}
        </svg>
      </button>
      <button className="stamp sound" aria-pressed={on} onClick={() => setOn(toggleAudio())}>
        {on ? t('音效 开', 'SOUND ON') : t('音效 关', 'SOUND OFF')}
      </button>
    </div>
  )
}
function route(id = location.hash.slice(1)) {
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
  const [page, show] = useState(route())
  const current = useRef<HTMLDivElement>(null)
  const transition = useRef<ReturnType<typeof tear> | null>(null)
  useLayoutEffect(() => {
    document.documentElement.lang = en ? 'en' : 'zh-CN'
    document.title = en ? 'Erick Yan · 10 Years On-Chain' : 'Erick Yan · 十载链上剪报'
    document
      .querySelector('meta[name=description]')!
      .setAttribute(
        'content',
        en
          ? 'Erick Yan · A decade building blockchain infrastructure, bridges, perpetual order books and payments.'
          : 'Erick Yan · 十年区块链研发，跨链桥、永续订单簿与链上支付。',
      )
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
        {page === 'home' ? <Cover go={go} /> : <Spread page={page} go={go} />}
        <Stamps
          toggle={() => {
            sound('stamp')
            set(!en)
          }}
        />
      </div>
      <div className="print" />
    </English.Provider>
  )
}
for (let i = 0; i < 3; i++) document.documentElement.style.setProperty('--edge' + i, paper(100 * i))
createRoot(document.getElementById('root')!).render(<App />)
