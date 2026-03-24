# Sentora -- Morpho Vault Curator Research

_Last updated: 2026-03-24_

## 1. Who Is Sentora?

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

**Important clarification:** Sentora is NOT the same entity as Gauntlet. Both are independent Morpho vault curators. Sentora was formed from IntoTheBlock + Trident Digital. Gauntlet is a separate quantitative risk modeling firm (formerly risk manager for Aave/Compound). They compete in the same curator market.

### Core Philosophy

> "Return of capital before return on capital."

They emphasize non-custodial integrations that work within existing custody infrastructure for regulated clients. Compliance and monitoring are primary concerns.

---

## 2. Yield Strategy for Morpho Vaults

Sentora's approach to Morpho vault curation centers on **stablecoin lending against top-tier collateral**:

- **Supply asset**: A stablecoin (PYUSD, RLUSD, etc.) is deposited by liquidity providers
- **Yield source**: Interest paid by borrowers who post approved collateral to borrow the stablecoin
- **Risk isolation**: Leverages Morpho Blue's permissionless, isolated market design -- each market has its own collateral/loan pair with independent risk parameters (no shared risk pools)

### Strategy Characteristics

- Focus on **institutional-grade, conservative yield** rather than maximum APY
- Lending against **blue-chip collateral** (BTC wrappers, staked ETH, yield-bearing stablecoins)
- Dynamic parameter management using ML models and on-chain data
- Emphasis on capital preservation over aggressive yield chasing
- Multi-protocol deployment (Morpho, Euler, Aave, Kamino) for diversification

### Key Partnerships

- **PayPal**: Grew PYUSD to $300M+ deposits on Morpho
- **Ripple**: First RLUSD Morpho vault curator
- **Kraken**: Co-curates vaults behind Kraken's DeFi Earn product (alongside Chaos Labs), allocating across Aave, Morpho, Sky, and Tydro
- **EtherFi**: $1.4B TVL breakthrough; ~55% of EtherFi Liquid Reserve Vault deploys into Sentora PYUSD

---

## 3. Risk Management Framework

### Four-Step Engagement Process

1. **Proposal**: Clear proposal with defined constraints and success metrics
2. **Independent risk assessment**: Covers liquidity, oracles, LLTVs, and liquidation pathways
3. **Execution**: Segregated keys and policy controls
4. **Continuous monitoring**: Published incident reports and post-mortems

### Risk Parameter Management

Sentora dynamically manages:
- **Collateral asset selection** -- which assets qualify as collateral
- **Loan-to-value (LTV) ratios** -- set based on volatility, liquidity, and correlation analysis
- **Interest rate curves** -- optimized for utilization and yield
- **Supply caps** -- limit exposure concentration per market

### Technology Stack

- **Risk Radar**: Real-time economic risk monitoring across 40+ DeFi protocols. Computes risk signals on a block-by-block basis.
- **Risk Pulse**: Anomaly detection system tracking liquidations, whale movements, high-risk loans, volume spikes, depegs, and dozens of other indicators.
- **ML Models**: Proprietary machine learning analyzing collateral asset volatility, liquidity depth, DEX liquidity, slippage metrics, and correlation data
- **Automated rebalancing**: Rules-based rebalancing even during off-hours market shocks
- **Hundreds of real-time indicators** monitored continuously

### Risk Ownership Model

Sentora's strategy managers own the end-to-end risk process:
- Asset validation
- Collateral selection
- Parameter setting
- Execution
- Monitoring

This includes proactive and automated risk management with real-time monitoring 24/7.

### Accepted Collateral Types (across Morpho vaults)

| Collateral | Type | Risk Profile |
|-----------|------|-------------|
| cbBTC | Coinbase wrapped Bitcoin | Blue-chip, highly liquid |
| wstETH | Wrapped staked ETH (Lido) | Blue-chip, liquid staking derivative |
| weETH | Wrapped eETH (EtherFi) | Liquid restaking token |
| sUSDe | Staked USDe (Ethena) | Yield-bearing stablecoin derivative |
| SyrupUSDC | Syrup Finance USDC | Yield-bearing stablecoin |

---

## 4. PYUSD Main Vault

| Parameter | Value |
|-----------|-------|
| Vault name | Sentora PYUSD Main |
| Supply asset | PYUSD (PayPal USD) |
| Chain | Ethereum |
| Contract | `0xb576765fB15505433aF24FEe2c0325895C559FB2` |
| TVL | ~$274M (per user query; grew to ~$300M+ per Morpho co-founder) |
| Net APY | ~6.36% (per user query) |
| Curator | Sentora |

### Vault Description

> "Superior risk-adjusted returns by lending against top-tier collaterals from Bitcoin wrappers to staked ETH and yield-bearing stablecoin derivatives with strong risk management."

### Markets / Collateral Allocation

The vault lends PYUSD against isolated Morpho Blue markets. Based on publicly available information, the accepted collateral types are:

- **cbBTC** (Coinbase wrapped BTC)
- **wstETH** (Lido wrapped staked ETH)
- **weETH** (EtherFi wrapped eETH)
- **sUSDe** (Ethena staked USDe)
- **SyrupUSDC** (Syrup Finance USDC)

Each collateral type has its own isolated market with independent LTV, LLTV, and interest rate parameters set by Sentora. Exact allocation percentages are dynamically managed and visible on-chain but not published in static documentation -- they are adjusted in real-time based on borrow demand, yield curves, and risk conditions.

### Notable Integrations

- **EtherFi Liquid Reserve Vault**: ~55% of its deposits deploy into Sentora PYUSD, generating ~5.58% APY
- **Telegram/TON**: Sentora cross-chain vault allows Telegram Wallet users to access PYUSD yield using USDT deposits

### Links

- Morpho app: https://app.morpho.org/ethereum/vault/0xb576765fB15505433aF24FEe2c0325895C559FB2/sentora-pyusd-main

---

## 5. RLUSD Main Vault

| Parameter | Value |
|-----------|-------|
| Vault name | Sentora RLUSD Main |
| Supply asset | RLUSD (Ripple USD) |
| Chain | Ethereum |
| TVL | ~$135M on Morpho (per user query); ~$230M on Euler |
| Net APY | ~6.12% (per user query) on Morpho; ~6.28% (1.32% base + 4.96% rewards) on Euler |
| Curator | Sentora |
| Launch date | March 21, 2025 (Morpho vault) |

### Strategy Details

The RLUSD vault was RLUSD's **first Morpho vault**, representing a strategic deployment to transform RLUSD from a payment stablecoin into a yield-generating DeFi primitive.

- Liquidity providers deposit RLUSD to earn yield from borrower interest
- Borrowers post approved collateral to borrow RLUSD
- Sentora manages all risk parameters: collateral selection, LTV ratios, interest rate curves

### Markets / Collateral Allocation

Same collateral set as PYUSD vault:

- **cbBTC** -- Coinbase wrapped BTC
- **wstETH** -- Lido wrapped staked ETH
- **weETH** -- EtherFi wrapped eETH
- **sUSDe** -- Ethena staked USDe
- **SyrupUSDC** -- Syrup Finance USDC

### Euler RLUSD Vault (related)

Sentora also operates a separate RLUSD vault on Euler Finance:
- Address: `0xaF5372792a29dC6b296d6FFD4AA3386aff8f9BB2`
- TVL: ~$230M RLUSD
- APY: 6.28% (1.32% base + 4.96% rewards)
- Risk score: 8.3/10
- Described as "a conservative RLUSD vault collateralized by other vaults in the Sentora RLUSD cluster and escrow vaults"

### Strategic Context

- RLUSD market cap doubled in the 6 months prior to launch
- Ripple was a Series A investor in Sentora ($25M round)
- Vault expands RLUSD utility beyond payments into DeFi lending

---

## 6. Cross-Platform Presence

Sentora curates vaults across multiple protocols:

| Protocol | Vaults | Approx TVL |
|----------|--------|-----------|
| Morpho | PYUSD Main, RLUSD Main | ~$400M+ |
| Euler | PYUSD, RLUSD | ~$640M |
| Kamino (Solana) | PYUSD Earn | ~$333M (as of Feb 2026, 44% utilization) |
| Aave Horizon | RWA strategies | Unknown |
| Kraken DeFi Earn | Multi-protocol | Unknown (co-curated with Chaos Labs) |

---

## 7. Comparison to Other Morpho Curators

| Curator | TVL (Feb 2026) | Approach |
|---------|---------------|----------|
| Steakhouse Financial | ~$1.53B | RWA-focused, T-bill integration |
| **Sentora** | **~$1.34B** | **ML-driven risk, institutional stablecoin focus** |
| Gauntlet | ~$1.29B | Agent-based simulation, quant risk modeling |

Together these three curators hold ~70% of all Morpho curator TVL (~$5.9B total).

---

## 8. Key Links & Sources

- Sentora website: https://sentora.com/
- Sentora research: https://sentora.com/research
- Sentora Risk Radar: https://defirisk.sentora.com/
- Morpho forum introduction: https://forum.morpho.org/t/introducing-sentora/2102
- PYUSD vault (Morpho): https://app.morpho.org/ethereum/vault/0xb576765fB15505433aF24FEe2c0325895C559FB2/sentora-pyusd-main
- Medium blog: https://medium.com/sentora
- Founding announcement (PR Newswire): https://www.prnewswire.com/news-releases/intotheblock-and-trident-merge-to-launch-sentora-securing-25m-to-create-first-compliant-institutional-defi-platform-for-yield-liquidity-and-risk-management-302447198.html
- CoinDesk merger coverage: https://www.coindesk.com/business/2025/05/05/intotheblock-and-trident-merge-secure-usd25m-backing-to-build-institutional-defi-gateway
- RLUSD vault launch (Blockonomi): https://blockonomi.com/ripples-rlusd-stablecoin-expands-defi-reach-with-new-morpho-vault/
- EtherFi case study: https://sentora.com/case-studies/sentora-s-1-4b-tvl-breakthrough-with-etherfi

---

## 9. Open Questions / Gaps

- **Exact market allocation percentages** for PYUSD and RLUSD vaults are dynamically managed and only visible on-chain or via the Morpho app UI; not published in static docs
- **Specific LLTV values** per collateral market are not publicly documented in blog/press materials -- need to query on-chain or Morpho API
- **Interest rate curve parameters** (IRM model configs) are set by Sentora but not detailed in public-facing documentation
- **Performance fee structure** -- unclear if Sentora charges a management or performance fee on Morpho vaults (Morpho vaults support configurable fees)
- **Historical incident reports / post-mortems** -- Sentora claims to publish these but none were found in public searches
