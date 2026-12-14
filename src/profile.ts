// Each row carries its own translation so the two editions share ordering.
type Pair = [string, string]
type Role = { name: Pair; date: string; title: Pair; notes: [Pair, Pair][]; art: string }
export const roles: Role[] = [
  {
    name: ['赛维时代', 'Saiwei Times'],
    date: '2026–2026.10',
    title: ['永续订单簿公链', 'perpetual order book L1'],
    art: 'chain-ledger',
    notes: [
      [
        ['双向跨链桥', 'Two-way bridge'],
        [
          '我负责跨链桥和 DEX 的后端与合约开发。在 Ethereum、Arbitrum 与 SVP 主链之间，可升级合约处理充提，冷热双钥通过 EIP-712 多签治理。充值未通过 KYAC 审核时，资金原路退回。',
          'I worked on bridge and DEX contracts and services. Upgradeable contracts handle transfers between Ethereum, Arbitrum and SVP. Governance uses hot and cold keys with EIP-712 multisig. Deposits that fail KYAC checks return to the sender.',
        ],
      ],
      [
        ['中继与签名', 'Relaying transfers'],
        [
          'Go 中继扫描充值事件，等待区块确认，汇集验证者签名，再批量提款。签名交给 KMS，遇到节点异常就切换 RPC，超时或提款失败时重试。',
          'My Go relayer scans deposits, waits for confirmations, collects validator signatures and batches withdrawals. It uses KMS signing, switches RPC providers on failure and retries timed-out or failed withdrawals.',
        ],
      ],
      [
        ['实时盘口', 'Live order book'],
        [
          'Go Indexer 消费节点推送的 Kafka 数据。已确认成交和仓位写入 PostgreSQL，Redis 维护实时订单簿，REST 和 WebSocket 提供查询与行情推送。',
          'The Go indexer reads node events from Kafka. PostgreSQL stores confirmed trades and positions. Redis tracks the live book for REST queries and WebSocket feeds.',
        ],
      ],
      [
        ['返佣与通知', 'Rebates and alerts'],
        [
          '每周汇总邀请返佣并生成 Merkle 树，USDC 领取合约支持升级与 EIP-712 验签，后端负责 KMS 签名和对账。成交、强平、减仓和充提变动触发通知。',
          'Weekly referral rebates form a Merkle tree. An upgradeable USDC claim contract verifies EIP-712 signatures. The backend handles KMS signing, reconciliation and alerts for fills, liquidations, deleveraging and transfers.',
        ],
      ],
    ],
  },
  {
    name: ['AEON Pay', 'AEON Pay'],
    date: '2024–2026',
    title: ['加密支付结算与多链交易聚合', 'Crypto payments and multi-chain swaps'],
    art: 'earth-globe',
    notes: [
      [
        ['订阅与预授权', 'Subscriptions and preauthorization'],
        [
          '我开发了 EVM 和 TON 上的 Web3 订阅、预授权与收单合约，覆盖充值、支付、退款和提款。',
          'I built Web3 subscriptions, preauthorization and merchant payment contracts on EVM networks and TON, covering deposits, payments, refunds and withdrawals.',
        ],
      ],
      [
        ['从收款到对账', 'From checkout to reconciliation'],
        [
          '用 Go 实现订单、结账、定时扣款和结算服务。自建扫描程序从断点续扫合约事件，更新订单状态。接入 Binance Pay、Cobo MPC 钱包及 Gas 代付，完成收款、资金归集与对账。',
          'I wrote Go services for orders, checkout, recurring charges and settlement. A chain scanner resumes from checkpoints to update orders. Binance Pay, Cobo MPC wallets and sponsored gas support collection, consolidation and reconciliation.',
        ],
      ],
      [
        ['多链 Swap 聚合', 'Swap routing'],
        [
          '在 Solana 上接入 Jupiter 报价和路由，组装交易并计算算力预算、优先费与平台手续费。在 EVM 上开发聚合后端和 SwapRouter 合约，对接 OKX 与主流 DEX，支持滑点控制、费率设置与成交统计。',
          'On Solana I used Jupiter quotes and routes to build transactions and calculate compute budgets, priority fees and platform fees. On EVM I built a routing service and SwapRouter contract for OKX and DEX quotes, slippage limits, fees and trade statistics.',
        ],
      ],
    ],
  },
  {
    name: ['MOGA', 'MOGA'],
    date: '2023–2024',
    title: ['游戏资产与账户抽象钱包', 'Game assets and smart wallets'],
    art: 'skeleton-key',
    notes: [
      [
        ['虚拟账户', 'Virtual accounts'],
        [
          '我设计并开发合约侧虚拟账户和游戏业务合约，让玩家能在游戏账号内使用链上资产。',
          'I designed and built virtual accounts and game contracts so players could use on-chain assets through their existing game accounts.',
        ],
      ],
      [
        ['AA 钱包', 'Account abstraction'],
        [
          '实现 EIP-4337 账户抽象钱包，支持多方权限管理与 Gas 代付。通过 MPC/TSS 降低单把私钥失效带来的风险，使用 The Graph 同步链上事件。',
          'I implemented an EIP-4337 wallet with shared permissions and sponsored gas. MPC/TSS reduced reliance on a single key, and The Graph kept the platform in sync with on-chain events.',
        ],
      ],
    ],
  },
  {
    name: ['火币', 'Huobi'],
    date: '2021–2023',
    title: ['数字藏品 NFT 交易市场', 'An NFT marketplace'],
    art: 'cipher-dial',
    notes: [
      [
        ['市场合约', 'Marketplace contracts'],
        [
          '基于 Wyvern 定制市场合约，用 Solidity 实现铸造、交易和转移。合约采用可升级代理，支持 EIP-712 离线签名授权和 EIP-2612 支付。',
          'I adapted Wyvern contracts for minting, trading and transferring NFTs in Solidity, with upgradeable proxies, EIP-712 off-chain authorization and EIP-2612 payments.',
        ],
      ],
      [
        ['索引与支付', 'Indexing and payments'],
        [
          '独立部署 The Graph，提供链上索引和查询接口。对接 PayPal、Stripe 支付回调，更新订单状态并通知客户端。',
          'I deployed The Graph for indexing and queries. PayPal and Stripe callbacks updated order status and notified the client.',
        ],
      ],
    ],
  },
  {
    name: ['HPB', 'HPB'],
    date: '2020–2021',
    title: ['公链底层与 DeFi 聚合路由', 'Chain infrastructure and DeFi routing'],
    art: 'earth-globe',
    notes: [
      [
        ['公链模块', 'Chain modules'],
        [
          '用 Cosmos SDK 和 Tendermint 开发合约及账户模块，结合 DAG 异步通信提升交易吞吐量，缩短确认时间。',
          'I built contract and account modules with Cosmos SDK and Tendermint, using asynchronous DAG messaging to improve throughput and shorten confirmation times.',
        ],
      ],
      [
        ['LionBackend', 'LionBackend'],
        [
          '用 Go 汇集 Uniswap V2/V3、QuickSwap、Balancer 与 Curve 的流动性。读取池储备和 tick 计算拆单路径，降低滑点，并输出交易 calldata 与 Gas 估算。',
          'My Go backend combined liquidity from Uniswap V2/V3, QuickSwap, Balancer and Curve. It read pool reserves and ticks to split orders, reduce slippage and return calldata and gas estimates.',
        ],
      ],
    ],
  },
  {
    name: ['致远未来', 'Zhiyuan Future'],
    date: '2016–2020',
    title: ['从交易所公链到企业联盟链', 'Public and consortium chains'],
    art: 'chain-ledger',
    notes: [
      [
        ['Fractal 公链', 'Fractal'],
        [
          '在 Geth 分叉上开发 blockchain 与 txpool 模块，负责交易去重、验签、排序、缓存与重播，以及区块验证、分叉处理与快照缓存。',
          'On a Geth fork I worked on blockchain and txpool, handling transaction deduplication, signature checks, ordering, caching and replay, plus block verification, forks and snapshots.',
        ],
      ],
      [
        ['L0 联盟链', 'L0 consortium chain'],
        [
          '开发 ledger 与 exec 模块，处理交易校验、执行、入块和世界状态更新，完成工信部可信区块链测试对接。',
          'I developed ledger and exec for validation, execution, block inclusion and world state updates. I also integrated the chain with the MIIT trusted blockchain tests.',
        ],
      ],
      [
        ['南京银行', 'Bank of Nanjing'],
        [
          '搭建 Hyperledger Fabric 溯源链，部署合约并负责节点维护与日常监控。',
          'I set up a Hyperledger Fabric traceability network, deployed chaincode, maintained nodes and monitored operations.',
        ],
      ],
    ],
  },
]
export const skills: [Pair, Pair][] = [
  [
    ['语言与后端', 'Backend'],
    [
      'Go · Rust · Gin · PostgreSQL · MySQL · Redis · Kafka',
      'Go · Rust · Gin · PostgreSQL · MySQL · Redis · Kafka',
    ],
  ],
  [
    ['智能合约', 'Contracts'],
    [
      'Solidity · Rust · Hardhat · Foundry · Anchor · TON',
      'Solidity · Rust · Hardhat · Foundry · Anchor · TON',
    ],
  ],
  [
    ['跨链桥', 'Bridges'],
    ['充提状态机 · 验证者多签 · 重试', 'Transfer states · Multisig · Retries'],
  ],
  [
    ['订单簿 DEX', 'Order book DEX'],
    ['Cosmos · dYdX v4 · 实时盘口', 'Cosmos · dYdX v4 · Live depth'],
  ],
  [
    ['DeFi', 'DeFi'],
    ['AMM 聚合路由 · Compound 借贷', 'AMM routing · Compound lending'],
  ],
  [
    ['NFT 市场', 'NFT markets'],
    ['Wyvern · 铸造、交易与转移', 'Wyvern · Mint, trade and transfer'],
  ],
  [
    ['公链与联盟链', 'Chain infrastructure'],
    ['Geth · Cosmos SDK · Hyperledger Fabric', 'Geth · Cosmos SDK · Hyperledger Fabric'],
  ],
  [
    ['AI 研发', 'AI-assisted development'],
    ['Cursor · Claude Code · Codex', 'Cursor · Claude Code · Codex'],
  ],
]
export const studies: [Pair, Pair, string][] = [
  [
    ['跨链桥的两条返回路径', 'Two ways back across a bridge'],
    [
      '从 Ethereum 或 Arbitrum 进入 SVP 时，我把合规拒绝和网络故障分开处理。前者原路退款，后者切换 RPC 并重试。区块确认与多签聚合完成后，中继才进入批量提款环节。',
      'For deposits from Ethereum or Arbitrum into SVP, I distinguished compliance failures from network failures. One returns funds to the sender. The other calls for RPC failover and a retry. Batch withdrawals follow block confirmation and signature collection.',
    ],
    'KYAC → EIP-712 → KMS',
  ],
  [
    ['盘口与成交为何分开存', 'Why split depth from trades?'],
    [
      '在 Cosmos 与 dYdX v4 式订单簿中，盘口关心此刻各档的挂单，成交记录关心已经确认的事实。我让 Go 索引服务从 Kafka 消费事件，用 Redis 维护前者，把后者与仓位一起写进 PostgreSQL。',
      'In an order book like dYdX v4 on Cosmos, depth describes resting orders right now. Trades describe confirmed events. My Go indexer consumes Kafka events, maintains depth in Redis and writes trades and positions to PostgreSQL.',
    ],
    'Kafka → Redis / PostgreSQL',
  ],
  [
    ['从报价到可签名交易', 'From quote to transaction'],
    [
      '支付服务从断点续扫，靠合约事件推进订单。交易路由则按链处理费用。Solana 侧在 Jupiter 路由上补齐算力预算与优先费，EVM 侧把滑点与手续费交给 SwapRouter 合约约束。',
      'The payment scanner resumes at checkpoints and advances orders from contract events. The router handles fees per chain. I add compute budgets and priority fees to Jupiter routes on Solana and enforce slippage and fees with SwapRouter on EVM.',
    ],
    'Solana / Jupiter ↔ EVM',
  ],
  [
    ['多条产品线如何并行验收', 'Acceptance checks across product lines'],
    [
      '我先从产品需求文档中拆出任务卡，为每项改动写下验收清单。用 Cursor、Claude Code 和 Codex 并行推进实现，再逐项核对测试与文档，让每条产品线都有可复查的交付记录。',
      'I turn product requirements into task cards and define acceptance checks for each change. I work across product lines with Cursor, Claude Code and Codex, then check tests and documentation against each list so delivery is traceable.',
    ],
    'Cursor / Claude Code / Codex',
  ],
]
