import { Genesis } from './Imprints'
import { sound } from './collage/audio'
import { useEffect, useRef, useState } from 'react'
import { roles, skills, prints, tagline } from './profile'
import { Cut, sections, useCopy, useTitles, type Page, type Navigate } from './shared'
import './spreads.css'

function Backdrop() {
  return (
    <div aria-hidden="true" className="backdrop">
      <Cut id="news-scrap" />
      <i />
      <i />
      <i />
    </div>
  )
}

function About() {
  const t = useCopy()
  const [open, flip] = useState(false)
  const [picked, setPicked] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const active = hover ?? picked
  return (
    <div className="profile">
      <article className="bio">
        <div className="bioArt">
          <Backdrop />
          <Genesis />
          {['btc', 'eth', 'sol', 'atom', 'ton'].map((chain, i) => (
            <div key={chain} className={'token drop ' + chain + 'Token'} data-beat={(i % 3) + 1}>
              <Cut id={chain + '-emblem'} kind="lively" />
            </div>
          ))}
          <div className="hood drop" data-beat="2">
            <button
              className="bust"
              onClick={() => {
                sound('paper')
                flip(!open)
              }}
              aria-label={t('中本聪的纸条', 'Satoshi’s note')}
              aria-expanded={open}
            >
              <Cut id="satoshi-bust" />
            </button>
            {open && (
              <span className="message paper" lang="en">
                "Running bitcoin." — Jan 11, 2009 <b>· DON'T TRUST. VERIFY.</b>
              </span>
            )}
          </div>
        </div>
        <h2 className="paper drop" data-beat="2">
          {t('人物档案', 'PROFILE')}
          <i className="tape" />
        </h2>
        <strong className="stamp tenure drop" data-beat="3">
          {t('十年链上研发', '10Y ON-CHAIN')}
        </strong>
        <section className="column paper drop" data-beat="4">
          <h3>{t(...tagline)}</h3>
          <p>
            {t(
              '过去十年，我从公链内核写到跨链桥、交易与支付系统。工作之外，我用 AI 辅助创作，也把自己的解谜点子做成了小游戏。',
              'For ten years I’ve built blockchain software, from core protocols to bridges, exchanges and payments. Outside work, I use AI to create and turn puzzle ideas into games.',
            )}
          </p>
          <i className="tape" />
        </section>
      </article>
      <section className="skills">
        <h2 className="paper drop" data-beat="1">
          {t('技能剪报', 'TOOLKIT')}
        </h2>
        <Cut id="manicule-hand" kind="lively" />
        {skills.map(([name, list], i) => (
          <div key={i} className="slip drop" data-beat={i + 1} data-active={active === i}>
            <button
              className="paper"
              aria-pressed={picked === i}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => {
                sound('snip')
                setPicked(i)
                setHover(i)
              }}
            >
              <b>0{i + 1}</b>
              <span>
                {t(...name)}
                <small>{t(...list)}</small>
              </span>
              <i className="tape" />
              <i className="brad" />
            </button>
          </div>
        ))}
      </section>
    </div>
  )
}

function Viewer({
  file,
  title,
  close,
  terminal = false,
}: {
  file: string
  title: string
  close: () => void
  terminal?: boolean
}) {
  const [detail, setDetail] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLDialogElement>(null)
  const t = useCopy()
  useEffect(() => {
    ref.current?.showModal()
    sound('snip')
  }, [])
  useEffect(() => {
    const view = viewport.current
    if (!view) return
    // In detail view put the order book in reach without losing the chart.
    view.scrollLeft = detail ? view.scrollWidth * 0.68 - view.clientWidth / 2 : 0
    view.scrollTop = 0
  }, [detail])
  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close()
      }}
      aria-label={title}
      className={terminal ? 'terminalView' : undefined}
    >
      <header>
        {terminal && (
          <>
            <small>{t('模拟行情', 'SIMULATED DATA')}</small>
            <button aria-pressed={detail} onClick={() => setDetail(!detail)}>
              {detail ? t('全图', 'FIT') : t('看细节', 'ZOOM IN')}
            </button>
          </>
        )}
        <button onClick={() => ref.current?.close()}>{t('关闭', 'CLOSE')} ×</button>
      </header>
      <div className="viewPort" ref={viewport} data-detail={detail}>
        <img
          alt={title}
          src={file}
          onClick={() => {
            if (!detail) ref.current?.close()
          }}
        />
      </div>
    </dialog>
  )
}

function Archive({ terminal }: { terminal: boolean }) {
  const t = useCopy()
  const [zoom, show] = useState(false)
  const file = '/assets/clippings/' + (terminal ? 'svpchain-dex.webp' : 'aeon-pay.jpg')
  const title = terminal
    ? t('SVPChain 永续交易终端 · 模拟行情', 'SVPChain perpetual DEX · simulated market data')
    : 'AEON Pay'
  return (
    <>
      <button className="archive" aria-label={t('放大', 'Enlarge ') + title} onClick={() => show(true)}>
        <span>
          <img alt={title} src={file} />
          {terminal && (
            <small>
              <em>BTC-USD / 15m · </em>
              {t('模拟行情', 'SIMULATED DATA')}
            </small>
          )}
        </span>
        <i className="tape" />
        <i className="tape" />
        {terminal && <Cut id="chain-ledger" kind="lively" />}
        <b className="stamp">
          {terminal ? t('交易终端', 'DEX TERMINAL') : t('本地归档', 'ARCHIVE SNAPSHOT')}
        </b>
        <i className="magnifier" />
      </button>
      {zoom && <Viewer file={file} title={title} terminal={terminal} close={() => show(false)} />}
    </>
  )
}

function Experience() {
  const t = useCopy()
  const [index, select] = useState(0)
  const [swap, changed] = useState(false)
  const role = roles[index]
  return (
    <section className="history">
      <nav className="indices drop" data-beat="1" aria-label={t('履历索引', 'Career index')}>
        {roles.map((r, i) => (
          <button
            className="paper"
            key={r.date}
            aria-pressed={index === i}
            onClick={() => {
              if (index !== i) {
                sound('paper')
                select(i)
                changed(true)
              }
            }}
          >
            <b>N°0{i + 1}</b> {t(...r.name)}
          </button>
        ))}
      </nav>
      <article key={index} className={'story story' + index + (swap ? ' swap' : '')}>
        <div className="visual drop" data-beat="2">
          <Backdrop />
          {index < 2 ? (
            <Archive terminal={index === 0} />
          ) : (
            <div className="plate">
              <span>{role.date.slice(0, 4)}</span>
              <Cut id={role.art} kind="lively" />
              <b className="stamp">N°0{index + 1}</b>
              <i className="tape" />
            </div>
          )}
        </div>
        <section className="dossier">
          <header className="drop" data-beat="3">
            <h2 className="paper">{t(...role.name)}</h2>
            <b className="stamp">{role.date}</b>
          </header>
          <div className="notes paper drop" data-beat="4">
            <h3>{t(...role.intro)}</h3>
            <p>{t(...role.duty)}</p>
            <ul>
              {role.highlights.map(([zh, en], i) => (
                <li key={i}>{t(zh, en)}</li>
              ))}
            </ul>
            <i className="tape" />
            <i className="brad" />
          </div>
        </section>
      </article>
    </section>
  )
}

const photo = (i: number) => '/assets/pardon-my-paws/' + prints[i].id + '.webp'
function Projects() {
  const t = useCopy()
  const [front, choose] = useState(0)
  const [zoom, show] = useState(false)
  const [swapped, changed] = useState(false)
  return (
    <section className="game">
      <article className="gameCopy">
        <div className="drop" data-beat="1">
          <b className="stamp">{t('个人独立项目', 'PERSONAL INDIE PROJECT')}</b>
        </div>
        <h2 className="paper drop" data-beat="2">
          {t('喵喵让一让', 'Pardon My Paws')}
          <i className="tape" />
        </h2>
        <div className="paper blurb drop" data-beat="3">
          <h3>
            {t(
              '个人独立项目 · 绘本风微信解谜小游戏',
              'Personal Indie Project · WeChat Storybook Puzzle',
            )}
          </h3>
          <p>
            {t(
              '一条猫尾巴堵住了回家的路，先请谁让一让？《喵喵让一让》是一款绘本风微信解谜小游戏。挪开长短不一的小猫，踩下机关，把它们送进同色的小门。一路从春天的小院走到冬日暖屋，解开 240 道谜题，收集 24 张猫咪合照。',
              'A fluffy tail is blocking the way home. Who should scoot over first? Pardon My Paws is a storybook puzzle game on WeChat. Slide cats of all shapes and sizes, press switches, and guide each cat through a matching door. From a spring garden to a cozy winter cottage, solve 240 puzzles and collect 24 family photos along the way.',
            )}
          </p>
          <i className="brad" />
        </div>
        <footer className="drop" data-beat="4">
          <b className="stamp">{t('微信小游戏', 'WeChat Mini Game')}</b>
          <b className="stamp">{t('休闲益智', 'Casual Puzzle')}</b>
          <b className="stamp">{t('绘本风', 'Storybook Art')}</b>
        </footer>
        <Cut id="manicule-hand" kind="lively" />
      </article>
      <div className="photos">
        <Backdrop />
        {prints.map(({ id, label }, i) => (
          <div
            key={id}
            data-beat={i === 0 ? 4 : 2}
            className={'printSlot drop ' + id + 'Print'}
            data-front={front === i}
          >
            <button
              className={'polaroid ' + (swapped && front === i ? 'drawn' : '')}
              onClick={() => {
                if (front === i) show(true)
                else {
                  sound('paper')
                  changed(true)
                  choose(i)
                }
              }}
              aria-label={
                t(...label) +
                ' · ' +
                (front === i ? t('放大', 'Enlarge') : t('移到前排', 'Bring forward'))
              }
            >
              <img alt={t(...label)} src={photo(i)} />
              <i className="tape" />
              <span>
                <em>0{i + 1}</em>　{t(...label)}
              </span>
              {front === i && <i className="magnifier" />}
            </button>
          </div>
        ))}
      </div>
      {zoom && (
        <Viewer file={photo(front)} title={t(...prints[front].label)} close={() => show(false)} />
      )}
    </section>
  )
}
function Contact() {
  const t = useCopy()
  const [point, aim] = useState(0)
  const [impression, stamp] = useState(0)
  const [result, show] = useState('')
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => show(''), 2600)
    return () => clearTimeout(timer)
  }, [result, impression])
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setFailed(false)
    } catch {
      const input = document.createElement('textarea')
      input.value = text
      document.body.append(input)
      input.select()
      setFailed(!document.execCommand('copy'))
      input.remove()
    }
    sound('stamp')
    stamp((v) => v + 1)
    show(text)
  }
  return (
    <article className="postcard drop" data-beat="1">
      <div className="mail drop" data-beat="2">
        <h2>{t('联系方式', 'CONTACT')}</h2>
        <span className="stamp">{t('航空邮简', 'AIR MAIL')}</span>

        <strong className="avion paper" lang="en">
          PAR AVION · VIA MEMPOOL
        </strong>
        <p>{t('点击地址即可复制', 'Click an address to copy')}</p>
      </div>
      <div className="address">
        <div className="postage drop" data-beat="3">
          <img
            className="cut"
            src="/assets/collage/avatar-stamp.jpg"
            alt={t('陶瓷人脸瓶头像', 'Ceramic face vase avatar')}
            draggable={false}
          />
          <b>ERICK YAN</b>
        </div>
        <span className="seal drop" data-beat="3">
          ★ 785 ★
        </span>
        {[
          [
            t('电子邮箱', 'Email'),
            'yerick785@gmail.com',
            'mailto:yerick785@gmail.com',
            t('发送邮件', 'Send email'),
          ],
          ['Telegram', '@erick785', 'https://t.me/erick785', t('打开 Telegram', 'Open Telegram')],
          [
            'GitHub',
            'github.com/erick785',
            'https://github.com/erick785',
            t('打开 GitHub', 'Open GitHub'),
          ],
        ].map(([label, text, href, action], i) => (
          <div className="contactRow" key={text}>
            <button
              aria-label={t('复制', 'Copy ') + text}
              onPointerEnter={() => {
                aim(i)
                sound('tap')
              }}
              onFocus={() => aim(i)}
              onClick={() => {
                aim(i)
                void copy(text)
              }}
            >
              {point === i && <Cut id="manicule-hand" kind="mailHand" />}
              <small>{label}</small>
              {text}
              <span role="status">
                {result === text && (
                  <b key={impression} className="stamp">
                    {failed ? t('请手动复制', 'COPY MANUALLY') : t('已复制', 'COPIED')}
                    {!failed && <em>TX CONFIRMED · 0 GAS</em>}
                  </b>
                )}
              </span>
            </button>
            <a
              href={href}
              target={href.startsWith('https:') ? '_blank' : undefined}
              rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}
              aria-label={action}
              title={action}
              onClick={(e) => e.stopPropagation()}
            >
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>
    </article>
  )
}

export function Spread({ page, go }: { page: Page; go: Navigate }) {
  const titles = useTitles()
  const t = useCopy()
  return (
    <div className="inside">
      <header className="masthead">
        <button className="paper wordmark" onClick={() => go('home')}>
          <b className="stamp">N°785</b>ERICK YAN
        </button>
        <nav aria-label={t('目录', 'Contents')}>
          {sections.map((id, i) => (
            <button
              key={id}
              className="paper"
              aria-current={page === id ? 'page' : undefined}
              onClick={() => go(id)}
            >
              <b>0{i + 1}</b> {titles[i]}
              <i className="tape" />
            </button>
          ))}
        </nav>
      </header>
      <main
        key={page}
        onAnimationStart={(e) => {
          if (
            e.animationName === 'land' ||
            e.animationName === 'fly' ||
            e.animationName === 'drawCard' ||
            e.animationName === 'pullFile'
          ) {
            const el = e.target as HTMLElement
            if (el.matches('.token,.slip,.postage,.skills h2,.gameCopy footer,.swap header')) return
            // Land and fly squash on frame two. The longer card draw hits on frame three.
            const frames = e.animationName === 'drawCard' || e.animationName === 'pullFile' ? 3 : 2
            window.setTimeout(
              () => {
                if (el.isConnected) sound(el.classList.contains('seal') ? 'stamp' : 'slap')
              },
              (frames * 1000) / 12,
            )
          }
        }}
      >
        {page === 'about' ? (
          <About />
        ) : page === 'experience' ? (
          <Experience />
        ) : page === 'projects' ? (
          <Projects />
        ) : (
          <Contact />
        )}
      </main>
    </div>
  )
}
