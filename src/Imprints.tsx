import { useEffect, useRef, useState } from 'react'
import { sound } from './collage/audio'
import { useCopy } from './shared'

export function Genesis() {
  return (
    <div className="genesis paper" lang="en">
      <span>
        <b>The Times</b> 03/Jan/2009 — Chancellor on brink of second bailout for banks
      </span>
    </div>
  )
}

// Keep the tooth count independent of the size of the stamped impression.
const teeth = Array.from({ length: 144 }, (_, i) => {
  const angle = (i * Math.PI) / 72
  const r = i % 2 ? 94 : 98
  return [(100 + r * Math.cos(angle)).toFixed(2), (100 + r * Math.sin(angle)).toFixed(2)].join(',')
}).join(' ')

function Slice() {
  return (
    <g stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M1 7Q15 -3 30 7L15 30Z" />
      <path
        d="M3 10Q15 1 28 10M7 8l2 -3m3 2 2 -4m3 4 2 -4m3 5 2 -3M10 15l4 8"
        fill="none"
        strokeWidth="1.3"
      />
      <g fill="var(--red)" stroke="none">
        <circle cx="13" cy="11" r="2.5" />
        <circle cx="21" cy="12" r="2" />
        <circle cx="16" cy="18" r="2.6" />
      </g>
    </g>
  )
}

export function Postmark({ toggle }: { toggle: () => void }) {
  const t = useCopy()
  return (
    <button className="postmark" onClick={toggle} aria-label={t('切换到英语', 'Switch to Chinese')}>
      <svg
        key={t('en', 'zh')}
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <defs>
          <path id="upper" d="M17 100a83 83 0 0 1 166 0" />
          <path id="lower" d="M5 100a95 95 0 0 0 190 0" />
        </defs>
        <g strokeWidth="2.7">
          <polygon points={teeth} />
          <circle cx="100" cy="100" r="91" />
          <circle cx="100" cy="100" r="69" />
          <circle cx="100" cy="100" r="64" strokeDasharray="0.2 5.38" strokeLinecap="round" />
        </g>
        <g
          fill="currentColor"
          stroke="none"
          fontFamily="Georgia,serif"
          fontWeight="bold"
          fontSize="12"
          textAnchor="middle"
        >
          <text dy="8">
            <textPath href="#upper" startOffset="50%" textLength="226">
              ★ BITCOIN PIZZA DAY · MAY 22, 2010 ★
            </textPath>
          </text>
          <text dy="-10">
            <textPath href="#lower" startOffset="50%" textLength="204">
              10,000 BTC · BLOCK #57043
            </textPath>
          </text>
        </g>
        <g strokeWidth="2.6">
          <path d="M6 100h39m110 0h39M32 74h136M32 126h136" />
          <path
            strokeWidth="1.3"
            d="M39 70h122M39 130h122M55 61h23m44 0h23M68 55h12m40 0h12M68 143h64m-54 6h44"
          />
        </g>
        <g transform="translate(84 39) scale(1 .94)">
          <Slice />
        </g>
        <g fill="var(--red)" stroke="none">
          <path d="M19 93l7 7-7 7-7-7zm162 0 7 7-7 7-7-7zM100 134l4 9 10 1-8 6 2 10-8-5-8 5 2-10-8-6 10-1Z" />
        </g>
        <text
          className="language"
          x="100"
          y={t('120', '115')}
          lang={t('en', 'zh-CN')}
          fill="currentColor"
          stroke="none"
          textAnchor="middle"
        >
          {t('EN', '中文')}
        </text>
      </svg>
      <svg
        className="waves"
        viewBox="0 0 84 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        aria-hidden="true"
      >
        {[9, 24, 39, 54, 69].map((y) => (
          <path key={y} d={`M1 ${y}q20 -12 41 0t41 0`} />
        ))}
      </svg>
    </button>
  )
}

export function useTripleClick(onTriple: () => void) {
  const clicks = useRef<number[]>([])
  return () => {
    const now = performance.now()
    clicks.current = clicks.current.filter((at) => now - at <= 1200)
    clicks.current.push(now)
    if (clicks.current.length === 3) {
      clicks.current = []
      onTriple()
    }
  }
}

export function PizzaDay({ edition }: { edition: number }) {
  const [active, show] = useState(false)
  useEffect(() => {
    if (!edition) return
    show(true)
    sound('crumple')
    const impact = setTimeout(() => sound('stamp'), 250)
    const end = setTimeout(() => show(false), 2200)
    return () => {
      clearTimeout(impact)
      clearTimeout(end)
    }
  }, [edition])
  if (!active) return null
  return (
    <div key={edition} className="pizzaDay" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <svg
          key={i}
          viewBox="-5 -5 42 42"
          style={{ left: 3 + i * 10 + '%', animationDelay: ((i * 5) % 8) / 12 + 's' }}
        >
          {i % 2 ? (
            <g transform="rotate(-17 16 16)">
              <circle cx="16" cy="16" r="17" stroke="#fff5de" strokeWidth="4" fill="var(--red)" />
              <path
                fill="none"
                stroke="#fff5de"
                strokeWidth="3"
                d="M8 8h10a4 4 0 0 1 0 8H11h9a4 4 0 0 1 0 8H8M12 4v24m5-24v4m0 16v4"
              />
            </g>
          ) : (
            <g fill="#f9d38c">
              <path d="M-3 6Q15 -7 34 6L15 36Z" fill="#fff5de" />
              <Slice />
            </g>
          )}
        </svg>
      ))}
      <strong className="stamp">10,000 BTC WELL SPENT</strong>
    </div>
  )
}
