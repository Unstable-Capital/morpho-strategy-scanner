# Sentora -- Morpho Vault Curator

_Last updated: 2026-03-24_

## Who Is Sentora?

**Sentora** is an institutional DeFi platform formed in **May 2025** through the merger of two companies:

- **IntoTheBlock (ITB)** -- blockchain analytics firm with expertise in AI, data science, and risk management. Had over $3B in historical DeFi institutional deployments. Built the Risk Radar and Risk Pulse platforms.
- **Trident Digital** -- digital asset management firm specializing in structured finance, liquidity programs, lending, and corporate finance. Powered major stablecoin campaigns for PayPal and Ripple.

### Leadership

| Role | Name | Background |
|------|------|------------|
| CEO | Anthony DeMartino | Co-founder of Trident Digital; former head of risk strategies at Coinbase |
| CTO | Jesus Rodriguez | Co-founder of IntoTheBlock |

### Funding

- **$25M Series A** led by New Form Capital
- Participating investors: Ripple, Tribe Capital, UDHC, Joint Effects, Curved Ventures, Flare, Bankai Ventures

### Team & Scale

- 50+ team members across research, risk, engineering, operations, security, compliance, and partnerships
- $3B+ in total institutional deployments (historical)
- ~$1.34B TVL as a Morpho curator (as of Feb 2026), making them the **2nd largest** Morpho curator behind Steakhouse Financial ($1.53B) and ahead of Gauntlet ($1.29B)

**Important clarification:** Sentora is NOT the same entity as Gauntlet. Both are independent Morpho vault curators.

### Core Philosophy

> "Return of capital before return on capital."

Emphasis on non-custodial integrations that work within existing custody infrastructure for regulated clients.

---

## Yield Strategy for Morpho Vaults

Sentora's approach centers on **stablecoin lending against top-tier collateral**:

- **Supply asset**: A stablecoin (PYUSD, RLUSD, etc.) is deposited by liquidity providers
- **Yield source**: Interest paid by borrowers who post approved collateral to borrow the stablecoin
- **Risk isolation**: Leverages Morpho Blue's permissionless, isolated market design

### Strategy Characteristics

- Focus on **institutional-grade, conservative yield** rather than maximum APY
- Lending against **blue-chip collateral** (BTC wrappers, staked ETH, yield-bearing stablecoins)
- Dynamic parameter management using ML models and on-chain data
- Multi-protocol deployment (Morpho, Euler, Aave, Kamino) for diversification

### Key Partnerships

- **PayPal**: Grew PYUSD to $300M+ deposits on Morpho
- **Ripple**: First RLUSD Morpho vault curator
- **Kraken**: Co-curates vaults behind Kraken's DeFi Earn product (alongside Chaos Labs)
- **EtherFi**: $1.4B TVL breakthrough; ~55% of EtherFi Liquid Reserve Vault deploys into Sentora PYUSD

---

## Risk Management Framework

### Four-Step Engagement Process

1. **Proposal**: Clear proposal with defined constraints and success metrics
2. **Independent risk assessment**: Covers liquidity, oracles, LLTVs, and liquidation pathways
3. **Execution**: Segregated keys and policy controls
4. **Continuous monitoring**: Published incident reports and post-mortems

### Technology Stack

- **Risk Radar**: Real-time economic risk monitoring across 40+ DeFi protocols (block-by-block)
- **Risk Pulse**: Anomaly detection system tracking liquidations, whale movements, depegs, etc.
- **ML Models**: Proprietary machine learning analyzing collateral volatility, liquidity depth, slippage metrics
- **Automated rebalancing**: Rules-based rebalancing even during off-hours market shocks

### Accepted Collateral Types

| Collateral | Type | Risk Profile |
|-----------|------|-------------|
| cbBTC | Coinbase wrapped Bitcoin | Blue-chip, highly liquid |
| wstETH | Wrapped staked ETH (Lido) | Blue-chip, liquid staking derivative |
| weETH | Wrapped eETH (EtherFi) | Liquid restaking token |
| sUSDe | Staked USDe (Ethena) | Yield-bearing stablecoin derivative |
| SyrupUSDC | Syrup Finance USDC | Yield-bearing stablecoin |

---

## Vault Lineup

### PYUSD Main Vault

| Parameter | Value |
|-----------|-------|
| Supply asset | PYUSD (PayPal USD) |
| Chain | Ethereum |
| TVL | ~$274M |
| Net APY | ~6.36% |
| Contract | `0xb576765fB15505433aF24FEe2c0325895C559FB2` |

### RLUSD Main Vault

| Parameter | Value |
|-----------|-------|
| Supply asset | RLUSD (Ripple USD) |
| Chain | Ethereum |
| TVL | ~$135M on Morpho; ~$230M on Euler |
| Net APY | ~6.12% on Morpho |
| Launch date | March 21, 2025 |

---

## Cross-Platform Presence

| Protocol | Vaults | Approx TVL |
|----------|--------|-----------|
| Morpho | PYUSD Main, RLUSD Main | ~$400M+ |
| Euler | PYUSD, RLUSD | ~$640M |
| Kamino (Solana) | PYUSD Earn | ~$333M |
| Aave Horizon | RWA strategies | Unknown |
| Kraken DeFi Earn | Multi-protocol | Unknown |

---

## Comparison to Other Morpho Curators

| Curator | TVL (Feb 2026) | Approach |
|---------|---------------|----------|
| Steakhouse Financial | ~$1.53B | RWA-focused, T-bill integration |
| **Sentora** | **~$1.34B** | **ML-driven risk, institutional stablecoin focus** |
| Gauntlet | ~$1.29B | Agent-based simulation, quant risk modeling |

Together these three curators hold ~70% of all Morpho curator TVL (~$5.9B total).

---

## Sources

- [Sentora website](https://sentora.com/)
- [Sentora Risk Radar](https://defirisk.sentora.com/)
- [Morpho forum introduction](https://forum.morpho.org/t/introducing-sentora/2102)
- [PYUSD vault (Morpho)](https://app.morpho.org/ethereum/vault/0xb576765fB15505433aF24FEe2c0325895C559FB2/sentora-pyusd-main)
- [Founding announcement (PR Newswire)](https://www.prnewswire.com/news-releases/intotheblock-and-trident-merge-to-launch-sentora-securing-25m-to-create-first-compliant-institutional-defi-platform-for-yield-liquidity-and-risk-management-302447198.html)
- [EtherFi case study](https://sentora.com/case-studies/sentora-s-1-4b-tvl-breakthrough-with-etherfi)

---

## Job Opportunities

### Open Positions (as of 2026-03-29)

**Source: [Sentora Careers Page](https://sentora.com/careers)**

*No open positions found.* The careers page explicitly states: "There Are No Open Positions Currently." Interested candidates can use the "Get in Touch" contact option to inquire about future opportunities.

**Source: [LinkedIn (Sentora)](https://www.linkedin.com/company/sentorahq)**

1. **Sales and Partnerships Lead** — United States | Full-time
   > Drive institutional partnerships and growth for Sentora's DeFi platform. The role seeks candidates with deep expertise in DeFi, quantitative trading, or growth, a proven track record in high-stakes partnerships, and the ability to thrive at a fast-paced "day zero" environment. Full details available at the [LinkedIn posting](https://www.linkedin.com/jobs/view/sales-and-partnerships-lead-at-sentora-4382419805).

**Source: Web3 Career Boards ([web3.career](https://web3.career), [crypto.jobs](https://crypto.jobs), [cryptocurrencyjobs.co](https://cryptocurrencyjobs.co))**

*No open positions found on any of the major web3 job boards for Sentora as of this date.*
