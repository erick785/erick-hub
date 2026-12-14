import { Genesis, useTripleClick } from './Imprints'
import { coverLine } from './profile'
import { flushSync } from 'react-dom'
import { useSequence } from './collage/useSequence'
import { sound } from './collage/audio'
import { Cut, pic, sections, useCopy, useTitles, type Navigate } from './shared'

export function Cover({ go, celebrate }: { go: Navigate; celebrate: () => void }) {
  const t = useCopy()
  const countIssue = useTripleClick(celebrate)
  const titles = useTitles()
  const { stage, mode, point, select, toggle, open, aim } = useSequence()
  return (
    <div className={mode === 'scroll' ? 'scrub' : ''}>
      <section className="cover">
        <div className="stage">
          <div className="art" data-pointing={aim >= 0} ref={stage}>
            <div className="press">
              <div className="cut" />
              <div className="cut" />
              <div className="cut" />
              <Genesis />
              <i className="tape" />
              <i className="tape" />
            </div>
            <div className="rays">
              <i />
              <i />
              <i />
            </div>
            <Cut id="btc-emblem" kind="coin" />
            <Cut id="space-wedge" kind="space" />
            <i className="tape spaceTape" />
            <Cut id="chain-ledger" kind="chain" />
            <Cut id="ticker-tape" kind="ribbon" />
            <Cut id="skeleton-key" kind="key" />
            <Cut id="cipher-dial" kind="dial" />
            <Cut id="earth-globe" kind="globe" />
            <Cut id="eth-emblem" kind="eth" />
            <Cut id="manicule-hand" kind="hand" />
            <div className="portrait">
              <img className="face" src={pic('portrait-open')} alt="" />
              <i className="mouth" />
              <img className="jaw" src={pic('portrait-open')} alt="" />
              <button
                className="lid"
                onClick={toggle}
                aria-expanded={open}
                aria-label={t('开合头盖', 'Toggle lid')}
              >
                <Cut id="portrait-lid" />
              </button>
            </div>
            <div className="nameplate">
              <h1 className="paper">
                <span>ERICK YAN</span>
              </h1>
              <i className="tape" />
              <button className="stamp issue" onClick={countIssue}>
                N°785
              </button>
              <p className="paper">{t('区块链工程师', 'WEB3 ENGINEER')} · GO / RUST / SOLIDITY</p>
            </div>
          </div>
          <nav className="strips" aria-label={t('目录', 'Contents')}>
            {sections.map((page, i) => (
              <button
                key={page}
                data-selected={aim === i}
                onPointerEnter={() => {
                  point(i)
                  sound('tap')
                }}
                onPointerDown={() => point(i)}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') point(-1)
                }}
                onPointerCancel={() => point(-1)}
                onFocus={() => point(i)}
                onBlur={() => point(-1)}
                onClick={() => {
                  // Commit the pointed pose before the outgoing page is frozen, even on a quick tap.
                  flushSync(() => point(i))
                  go(page)
                }}
              >
                <span className="paper">
                  <b>0{i + 1}</b>
                  {titles[i]}
                </span>
                <i className="tape" />
              </button>
            ))}
          </nav>
          <div className="caption paper">
            <span>{t(...coverLine)}</span>
          </div>
          <small className="nonce">NONCE 2083236893 · 0x785</small>
          <div className="controls">
            <button
              onClick={() => select(mode === 'pause' ? 'once' : 'pause')}
              title={t('播放或暂停', 'Play or pause')}
            >
              {mode === 'pause' ? '▶' : 'Ⅱ'}
            </button>
            <button onClick={() => select('once', 0)} title={t('重播', 'Replay')}>
              ↺
            </button>
            <button
              aria-pressed={mode === 'loop'}
              onClick={() => select(mode === 'loop' ? 'once' : 'loop', 0)}
            >
              {t('循环', 'LOOP')}
            </button>
            <button
              aria-pressed={mode === 'scroll'}
              onClick={() => select(mode === 'scroll' ? 'once' : 'scroll', 0)}
            >
              {t('滚动', 'SCROLL')}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
