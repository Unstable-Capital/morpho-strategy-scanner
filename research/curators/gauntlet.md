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

---

## Job Opportunities

### Open Positions (as of 2026-03-29)

**Source: [Gauntlet Careers Page](https://www.gauntlet.xyz/careers)**

1. **Head of Talent** — New York / Remote | Full-time
   > Drive Gauntlet's recruiting strategy to find, engage, and hire top crypto talent globally. Build recruiting processes and people management programs from the ground up. Hire and train junior employees on the Talent Acquisition team. Requires experience recruiting for highly specialized technical talent (crypto experience preferred but not required), deep knowledge across the entire candidate lifecycle, and a data-driven approach to decision-making. Salary: $175,000--$200,000 + equity. Remote-first (US & Canada), 100% paid medical/dental/vision.

2. **DeFi Business Development Representative** — New York / Remote | Full-time
   > Secure partnerships for Gauntlet products with fintechs, exchanges, wallets, DeFi protocols, and others. Execute aggressive outbound partnership strategies, own the full sales cycle from lead to close, meet quarterly revenue/TVL KPIs. Work with Product, Engineering, Data Science, and Finance teams. Requires 4+ years work experience with 2+ years in partnerships/BD/sales at a technology company or financial institution. Salary: $120,000--$140,000 + equity.

3. **Senior Software Engineer: Trading Infrastructure** — New York / Remote | Full-time
   > Build the backbone of high-performance derivatives trading infrastructure. Work with experienced trading and finance professionals on critical systems managing real capital in live crypto markets. Requires 6+ years professional software engineering, strong Python/Rust/TypeScript proficiency, experience building low-latency or high-throughput systems, designing scalable distributed systems, and hands-on Web3 experience with smart contracts and on-chain data. Salary: $185,000--$225,000 + equity.

4. **Software Engineer: Application & Systems (Gauntlet App)** — New York / Remote | Full-time
   > Build the next-generation DeFi dApp enabling users to interact directly with vaults. Part of a newly formed product pod focused on evolving the dashboard into a revenue-connected product. Requires proficiency in TypeScript and React (Next.js a plus), strong understanding of blockchain/DeFi protocols, proven ability to design user-centric applications. Salary: $165,000--$205,000 + equity.

5. **Product Manager, Data and Reporting** — Remote | Full-time
   > Own the productization of Gauntlet's core metrics for internal decision making and external transparency. Ensure Gauntlet App metrics align with third-party aggregators (DefiLlama parity), publish and govern a company-wide metrics catalog, establish data QA gates (anomaly detection, backtesting, schema validation), train stakeholders, and coordinate with Communications and BD on public reporting. Requires 3+ years in Product Management or Data Product roles with end-to-end ownership of metrics/reporting in fintech, crypto, or analytics-heavy products. Engineering degree or equivalent experience required. Salary: $170,000--$190,000 + equity.

**Source: [LinkedIn (Gauntlet)](https://www.linkedin.com/company/gauntlet-xyz/jobs)**

Same positions as listed on the careers page, cross-posted to LinkedIn.

**Source: [web3.career — Gauntlet](https://web3.career/web3-companies/gauntlet)**

The following additional positions are listed on web3.career (some may be cross-posted from the Gauntlet careers page or Lever board):

6. **Accounting Lead** — Remote | Full-time | $120,000--$140,000
7. **Director of Security** — New York | Full-time | $148,000--$151,000
8. **Technical Recruiter** — Remote | Full-time | $135,000--$155,000
   > Identify, attract, and close top-tier engineering talent in crypto. Operate as a strategic partner to help scale teams.
9. **Quant Research Engineer (New Grad)** — Remote | Full-time | $120,000--$150,000
   > Requires Bachelor's or Master's in CS, Mathematics, Physics, EE, or related quantitative field with expected 2026 graduation. Strong Python programming abilities.
10. **Protocol Strategist** — Remote (NYC/LA/SF) | Full-time | $140,000--$175,000
11. **Software Engineer: Infrastructure** — Remote | Full-time | $165,000--$205,000
12. **Software Engineer: Data** — Remote | Full-time | $165,000--$205,000
13. **DeFi Researcher** — Remote | Full-time | $165,000--$205,000
14. **Trading Portfolio Operations Lead** — Singapore | Full-time | $68,000--$90,000
15. **Engineering Manager, Research** — Remote | Full-time | $180,000--$220,000

**Source: [cryptocurrencyjobs.co — Gauntlet](https://cryptocurrencyjobs.co/startups/gauntlet/)**

*No active positions found* (all previous listings marked as closed). The same positions appear on web3.career and Gauntlet's direct careers page.

**All positions** are remote-first (US & Canada unless otherwise noted), with benefits including 100% paid medical/dental/vision premiums, regular company retreats, and cross-country office visit perks.
