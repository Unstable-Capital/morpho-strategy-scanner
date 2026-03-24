# Collateral Token Yield Categorization

## Non-Yield-Generating (value-based collateral only)
These tokens are used as collateral purely for their value — they don't generate native yield.

| Token | TVL | Notes |
|-------|-----|-------|
| cbBTC | $772.7M | Coinbase wrapped BTC — no native yield |
| WBTC | $282.3M | Wrapped BTC — no native yield |
| LBTC | $51.4M | Lombard BTC — liquid staking BTC, but on Ethereum acts as collateral |
| XAUt | $9.9M | Tether Gold — no native yield |
| WETH | $2.4M | Wrapped ETH — no native yield (not staked) |
| tBTC | $1.9M | Threshold BTC — no native yield |
| PEPE | $1.5M | Meme token — no native yield |
| PAXG | $0.9M | Paxos Gold — no native yield |
| MORPHO | $0.7M | Morpho governance token — no native yield |
| SolvBTC | $3.7M | Solv Protocol BTC — no native yield |
| mHyperBTC | $6.5M | HyperBTC on Morpho — needs investigation |
| COMP | $0.2M | Compound governance token — no native yield |
| YFI | $0.2M | Yearn governance token — no native yield |

## Yield-Generating Collateral Tokens
These tokens generate yield through various mechanisms (staking, lending, vaults, etc.)

### Liquid Staking Derivatives (ETH)
| Token | TVL | Yield Source |
|-------|-----|-------------|
| wstETH | $351.4M | Lido staked ETH — yield from Ethereum PoS validation |
| weETH | $132.9M | EtherFi restaked ETH — yield from Ethereum staking + EigenLayer restaking |
| ETH+ | $18.6M | Reserve Protocol ETH — yield from diversified ETH staking |
| OETH | $8.9M | Origin Protocol ETH — yield from ETH staking + DeFi strategies |
| ynETHx | $7.8M | YieldNest restaked ETH — yield from restaking |
| savETH | $6.4M | Saved ETH — yield needs research |
| mHyperETH | $1.9M | HyperETH — yield needs research |
| hgETH | $1.4M | HyperGraph ETH — yield needs research |
| osETH | $1.2M | StakeWise staked ETH — yield from Ethereum validation |
| rsETH | $1.0M | Kelp DAO restaked ETH — yield from restaking |
| rswETH | $1.6M | Swell restaked ETH — yield from restaking |
| pufETH | $0.7M | Puffer restaked ETH — yield from restaking |
| agETH | $0.7M | Kelp DAO aggregated ETH — yield from restaking |
| ezETH | $0.1M | Renzo restaked ETH — yield from restaking |
| stUSDS | $90.8M | Staked USDS (Sky/MakerDAO) — yield from DSR |

### Yield-Bearing Stablecoins / USD Vaults
| Token | TVL | Yield Source |
|-------|-----|-------------|
| sUSDS | $256.2M | Sky (MakerDAO) savings USDS — yield from DSR |
| sUSDe | $191.3M | Ethena staked USDe — yield from delta-neutral basis trade |
| syrupUSDC | $190.0M | Maple Finance yield USDC — yield from institutional lending |
| wsrUSD | $144.2M | Usual Money wrapped srUSD — yield needs research |
| stcUSD | $31.0M | Cygnus staked cUSD — yield needs research |
| mF-ONE | $29.2M | Morpho Fund ONE — yield needs research |
| siUSD | $23.5M | Stakion iUSD — yield needs research |
| sNUSD | $12.1M | Noon staked NUSD — yield needs research |
| sUSN | $10.5M | Stakion USN — yield needs research |
| savUSD | $10.2M | Anzen saved USD — yield needs research |
| sUSDD | $54.9M | USDD staked — yield from USDD protocol |
| syrupUSDT | $9.9M | Maple Finance yield USDT — yield from institutional lending |
| syzUSD | $8.8M | Syzygy USD — yield needs research |
| reUSD | $4.7M | ReserveProtocol USD — yield needs research |
| upUSDC | $4.2M | Upper USDC — yield needs research |
| apyUSD | $4.2M | APY USD — yield needs research |
| USP | $3.9M | USP — yield needs research |
| upGAMMAusdc | $10.1M | GAMMA vault USDC — yield from LP strategies |
| fxSAVE | $0.9M | f(x) Protocol savings — yield needs research |
| srRoyUSDC | $2.8M | Royal USDC — yield needs research |

### Pendle Principal Tokens (PT-*)
These represent discounted positions in yield-generating tokens, earning implied fixed yield.
| Token | TVL | Underlying Yield Source |
|-------|-----|----------------------|
| PT-reUSD-25JUN2026 | $33.1M | reUSD fixed yield |
| PT-srUSDe-2APR2026 | $14.4M | Ethena sUSDe fixed yield |
| PT-savUSD-14MAY2026 | $6.8M | savUSD fixed yield |
| PT-avUSD-14MAY2026 | $6.2M | avUSD fixed yield |
| PT-USDG-28MAY2026 | $3.1M | USDG fixed yield |
| PT-cUSD-23JUL2026 | $2.6M | cUSD fixed yield |
| PT-sNUSD-5MAR2026 | $2.1M | sNUSD fixed yield |
| PT-siUSD-26MAR2026 | $2.0M | siUSD fixed yield |
| PT-srNUSD-28MAY2026 | $1.9M | srNUSD fixed yield |
| PT-sNUSD-4JUN2026 | $1.3M | sNUSD fixed yield |

### StakeDAO Vault Tokens
| Token | TVL | Yield Source |
|-------|-----|-------------|
| stakedao-FrxMsUSD | $3.7M | StakeDAO vault — yield from Frax/MsUSD strategies |
| stakedao-crvfrxUSD | $0.8M | StakeDAO vault — yield from Curve frxUSD pool |
| stakedao-frxUSDOUSD | $0.8M | StakeDAO vault — yield from Frax/OUSD strategies |

### Other / Needs Research
| Token | TVL | Notes |
|-------|-----|-------|
| AA_FalconXUSDC | $85.4M | FalconX institutional USDC — yield source unclear |
| RLP | $12.5M | Resolv Protocol LP — yield from LP strategies |
| wstLINK | $2.4M | Staked LINK — yield from Chainlink staking |
| wstUSR | $1.8M | Wrapped staked USR — yield from USR staking |
| wbravUSDC | $2.2M | Bravo USDC — yield needs research |
| USCC | $1.0M | US Credit Coin — yield needs research |
| EUTBL | $1.1M | Euro treasury bill token — yield from T-bill rates |
