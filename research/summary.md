# Morpho Strategy Scanner — Summary

> Generated: 2026-03-24 | Chain: Ethereum Mainnet
> Data source: Morpho Blue GraphQL API + official protocol documentation

---

## Panel 1: Collateral Token Ranking (Yield-Generating Only)

Tokens ranked by total collateral TVL across all Morpho Blue lending markets on Ethereum.
Non-yield-generating tokens (WBTC, cbBTC, WETH, XAUt, PAXG, PEPE, etc.) are excluded — see [collateral-categorization.md](collateral-categorization.md) for full list.

| # | Token | Collateral TVL | Yield | Yield Category | Yield Strategy | Detail |
|---|-------|---------------|-------|----------------|----------------|--------|
| 1 | wstETH | $351.4M | ~2.5% | ETH Staking | Lido liquid staking — ETH PoS validation rewards | [detail](collateral/wstETH.md) |
| 2 | sUSDS | $256.2M | ~4-5% | Blended (Lending+RWA) | Sky/MakerDAO savings rate — crypto loan fees + T-bill investments + PSM fees | [detail](collateral/sUSDS.md) |
| 3 | sUSDe | $191.3M | ~3.7% | Basis Trade | Ethena — delta-neutral (long stETH + short ETH perps) + ETH staking yield | [detail](collateral/sUSDe.md) |
| 4 | syrupUSDC | $190.0M | ~4.7% | Institutional Lending | Maple Finance — over-collateralized lending to KYC'd institutional borrowers | [detail](collateral/syrupUSDC.md) |
| 5 | wsrUSD | $144.2M | TBD | Blended (RWA+Lending+Basis) | Reservoir Protocol — T-bills + on-chain lending + funding rate strategies | [detail](collateral/wsrUSD.md) |
| 6 | weETH | $132.9M | ~2.75% | ETH Restaking | EtherFi — ETH staking + EigenLayer restaking rewards | [detail](collateral/weETH.md) |
| 7 | stUSDS | $90.8M | ~5.5% | Governance Staking | Sky/MakerDAO staked governance token — higher yield, higher risk than sUSDS | [detail](collateral/stUSDS.md) |
| 8 | AA_FalconXUSDC | $85.4M | ~6-7%+ | Institutional Private Credit | Pareto/FalconX — institutional OTC desk private credit, $250K min | [detail](collateral/AA_FalconXUSDC.md) |
| 9 | sUSDD | $54.9M | ~20% | Subsidized | TRON DAO — treasury subsidies + Smart Allocator DeFi deployment | [detail](collateral/sUSDD.md) |
| 10 | LBTC | $51.4M | ~2-3% | BTC Staking | Lombard Finance — BTC liquid staking via Babylon | [detail](collateral/LBTC.md) |
| 11 | PT-reUSD-25JUN2026 | $33.1M | Fixed ~10%+ | Pendle Fixed Yield | Resupply (Convex+Yearn) reUSD — zero-coupon bond, looped for 25-30% | [detail](collateral/PT-tokens.md) |
| 12 | stcUSD | $31.0M | ~5-12% | Operator Lending | Cap Protocol — EigenLayer-backed operators borrow reserves for Aave deployment | [detail](collateral/stcUSD.md) |
| 13 | mF-ONE | $29.2M | ~6-12% | Private Credit (RWA) | Midas/Fasanara — tokenized private credit fund (SME lending, receivables) | [detail](collateral/mF-ONE.md) |
| 14 | siUSD | $27.7M | ~8% | Fractional Reserve | InfiniFi — on-chain fractional reserve banking, deploys into Aave/Fluid/Pendle | [detail](collateral/siUSD.md) |
| 15 | ETH+ | $18.6M | ~3-4% | ETH Staking (Diversified) | Reserve Protocol — diversified LST index (wstETH/ETHx/frxETH/rETH) | [detail](collateral/ETH+.md) |
| 16 | PT-srUSDe-2APR2026 | $14.4M | Fixed ~8-12% | Pendle Fixed Yield | Strata senior tranche of Ethena sUSDe — fixed yield, junior absorbs losses | [detail](collateral/PT-tokens.md) |
| 17 | RLP | $12.5M | Variable | Risk Absorption Layer | Resolv Protocol — leveraged basis trade junior tranche. **EXPLOITED 2026-03-23, $25M loss** | [detail](collateral/RLP.md) |
| 18 | sNUSD | $12.1M | ~13.8% | OTC Arb + Basis Trade | Neutrl Protocol — discounted OTC token purchases + delta-neutral basis trading | [detail](collateral/sNUSD.md) |
| 19 | sUSN | $10.5M | ~4.2% | Blended (Basis+RWA) | Noon Capital — rotating between delta-neutral funding rates + T-bill strategies | [detail](collateral/sUSN.md) |
| 20 | savUSD | $10.2M | TBD | Delta-Neutral (Tranched) | Avant Protocol — delta-neutral senior tranche, junior absorbs losses | [detail](collateral/savUSD.md) |
| 21 | upGAMMAusdc | $10.1M | TBD | LP Strategy | Upshift/GAMMA — likely concentrated liquidity or institutional lending | [detail](collateral/upGAMMAusdc.md) |
| 22 | syrupUSDT | $9.9M | ~4-5% | Institutional Lending | Maple Finance — same as syrupUSDC but for USDT | [detail](collateral/syrupUSDC.md) |
| 23 | OETH | $8.9M | ~2.65% | ETH Staking + DeFi | Origin Protocol — ETH staking + Curve AMO strategy | [detail](collateral/OETH.md) |
| 24 | syzUSD | $8.8M | TBD | Unknown | Syzygy — no official documentation found | — |
| 25 | ynETHx | $7.8M | ~10-15% | ETH Restaking + DeFi | YieldNest MAX LRT — EigenLayer + Symbiotic + DeFi strategies | [detail](collateral/ynETHx.md) |
| 26 | PT-savUSD-14MAY2026 | $6.8M | Fixed ~6-8% | Pendle Fixed Yield | Avant Protocol savUSD — delta-neutral senior tranche fixed yield | [detail](collateral/PT-tokens.md) |
| 27 | mHyperBTC | $6.5M | TBD | Managed Strategy | Midas/Hyperithm — tokenized market-neutral BTC strategy | [detail](collateral/mHyperBTC.md) |
| 28 | savETH | $6.4M | TBD | Delta-Neutral (Tranched) | Avant Protocol — ETH variant of savUSD | [detail](collateral/savETH.md) |
| 29 | PT-avUSD-14MAY2026 | $6.2M | Fixed ~5-7% | Pendle Fixed Yield | Avant Protocol avUSD — base stablecoin fixed yield | [detail](collateral/PT-tokens.md) |
| 30 | reUSD | $4.7M | N/A (borrowed) | Borrowing Mechanism | Resupply (Convex+Yearn) — borrowed stablecoin against yield-bearing collateral | [detail](collateral/reUSD.md) |
| 31 | upUSDC | $4.2M | ~8% | Institutional Lending | Upshift — institutional OTC lending + DeFi idle deployment | [detail](collateral/upUSDC.md) |
| 32 | apyUSD | $4.2M | ~10%+ | Equity Dividends | Apyx Protocol — DAT preferred equity dividends (e.g., MSTR) | [detail](collateral/apyUSD.md) |
| 33 | USP | $3.9M | ~4-5% | RWA (Treasuries+Bonds) | Pi Protocol — tokenized T-bills, money market funds, insurance assets | [detail](collateral/USP.md) |
| 34 | stakedao-FrxMsUSD | $3.7M | ~5-10% | Boosted Curve LP | StakeDAO — Curve LP fees + 2.5x boosted CRV emissions + SDT rewards | [detail](collateral/stakedao-tokens.md) |
| 35 | SolvBTC | $3.7M | ~2-3% | BTC Yield | Solv Protocol — BTC yield strategies | [detail](collateral/SolvBTC.md) |
| 36 | srRoyUSDC | $2.8M | TBD | Unknown | No official documentation found | — |
| 37 | PT-cUSD-23JUL2026 | $2.6M | Fixed ~5-8% | Pendle Fixed Yield | Cap Money cUSD — EigenLayer-backed operator lending | [detail](collateral/PT-tokens.md) |
| 38 | wstLINK | $2.4M | ~4-5% | LINK Staking | Chainlink — staked LINK, earn from oracle network fees | [detail](collateral/wstLINK.md) |
| 39 | wbravUSDC | $2.2M | TBD | Unknown | No official documentation found | — |
| 40 | PT-sNUSD-5MAR2026 | $2.1M | Fixed ~8-12% | Pendle Fixed Yield | Neutrl sNUSD — OTC arb + basis trade fixed yield | [detail](collateral/PT-tokens.md) |
| 41 | PT-siUSD-26MAR2026 | $2.0M | Fixed ~6-10% | Pendle Fixed Yield | InfiniFi siUSD — fractional reserve banking fixed yield | [detail](collateral/PT-tokens.md) |
| 42 | mHyperETH | $1.9M | TBD | Managed Strategy | Midas/Hyperithm — tokenized market-neutral ETH strategy | [detail](collateral/mHyperBTC.md) |
| 43 | PT-srNUSD-28MAY2026 | $1.9M | Fixed ~7-10% | Pendle Fixed Yield | Strata senior tranche of Neutrl sNUSD | [detail](collateral/PT-tokens.md) |
| 44 | wstUSR | $1.8M | TBD | Staked USR | Resolv wrapped staked USR — **caution: Resolv exploited 2026-03-23** | [detail](collateral/RLP.md) |
| 45 | osETH | $1.2M | ~2.5-3.5% | ETH Staking | StakeWise V3 — overcollateralized permissionless ETH validation | [detail](collateral/osETH.md) |
| 46 | EUTBL | $1.1M | ~1.7% | RWA (Euro T-Bills) | Spiko — regulated UCITS fund investing in Eurozone sovereign T-bills | [detail](collateral/EUTBL.md) |
| 47 | rsETH | $1.0M | ~2.6% | ETH Restaking | Kelp DAO — liquid restaking via EigenLayer + points | [detail](collateral/rsETH.md) |
| 48 | USCC | $1.0M | ~1-5% | Crypto Basis Trade | Superstate — regulated crypto basis trade fund + US Treasuries | [detail](collateral/USCC.md) |

---

## Panel 2: Curator/Provider Ranking

Curators ranked by V2 vault TVL on Ethereum mainnet. V1 TVL column shows their MetaMorpho (V1) vault TVL separately.
Note: V1 and V2 TVLs are **not additive** — V2 vaults can allocate into V1 vaults (via MetaMorpho adapters), so there is overlap. They form a Venn diagram: some deposits go directly into V1, some into V2, and V2 may route through V1 or directly to lending markets.

| # | Curator | V2 Vault TVL | V1 Vault TVL | Net APY Range | Style | Strategy | Detail |
|---|---------|-------------|-------------|---------------|-------|----------|--------|
| 1 | Steakhouse Financial | $201.4M | $834.4M | 0.3-8.3% | Conservative-Moderate | Largest curator. "Worst-of" collateral rating (AA-C). "Dual engine" rotates crypto lending + RWA. Three tiers: Prime (7-day timelock), High Yield (3-day), Reservoir (deep liquidity). Aragon DAO guardian. | [detail](curators/steakhouse.md) |
| 2 | Gauntlet | $91.6M | $568.0M | 2.6-7.1% | Moderate | Agent-based simulation (ABS) risk platform. Three tiers: Prime (bluechip only), Balanced/Core (mixed), Frontier (novel collateral, PTs, syrupUSDC). Zero bad debt track record. 0-15% perf fees. | [detail](curators/gauntlet.md) |
| 3 | Sentora | $458.4M | $458.4M | 1.5-6.4% | Conservative | ML-driven risk models, PYUSD/RLUSD lending against bluechip collateral (cbBTC, wstETH, weETH, sUSDe, syrupUSDC). IntoTheBlock + Trident Digital merger, Ripple-backed. | [detail](curators/sentora.md) |
| 4 | Sky Money | $245.1M | — | 4.0-4.8% | Conservative-Moderate | Spark Liquidity Layer deploys USDS into Morpho. Three tiers: Savings (sUSDS, 96.5% LLTV), Flagship (bluechip mix, 86% LLTV), Risk Capital (stUSDS, 86% LLTV). Yield feeds Sky Savings Rate. | [detail](curators/sky-money.md) |
| 5 | Hyperithm | $20.9M | $41.2M | 1.6-3.8% | Moderate | Regulated digital asset manager (Japan FSA + Korea FIU). Samsung Next, Coinbase Ventures backed. Proprietary allocation algorithm. Real-time monitoring with auto-withdrawal on emergencies. | [detail](curators/hyperithm.md) |
| 6 | kpk (karpatkey) | $21.2M | $29.0M | 1.7-7.5% | Conservative-Moderate | DAO treasury manager ($1B+ under management). Agent-powered vaults with automated rebalancing + exit agents (35-46% yield uplift). 0% perf fee. Tier-based allocation (A/B/C). | [detail](curators/kpk.md) |
| 7 | August Digital | $25.3M | $25.8M | 4.7-8.2% | Moderate | Institutional prime brokerage (Fractal Network). Upshift retail access. Non-custodial, NAV volatility protection, 24hr timelock. Backed by Dragonfly, Hack VC. | [detail](curators/august-digital.md) |
| 8 | Clearstar | $21.4M | $10.3M | 2.9-20.6% | Moderate-Aggressive | Swiss asset manager ($1B+ AUM). Advanced strategies: leverage, concentrated liquidity, IL hedging via derivatives. ForDeFi + Hypernative security partners. | [detail](curators/clearstar.md) |
| 9 | AlphaPing | $11.3M | $18.4M | 6.2-16.1% | Moderate-Aggressive | Swiss DeFi-native (est. 2017). Mandate-driven, anti-discretionary approach. "Risk = definition + enforcement, not prediction." Core + Enhanced vault tiers. Multi-protocol (Morpho, Euler, IPOR). | [detail](curators/alphaping.md) |
| 10 | MEV Capital | — | $14.6M | — | Aggressive | DeFi-native risk manager. Focuses on Pendle PT and higher-risk collateral markets. 10 V1 vaults. | — |
| 11 | Api3 | $13.2M | $11.0M | 3.0-19.2% | Moderate | Oracle provider turned curator. Unique OEV (Oracle Extractable Value) capture — structural yield advantage unavailable to other curators. Commits own treasury capital. | [detail](curators/api3.md) |
| 12 | Avantgarde | $9.5M | $0.1M | 1.4-2.7% | Conservative-Moderate | Enzyme Finance co-founders (2016 — oldest DeFi team). Conservative vs Dynamic tiers. Data-driven market selection, concentration limits, dynamic rebalancing. | [detail](curators/avantgarde.md) |
| 13 | Yearn | $4.9M | $8.8M | 3.0-3.5% | Moderate | DeFi pioneer (2020). Three tiers: Yearn/OG/Degen. Automated hourly reallocation. Api3 OEV partnership. GitHub Actions + Tenderly monitoring. Morpho is small part of broader Yearn ecosystem. | [detail](curators/yearn.md) |
| 14 | Stake DAO | $5.7M | — | 10.8% | Aggressive | veToken/Curve specialist. Unique niche: boosted Curve LP tokens as collateral. 2.5x CRV boost via Liquid Lockers. Highest yield among curators surveyed. More exotic collateral = higher risk. | [detail](curators/stake-dao.md) |
| 15 | RE7 Labs | — | $4.0M | — | Aggressive | High-beta curator. 10% perf fee. 8 V1 vaults across WETH, cbBTC, USDC. | — |
| 16 | Keyrock | $1.8M | $2.5M | 4.2% | Conservative | Brussels market maker (170+ employees). Deploys idle trading inventory. Proprietary asset modeling. Fixed-rate support in V2. Dual perspective as both supplier and borrower. | [detail](curators/keyrock.md) |

---

## Key Observations

### Collateral
1. **Top 3 collateral tokens** (cbBTC $773M, wstETH $351M, WBTC $280M) are non-yield-generating — used purely for their value
2. **Largest yield-generating collateral** is sUSDS ($256M) from Sky/MakerDAO — reflecting institutional trust in the savings rate
3. **Basis trade tokens** (sUSDe, sNUSD) offer higher yields but carry funding rate and counterparty risk
4. **Pendle PT tokens** enable leveraged fixed-yield strategies (25-30% at 3-5x leverage) — main risk is PT price drops before maturity
5. **RLP (Resolv) was exploited on 2026-03-23** — $25M extracted, USR crashed 72%. Active risk in the system.
6. **sUSDD's 20% APY** is subsidy-dependent (TRON DAO) — sustainability is questionable

### Curators
1. **Top 3 curators by V1 TVL** (Steakhouse $834M, Gauntlet $568M, Sentora $458M) — V2 adoption varies: Sentora is fully V2, Steakhouse/Gauntlet have most TVL still in V1
2. **Tiering is universal** — every major curator offers conservative → aggressive tiers (Prime/Core/Frontier, Savings/Flagship/Risk Capital, etc.)
3. **Automation is differentiating** — kpk's agent-powered vaults (35-46% yield uplift) and Yearn's hourly reallocation show real-time optimization becoming table stakes
4. **Api3's OEV capture** is a genuinely unique structural advantage — no other curator can replicate without being an oracle provider
5. **Stake DAO's 10.83% APY** is the highest but uses exotic collateral (boosted LP tokens)
6. **Institutional regulation** varies: Hyperithm (Japan+Korea FSA), Clearstar (Swiss), Sentora (institutional backing) vs DeFi-native teams

---

## Data Files

| File | Description |
|------|-------------|
| `output/vault-v2-ranking-latest.json` | Machine-parsable V2 vault TVL data with curator info |
| `output/all-markets-collateral-latest.json` | Machine-parsable collateral TVL across all markets |
| `output/vault-collateral-breakdown-latest.json` | Per-vault market allocation breakdown |
