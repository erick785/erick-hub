import { sound } from './collage/audio'
import { useEffect, useRef, useState } from 'react'
import { roles, skills, studies } from './profile'
import { Cut, sections, useCopy, useTitles, type Page, type Navigate } from './shared'
import './spreads.css'

function About() {
  const t = useCopy()
  return (
    <div className="profile">
      <article className="column paper">
        <h2>
          {t('人物专栏', 'PROFILE')} <span>2016 — 2026</span>
        </h2>
        <div className="byline">ERICK YAN</div>
        <strong className="stamp">{t('十年区块链研发', '10 YEARS ON-CHAIN')}</strong>
        <div className="author">
          <Cut id="btc-emblem" />
          <Cut id="portrait-open" />
          <Cut id="portrait-lid" />
        </div>
        <p>
          {t(
            '我用 Go、Rust 和 Solidity 开发区块链核心系统。从公链与联盟链内核，到 NFT 市场和 AA 钱包，我的工作一直围绕同一个问题展开。',
            'I build blockchain infrastructure in Go, Rust and Solidity. From chain internals to NFT markets and smart wallets, my work keeps coming back to one question.',
          )}
        </p>
        <h3>{t('一笔交易走到了哪一步？', 'Where is the transaction now?')}</h3>
        <p>
          {t(
            '在 Web3 支付与 Solana、EVM 交易聚合中，我沿着链上事件追踪订单。最近在 SVPChain，我负责跨链桥和永续订单簿 DEX 的后端与合约开发。',
            'In Web3 payments and swap routing across Solana and EVM, I traced orders through on-chain events. Most recently I worked on backend services and contracts for the SVPChain bridge and perpetual order book DEX.',
          )}
        </p>
        <footer>
          2011–2015　{t('燕山大学里仁学院 · 本科', 'Yanshan University Liren College · B.S.')}
        </footer>
        <i className="tape" />
      </article>
      <section className="skills">
        <h2 className="paper">{t('核心技能', 'TOOLKIT')}</h2>
        <Cut id="manicule-hand" />
        <dl>
          {skills.map(([name, list], i) => (
            <div className="paper" key={i}>
              <dt>{t(...name)}</dt>
              <dd>{t(...list)}</dd>
              <i className="tape" />
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}

function Plan() {
  const t = useCopy()
  return (
    <figure className="blueprint paper">
      <figcaption>
        SVPChain <small>FIG. 01 / 2026</small>
      </figcaption>
      <div className="flow">
        <div>
          <b>Ethereum</b>
          <b>Arbitrum</b>
          {t('分支链', 'SPOKES')}
        </div>
        <span>⇄</span>
        <div className="hub">
          <b>SVP HUB</b>
          {t('冷热双钥多签', 'HOT + COLD KEYS')}
          <br />
          EIP-712 · KYAC
        </div>
        <span>⇄</span>
        <div>
          <b>Go</b>
          {t('中继服务', 'RELAYER')}
          <br />
          RPC / KMS
        </div>
      </div>
      <div className="branch">↳ KYAC ×　⟶　{t('原路退款', 'REFUND TO SENDER')}</div>
      <div className="pipeline">
        <strong>{t('节点', 'NODE')} → Kafka → Go Indexer</strong>
        <span>↳ PostgreSQL　/　{t('成交与仓位', 'TRADES & POSITIONS')}</span>
        <span>↳ Redis　/　{t('实时盘口', 'LIVE ORDER BOOK')}</span>
        <strong>REST + WebSocket</strong>
      </div>
      <div className="rebate">{t('周结返佣', 'WEEKLY REBATES')} → Merkle → USDC</div>
      <Cut id="chain-ledger" />
      <i className="tape" />
    </figure>
  )
}

const pay = './assets/clippings/aeon-pay.jpg'
function Archive() {
  const ref = useRef<HTMLDialogElement>(null)
  const t = useCopy()
  return (
    <>
      <button
        className="archive"
        aria-label={t('放大 AEON Pay 本地归档', 'Enlarge AEON Pay archive snapshot')}
        onClick={() => ref.current?.showModal()}
      >
        <span>
          <img alt="AEON Pay" src={pay} />
        </span>
        <i className="tape" />
        <i className="tape" />
        <b className="stamp">{t('本地归档', 'ARCHIVE SNAPSHOT')}</b>
        <i className="magnifier" />
      </button>
      <dialog ref={ref} onClick={() => ref.current?.close()} aria-label="AEON Pay">
        <button>{t('关闭', 'CLOSE')} ×</button>
        <img alt="AEON Pay" src={pay} />
      </dialog>
    </>
  )
}

function Experience() {
  const t = useCopy()
  const [index, select] = useState(0)
  const role = roles[index]
  return (
    <section className="history">
      <nav className="indices" aria-label={t('履历索引', 'Career index')}>
        {roles.map((r, i) => (
          <button
            className="paper"
            key={r.date}
            aria-pressed={index === i}
            onClick={() => {
              sound('snip')
              select(i)
            }}
          >
            <b>N°0{i + 1}</b> {i === 0 ? 'SVPChain' : t(...r.name)}
          </button>
        ))}
      </nav>
      <article key={index} className={'story story' + index}>
        <header>
          <h2>{index === 0 ? 'SVPChain' : t(...role.name)}</h2>
          <div>
            <b className="stamp">{role.date}</b>
            <p>
              {index === 0 ? t(...role.name) + ' · Cosmos + EVM ' : ''}
              {t(...role.title)}
            </p>
          </div>
        </header>
        <div className="visual">
          {index === 0 ? (
            <Plan />
          ) : index === 1 ? (
            <Archive />
          ) : (
            <div className="plate">
              <Cut id="news-scrap" />
              <Cut id="space-wedge" />
              <Cut id={role.art} />
              <b className="stamp">N°0{index + 1}</b>
              <i className="tape" />
            </div>
          )}
        </div>
        <div className="notes paper">
          {role.notes.map(([title, body], i) => (
            <section key={i}>
              <h3>{t(...title)}</h3>
              <p>{t(...body)}</p>
            </section>
          ))}
          <i className="tape" />
        </div>
      </article>
    </section>
  )
}
function Projects() {
  const t = useCopy()
  return (
    <section className="studies">
      <header>
        <h2 className="paper">{t('个人项目', 'PROJECTS')}</h2>
        <p>{t('从工作实践整理的四篇工程笔记', 'Four engineering notes from my work')}</p>
        <a className="stamp" href="https://github.com/erick785" target="_blank" rel="noreferrer">
          github.com/erick785 ↗
        </a>
      </header>
      <div>
        {studies.map(([title, body, code], i) => (
          <article key={code} className="paper">
            <strong>0{i + 1}</strong>
            <h3>{t(...title)}</h3>
            <p>{t(...body)}</p>
            <footer>{code}</footer>
            <Cut id={['chain-ledger', 'ticker-tape', 'earth-globe', 'cipher-dial'][i]} />
            <i className="tape" />
          </article>
        ))}
      </div>
    </section>
  )
}
function Contact() {
  const t = useCopy()
  const [result, show] = useState('')
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => show(''), 2600)
    return () => clearTimeout(timer)
  }, [result])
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
    show(text)
  }
  return (
    <article className="postcard">
      <div className="mail">
        <h2>{t('联系方式', 'CONTACT')}</h2>
        <span className="stamp">{t('航空邮简', 'AIR MAIL')}</span>
        <Cut id="manicule-hand" />
        <p>{t('点击地址即可复制', 'Click an address to copy')}</p>
      </div>
      <div className="address">
        <div className="postage">
          <img
            className="cut"
            src="./assets/collage/avatar-stamp.jpg"
            alt={t('陶瓷人脸瓶头像', 'Ceramic face vase avatar')}
            draggable={false}
          />
          <b>ERICK YAN</b>
        </div>
        <span className="seal">★ 785 ★</span>
        {[
          [t('电子邮箱', 'Email'), 'yerick785@gmail.com'],
          ['Telegram', '@erick785'],
          ['GitHub', 'github.com/erick785'],
        ].map(([label, text]) => (
          <button key={text} onClick={() => copy(text)}>
            <small>{label}</small>
            {text}
            <span role="status">
              {result === text && (
                <b className="stamp">
                  {failed ? t('请手动复制', 'COPY MANUALLY') : t('已复制', 'COPIED')}
                </b>
              )}
            </span>
          </button>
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
          <b className="stamp">N°01</b>ERICK YAN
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
      <main>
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
