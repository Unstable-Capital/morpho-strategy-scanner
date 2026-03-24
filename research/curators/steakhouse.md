# Steakhouse Financial -- Morpho Vault Curator

## Who Is Steakhouse Financial?

Steakhouse Financial is a DeFi advisory and research firm specializing in institutional-grade risk curation across DeFi and traditional finance assets. They are the **largest vault curator on Morpho**, managing ~51 vaults across Ethereum, Base, Katana, Polygon, Unichain, and Arbitrum with over **$1.5 billion in total deposits**. The company operates with fewer than 20 people and generates $0.5M+ in annual recurring revenue.

### Founding Team

- **Sebastien Derivaux** (Co-Founder, "Chef") -- PhD in Data Science, created the first decentralized Core Unit at MakerDAO focused on RWA and financial reporting
- **Adrian Cachinero Vasiljevic** (Co-Founder) -- Previously at Goldman Sachs and Bain & Company
- **Mark Phillips** (Co-Founder and Partner)
- **Sonya Kim** (Chef/leadership role)

### Track Record

- Pioneered tokenized RWAs by onboarding US treasuries and private credit to MakerDAO ($2.5B+ in RWA)
- Advisory clients: Coinbase, Sky, Lido, Ethena
- Pioneered the first private credit repo strategy in DeFi
- Grew Fasanara's mF-ONE from $0 to $75M TVL in under two months
- Feb 5, 2026: Processed $108.5M in liquidations in a single day across ~$1.7B in deposits with every vault maintaining full redeemability

---

## Risk Management Framework

### Three-Pillar Approach

1. **Market Selection and Configuration** -- Initial collateral vetting and market creation
2. **Vault Setup and Controls** -- Structural safeguards (timelocks, guardians, multisig)
3. **Portfolio Monitoring and Reallocation** -- Ongoing oversight, liquidity optimization, automated alerting

### Five Risk Assessment Dimensions

1. Credit Risk -- Probability of loss
2. Operational Risk -- Lindy effect, audit coverage, economic transparency
3. Governance Risk -- Decentralization, social risk
4. Technical Risk -- Smart contract risk, oracle quality
5. Quantitative Liquidity Risk Modeling

### Collateral Rating System (Three-Layer Model)

Final Market Rating (FMR) uses a **"worst-of" approach** across Asset Layer, Platform Layer, and Market Layer.

| Rating | Classification | Vault Eligibility |
|--------|---------------|-------------------|
| **AA** | Prime | Eligible for Prime vaults |
| **A** | Prime | Eligible for Prime vaults |
| **BB** | High Yield | Eligible for High Yield vaults |
| **B** | High Yield | Eligible for High Yield vaults |
| **CC** | Constrained | Strict monitoring, max 25% concentration |
| **C** | Excluded | Not included in any publicly distributed vault |

### Governance and Security Controls

- **Owner Multisig**: Safe multisig with 5-signature quorum
- **Prime Vault Timelock**: 7-day (exceeds protocol minimum of 3 days)
- **High Yield Vault Timelock**: 3-day
- **Aragon DAO Guardian**: Vault depositors can veto critical curator actions. Recognized as best-in-class by Credora
- **Credora Ratings**: 5 of 6 "A+" ratings from Credora

---

## Vault Lineup on Morpho

### Product Taxonomy

**By Risk Mandate:** Prime | High Yield | Turbo
**By Liquidity Profile:** Instant (variable-rate, immediate redemption) | Term (fixed-rate, redemption timelocks)

### Flagship Branded Vaults

| Vault | TVL | Net APY | Tier |
|-------|-----|---------|------|
| Reservoir USDC | ~$78M | ~5.54% | High Yield (Partnership) |
| Prime Instant WETH | ~$20M | ~1.49% | Prime |
| Prime Instant EURCV | ~$19M | ~0.27% | Prime |
| High Yield Instant USDC | ~$17M | ~8.31% | High Yield |
| Grove x Steakhouse USDC | ~$15M | ~3.01% | High Yield (Partnership) |
| Prime Instant USDT | ~$12M | ~3.27% | Prime |

### Partnership Vaults

Curates for: Coinbase, Ramp Network, Safe, Farcaster, Grove, Reservoir/FortunaFi, Crypto.com, InfiniFi, Tron/HTX

### Scale Across Networks

- Mainnet USDC Prime Instant: ~$317M total deposits, ~3.71% APY
- Base USDC Prime Instant: ~$314M total deposits, ~4.05% APY
- Total across all vaults: ~$1.5B

---

## Vault Tier Details

### Prime Instant
- Blue-chip collateral only (AA/A rated): wstETH, WBTC, cbBTC, USYC, wUSDM
- 7-day timelock, Aragon DAO guardian veto
- 5% performance fee (non-yield-bearing); 10% (yield-bearing)
- DeFi equivalent of a money market fund

### High Yield Instant
- Broader collateral (CC+ rated): tokenized private credit, structured products, yield-bearing stablecoins
- 3-day timelock
- 10% performance fee
- CC-rated assets capped at 25%; B/BB at 50%
- Max 3-month individual position maturity

### Dual-Engine Strategy
Rotates capital between crypto lending and RWA lending based on market conditions.

---

## Key Strengths

1. Institutional credibility (Goldman Sachs, Bain alumni)
2. RWA expertise (pioneered $2.5B MakerDAO portfolio)
3. Governance best practices (7-day timelocks, Aragon DAO guardian, Credora A+)
4. Scale (51 vaults, $1.5B TVL)
5. Battle-tested ($108.5M liquidations in one day)
6. Broad institutional adoption (Coinbase, Ramp, Crypto.com, Safe)

## Key Risks

1. Concentration risk (single curator, <20 people, $1.5B+)
2. High Yield collateral quality (CC-rated assets, tail risks)
3. Cross-chain complexity (6 chains)
4. Performance fee structure (5-10%)
5. RWA dependency (private credit carries credit risk)

## Sources

- [Morpho x Steakhouse Case Study](https://morpho.org/stories/steakhouse/)
- [Steakhouse Branded Vaults - Morpho Forum](https://forum.morpho.org/t/key-information-on-steakhouse-branded-vaults/1343)
- [Steakhouse Risk Management Framework](https://www.steakhouse.financial/docs/risk-management)
- [Collateral Layers, Pillars and Criteria](https://www.steakhouse.financial/docs/risk-management/collateral/layers-pillars-and-criteria)
- [High Yield Instant Docs](https://steakhouse.financial/docs/products/vault-products/current/high-yield-instant)
- [The Steakhouse USD Machine](https://kitchen.steakhouse.financial/p/the-steakhouse-usd-machine)
- [Steakhouse on DefiLlama](https://defillama.com/protocol/steakhouse-financial)
