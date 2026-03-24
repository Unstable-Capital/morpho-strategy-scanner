# Smaller Morpho Vault Curators — Research Notes

*Compiled: 2026-03-24*

This document covers 10 smaller vault curators on Morpho, ranging from ~$1.8M to ~$25M TVL. These complement the larger curators (Gauntlet, Steakhouse, MEV Capital, Re7, etc.) and represent a mix of institutional market makers, oracle providers, DeFi-native teams, and traditional finance crossovers.

---

## 1. August Digital (~$25M TVL, 2 vaults)

**Vaults:** AUSD V2, USDC V2

### Background & Expertise
- Institutional on-chain prime brokerage operated by Fractal Network Ltd.
- Backed by Dragonfly, Hack VC, 6th Man Ventures, Robot Ventures.
- Reports $550M TVL across platform, $45B cumulative volume, 300+ institutional clients, 1,000+ integrations, 265+ supported protocols.
- Partners include Agora, Ethena, Swissborg.
- Retail access via **Upshift** product (app.upshift.finance) — "the operating system for institutional onchain asset management."

### Yield Strategy
- Upshift vaults deploy capital into August subaccounts (smart contract wallets) where strategies execute with cross-margining capabilities.
- Strategies span lending optimization, basis trades, and RWA investments across 30+ blockchain networks.
- AUSD vault: primary liquid yield token, systematically allocating across top DeFi opportunities starting with lending optimization and expanding to basis trades.
- USDC V2: institutional-grade USDC yield strategy.

### Risk Framework
- **Non-custodial architecture**: Neither Upshift nor the curator can withdraw user funds to an external EOA. Funds only move between whitelisted strategy contracts and the vault.
- **Withdrawal liquidity buffer**: Configurable percentage always held in reserve for immediate redemptions.
- **NAV volatility protection**: Max Percentage Change constraint limits share-to-asset ratio fluctuation per update cycle, mitigating oracle faults, latency arbitrage, and MEV exploits.
- **24-hour timelock** on governance modifications (fee changes, withdrawal period adjustments).
- **Emergency multi-sig pause**: Instantaneous halt of deposits/withdrawals and repositioning of all allocations during crises.

### Unique Features
- Dual role as prime brokerage infrastructure + vault curator — rare combination.
- Institutional execution capabilities (spot, derivatives, DeFi trading) feed into vault strategy design.
- Automated loan lifecycle and risk management software, real-time position analytics.

---

## 2. Clearstar (~$21M TVL, 3 vaults)

**Vaults:** Re Ecosystem Vault, Yield USDC, USDC Core (also: USDC Reactor on mainnet)

### Background & Expertise
- Swiss-based blockchain advisory and infrastructure provider, founded 2022.
- Originated from a regulated asset manager with >$1B AUM that needed dollar-neutral, crypto-based yield solutions for institutional clients.
- Team combines private equity, investment banking, and DeFi experience; in the sector since 2017.
- Deployed vaults across Morpho, Euler, IPOR, and other leading DeFi protocols.

### Yield Strategy
- **Moderate-to-aggressive**: Allocates across both stable and more volatile collateral markets to maximize risk-adjusted yield.
- Advanced strategies include leverage mechanisms, concentrated liquidity positioning, and impermanent loss hedging via derivatives (options, futures).
- USDC Reactor vault: flagship on Ethereum mainnet, designed for maximum risk-adjusted USDC yield.
- Designs vaults with "institutional rigor but makes them easy to integrate into consumer-facing products."

### Risk Framework
- Proprietary risk framework with passive controls and thorough due diligence.
- On-chain infrastructure developed alongside security partners **ForDeFi** and **Hypernative**.
- Qualitative-first guardrails with continuous monitoring.
- Meticulous on-chain data collection and analytics guide strategy execution.

### Unique Features
- Backed by a real-world Swiss asset manager with $1B+ AUM — genuine TradFi pedigree.
- Multi-protocol curator (Morpho, Euler, IPOR) — not Morpho-only.
- Security partnership with Hypernative for on-chain threat detection.

---

## 3. kpk (formerly karpatkey) (~$21M TVL, 4 vaults)

**Vaults:** ETH Prime V2, USDC Prime V2, USDC Yield V2, ETH Yield V2

### Background & Expertise
- Leading on-chain treasury manager, managing >$1B across institutional DAOs: Gnosis, ENS, Nexus Mutual, CoW DAO.
- Full-time on-chain asset manager with deep DeFi protocol expertise.
- Extensive documentation at docs.kpk.io.

### Yield Strategy
- **Conservative-to-moderate**: Focus on reputable, tested markets with blue-chip collateral.
- **USDC Prime**: Deploys USDC across ETH- and BTC-backed Morpho markets. Collateral includes ETH+, wstETH, cbBTC, WBTC, tBTC, LBTC.
- **ETH Prime**: Allocates WETH across LST/LRT markets. Collateral: wstETH (Lido, two pairs), weETH (EtherFi), ETH+ (Reserve), WBTC (BitGo), savETH (Avant), rsETH (Kelp).
- Tier-based system (A/B/C) assigns risk classifications and per-market exposure caps.
- Allocation caps range from 20% (rsETH) to 90% (wstETH). LLTV: 91.5%–96.5%.
- 75–100% withdrawable liquidity target maintained. 0% performance fee.

### Risk Framework
- Six foundational principles: conservative strategy, rigorous due diligence, risk-tiered allocation, automated protective agents, 24/7 monitoring with escalation procedures, incentive alignment.
- **Rebalancing Agent**: Redistributes capital across markets in real-time, reacting within seconds to utilization and rate shifts.
- **Exit Agent**: Monitors liquidity depth and triggers protective withdrawals.
- Layered governance processes; parameter changes logged in a public Change Log.
- Risk Framework handbook published at handbook.kpk.io/risk-framework.

### Unique Features
- **Agent-powered vaults**: Automated AI/algorithmic agents for continuous optimization — achieved 35–46% higher realized yield vs. benchmark vaults in testing.
- Proven track record managing $1B+ DAO treasuries — institutional credibility.
- Dual-agent system (rebalancing + exit) is more sophisticated than most curators.
- Transparent, non-custodial ERC-4626 architecture.

---

## 4. Hyperithm (~$21M TVL, 3 vaults)

**Vaults:** USDC Apex, cbBTC Apex, USDC Core

### Background & Expertise
- Regulated digital asset manager established January 2018, headquartered in Tokyo and Seoul.
- Co-founded by Lloyd Lee (serial entrepreneur) and Sangrok Oh (ex-Morgan Stanley investment banker).
- Registered with Japan FSA (SPBQII operator) and Korea FIU (VASP license).
- Raised $11M Series B (2021) from Hashed, Coinbase Ventures, Samsung Next.
- Core business: quantitative trading with algorithmic, market-neutral strategies for institutional investors, HNWIs, listed companies, family offices.
- Launched Japan's first Bitcoin-denominated fund (April 2022).

### Yield Strategy
- **Moderate**: Institutional-grade lending strategy via proprietary liquidity allocation algorithm.
- Delivers ~6.7–7.8% APY on USDC vaults under current conditions.
- Can reliably deliver yields for up to $5M USDC per vault under current conditions.
- Plans for expanded markets including cbBTC exposure.

### Risk Framework
- **Contract-level technical review**: Before opening any new market, performs deep review of both the oracle and the collateral token.
- **Real-time monitoring bot**: Monitors markets continuously; triggers alerts and automatically removes liquidity on emergencies (e.g., depeg events).
- **Guardian role via Aragon DAO**: Enables emergency protocol actions.
- **Concentration controls**: Uses interest rate curves and caps on borrowing/supply per market.
- Rigorous whitelisting-based market selection.

### Unique Features
- Dual-regulated entity (Japan + Korea) — rare for a DeFi vault curator.
- Samsung Next and Coinbase Ventures backed — strong institutional pedigree.
- Quantitative/algorithmic trading background informs vault allocation.
- Asia-focused institutional distribution network.

---

## 5. Api3 (~$13M TVL, 3 vaults)

**Vaults:** Core USDC, dCOMP USDC

### Background & Expertise
- First-party oracle provider by design — approaches curation from a structurally different position than most curators.
- Already performs core curator functions (asset evaluation, price precision assessment) through oracle operations.
- Partnerships with data sources including CoinGecko and NCFX for multi-source pricing.

### Yield Strategy
- **Moderate**: Focuses on providing liquidity to high-quality assets that are currently underserved by existing curator strategies.
- Initial OEV-Boosted Market: wstETH collateral / USDC borrowing (highest historical liquidation activity on Morpho).
- Vaults exclusively allocate capital to OEV-Boosted Markets, benefiting from value recaptured via oracle-layer auctions.
- OEV rewards distributed monthly via Merkl to suppliers and borrowers.
- Commits own treasury capital into curated vaults — direct alignment with depositors.

### Risk Framework
- Routinely evaluates whether an asset can be supported safely at all, and determines the level of price precision required.
- Oracle infrastructure enables support for assets beyond what single providers typically offer.
- **OEV-enabled update flow**: Price feeds update as granularly as needed for precise, partial liquidations — reduces over-liquidation risk.

### Unique Features
- **Oracle Extractable Value (OEV) capture**: Internalizes value traditionally lost to MEV searchers/block builders, generating additional yield that other curators cannot access without subsidies.
- **Self-reinforcing flywheel**: Protocols capture OEV -> fund user incentives -> increased activity -> more liquidation events -> more OEV.
- Yearn Finance was inaugural curator partner for OEV-Boosted Vaults (received A rating alongside Steakhouse and Gauntlet).
- Structurally unique — no other curator is also an oracle provider.

---

## 6. AlphaPing (~$11M TVL, 4 vaults)

**Vaults:** USDC Forex V2, Frax USD Enhanced V2, APXUSD V2, LINK Enhanced V2

### Background & Expertise
- Swiss-based DeFi vault curation and liquidity strategy firm, founded 2017.
- One of the longest-running DeFi-native teams in the curator space.
- Trusted by Morpho, Euler, IPOR, and others.
- Operates as "an operator of mandate-driven on-chain credit systems."

### Yield Strategy
- **Moderate-to-aggressive**: Offers both "Core" (lower risk) and "Enhanced" (higher risk/yield) vault tiers.
- Mandate-driven model: Partners define scope and economics; AlphaPing handles deployment and enforcement.
- Capital executes through third-party protocols under rule-based constraints.
- Forex vaults suggest exposure to stablecoin pairs (USDf/USDC, sUSDf/USDC via Falcon Finance partnership).
- LINK Enhanced and Frax USD Enhanced suggest acceptance of more volatile collateral types for higher yields.

### Risk Framework
- **Constraint-first design**: Operations begin with explicit mandates encoded into protocol configuration.
- **Mechanical enforcement**: Risk boundaries and liquidation behavior enforced through protocol mechanics, not discretionary intervention.
- **Continuous operation**: Transaction-level execution rather than periodic reviews.
- **Observable outcomes**: All activity reflected through on-chain state for independent verification.
- Non-custodial, audited, strict collateralization logic across all vaults.
- Stress-tested: Processed $217.5M in withdrawals during a stress test window (Nov 1–8, 2025) for USDC and WETH CORE vaults.

### Unique Features
- Philosophy: "Risk is a matter of definition and enforcement rather than prediction or optimization" — explicitly anti-discretionary.
- Does NOT take custody, make discretionary decisions outside mandate, override protocol execution, or provide guarantees/insurance.
- Multi-protocol presence (Morpho, Euler, IPOR).
- Longest tenure among smaller curators (founded 2017).

---

## 7. Avantgarde (~$9.5M TVL, 3 vaults)

**Vaults:** USDC Conservative, USDC Dynamic, WETH Conservative

### Background & Expertise
- Crypto-native asset management firm building in DeFi since 2016.
- Co-founders of Enzyme Finance (formerly Melon Protocol) — one of the earliest DeFi asset management protocols.
- Decades of combined TradFi + DeFi experience.
- Strategic partners include Uniswap, Arbitrum, Nexus Mutual, Compound, Gitcoin.

### Yield Strategy
- **Conservative-to-moderate**: Two tiers — "Conservative" and "Dynamic."
- **USDC Conservative (AVGUSDCCORE)**: Allocates to the most liquid USDC markets across highest-quality collateral only.
- **WETH Conservative (AVGWETHCORE)**: Same approach for WETH markets — highest quality collateral, most liquid markets.
- **USDC Dynamic**: Likely accepts broader collateral types for higher yield (less documentation available).
- Balanced focus on sustainable yield generation and strategic diversification.

### Risk Framework
- **Data-driven market selection**: Uses on-chain metrics to identify markets meeting criteria for liquidity, security, and yield potential.
- **Conservative concentration limits**: Caps capital per market to avoid over-concentration.
- **Dynamic rebalancing**: Continuously monitors conditions and adjusts allocations for best risk-adjusted returns.
- Non-custodial approach throughout.

### Unique Features
- Enzyme Finance heritage — among the very oldest DeFi teams (2016).
- Clear Conservative vs. Dynamic tier structure gives depositors risk-level choice.
- Strong DAO partnership network (Uniswap, Arbitrum, Compound) suggests integration potential.
- Origin Protocol (OUSD) evaluated onboarding Avantgarde USDC Core vault as an OUSD strategy — vote of confidence.

---

## 8. Stake DAO (~$5.7M TVL, 1 vault)

**Vault:** frxUSD v2 (10.83% net APY)

### Background & Expertise
- Decentralized protocol launched January 2021.
- Specializes in boosted access to blue-chip DeFi: Curve, Pendle, Balancer, Yield Basis.
- Core competency in veToken economics and boosted LP strategies.
- Holds significant veToken positions (veCRV, veBAL, etc.) through Liquid Lockers.

### Yield Strategy
- **Aggressive**: High-yield approach leveraging boosted LP positions as collateral.
- Uses Morpho infrastructure to build a lending layer allowing users of Curve, Pendle, etc. to borrow against their boosted LPs.
- frxUSD vault deployed in "stealth mode" February 2026.
- Markets designed to generate high yields vs. vanilla markets due to high-yield collateral types (boosted LP tokens).
- Also deployed several new Morpho markets with frxUSD as collateral.
- Achieved >$5M deposits across three frxUSD-related markets.
- Completed Morpho x Stake DAO: Factory for Curve LP Integration through OnlyBoost V2 grant.

### Risk Framework
- Limited public documentation on formal risk framework for Morpho vaults specifically.
- Relies on established DeFi protocol expertise (5+ years managing Curve/Pendle positions).
- OnlyBoost feature optimizes reward distribution and boosting mechanics.

### Unique Features
- **10.83% net APY** — highest yield among curators surveyed, reflecting aggressive strategy.
- **Unique collateral niche**: Boosted LP tokens as collateral is distinctive — no other curator focuses here.
- veToken-powered boost mechanics create structural yield advantage unavailable to other curators.
- Votemarket for Pendle deployed as part of product development.
- Risk note: Higher yields come from more exotic collateral; less battle-tested than blue-chip collateral markets.

---

## 9. Yearn (~$4.9M TVL, 2 vaults)

**Vaults:** OG USDC, OUSD Vault V2

### Background & Expertise
- One of the most recognized DeFi protocols, pioneered automated yield optimization (launched 2020).
- Started curating on Morpho to ensure strategies align with internal risk appetites.
- Yearn Curation originated from an internal need to handle risk scores for Yearn strategies depositing into Morpho Vaults.
- OEV-boosted USDC vault received A rating (alongside Steakhouse and Gauntlet).

### Yield Strategy
- **Moderate (OG tier)**: "Risk level 2" — limited "risk level 3" allocations for enhanced yield.
- Three-tier system across Morpho: **Yearn** (blue-chip, lowest risk), **Yearn OG** (moderate risk), **Yearn Degen** (risk level 3+).
- Automated hourly reallocation: Systems check and shift funds when APY improvements justify gas costs.
- Always targets max 95% utilization to maintain liquidity while preserving yields.
- Auto-compounds Morpho rewards into more underlying assets through corresponding Yearn vaults.
- Also curates OEV-Boosted vaults in partnership with Api3.

### Risk Framework
- **Supply caps**: Per-market exposure limits adjusted based on real-time liquidity and borrower liquidation proximity.
- **Collateral monitoring**: Evaluates risky positions' collateral against available DEX liquidity to set caps.
- **72-hour timelock** for major changes; designated Guardian, Reallocator, Owner roles.
- **Automated monitoring**: Tracks governance activities, peg stability for LSTs, market risk metrics, bad debt levels via GitHub Actions and Tenderly Alerts.
- Data-driven: On-chain data and simulations for market liquidity analysis.

### Unique Features
- Brand recognition and track record unmatched among smaller curators.
- Multi-tier risk structure (Yearn / OG / Degen) offers depositors clear risk-level selection.
- Automated monitoring infrastructure (GitHub Actions, Tenderly) more sophisticated than most.
- Api3 OEV partnership brings unique yield source.
- Lower TVL on Morpho ($4.9M) relative to brand size — Morpho is a small part of broader Yearn ecosystem.

---

## 10. Keyrock (~$1.8M TVL, 1 vault)

**Vault:** USDC

### Background & Expertise
- Founded Brussels 2017; leading digital asset market maker.
- 170+ employees across 37 countries; executes 550,000+ trades daily.
- Provides liquidity on 85+ centralized and decentralized exchanges.
- Daniel Fallis leads DeFi Credit division.
- Team includes DeFi natives and PhDs with diverse quantitative backgrounds.

### Yield Strategy
- **Conservative**: Puts idle trading inventory (USDC from margin pre-positioning, settlement cycles, inventory buffers) to work in Morpho lending markets.
- Two vaults deployed: Keyrock USDC Vault (v1) and Keyrock USDC Vault V2 (flexible allocation across current and future Morpho protocols, supporting both variable and fixed rates).
- Dual-market perspective: operates as both liquidity supplier and borrower, informing allocation decisions.

### Risk Framework
- **Proprietary asset modeling**: Models collateral assets with internal quantitative systems to meet highest risk management standards.
- **Conservative cap expansion**: Initial capital caps start small and expand only after favorable performance metrics.
- **On-chain guardian controls**: Allocation changes have guardian pause/veto capabilities.
- Transparent, auditable on-chain operations.

### Unique Features
- **Market maker perspective**: Unique position as a major market maker curating vaults — understands both lending and borrowing sides deeply.
- Internal balance sheet deployment first, then opened strategy to external depositors.
- Fixed-rate support in V2 distinguishes from most curators (variable-rate only).
- Smallest TVL ($1.8M) suggests early stage; may grow as strategy matures.
- Plans to make strategy fully transparent to global market participants.

---

## Comparative Summary

| Curator | TVL | Vaults | Style | Background | Unique Edge |
|---------|-----|--------|-------|------------|-------------|
| August Digital | $25M | 2 | Moderate | Prime brokerage infra | Institutional execution + Upshift retail access |
| Clearstar | $21M | 3 | Moderate-Aggressive | Swiss asset mgmt ($1B+ AUM) | TradFi pedigree + Hypernative security |
| kpk | $21M | 4 | Conservative-Moderate | DAO treasury mgmt ($1B+) | Agent-powered vaults, 35-46% yield uplift |
| Hyperithm | $21M | 3 | Moderate | Regulated (Japan/Korea) | Dual-regulated, Samsung/Coinbase backed |
| Api3 | $13M | 3 | Moderate | Oracle provider | OEV capture — structural yield advantage |
| AlphaPing | $11M | 4 | Moderate-Aggressive | Swiss DeFi-native (2017) | Mandate-driven, anti-discretionary |
| Avantgarde | $9.5M | 3 | Conservative-Moderate | Enzyme Finance founders (2016) | Oldest DeFi team, Conservative/Dynamic tiers |
| Stake DAO | $5.7M | 1 | Aggressive | veToken/Curve specialist | Boosted LP collateral, 10.83% APY |
| Yearn | $4.9M | 2 | Moderate | DeFi pioneer (2020) | Brand, multi-tier risk, Api3 OEV partnership |
| Keyrock | $1.8M | 1 | Conservative | Market maker (Brussels) | Market maker perspective, fixed-rate support |

## Key Observations

1. **Swiss cluster**: Three curators (Clearstar, AlphaPing, Avantgarde via Enzyme) have Swiss connections, reflecting Switzerland's crypto-friendly regulatory environment.

2. **Multi-protocol trend**: Several curators (Clearstar, AlphaPing, kpk) operate across Morpho, Euler, IPOR — not locked into one protocol.

3. **Automation is differentiating**: kpk's agent-powered vaults (35-46% yield uplift) and Yearn's automated monitoring show that real-time optimization is becoming table stakes.

4. **Oracle innovation**: Api3's OEV capture is a genuinely novel yield source — structural advantage no other curator can replicate without being an oracle provider.

5. **Risk-tier clarity varies**: Yearn (3 tiers) and Avantgarde (Conservative/Dynamic) offer clear depositor choice; others are less explicit about risk levels.

6. **Stake DAO's 10.83% APY** stands out but uses exotic collateral (boosted LP tokens) — higher risk profile than blue-chip collateral vaults.

7. **Institutional vs. DeFi-native divide**: August Digital, Hyperithm, and Keyrock come from institutional/TradFi backgrounds; AlphaPing, Yearn, Stake DAO are DeFi-native. kpk and Avantgarde bridge both worlds.

8. **Low TVLs relative to brand**: Yearn ($4.9M on Morpho) and Keyrock ($1.8M) have far more brand recognition than their Morpho TVLs suggest — Morpho curation may be a secondary activity for these teams.
