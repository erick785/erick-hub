type Pair = [string, string]
export const tagline: Pair = [
  'Web3 开发者 · AI 狂热粉 · 独立游戏爱好者',
  'WEB3 BUILDER · AI ENTHUSIAST · INDIE GAME FAN',
]
export const coverLine: Pair = ['十年 ' + tagline[0], '10Y ' + tagline[1]]

type Role = {
  name: Pair
  date: string
  intro: Pair
  duty: Pair
  highlights: Pair[]
  art: string
}

export const roles: Role[] = [
  {
    name: ['SVPChain', 'SVPChain'],
    date: '2026–2026.10',
    art: 'chain-ledger',
    intro: [
      '赛维时代的 SVPChain 是一条为永续合约交易打造的公链。',
      'SVPChain is a blockchain built by Saiwei Times for perpetual futures trading.',
    ],
    duty: [
      '我负责跨链桥和订单簿交易所的后端与智能合约开发。',
      'I built backend services and contracts for the bridge and order book exchange.',
    ],
    highlights: [
      [
        '支持以太坊、Arbitrum 与主链之间的双向转账。',
        'Assets move both ways between Ethereum, Arbitrum and SVPChain.',
      ],
      ['交易者可以实时查看盘口与成交动态。', 'Traders can follow market depth and trades in real time.'],
      ['邀请返佣每周结算，可在链上领取。', 'Users can claim weekly referral rewards on-chain.'],
    ],
  },
  {
    name: ['AEON Pay', 'AEON Pay'],
    date: '2024–2026',
    art: 'earth-globe',
    intro: [
      'AEON Pay 让用户用加密资产支付日常消费和订阅费用。',
      'AEON Pay lets people use crypto for everyday purchases and subscriptions.',
    ],
    duty: [
      '我负责支付结算、收单合约与多链交易聚合。',
      'I built settlement services, merchant contracts and multi-chain swap routing.',
    ],
    highlights: [
      ['一次预授权即可按期支付订阅费。', 'One authorization covers recurring subscription payments.'],
      ['商户可以收款、退款和对账。', 'Merchants can collect, refund and reconcile payments.'],
      [
        '在 Solana 和 EVM 网络上聚合兑换报价。',
        'The platform compares swap quotes on Solana and EVM networks.',
      ],
    ],
  },
  {
    name: ['MOGA', 'MOGA'],
    date: '2023–2024',
    art: 'eth-emblem',
    intro: [
      'MOGA 是一个连接链上资产与游戏账号的游戏平台。',
      'MOGA connects on-chain assets to player accounts.',
    ],
    duty: [
      '我设计链上账户体系，开发游戏合约和智能钱包。',
      'I designed the account system and built game contracts and smart wallets.',
    ],
    highlights: [
      ['玩家在游戏里就能使用链上资产。', 'Players can use blockchain assets in the game.'],
      ['钱包支持多人共同管理权限。', 'Wallet owners can share control with other people.'],
    ],
  },
  {
    name: ['火币', 'Huobi'],
    date: '2021–2023',
    art: 'skeleton-key',
    intro: [
      '火币数字藏品市场让创作者发行作品，也让藏家买卖 NFT。',
      'Huobi’s marketplace lets creators issue digital collectibles and collectors trade NFTs.',
    ],
    duty: [
      '我开发市场合约，负责链上数据查询与支付接入。',
      'I built marketplace contracts, data services and payment integrations.',
    ],
    highlights: [
      ['支持数字藏品的铸造、交易和转赠。', 'Collectors can mint, trade and transfer NFTs.'],
      ['买家可通过 PayPal 或 Stripe 付款。', 'Buyers can pay through PayPal or Stripe.'],
    ],
  },
  {
    name: ['HPB', 'HPB'],
    date: '2020–2021',
    art: 'cipher-dial',
    intro: [
      'HPB 的公链和交易聚合服务为去中心化应用提供基础设施。',
      'HPB provides a blockchain and trading infrastructure for decentralized apps.',
    ],
    duty: [
      '我开发公链账户、合约模块和交易聚合服务。',
      'I worked on accounts, contracts and the swap aggregator.',
    ],
    highlights: [
      ['公链支持更快的交易确认。', 'The chain confirms transactions faster.'],
      [
        '聚合服务比较多个市场的价格，帮助用户减少兑换损失。',
        'The router compares markets to reduce slippage on swaps.',
      ],
    ],
  },
  {
    name: ['致远未来', 'Zhiyuan Future'],
    date: '2016–2020',
    art: 'earth-globe',
    intro: [
      '致远未来为交易平台和银行建设公链与企业联盟链。',
      'Zhiyuan Future built public and consortium chains for exchanges and banks.',
    ],
    duty: [
      '我参与公链内核研发，负责联盟链账本与交易执行。',
      'I worked on core blockchain software, ledgers and transaction processing.',
    ],
    highlights: [
      ['参与 Fractal 公链和 L0 联盟链研发。', 'I contributed to Fractal and the L0 consortium chain.'],
      [
        '为南京银行搭建并维护溯源链。',
        'I set up and maintained a traceability network for Bank of Nanjing.',
      ],
    ],
  },
]

export const skills: [Pair, Pair][] = [
  [
    ['链上协议与合约', 'Protocols & contracts'],
    [
      'Solidity · Rust · EVM · Solana · TON · 智能钱包',
      'Solidity · Rust · EVM · Solana · TON · Smart wallets',
    ],
  ],
  [
    ['后端与高并发系统', 'High-throughput systems'],
    [
      'Go · Rust · PostgreSQL · 分布式服务 · 实时行情',
      'Go · Rust · PostgreSQL · Distributed services · Live feeds',
    ],
  ],
  [
    ['跨链 / 交易 / 支付生态', 'Bridges, trading & payments'],
    ['跨链桥 · 永续订单簿 · 交易聚合 · 订阅结算', 'Bridges · Perpetuals · Swap routing · Subscriptions'],
  ],
  [
    ['AI 工程与独立创造', 'AI & indie development'],
    ['Cursor · Claude Code · Codex · 微信小游戏', 'Cursor · Claude Code · Codex · WeChat Mini Games'],
  ],
]
export const prints = [
  { id: 'game', label: ['长尾拐角', 'Long Tail Corner'] as Pair },
  { id: 'cover', label: ['绘本封面', 'Storybook cover'] as Pair },
]
