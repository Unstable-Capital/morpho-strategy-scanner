# Gauntlet -- Morpho Vault Curator Research

*Researched: 2026-03-24*

---

## 1. Company Background

**Gauntlet** is a DeFi risk management and simulation platform founded in **June 2018** by **Tarun Chitra** (CEO), with co-founder **Rei Chiang** (CTO) and **John Morrow** (COO).

### Founder: Tarun Chitra
- B.A./B.S. from Cornell University (mathematics and physics)
- Worked at **D. E. Shaw Research** (2011-2016) as Scientific Associate and Programmer, building ASICs for molecular dynamics simulations
- Discovered Bitcoin in 2011 when ASIC mining rigs delayed DESRES production timelines
- Worked at **Vatic Labs** (quantitative trading)
- In 2017, began building simulations for crypto protocols; saw product opportunity and raised a VC round in 2018

### Funding
- **Series B** (March 2022): $23.8M led by Ribbit Capital, with Polychain Capital and Paradigm participating
- Valuation pushed to **$1 billion** at Series B
- ~75 employees

### Track Record
- One of DeFi's earliest and most trusted risk management firms (since 2018)
- Managed risk for the largest DeFi protocols: **Aave, Compound, Uniswap, MakerDAO, NEAR**
- Left Aave in February 2024 citing "inconsistent" DAO objectives; pivoted to Morpho curation within days
- Morpho Vaults grew from **$0 to ~$1B TVL** within 18 months of launch
- Currently the **third-largest curator** on Morpho by assets managed
- Manages **$1.4B+ in onchain allocations** overall

### Other Ventures
- **Aera** (founded 2023 by Tarun Chitra): decentralized protocol for DAO treasury management. Raised $8M from Jump Crypto and Bain Capital Crypto.
- **Robot Ventures**: Tarun Chitra is also a venture partner

---

## 2. Vault Lineup on Morpho

Gauntlet curates **70+ vaults** across **6 chains**: Ethereum, Base, Arbitrum, OP Mainnet, Katana, and Unichain. Their vault strategies span crypto-native assets and tokenized real-world assets (treasuries, private credit).

### Key Stablecoin Vaults (Ethereum Mainnet)

| Vault | Tier | TVL | Net APY | Perf Fee | Address |
|-------|------|-----|---------|----------|---------|
| USDC Prime | Prime | ~$69M | ~2.97% | 0% | `0xdd0f28e19C1780eb6396170735D45153D261490d` |
| USDT Frontier | Frontier | ~$19M | ~4.15% | varies | -- |
| USDT Core/Balanced | Balanced | ~$12M | ~3.57% | 15% | `0xE571B648569619566CF6ce1060C97B621CB635D3` |
| USDC Core/Balanced | Balanced | ~$5.8M | ~7.09% | 15% | `0x8eB67A509616cd6A7c1B3c8C21D48FF57df3d458` |
| USDC Frontier | Frontier | ~$3.3M | highest | varies | -- |

*Note: TVL and APY figures are point-in-time snapshots; actual values fluctuate continuously.*

### Other Notable Vaults
- **WETH Prime** (gtWETH): Recursive LST yield strategies (wstETH collateral)
- **MKR Blended** (gtUSDCmkr): MKR collateral markets
- **Gauntlet USD Alpha** (gtUSDa): Cross-chain USD strategy
- Vaults also deployed on Base, Arbitrum, Katana, and Unichain

### Fee Structure
- Performance fees range from **0%, 5%, to 10%** depending on the vault
- Initial launches (March 2024) had **0% fees for the first 6 months**
- Some Core/Balanced vaults charge **15% performance fee** on interest earned
- Fees are on yield generated, not on principal

---

## 3. Vault Tier Definitions: Prime vs. Balanced (Core) vs. Frontier

Gauntlet categorizes its Morpho lending vaults into three risk tiers. Note: "Balanced" is the current Gauntlet name; Morpho UI still shows "Core."

### Prime (Conservative / Lowest Risk)
- **Objective**: Optimize for risk-adjusted yield with minimal risk of insolvent debt, even under extreme market conditions
- **Collateral**: Only blue-chip, highly liquid assets
  - Example (USDC Prime): cbBTC, WBTC, wstETH only
- **Target user**: Institutional, conservative capital seeking safe yield
- **Risk profile**: Very low insolvency risk; largest allocations to most liquid markets
- **Stress test result** (Nov 2025): $0 bad debt, ~53% withdrawable liquidity maintained, processed $42.8M (40% of TVL) in withdrawals within 48 hours

### Balanced (formerly "Core") -- Mid-Risk
- **Objective**: Higher yield with low insolvency risk, blending large-cap and smaller-cap collateral markets
- **Collateral**: Mix of blue-chip + alternative/smaller-cap assets
  - Example (USDC Core): USD0++, sUSDe, MKR, tBTC, and other mid-tier collateral
- **Exposure limits**: Exposure to any single asset kept within acceptable bounds per risk guidelines
- **Risk profile**: Incrementally more risk than Prime in exchange for better yields
- **Stress test result** (Nov 2025): TVL increased 35% during stress (flight-to-quality), earned 13.3% APY during stress week

### Frontier (Aggressive / Highest Risk)
- **Objective**: Target the highest risk-optimized yields across Morpho Markets
- **Collateral**: Potentially higher-volatility markets with liquidity risks
  - Example (USDC Frontier): syrupUSDC, sdeUSD, PT-sdeUSD, PT-sUSDE (Maple, Elixir, Pendle yield tokens)
- **Risk profile**: Higher risk of insolvency in exchange for greater returns
- **Additional yield sources**: MORPHO incentives, partner token rewards (e.g., syrupUSDC from Maple Finance)
- **Stress test result** (Nov 2025): Temporary liquidity tightening (~6 hours), earned 15.0% APY during stress week
- **Safeguards**: Still requires certified audits, due diligence, active curation

### Tier Comparison Summary

```
Risk:    Prime (lowest) --> Balanced/Core --> Frontier (highest)
Yield:   Prime (lowest) --> Balanced/Core --> Frontier (highest)
Collateral quality: Blue-chip only --> Mixed --> Alternative/novel
Insolvency risk:    Minimal --> Low --> Moderate
```

---

## 4. Risk Framework & Methodology

### 4.1 Agent-Based Simulations (ABS)

Gauntlet's core technology is a proprietary **Agent-Based Simulation** platform:

- **What it does**: Models market scenarios and user interactions within DeFi protocols
- **How it works**:
  1. A set of "agents" (code mimicking actual user behavior) make rational, profit-maximizing actions against DeFi protocols
  2. At each time step, agents observe environment variables and on-chain contract state
  3. Each agent acts according to rule sets; the simulation submits transactions to a **forked blockchain** and updates smart contract state
  4. Simulations run against actual Ethereum smart contracts via a modified EVM
- **Technology stack**: Proprietary **Python DSL** (comparable to PyTorch for ML) for defining agent behavior models (borrowers, liquidators, etc.)
- **Scale**: Thousands of agent-based simulations run daily

### 4.2 Risk Factors Evaluated

The curation methodology evaluates:

- **DEX liquidity**: Can liquidations be supported without significant market disruption?
- **Volatility and slippage**: Historical and implied volatility of collateral assets
- **Utilization rates**: Prevention of over-leverage
- **Collateral asset quality**: Blue-chip vs. alternative classification
- **LLTV (Liquidation Loan-to-Value)**: Threshold settings per market
- **Oracle reliability**: Selection and validation of price oracles
- **Network congestion**: Impact on liquidation execution

### 4.3 Core Risk Metrics

Three primary metrics drive parameter optimization:

1. **Insolvencies**: Protocol debt that cannot be recovered -- the biggest risk
2. **Liquidations**: Proxy for user capital lost to liquidators during market stress
3. **Borrow Usage**: Indicator of protocol revenue and capital utilization

### 4.4 Parameter Recommendation Process

1. **Data Collection**: ETL pipelines aggregate current market data, borrower info, liquidity metrics
2. **Baseline Simulation**: Run simulations with existing parameters to establish current risk/efficiency baseline
3. **Iterative Testing**: Test numerous parameter combinations across the search space
4. **Optimization**: Apply objective function to identify parameters maximizing desired outcomes
5. **Quality Assurance**: Data scientists manually validate recommendations before deployment

### 4.5 Operational Risk Management

- **24/7 monitoring**: Real-time telemetry tracks market conditions continuously
- **Daily optimization**: Continuous surveillance with active rebalancing
- **Risk-off approach**: Continuous DEX liquidity checks ensure liquidation feasibility
- **Yield optimization**: Monitor yield curves, utilization patterns, reallocation opportunities
- **Dynamic rate adjustments**: Adaptive interest rates reflexively adjust borrowing demand during crises
- **Biweekly adjustments**: Formal parameter reviews informed by modeling and analytics

### 4.6 Vault Curation Actions

Three primary levers for vault management:

1. **Adding markets**: Expand collateral options to increase borrow demand
2. **Rebalancing allocations**: Shift capital between markets for optimal risk-adjusted returns
3. **Adjusting market caps**: Limit exposure to individual markets

---

## 5. Stress Test Performance (Case Studies)

### Case Study 1: $775M USDT Supply Event (October 2025)

- **Event**: On October 30, 2025, two USDT vaults absorbed **$775M** in a single transaction (40x TVL increase)
  - USDT Prime: +$314M (22x increase)
  - USDT Balanced: +$470M (80x increase)
- **Immediate impact**: APY dropped 70%+ as supply flooded without matching borrow demand
- **Response within 48 hours**:
  - Launched new collateral markets (cbBTC/USDT, thBILL/USDT)
  - Whitelisted sUSDS/USDT market
  - Rebalanced allocations using optimization engine
  - Coordinated with Morpho and liquidity provider networks to attract borrowers
- **Result**: Full APY recovery within **10 days**; borrowed amounts grew 8x from $89M to $716M
- **Key takeaway**: Active curation, not passive algorithms, drove recovery

### Case Study 2: November 2025 Liquidity Stress (Stream/xUSD Insolvency)

- **Event**: Largest liquidation event in DeFi history + Stream (xUSD) protocol insolvency
- **Gauntlet performance**:
  - **Zero exposure** to impaired assets (Stream/xUSD)
  - USDC Prime: $0 bad debt, 53% withdrawable liquidity, processed $42.8M in withdrawals (40% TVL) within 48 hours
  - Balanced TVL **increased 35%** (flight-to-quality) while competitor vaults lost 60%+
  - Elevated yields during stress: 13.3% APY (Balanced), 15.0% APY (Frontier) vs. 3-month averages of 8.1% and 9.3%

---

## 6. Gauntlet and Sentora -- Relationship Clarification

**Sentora is NOT a spin-off of Gauntlet.** They are separate companies operating in similar DeFi risk management spaces.

### Sentora
- Formed from the **merger of IntoTheBlock and Trident Digital** (announced May 2025)
- Raised **$25M Series A** from New Form Capital, Ripple, and Tribe Capital
- Combines IntoTheBlock's analytics ($3B+ in institutional deployments) with Trident's liquidity structuring
- Provides institutional DeFi platform: yield strategies, compliance, risk management, structured products
- Also curates vaults on Morpho (separate from Gauntlet)

### Overlap
- Both serve as **independent risk managers/curators** in DeFi
- Both curate vaults on Morpho
- Both serve institutional clients (e.g., Kraken's DeFi Earn uses both as risk managers)
- No ownership, spin-off, or corporate relationship between them

---

## 7. Key Resources

- **Gauntlet website**: https://www.gauntlet.xyz/
- **Gauntlet VaultBook** (transparency docs): https://vaultbook.gauntlet.xyz/vaults/morpho-vaults
- **Curation methodology**: https://vaultbook.gauntlet.xyz/vaults/morpho-vaults/curation-methodology-and-risk-factor-overview
- **Morpho curator profile**: https://morpho.org/stories/gauntlet/
- **Under the Hood (methodology)**: https://www.gauntlet.xyz/resources/under-the-hood-unpacking-our-morpho-vault-curation-methodology
- **Frontier vaults announcement**: https://www.gauntlet.xyz/resources/introducing-gauntlet-frontier-vaults-on-the-hunt-for-defi-yields
- **$775M supply event**: https://www.gauntlet.xyz/resources/sustainable-apys-at-scale-how-gauntlets-active-curation-on-morpho-handled-a-775-million-supply-event
- **Nov 2025 stress report**: https://www.gauntlet.xyz/resources/market-report-liquidity-stress-period-nov-2025
- **Parameter methodology**: https://www.gauntlet.xyz/resources/gauntlets-parameter-recommendation-methodology
- **Applied Research 2025 recap**: https://www.gauntlet.xyz/resources/gauntlet-applied-research-2025-recap-leading-growth-optimization-and-risk-management-in-defi
- **RWA optimization**: https://www.gauntlet.xyz/resources/enhancing-rwa-returns-with-gauntlets-optimization-engine

### Morpho Vault Pages (Ethereum)
- USDC Prime: https://app.morpho.org/ethereum/vault/0xdd0f28e19C1780eb6396170735D45153D261490d/gauntlet-usdc-prime
- USDC Core: https://app.morpho.org/ethereum/vault/0x8eB67A509616cd6A7c1B3c8C21D48FF57df3d458/gauntlet-usdc-core
- USDT Prime: https://app.morpho.org/ethereum/vault/0x8CB3649114051cA5119141a34C200D65dc0Faa73/gauntlet-usdt-prime
- USDT Balanced: https://app.morpho.org/ethereum/vault/0xE571B648569619566CF6ce1060C97B621CB635D3/gauntlet-usdt-balanced
