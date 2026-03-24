# Yield-Bearing Stablecoin Collateral on Morpho Blue — Yield Source Research

> Last updated: 2026-03-24
> Research methodology: Official documentation and verified public sources only.
> Tokens marked "needs manual verification" had insufficient official documentation available.

---

## 1. sUSDS — Sky Savings Rate ($256M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Sky Protocol (formerly MakerDAO) |
| **Token standard** | ERC-4626 vault token |
| **Yield mechanism** | Deposit USDS into Sky Savings Rate (SSR) module; receive sUSDS that appreciates in value as USDS is added to the pool every few seconds |
| **Yield source** | Protocol revenue from: (1) over-collateralized crypto loan fees, (2) real-world asset investments (tokenized T-bills), (3) Peg Stability Module fees |
| **Yield category** | Blended: lending + RWA |
| **Approx APY** | ~4-5% (referenced as 4% in recent Privy integration; historically 5-9%) |
| **Risk notes** | Governance-set rate; depends on MakerDAO/Sky revenue sustainability |

Sources: [Sky Protocol](https://sky.money/), [sUSDS overview](https://pp.one/en/SUSDS)

---

## 2. sUSDe — Ethena Staked USDe ($191M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Ethena Labs |
| **Token standard** | ERC-4626 (value-accruing, not rebasing) |
| **Yield mechanism** | Stake USDe to receive sUSDe; token value appreciates as protocol revenue accrues |
| **Yield source** | (1) Perpetual futures funding rates from delta-neutral basis trade (long stETH spot + short ETH perps), (2) ETH staking yield (~3-4% from stETH collateral) |
| **Yield category** | Basis trade / funding rate arbitrage + ETH staking |
| **Approx APY** | ~3.7% (Q1 2026 per Messari; historically higher in bull markets) |
| **Risk notes** | Funding rates can turn negative; centralized exchange counterparty risk; custody risk on collateral |

Sources: [Ethena docs](https://docs.ethena.fi/), [Messari sUSDe](https://messari.io/project/ethena-staked-usde), [BlockEden analysis](https://blockeden.xyz/blog/2026/02/08/yield-bearing-stablecoin-mechanics/)

---

## 3. syrupUSDC — Maple Finance ($190M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Maple Finance |
| **Token standard** | ERC-4626 |
| **Yield mechanism** | Deposit USDC; receive syrupUSDC that appreciates as institutional lending revenue accrues |
| **Yield source** | Over-collateralized lending to KYC/KYB-verified institutional crypto-native borrowers (short-duration loans at 5-9% to borrowers) |
| **Yield category** | Institutional lending (private credit) |
| **Approx APY** | ~4.7% (depositor rate) |
| **Risk notes** | Institutional borrower credit risk; Maple has improved redemptions to under 5 minutes average |

Sources: [Maple Finance](https://maple.finance/insights/syrupusdc-and-syrupusdt-built-for-scale), [Messari syrupUSDC](https://messari.io/project/syrupusdc)

---

## 4. wsrUSD — Reservoir Protocol ($144M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Reservoir Protocol |
| **Token standard** | ERC-4626 (wrapped version of srUSD, non-rebasing, per-block interest accrual, no fees) |
| **Yield mechanism** | Deposit rUSD stablecoin; stake into srUSD/wsrUSD; yield accrues from underlying collateral strategies |
| **Yield source** | Blended: tokenized US Treasuries, over-collateralized onchain lending, funding rate strategies. Reservoir is a multi-collateral yield-bearing stablecoin acting as an onchain capital allocator |
| **Yield category** | Blended: RWA (T-bills) + lending + basis trade |
| **Approx APY** | Needs manual verification (governance-set rate; TVL >$250M across protocol) |
| **Risk notes** | Multi-strategy risk; governed rate that can only increase price in rUSD terms (floor at 1:1) |

**NOTE:** This is NOT the Resolv Protocol wstUSR token. The user initially suggested Usual/Resolv, but wsrUSD is issued by Reservoir Protocol.

Sources: [Reservoir docs](https://docs.reservoir.xyz/products/savings-srusd-and-wsrusd/srusd-and-wsrusd-calculations), [IQ.wiki Reservoir](https://iq.wiki/wiki/reservoir-srusd), [Exponential DeFi](https://exponential.fi/protocols/reservoir/4e3f296c-f2e2-44c2-8174-d7a1a3328419)

---

## 5. sUSDD — USDD Staking ($55M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | TRON DAO (Justin Sun) |
| **Token standard** | Staked USDD 2.0 token |
| **Yield mechanism** | Stake USDD to receive sUSDD; yield from TRON DAO subsidies and Smart Allocator deployment |
| **Yield source** | (1) TRON DAO treasury subsidies (primary), (2) Smart Allocator deploys reserve capital into Aave, JustLend, and other DeFi protocols |
| **Yield category** | Subsidized / DeFi lending |
| **Approx APY** | ~20% (Tier T1, fully subsidized by TRON DAO) |
| **Risk notes** | High APY is subsidy-dependent, not organic yield; sustainability concerns; USDD 2.0 launched Jan 2025 with decentralized collateral minting model |

Sources: [USDD docs](https://usdd.io/), [CoinMarketCap USDD](https://coinmarketcap.com/academy/article/f8ef32d3-dd69-4e0c-9b10-431b1048be06)

---

## 6. AA_FalconXUSDC — FalconX Credit Vault ($85M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Pareto Credit (credit vault platform); FalconX (institutional counterparty) |
| **Token standard** | Credit Vault (CV) token, transferable and collateralizable on Morpho |
| **Yield mechanism** | Deposit USDC into Pareto's FalconX Credit Vault; receive CV token (AA_FalconXUSDC); token represents institutional private credit position |
| **Yield source** | Institutional private credit lending to FalconX (crypto prime broker/OTC desk); overcollateralized institutional loans |
| **Yield category** | Institutional private credit |
| **Approx APY** | Needs manual verification (borrowing against CV at 6-7% APR suggests base yield above that; min deposit $250K) |
| **Risk notes** | Institutional counterparty risk (FalconX); whitelisted-only; can be levered via Gauntlet strategies on Morpho |

Sources: [RockawayX/Pareto announcement](https://www.rockawayx.com/insights/borrowing-against-falconx-credit-vault-is-now-live-on-morpho-2), [Gauntlet FalconX strategy](https://www.gauntlet.xyz/resources/falconx-levered-rwa-strategy-with-pareto), [Pareto](https://pareto.credit/)

---

## 7. stcUSD — Cap Protocol ($31M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Cap Protocol (Covered Agent Protocol) |
| **Token standard** | ERC-4626 (staked cUSD) |
| **Yield mechanism** | Deposit cUSD (1:1 redeemable stablecoin backed by PYUSD, BUIDL, BENJI); stake for stcUSD; yield from three-party system of lenders, operators, and restakers (EigenLayer-backed) |
| **Yield source** | Operators borrow stablecoins to deploy yield strategies (primarily Aave lending, accounting for >90% of returns); restakers underwrite operator credit risk |
| **Yield category** | DeFi lending (operator-mediated) |
| **Approx APY** | ~5.2% (90-day average hurdle rate); reported up to ~12% |
| **Risk notes** | Operator risk underwritten by EigenLayer restakers; loss waterfall protects stcUSD holders; $4M cumulative yield generated |

Sources: [Cap docs](https://docs.cap.app/protocol-overview/stcusd-mechanics), [Cap/Aave integration](https://aave.com/blog/cap)

---

## 8. mF-ONE — Midas / Fasanara ($29M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Midas (tokenization platform); Fasanara Capital (London-based asset manager) |
| **Token standard** | Tokenized certificate (ERC-20) |
| **Yield mechanism** | mF-ONE is a tokenized version of Fasanara's F-ONE private credit fund; holders earn yield from the underlying fund's performance; can be collateralized on Morpho for leveraged repo-like strategies |
| **Yield source** | Private credit: fintech-originated receivables, SME lending, real estate-backed credit originated by Fasanara Capital |
| **Yield category** | Private credit / RWA |
| **Approx APY** | ~6-12% (reported 6.17% base; up to 12.26% with leverage on Morpho) |
| **Risk notes** | Whitelisted LPs only; private credit default risk; 84.5% LTV on Morpho; scaled to ~$190M AUM at peak |

Sources: [Midas/Morpho story](https://morpho.org/stories/midas/), [CoinDesk announcement](https://www.coindesk.com/business/2025/06/27/tokenization-firm-midas-introduces-private-credit-product-with-fasanara-morpho-and-steakhouse), [Fensory](https://www.fensory.com/invest/real-world-assets/midas-fasanara-one)

---

## 9. siUSD — InfiniFi Protocol ($24M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | InfiniFi (Ethereum DeFi protocol) |
| **Token standard** | ERC-4626 (staked iUSD, liquid tranche) |
| **Yield mechanism** | Deposit stablecoins for iUSD; stake for siUSD (liquid) or lock for liUSD (illiquid, higher yield); fractional reserve banking model onchain with user-steered asset-liability management |
| **Yield source** | siUSD liquid tranche: lower-risk DeFi money markets (Aave, Fluid); liUSD illiquid tranche: higher-risk strategies (Pendle PTs, sUSDe, etc.) |
| **Yield category** | DeFi lending / structured tranches |
| **Approx APY** | ~8% (siUSD liquid tranche); 11.8-13.4% (liUSD locked tranche) |
| **Risk notes** | Fractional reserve model; loss waterfall: liUSD absorbs first, then siUSD, then base iUSD; transparent reserve ratio onchain |

Sources: [Blockworks/InfiniFi](https://blockworks.com/news/yield-protocol-infinifi-banking-onchain), [Nansen research](https://research.nansen.ai/articles/understanding-infini-fi-the-on-chain-fractional-reserve-banking-protocol)

---

## 10. sNUSD — Neutrl Protocol ($12M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Neutrl Protocol |
| **Token standard** | ERC-4626 (staked NUSD) |
| **Yield mechanism** | Mint NUSD 1:1 with USDC/USDT/USDe; stake for sNUSD which auto-appreciates as protocol revenue accrues |
| **Yield source** | (1) OTC arbitrage: discounted token purchases (30-70% discount) via STIX OTC marketplace from VCs/foundations, delta-hedged. (2) Delta-neutral funding rate / basis arbitrage (long spot, short perps) |
| **Yield category** | OTC arbitrage + basis trade |
| **Approx APY** | ~13.8% (30-day APY per Stablewatch; historically 16-17%; early beta 30-50%) |
| **Risk notes** | NUSD backed by liquid stablecoins + delta-neutral crypto exposures; locked-token positions may create liquidity stress; redemptions can be queued during extreme conditions |

Sources: [Neutrl docs](https://docs.neutrl.fi/protocol-design/snusd), [Neutrl overview](https://docs.neutrl.fi/introduction/what-is-neutrl), [Stablewatch sNUSD](https://www.stablewatch.io/analytics/assets/sNUSD-Neutrl)

---

## 11. sUSN — Noon Capital ($10.5M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Noon Capital |
| **Token standard** | Staked USN token |
| **Yield mechanism** | Mint USN 1:1 with USDT/USDC; stake for sUSN; protocol mints USN equal to 80% of daily returns into staking contract, increasing sUSN value |
| **Yield source** | Smart rebalancing between: (1) delta-neutral funding rate arbitrage, (2) tokenized treasury bills — rotated based on market conditions and risk assessment |
| **Yield category** | Blended: basis trade + RWA (T-bills) |
| **Approx APY** | ~4.2% (net APY, Feb 2026; 80% of gross returns go to sUSN holders, 10% insurance, 10% operations) |
| **Risk notes** | USN always backed 1:1 with USDT, USDC, or short-term T-bills; onchain proof of solvency; strategy rotation adds complexity |

Sources: [Noon docs — USN & sUSN](https://docs.noon.capital/noon-the-details/our-stablecoin-usn-and-susn), [Noon — How it works](https://docs.noon.capital/noon-the-basics/how-it-works), [Noon — Return generation](https://docs.noon.capital/built-for-high-yields/our-stablecoin-usn-and-susn/return-generation)

---

## 12. savUSD — Avant Protocol ($10.2M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Avant Protocol (Avalanche) |
| **Token standard** | ERC-4626 (staked avUSD, Senior Tranche) |
| **Yield mechanism** | Deposit USDC for avUSD (1:1 backed); stake for savUSD (senior tranche) or avUSDx (junior tranche); yield from delta-neutral strategies |
| **Yield source** | On-chain delta-neutral strategies (details not fully disclosed; designed to perform in all market conditions) |
| **Yield category** | Delta-neutral / structured tranches |
| **Approx APY** | Needs manual verification (exchange rate savUSD:avUSD continuously increases) |
| **Risk notes** | Senior tranche protected by avUSDx junior tranche absorbing losses first; Avalanche-native; on-chain only strategies |

**NOTE:** savUSD is issued by Avant Protocol, not Anzen Finance. Anzen Finance issues USDz (RWA-backed stablecoin backed by private credit).

Sources: [Avant Protocol](https://www.avantprotocol.com/), [Avant docs — Core Tokens](https://docs.avantprotocol.com/overview/core-tokens), [Avant docs — Staking](https://docs.avantprotocol.com/overview/using-avant-protocol/staking-for-savassets)

---

## 13. upGAMMAusdc — Upshift Finance / GAMMA ($10.1M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Upshift Finance (vault infrastructure) |
| **Token standard** | ERC-4626 vault receipt token |
| **Yield mechanism** | Likely a GAMMA-strategy-specific Upshift vault curated by GAMMA Strategies. Upshift vaults allow curators (hedge funds, etc.) to design and launch yield strategies; receipt tokens (e.g., upGAMMAusdc) represent positions |
| **Yield source** | Needs manual verification — likely GAMMA-curated concentrated liquidity or institutional lending strategy via Upshift infrastructure |
| **Yield category** | Needs manual verification |
| **Approx APY** | Needs manual verification |
| **Risk notes** | Upshift vaults integrate with institutional distribution; curator risk |

Sources: [Upshift docs](https://docs.upshift.finance/), [Upshift Finance](https://www.upshift.finance/)

---

## 14. syrupUSDT — Maple Finance ($9.9M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Maple Finance |
| **Token standard** | ERC-4626 |
| **Yield mechanism** | Same as syrupUSDC but for USDT deposits; yield from institutional lending |
| **Yield source** | Over-collateralized lending to KYC/KYB-verified institutional crypto-native borrowers |
| **Yield category** | Institutional lending (private credit) |
| **Approx APY** | ~4-5% (similar structure to syrupUSDC) |
| **Risk notes** | Same risk profile as syrupUSDC; institutional borrower credit risk |

Sources: [Maple Finance](https://maple.finance/insights/syrupusdc-and-syrupusdt-built-for-scale)

---

## 15. syzUSD — Syzygy ($8.8M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Needs manual verification — unable to find official documentation |
| **Yield mechanism** | Needs manual verification |
| **Yield source** | Needs manual verification |
| **Yield category** | Needs manual verification |
| **Approx APY** | Needs manual verification |
| **Risk notes** | Very limited public information; could not locate official docs, website, or whitepaper |

---

## 16. reUSD — Resupply Protocol ($4.7M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Resupply Protocol (subDAO of Convex Finance + Yearn Finance) |
| **Token standard** | Stablecoin (borrowable against yield-bearing collateral) |
| **Yield mechanism** | Users deposit yield-bearing stablecoin lending positions (Curve Lend, Fraxlend) as collateral; borrow reUSD at dynamically set low rates; continue earning yield on collateral while borrowing |
| **Yield source** | reUSD itself is NOT yield-bearing — it is a borrowed stablecoin. The yield comes from the underlying collateral positions (crvUSD/frxUSD lending markets). Borrow rate = max(half lending rate, half sfrxUSD rate, 2%) |
| **Yield category** | Borrowing mechanism against yield-bearing collateral (not a yield-bearing stablecoin per se) |
| **Approx APY** | N/A — reUSD is the borrowed asset; borrow rate is ~half the collateral yield |
| **Risk notes** | Smart contract risk across Curve/Frax/Convex/Yearn stack; launched March 2025 |

Sources: [Resupply docs](https://mirror.xyz/0x521CB9b35514E9c8a8a929C890bf1489F63B2C84/qb7JOc-MccEJjrNSPUdl7sx2PkBDqEgdD1qf74MFEK0), [IQ.wiki Resupply](https://iq.wiki/wiki/resupply-usd-reusd)

---

## 17. upUSDC — Upshift Finance ($4.2M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Upshift Finance |
| **Token standard** | ERC-4626 vault receipt token |
| **Yield mechanism** | Deposit USDC into Upshift USDC Lend vault; receive upUSDC receipt token; yield from institutional lending + DeFi deployment of idle capital |
| **Yield source** | (1) OTC overcollateralized loans to KYC/KYB-verified institutional borrowers (primary), (2) Idle capital dynamically deployed to Morpho, Aave, Fluid |
| **Yield category** | Institutional lending + DeFi money markets |
| **Approx APY** | ~8% (30-day annualized; PT fixed yield on Pendle ~9.5%) |
| **Risk notes** | Only approved institutional parties can borrow; smart contract risk across multiple DeFi protocols; integrated with prime brokerage August ($500M+ distribution) |

Sources: [Upshift docs — upUSDC](https://docs.upshift.finance/vault-architecture/core-products/upusdc-institutional-lending), [Upshift Finance](https://www.upshift.finance/)

---

## 18. apyUSD — Apyx Protocol ($4.2M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Apyx Protocol |
| **Token standard** | Yield-bearing stablecoin |
| **Yield mechanism** | apyUSD accrues yield from dividends paid by Digital Asset Treasury (DAT) companies (e.g., Strategy/MSTR preferred equity) |
| **Yield source** | Dividends from publicly traded preferred equity of Digital Asset Treasury companies; APY calculated using 30-day trailing average of dividends, annualized with monthly compounding |
| **Yield category** | Equity dividends (DAT preferred shares) |
| **Approx APY** | Needs manual verification (described as "double-digit yield") |
| **Risk notes** | Novel mechanism; backed by publicly traded preferred equity with transparent pricing; regulatory oversight on underlying securities; early-stage protocol |

Sources: [Apyx website](https://apyx.fi/), [Apyx docs](https://docs.apyx.fi)

---

## 19. USP — Pi Protocol ($3.9M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Pi Protocol (chaired by Reeve Collins, Tether co-founder) |
| **Token standard** | Stablecoin (USD-pegged); three-token architecture (USP stablecoin + USI yield token + USPi governance) |
| **Yield mechanism** | Mint USP by depositing RWA collateral; yield distributed via separate USI token, not embedded in USP itself |
| **Yield source** | Tokenized RWAs: money market funds, US Treasuries, insurance assets, and bonds |
| **Yield category** | RWA (treasury bills + bonds) |
| **Approx APY** | ~4-5% projected |
| **Risk notes** | Launched on Ethereum and Solana; early-stage protocol; yield flows through USI token not USP itself |

Sources: [Gate.io USP intro](https://www.gate.com/tr/learn/articles/introduction-to-the-pi-protocol-and-its-first-yield-generating-stablecoin-usp/7854), [Cryptonomist USP](https://en.cryptonomist.ch/2025/02/19/usp-the-new-yield-bearing-stablecoin-from-the-co-founder-of-tether/)

---

## 20. srRoyUSDC ($2.8M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Needs manual verification — unable to find official documentation |
| **Yield mechanism** | Needs manual verification |
| **Yield source** | Needs manual verification |
| **Yield category** | Needs manual verification |
| **Approx APY** | Needs manual verification |
| **Risk notes** | Likely a vault receipt token (sr = savings rate, Roy = curator name); could not locate official docs |

---

## 21. wbravUSDC ($2.2M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Needs manual verification — unable to find official documentation |
| **Yield mechanism** | Needs manual verification |
| **Yield source** | Needs manual verification |
| **Yield category** | Needs manual verification |
| **Approx APY** | Needs manual verification |
| **Risk notes** | Likely a wrapped vault receipt token (w = wrapped, brav = curator/protocol name); could not locate official docs |

---

## 22. USCC — Superstate Crypto Carry Fund ($1.0M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Superstate (regulated fund manager) |
| **Token standard** | Tokenized fund shares (SEC-regulated, for qualified purchasers) |
| **Yield mechanism** | Fund simultaneously buys crypto spot (BTC, ETH, SOL, XRP) and shorts equivalent futures, capturing the "basis" spread; also holds US Treasury securities |
| **Yield source** | Crypto basis trade (cash-and-carry: spot long + futures short) across BTC, ETH basis + ETH staking + US Treasury securities |
| **Yield category** | Crypto basis trade + RWA (Treasuries) |
| **Approx APY** | ~1-5% variable (30D APY 4.76% per Stablewatch Feb 2026; historically up to 9.26% in higher basis periods; 0.75% mgmt fee) |
| **Risk notes** | Qualified purchasers only; regulated fund structure; basis trade yield highly variable with market sentiment; ~$528M AUM |

Sources: [Superstate USCC docs](https://docs.superstate.com/superstate-funds/uscc), [Superstate USCC](https://superstate.com/assets/uscc), [RWA.xyz USCC](https://app.rwa.xyz/assets/USCC)

---

## 23. EUTBL — Spiko EU Treasury Bills ($1.1M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Spiko (French AMF-approved tokenized MMF provider) |
| **Token standard** | ERC-20 (tokenized fund shares, UCITS framework) |
| **Yield mechanism** | EUTBL represents shares in a short-term VNAV money market fund under EU law; fund invests 100% in Eurozone sovereign T-bills |
| **Yield source** | Eurozone government Treasury Bills (investment grade member states); average maturity <60 days; max single-asset maturity <6 months |
| **Yield category** | RWA (Euro sovereign T-bills) |
| **Approx APY** | ~1.7% (30D APY per RWA.xyz; 7D APY 1.81%; reflects ECB rate environment; 0.30% mgmt fee) |
| **Risk notes** | Regulated under EU UCITS; EUR-denominated (currency risk for USD-based strategies); Spiko reached $400M AUM within 12 months; Chainlink integration for 24/7 cross-chain transfers |

Sources: [Spiko Euro](https://www.spiko.io/spiko-euro), [RWA.xyz EUTBL](https://app.rwa.xyz/assets/EUTBL), [Usual Tech Docs EUTBL](https://tech.usual.money/smart-contracts/eur0-collateral/eutbl-by-spiko)

---

## 24. RLP — Resolv Liquidity Provider Token ($12.5M TVL)

| Field | Detail |
|-------|--------|
| **Issuer** | Resolv Protocol |
| **Token standard** | ERC-20 |
| **Yield mechanism** | RLP holders provide liquidity and absorb risks (market volatility, counterparty, negative funding rates) to protect USR stablecoin; in exchange receive higher portion of collateral pool profits |
| **Yield source** | Leveraged exposure to Resolv's delta-neutral strategy profits (ETH/BTC collateral + short perps); acts as insurance/junior tranche for USR |
| **Yield category** | Leveraged basis trade (risk-absorption layer) |
| **Approx APY** | Needs manual verification (higher than USR base rate due to risk premium) |
| **Risk notes** | **CRITICAL: Resolv was exploited on ~March 23, 2026. Attacker minted 80M unbacked USR tokens, extracting ~$25M. USR crashed to $0.27 (72% loss). Protocol paused. RLP holders exposed to losses. wstUSR collateral on Morpho/Gauntlet vaults affected.** |

Sources: [Resolv docs — RLP](https://docs.resolv.xyz/litepaper/overview/rlp), [Resolv exploit coverage](https://www.theblock.co/post/394582/resolvs-usr-stablecoin-depegs-after-attacker-mints-80-million-unbacked-tokens-extracts-roughly-25-million)

---

## Summary Table: Yield Source Categories

| Category | Tokens |
|----------|--------|
| **Basis trade / funding rates** | sUSDe, sNUSD, USCC, RLP |
| **Institutional lending / private credit** | syrupUSDC, syrupUSDT, AA_FalconXUSDC, mF-ONE, upUSDC |
| **RWA / Treasury bills** | EUTBL, USP |
| **Blended (RWA + basis + lending)** | sUSDS, wsrUSD, sUSN |
| **DeFi lending** | stcUSD, siUSD, reUSD |
| **Delta-neutral (structured)** | savUSD, sNUSD |
| **OTC arbitrage + basis** | sNUSD |
| **Subsidized** | sUSDD |
| **Equity dividends** | apyUSD |
| **Needs verification** | syzUSD, srRoyUSDC, wbravUSDC, upGAMMAusdc |

---

## Risk Classification

### Lower Risk (RWA/T-bill backed)
- EUTBL (Eurozone T-bills, regulated UCITS)
- sUSDS (MakerDAO/Sky protocol revenue, partially T-bill backed)
- USP (RWA bonds + Treasuries)

### Medium Risk (Lending/Credit)
- syrupUSDC, syrupUSDT (institutional lending, KYC borrowers)
- AA_FalconXUSDC (institutional private credit)
- mF-ONE (Fasanara private credit fund)
- upUSDC (institutional OTC lending)
- stcUSD (operator-mediated, EigenLayer-backed)
- wsrUSD (multi-strategy blended)

### Higher Risk (Basis trade / Structured)
- sUSDe (basis trade, funding rate dependent)
- sNUSD (OTC arbitrage + basis trade)
- USCC (crypto basis trade)
- savUSD (delta-neutral, junior tranche protection)
- siUSD (fractional reserve banking model)
- sUSN (rotating strategies)
- RLP (leveraged risk absorption layer, **EXPLOITED**)
- sUSDD (20% APY subsidy-dependent)

### Unclassified
- syzUSD, srRoyUSDC, wbravUSDC, upGAMMAusdc, apyUSD (insufficient data or novel mechanism)
