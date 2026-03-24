# Gauntlet -- Morpho Vault Curator

*Researched: 2026-03-24*

## Company Background

**Gauntlet** is a DeFi risk management and simulation platform founded in **June 2018** by **Tarun Chitra** (CEO), with co-founder **Rei Chiang** (CTO) and **John Morrow** (COO).

### Founder: Tarun Chitra
- B.A./B.S. from Cornell University (mathematics and physics)
- Worked at D. E. Shaw Research (2011-2016), building ASICs for molecular dynamics simulations
- Worked at Vatic Labs (quantitative trading)

### Funding
- **Series B** (March 2022): $23.8M led by Ribbit Capital, with Polychain Capital and Paradigm
- Valuation: **$1 billion** at Series B
- ~75 employees

### Track Record
- One of DeFi's earliest risk management firms (since 2018)
- Risk manager for Aave, Compound, Uniswap, MakerDAO, NEAR
- Left Aave Feb 2024; pivoted to Morpho curation within days
- Morpho Vaults grew from **$0 to ~$1B TVL** within 18 months
- **Third-largest curator** on Morpho by assets managed
- $1.4B+ in onchain allocations overall

---

## Vault Lineup on Morpho

70+ vaults across 6 chains: Ethereum, Base, Arbitrum, OP Mainnet, Katana, Unichain.

### Key Stablecoin Vaults (Ethereum)

| Vault | Tier | TVL | Net APY | Perf Fee |
|-------|------|-----|---------|----------|
| USDC Prime | Prime | ~$69M | ~2.97% | 0% |
| USDT Frontier | Frontier | ~$19M | ~4.15% | varies |
| USDT Core/Balanced | Balanced | ~$12M | ~3.57% | 15% |
| USDC Core/Balanced | Balanced | ~$5.8M | ~7.09% | 15% |
| USDC Frontier | Frontier | ~$3.3M | highest | varies |

---

## Vault Tier Definitions

### Prime (Lowest Risk)
- Blue-chip, highly liquid assets only (cbBTC, WBTC, wstETH)
- Optimized for risk-adjusted yield with minimal insolvency risk
- Stress test (Nov 2025): $0 bad debt, 53% withdrawable liquidity

### Balanced (formerly "Core") -- Mid-Risk
- Mix of blue-chip + smaller-cap collateral (USD0++, sUSDe, MKR, tBTC)
- Higher yield with low insolvency risk
- Stress test: TVL increased 35% (flight-to-quality), earned 13.3% APY

### Frontier (Highest Risk)
- Higher-volatility markets (syrupUSDC, sdeUSD, PT-sdeUSD, PT-sUSDE)
- Highest risk-optimized yields
- Stress test: Temporary liquidity tightening (~6 hours), earned 15.0% APY

---

## Risk Framework & Methodology

### Agent-Based Simulations (ABS)
Core technology: proprietary Agent-Based Simulation platform
- Models market scenarios and user interactions within DeFi protocols
- Agents make rational, profit-maximizing actions against forked blockchain state
- Proprietary Python DSL (comparable to PyTorch for ML) for defining agent behavior
- Thousands of simulations run daily

### Risk Factors Evaluated
DEX liquidity, volatility/slippage, utilization rates, collateral quality, LLTV settings, oracle reliability, network congestion

### Core Risk Metrics
1. **Insolvencies**: Protocol debt that cannot be recovered
2. **Liquidations**: Proxy for user capital lost
3. **Borrow Usage**: Protocol revenue and capital utilization

### Operational Risk Management
- 24/7 monitoring with real-time telemetry
- Daily optimization and continuous surveillance
- Dynamic rate adjustments during crises
- Biweekly formal parameter reviews

---

## Stress Test Performance

### $775M USDT Supply Event (October 2025)
- Two USDT vaults absorbed $775M in a single transaction (40x TVL increase)
- APY dropped 70%+; full recovery within 10 days through active curation
- Borrowed amounts grew 8x from $89M to $716M

### November 2025 Liquidity Stress
- Zero exposure to impaired assets (Stream/xUSD)
- USDC Prime: $0 bad debt, processed $42.8M in withdrawals (40% TVL) within 48 hours
- Balanced TVL increased 35% while competitor vaults lost 60%+

---

## Gauntlet vs Sentora

Gauntlet and Sentora are **separate companies** with no corporate relationship. Both serve as independent Morpho curators and both serve institutional clients (e.g., Kraken's DeFi Earn uses both).

---

## Sources

- [Gauntlet website](https://www.gauntlet.xyz/)
- [Gauntlet VaultBook](https://vaultbook.gauntlet.xyz/vaults/morpho-vaults)
- [Curation methodology](https://vaultbook.gauntlet.xyz/vaults/morpho-vaults/curation-methodology-and-risk-factor-overview)
- [Morpho curator profile](https://morpho.org/stories/gauntlet/)
- [Under the Hood methodology](https://www.gauntlet.xyz/resources/under-the-hood-unpacking-our-morpho-vault-curation-methodology)
- [Frontier vaults announcement](https://www.gauntlet.xyz/resources/introducing-gauntlet-frontier-vaults-on-the-hunt-for-defi-yields)
- [$775M supply event](https://www.gauntlet.xyz/resources/sustainable-apys-at-scale-how-gauntlets-active-curation-on-morpho-handled-a-775-million-supply-event)
- [Nov 2025 stress report](https://www.gauntlet.xyz/resources/market-report-liquidity-stress-period-nov-2025)
