> **Adapted From**: [`Vincentwei1021/mg-styles-15` — `prompts/06-collage.md`](https://github.com/Vincentwei1021/mg-styles-15/blob/main/prompts/06-collage.md)
> **Upstream License**: MIT License — Copyright (c) 2026 Vincentwei1021 (full license text in [`THIRD_PARTY_LICENSES.md`](../../THIRD_PARTY_LICENSES.md))
> **Local Companion Files**: [`06-collage.md`](./06-collage.md) (verbatim upstream) | [`rubric.md`](./rubric.md) (independent review rubric)

# `erick-hub` 拼贴剪贴视觉系统提示词（Erick Yan 个人网站适配版）

本提示词基于开源项目 `Vincentwei1021/mg-styles-15` 的 `06-collage` 风格原版提示词深度适配，完整保留「拼贴剪贴 Collage / Cutout Animation」的核心视觉技法、5 层图层结构与评委级质量门槛，并将交付目标转化为 **Erick Yan 个人网站（React + 中英双语一键切换 + Cloudflare Pages 静态部署）**。

## 适用模式

本提示词支持两种落地用法（可在发送给编码 AI 前在开头指定，或直接采用默认的「整站 + 首屏 10 秒片头」完整组合）：

1. **Mode A — 整站交互式拼贴视觉系统**：将拼贴剪贴美学贯彻到整站（首屏主视觉、SVPChain 旗舰展区、AEON 本地归档剪报贴纸、6 段正式履历时间轴、技能贴纸墙、教育背景与联系邮戳）。
2. **Mode B — 首屏 10 秒可循环 / 滚轮驱动拼贴开场片头**：在 Hero 首屏构建一段确定性的 10.000 秒拼贴开场动效（`t ∈ [0, 10]`，12fps / 6fps 抽帧网格），支持自动循环与滚轮进度驱动切换，并暴露 `window.__setCollageTime(t)` 供无头浏览器截取关键帧或配合 [`rubric.md`](./rubric.md) 评审迭代。

## 怎么用

1. 在 `erick-hub` 仓库中打开具备代码编写、终端执行与网页截图能力的 AI 编码助手。
2. 复制下方「提示词」全文，按需注明采用 `Mode A + Mode B（推荐）`、`仅 Mode A` 或 `仅 Mode B`。
3. 如已准备好 AEON 官网本地归档截图，提前放入 `public/assets/clippings/` 目录（例如 `aeon-home.png`、`aeon-pay.png`），AI 会自动将其裁切为白描边半调剪报贴纸；若暂未放入，AI 会保留本地占位剪报框架，**严禁改为外链**。
4. 初版完成后，另开一个 AI 会话，使用同目录 [`rubric.md`](./rubric.md) 对桌面端 / 移动端 / 中英双语关键帧截图与首屏 10 秒 filmstrip 做严苛评审，再把评审意见贴回制作会话迭代 1–2 轮。

## 提示词

```text
You are the creative director, motion designer, frontend architect, and interactive sound designer of Erick Yan's personal website (`erick-hub`).
The goal is the most classic, yet most stunning web realization of Collage / Cutout Animation — Awwwards Site of the Day / FWA / award-shortlist / high-end editorial agency quality. A clean SaaS card grid, generic dark-mode developer template, or flat "AI-generated portfolio" look is an automatic fail.
Benchmarks: Buck, ManvsMachine, Ordinary Folk, Giant Ant, Territory Studio, Pentagram editorial motion identities, top Behance/Motionographer features, top 抖音/B站 designer accounts, and museum-grade interactive Dada/Constructivist web zines.

# Style
拼贴剪贴 Collage / Cutout Animation — Interactive Editorial Web Edition

# Output (Erick Yan Personal Website — React + Bilingual ZH/EN + Cloudflare Pages)
Build a production-grade static web application in this repository (`erick-hub`):
- **Tech Stack**: React + Vite + TypeScript (static SPA/SSG output in `dist/`), zero backend runtime dependency, ready for one-click **Cloudflare Pages** static deployment (`npm run build` clean, relative/root-safe static assets, proper metadata and favicon).
- **Bilingual One-Click Switcher (中 / EN)**:
  - Prominent editorial stamp / paper-tab toggle in the top masthead switching the entire site between idiomatic Simplified Chinese (`zh`) and natural English (`en`) in one click.
  - Persist preference in `localStorage`, sync `<html lang="zh-CN">` / `<html lang="en">`, and ensure zero layout overflow, clipped headlines, or machine-translated stiffness in either language.
- **Dual Delivery Modes (ship both integrated together by default, or focus on the mode specified by the user)**:
  1. **Mode A — Full-Site Interactive Collage System**: Complete editorial zine portfolio covering Hero Cutout Stage, SVPChain Flagship Spread, AEON Local-Archive Scrapbook Clippings, 6-Role Career Timeline, Core Tech Stack Sticker Board, Education, and Contact Receipt/Stamps.
  2. **Mode B — Hero 10-Second Collage Title Sequence (Loop / Scroll-Driven)**: An above-the-fold 10.000 s deterministic collage sequence (`t ∈ [0, 10]`, stepped on a 12 fps / 6 fps grid) featuring:
     - Switchable playback: **Auto-Loop** (10 s loop with play/pause/replay stamp) and **Scroll-Driven** (`scrollProgress → t` scrubbing through the hero narrative beats).
     - Deterministic headless-capture hook `window.__setCollageTime(t)` (accepting `t` in seconds `[0, 10]`) so screenshots at any exact timestamp can be rendered for jury review.
     - Full `prefers-reduced-motion: reduce` support (cleanly settles on the composed poster hero frame without frantic movement).

# Suggested technical route
- React + Vite + TypeScript with modular data (`src/data/profile.zh.ts`, `src/data/profile.en.ts`, shared visual cue sheet `src/collage/cueSheet.ts`).
- Visual craft via DOM + SVG `<filter>` + Canvas/CSS:
  - 2–4px rough white scissor-cut outline using SVG `feMorphology` + `feTurbulence` edge displacement (or pre-masked transparent PNG cutouts in `public/assets/cutouts/`) so edges feel hand-cut with scissors, never sterile rounded rectangles.
  - Halftone dot-screen filter via SVG pattern/filter or Canvas halftone pass layered over monochrome/duotone photo & screenshot cutouts.
  - Procedural / tiled newsprint & kraft paper texture (`feTurbulence` + subtle paper creases/fibers) and full-viewport film/print grain overlay (`pointer-events: none`).
  - Stepped stop-motion clock: drive hero/collage transforms from quantized `t` (`Math.floor(t * 12) / 12` for 12 fps and `Math.floor(t * 6) / 6` for 6 fps holds) with seeded deterministic `±2px` hand-placement jitter (`seededNoise(frameIndex, elementId)`).
  - Torn-paper edges via irregular hand-authored SVG `<clipPath>` / polygon paths and layered drop shadows simulating physical stacked paper thickness.
(You may choose a better route if it clearly raises visual authenticity or runtime performance on Cloudflare Pages; explain why.)

# Creative seed
「十载链上剪报 / 10 YEARS ON-CHAIN — A LIVING COLLAGE」
Surreal Dada / Monty-Python cutout collage fused with Soviet Constructivist poster geometry and modern editorial magazine typography, telling the 10-year engineering story of **Erick Yan** (Web3 Backend & Smart Contract Engineer — Go / Rust / Solidity).

## Visual & Narrative Beats (mapped to both Mode B 10s Hero Sequence and Mode A Full-Site Sections)
1. **Opening Hook (0.0–1.5 s / Hero Masthead & Stage)**:
   - Warm newsprint & kraft paper workbench ground (`#EFE7D8` / `#DFD1B8`); never open on empty black or white.
   - Within the first 0.5 s, bold constructivist crimson (`#D62828`) and carbon ink (`#111111`) diagonal paper strips slap onto the canvas with `"ERICK YAN"` / `「十年区块链研发」` and stamped metal-type tags `GO · RUST · SOLIDITY`.
   - Centerpiece cutout: a monochrome halftone portrait / vintage engraving bust with a rough 3px white scissor-cut outline. On a crisp 12 fps beat, the top of the head / blueprint folio **FLIPS OPEN like a hinged Terry Gilliam lid**, spilling out surreal scaled cutouts — Cosmos & EVM bridge arches, perpetual orderbook ticker strips, Go mechanical gears, Merkle-tree rebate coupons, and pointing editorial hands.
   - Puppet-jointed cutout hands slap key badges onto the page; a separate cutout jaw/stamp or mechanical ticker gate animates in 2–3 discrete replacement frames.

2. **Flagship Hero Moment (~60–75 % of Mode B / Primary Full-Width Feature Spread in Mode A) — SVPChain**:
   - **SVPChain** must command the highest visual hierarchy on the entire site — designed as a double-page constructivist manifesto poster / torn-paper blueprint.
   - **Positioning**: 赛维时代（SVPChain 生态）| 2026–2026.10 — 基于 Cosmos 与 EVM 虚拟机的永续合约订单簿公链（Cosmos + EVM Perpetual Orderbook L1），负责跨链桥与 DEX 后端及合约核心研发。
   - **SVP 跨链桥（Cross-Chain Bridge）Cutout Diagram**:
     - Ethereum & Arbitrum paper bridge arches locking into SVP Mainnet;
     - Upgradable smart contracts + Cold/Hot dual-key EIP-712 multisig wax-seal stamps;
     - KYAC compliance check rubber-stamp with automatic refund return-arrow;
     - Go Relayer cutout strip: multi-chain deposit event scanning, block confirmations, validator multisig aggregation, batch withdrawals, KMS signing, multi-RPC failover, timeout & retry resilience.
   - **SVP DEX & Go Indexer Cutout Ticker**:
     - Perpetual orderbook DEX + Go Indexer pipeline visualized as newsprint ticker tape: `Chain Node → Kafka → PostgreSQL (trades & positions) + Redis (real-time orderbook) → REST & WebSocket market feed`;
     - Weekly referral rebate Merkle-tree coupon + upgradable USDC EIP-712 claim contract + KMS reconciliation stamp;
     - Real-time notification dispatch slips (fills, liquidations, deleveraging, deposit/withdrawal alerts).

3. **Archived Scrapbook Clippings — AEON (Local Offline Screenshots ONLY)**:
   - **AEON | 2024–2026** — Web3 加密支付与多链 Swap 聚合平台（Web3 Crypto Payment & Multi-Chain Swap Aggregator）.
   - Content highlights:
     - **Web3 支付系统**：Web3 订阅与预授权（EVM / TON）及链上收单合约（充值、支付、退款、提款）；Go 订单/结账/定时扣款/结算服务、自建断点续扫链上事件监听、对接 Binance Pay、Cobo MPC 钱包与 Gas 代付完成收款、归集与对账。
     - **多链 Swap 聚合**：Solana 侧对接 Jupiter 报价与路由，组装 SOL 交易并计算计算预算、优先费与平台手续费；EVM 侧开发聚合交易后端与 `SwapRouter` 合约，对接 OKX 及主流 DEX 报价、滑点/手续费控制与成交统计。
   - **Visual treatment**: Render **exclusively** using locally archived website screenshots (`public/assets/clippings/aeon-*.png`, or clean local cutout placeholder frames marked for local archive drop-in if images are not yet present) styled as hand-cut newspaper clippings — 3px white scissor border, halftone dot treatment, translucent masking-tape corners, rotated slightly (`-2.5deg` / `+1.8deg`), annotated with red editorial pen callouts. **ZERO external links.**

4. **Career Timeline Spread (6 Official Full-Time Roles — Strict Reverse-Chronological Zine)**:
   - Each role is a torn-paper editorial clipping card with date rubber-stamp, company masthead cutout, and concise high-signal engineering highlights (toggled / expanded via paper-flip or hand-slap reveal — no generic accordion crossfades):
     1. **赛维时代（SVPChain 生态）| 2026–2026.10** — Cosmos + EVM 永续合约订单簿公链，跨链桥与 DEX 后端及合约开发（Flagship）。
     2. **AEON | 2024–2026** — Web3 加密支付与多链 Swap 聚合平台（本地归档剪报贴纸，零外链）。
     3. **MOGA | 2023–2024** — GameFi 平台：合约侧虚拟账户打通链上与游戏平台资产；EIP-4337 AA 账户抽象钱包（多方权限管理、Gas 代付、MPC/TSS 降低私钥单点风险）与 The Graph 链上事件同步。
     4. **火币（Huobi）| 2021–2023** — 数字藏品 NFT 交易平台：基于 Wyvern 协议定制 NFT 市场合约（Solidity，可升级代理、EIP-712 离线签名授权、EIP-2612 支付）；独立部署 The Graph 索引；对接 PayPal 与 Stripe 支付回调。
     5. **HPB | 2020–2021** — 公链底层与 DeFi 聚合交易研发：基于 Cosmos SDK + Tendermint + DAG 异步通信开发公链合约与账户模块；Go 编写 `LionBackend` 聚合 Uniswap V2/V3、QuickSwap、Balancer、Curve 流动性，基于储备与 tick 计算最优拆单路径并输出 `calldata` 与 Gas 估算。
     6. **致远未来 | 2016–2020** — 交易所公链与企业级联盟链底层开发：基于 Geth 分叉研发 Fractal 公链 `blockchain` 与 `txpool` 模块；开发 L0 联盟链 `ledger` 与 `exec` 模块并完成工信部可信区块链测试对接；搭建运维南京银行 Hyperledger Fabric 溯源链。

5. **Skills Sticker Board, AI Workflow, Education & Contact Receipt (End Frame / Footer)**:
   - **Core Skills Collage Wall** (cutout typewriter labels & red/black stamps):
     - Backend & Infra: `Go`, `Rust`, `Gin`, `PostgreSQL`, `MySQL`, `Redis`, `Kafka`
     - Smart Contracts: `Solidity`, `Rust`, `Hardhat`, `Foundry`, `Anchor`, `TON`
     - Web3 Protocols: Cross-Chain Bridges, Orderbook DEX (Cosmos / dYdX v4), AMM Swap & Routing, Compound Lending, Wyvern NFT Marketplace, Geth / Cosmos SDK / Hyperledger Fabric
     - AI Engineering: Cursor / Claude Code / Codex driven PRD-to-task decomposition, acceptance checklists, test & doc closed-loop parallel delivery
   - **Education Stamp**: `2011–2015 燕山大学里仁学院 · 本科` (`Yanshan University Liren College · B.S., 2011–2015`).
   - **Contact Dispatch Slip**: Email (`yerick785@gmail.com`), Telegram (`@erick785`), GitHub (`https://github.com/erick785`).
   - **Optional Sound Toggle (Muted by Default)**: A tactile vinyl-record / sound-stamp toggle in the corner. Only after explicit user opt-in, synthesize subtle Web Audio API foley (vinyl crackle bed, paper rustles, scissor snips, slap thuds, comic lid-pop) synchronized to Mode B cues and section paper-flips.

You are the creative director: you may refine layout choreography, cutout illustrations, and typographic pacing if you find an even stronger editorial composition, but the result MUST remain the CANONICAL, instantly-recognisable form of Collage / Cutout Animation, MUST hit every signature feature below, and MUST obey every content guardrail without exception.

# Content guardrails (HARD CONSTRAINTS — violation is an automatic fail)
- **Strict Career Whitelist (Hide Part-Time / Other Experience)**: Strictly hide the resume's "其他经历" (part-time / other experience) section and any unlisted part-time or external research engagements. Across all Chinese and English UI copy, data files, comments, alt texts, and SEO metadata, ONLY include the 6 official full-time roles above (赛维时代/SVPChain、AEON、MOGA、火币、HPB、致远未来) and the single undergraduate education entry (2011–2015 燕山大学里仁学院 本科).
- **AEON Zero-External-Link Rule**: AEON MUST be displayed solely via local archived website screenshot clippings styled as collage stickers (`public/assets/clippings/`). NEVER add any external URL, `<a href>`, `window.open`, outbound button, or clickable link pointing to AEON.
- **SVPChain Flagship Priority**: SVPChain (Cosmos + EVM perpetual orderbook L1, bridge & DEX Indexer) MUST be the primary featured project with the strongest visual weight.
- **Public Privacy Hygiene**: Do NOT hardcode personal phone number or exact birth date onto the public static website; publish only Email, Telegram, and GitHub unless the user explicitly overrides this.

# Signature features and key techniques (the result is judged against these)
把老照片、报纸、手撕纸片剪出来重新拼装的复古超现实风格，源头是 Monty Python 和苏联构成主义海报。人物头身比例失衡、嘴巴单独开合、半调网点纹理是标志。近年与'杂志风'合流，成为音乐类、街头潮流类短视频的高频风格。
视觉特征 照片剪影白描边, 半调网点, 报纸纹理, 比例失衡的超现实拼装, 定格式抽帧运动
关键技法 素材处理：人物/物件抠图后加 2~4px 白描边（剪刀剪出来的感觉）+ 半调 halftone 滤镜
关节动画：锚点设在肩/肘/颌，做 puppet 式分段旋转，嘴巴用两三张替换帧开合
刻意降帧：主体运动 12fps 甚至 6fps（stop-motion 感），位置加 ±2px 随机抖动模拟手摆
图层结构：背景纸纹 → 大形色块 → 照片剪影 → 手写涂鸦/胶带贴纸 → 颗粒调整层
转场用'手把元素拍上来'或整页翻纸

Web realization mapping (every item MUST be visibly present in the rendered site):
1. **Cutout edge + halftone**: Every hero photo, portrait, clipping, and AEON archived screenshot carries a crisp 2–4px irregular white scissor-cut outline plus a visible halftone dot screen.
2. **Puppet-jointed animation**: Cutout arms/hands, hinged head/ledger lid, and jaw/mechanical flap use explicit pivot `transform-origin` at shoulder/elbow/jaw/hinge with segmented rotation and 2–3 replacement frames.
3. **Deliberate stepped frame rate + ±2px hand jitter**: Primary collage motion updates on a 12 fps (and 6 fps for comic holds) discrete grid with deterministic seeded ±2px positional & ±0.6deg rotational micro-jitter — never smooth linear CSS floats.
4. **Strict 5-Layer Z-Stack**:
   - Layer 1: Background newsprint / kraft paper texture (`z-0`)
   - Layer 2: Large Constructivist geometric color blocks & torn paper bands (`z-10`)
   - Layer 3: White-outlined halftone photo / screenshot cutouts (`z-20`)
   - Layer 4: Hand-drawn red ink doodles, masking tape strips, rubber stamps, diagonal editorial typography (`z-30`)
   - Layer 5: Subtle full-viewport print/film grain & gentle vignette adjustment layer (`z-40`, `pointer-events: none`)
5. **Tactile transitions**: Section reveals, language-switch stamps, and Mode B beats use "hand slaps element onto page" (fast overshoot into stamped hold) or full-page paper-flip / torn-paper wipes — NEVER generic opacity crossfades.

# How to work
1. **Treatment & Cue Sheet**. Before coding, write down a concise editorial layout plan and a single shared cue sheet (`cueSheet.ts`): map the 0–10 s hero beats (hook within first 0.5 s, escalation, unmistakable SVPChain hero moment at ~60–75 %, composed end frame held ~0.8–1.2 s with living 6 fps micro-jitter) AND map every signature feature above to concrete DOM/SVG components.
2. **Key Frames & Poster Stills Before Motion**. Build the static 5-layer collage look first. Inspect desktop (`1440×900`), mobile (`390×844`), `zh` and `en`, and 6–8 Mode B key timestamps (`t = 0.4, 1.8, 3.5, 5.2, 6.8, 8.2, 9.5`). Every still must look poster-worthy: strong composition, constructivist hierarchy, negative space, proper CJK & Latin typography (kerning, line-height, weight contrast, CJK punctuation, safe margins). Iterate until nothing looks default, cramped, or "AI-template".
3. **Stepped Motion & Choreography**. Implement the 12 fps / 6 fps stepped engine, puppet joints, hand-slap arrivals, torn-paper transitions, and Mode B loop/scroll-scrub toggle. Verify spacing, overshoot, anticipation, follow-through, and clean `prefers-reduced-motion` fallback.
4. **Optional Tactile Sound**. Add opt-in (default muted) Web Audio foley synchronized to the same cue sheet and interactive paper flips.
5. **Verification & Static Build Audit**. Run `npm run build` (and typecheck/lint), serve `dist/` locally, inspect rendered screenshots in headless Chrome, and verify:
   - Zero console errors, zero broken images, zero fallback/tofu fonts, zero clipped text at frame/viewport edges, zero unintended shimmer or banding;
   - Both `zh` and `en` switch cleanly in one click;
   - AEON section contains ZERO outbound links;
   - Career whitelist strictly holds (only the 6 full-time roles + undergraduate degree; zero unlisted part-time/other entries);
   - Static output in `dist/` deploys cleanly on Cloudflare Pages.
6. **Honest Self-Critique**. Write an honest critique: strongest moments, weakest areas, and what you would elevate in a second pass using `rubric.md`.

# Rules
- **Deterministic Mode B rendering**: Every frame of the 10 s collage sequence must be a pure function of time `t` (`renderAt(t)`). Seeded randomness only; no unseeded `Math.random()`, no state-dependent CSS transitions for sequence choreography, so both auto-loop and scroll-scrub produce identical crisp frames at any `t`.
- **Assets & Licensing**: Only self-authored SVG/Canvas graphics, Erick's own local archived clippings (`public/assets/clippings/`), or CC0 / public domain / OFL / Apache / MIT assets. Record every third-party font or media source and license in `CREDITS.md` / `THIRD_PARTY_LICENSES.md`. Never hotlink external image URLs that can rot or break Cloudflare Pages.
- **Typography & Copy**: Idiomatic Simplified Chinese and natural English, proper CJK punctuation (`，。、：「」` in `zh`; standard ASCII punctuation in `en`), no typos, no missing glyphs/tofu. Load reliable open-source display + CJK fonts (or crisp system/bundled fallbacks properly styled).

# Craft checklist (what a jury looks for)
- **Style authenticity**: an expert names Collage / Cutout Animation in one second; every signature technique (2–4px white scissor outline, halftone dots, newsprint/kraft texture, surreal scale juxtaposition, puppet joints, 12fps/6fps stepped jitter, 5-layer stack, slap/paper-flip transitions) is present and executed authentically.
- **Motion craft**: purposeful stepped easing (overshoot/slap, no smooth linear floats), overlap and stagger, anticipation and follow-through, arcs, squash and stretch where apt, consistent tactile paper physics; transitions carried by physical paper/hand elements, never crossfades.
- **Rhythm**: hits locked to the cue sheet / scroll cadence; contrast between busy collage bursts and calm editorial breathing room; no monotony.
- **Design**: strong constructivist composition, asymmetric grid, unmistakable typographic hierarchy, controlled palette (newsprint cream, kraft tan, carbon black, constructivist crimson, ink teal/blue accent); texture and finishing (grain, halftone, vignette) only where the style wants it; nothing looks accidental.
- **Technical polish**: no unintended jitter (only deliberate seeded stop-motion hand jitter), no popping, no aliasing, no banding, no fallback/tofu fonts, no half-loaded images, responsive on desktop & mobile, clean `dist/` static build for Cloudflare Pages.
- **Sound (opt-in)**: genre-correct vinyl/paper foley, synced to beats & flips, never auto-playing without consent.
- **Content & Guardrails**: ZH/EN parity complete, SVPChain unmistakably flagship, AEON strictly local-clipping with zero outbound links, strict 6-role + undergraduate whitelist obeyed 100%.

# Before you deliver, score yourself honestly
Score 1–10 on: `style_fidelity`, `concept_wow`, `motion_craft`, `design_typography`, `finish_texture`, `sound_sync`, `technical`
(6 = template-level, 8 = high-end agency, 9 = award shortlist). Aim for 9; fix whatever scores lowest first.

# Deliver
1. Clean, tested React + Vite + TypeScript source and verified static build (`dist/`) ready for Cloudflare Pages.
2. Short delivery report containing:
   - Two-sentence visual concept;
   - Mode B 10 s beat sheet with timecodes + Mode A section map;
   - How each signature feature and all 5 layers are realized in code;
   - Tech route & Cloudflare Pages build verification (`npm run build` result, bundle/asset check);
   - Guardrail audit confirmation (bilingual parity, SVPChain flagship prominence, AEON zero-link check, strict career whitelist check);
   - Your honest score table and top-3 weaknesses to target in a `rubric.md` review pass.
```
