# Steakhouse Financial - Morpho Vault Curator Research

## 1. Who Is Steakhouse Financial?

### Overview
Steakhouse Financial is a DeFi advisory and research firm specializing in institutional-grade risk curation across DeFi and traditional finance assets. They are the **largest vault curator on Morpho**, managing ~51 vaults across Ethereum, Base, Katana, Polygon, Unichain, and Arbitrum with over **$1.5 billion in total deposits**. The company operates with fewer than 20 people and generates $0.5M+ in annual recurring revenue (and growing).

### Founding Team

- **Sebastien Derivaux** (Co-Founder, "Chef") - PhD in Data Science from Strasbourg University. Created the first decentralized Core Unit at MakerDAO focused on Real-World Assets (RWA) and financial reporting. Led MakerDAO RWA efforts starting in 2020.
- **Adrian Cachinero Vasiljevic** (Co-Founder) - Previously at Goldman Sachs and Bain & Company.
- **Mark Phillips** (Co-Founder and Partner)
- **Sonya Kim** (Chef/leadership role)

### Background and Track Record

- Pioneered tokenized real-world assets by onboarding US treasuries and private credit to MakerDAO (now holding $2.5B+ in RWA).
- Advisory clients include Coinbase, Sky (formerly MakerDAO), Lido, Ethena.
- Transitioned from consulting to vault curation using Morpho V1 infrastructure in early 2024.
- Pioneered the first private credit repo strategy in DeFi.
- Grew Fasanara's mF-ONE tokenized private credit fund from $0 to $75M TVL in under two months.
- On Feb 5, 2026, processed $108.5M in liquidations in a single day across ~$1.7B in deposits with every vault maintaining full redeemability.

---

## 2. Risk Management Framework

### Three-Pillar Approach

Steakhouse emphasizes **upstream risk mitigation** through three sequential activities:

1. **Market Selection and Configuration** - Initial collateral vetting and market creation
2. **Vault Setup and Controls** - Structural safeguards (timelocks, guardians, multisig)
3. **Portfolio Monitoring and Reallocation** - Ongoing oversight, liquidity optimization, and automated alerting

### Five Risk Assessment Dimensions

Every asset considered is underwritten with scrutiny across:

1. **Credit Risk** - Probability of loss, qualitative assessment
2. **Operational Risk** - Lindy effect, audit coverage, economic transparency
3. **Governance Risk** - Decentralization, social risk
4. **Technical Risk** - Smart contract risk, oracle quality
5. **Quantitative Liquidity Risk Modeling** - Liquidity conditions, LLTV parameters

### Risk Categorization

Risks are classified as:
- **Issuer Risk** - Solvency threats at the asset level
- **Platform Risk** - Resilience of the DeFi protocol layers
- **Market Risk** - Liquidity, volatility, and LLTV exposure

### Collateral Rating System (Three-Layer Model)

The Final Market Rating (FMR) uses a **"worst-of" approach** across three layers:

| Layer | Evaluates |
|-------|-----------|
| **Asset Layer** | Issuer risk (social, decentralization, technical), credit risk, operational risk |
| **Platform Layer** | Issuer risk, operational risk of the protocol |
| **Market Layer** | Oracle quality, liquidity conditions, credit enhancement (price fluctuation + LLTV) |

The weakest component in any layer determines the overall layer rating. The FMR is the worst-of across all three layers.

### Rating Scale

| Rating | Classification | Vault Eligibility |
|--------|---------------|-------------------|
| **AA** | Prime | Eligible for Prime vaults |
| **A** | Prime | Eligible for Prime vaults |
| **BB** | High Yield | Eligible for High Yield vaults |
| **B** | High Yield | Eligible for High Yield vaults |
| **CC** | Constrained | Strict monitoring, max 25% concentration |
| **C** | Excluded | Not included in any publicly distributed vault |

### Governance and Security Controls

- **Owner Multisig**: Safe multisig with 5-signature quorum requirement
- **Prime Vault Timelock**: 7-day timelock (exceeds protocol minimum of 3 days)
- **High Yield Vault Timelock**: 3-day timelock
- **Aragon DAO Guardian**: Vault depositors can veto critical curator actions. Token holders become guardians proportional to deposit size. Recognized as **best-in-class by Credora**.
- **Vault DDQ (Due Diligence Questionnaire)**: At least 2 internal and 1 external reviewer before any vault goes live.
- **Credora Ratings**: Steakhouse vaults received 5 of 6 "A+" ratings from Credora, an independent risk assessor.

---

## 3. Vault Lineup on Morpho

### Product Taxonomy

Steakhouse organizes vaults along two dimensions:

**By Risk Mandate:**
| Tier | Description |
|------|-------------|
| **Prime** | Institutional-grade, blue-chip collateral only |
| **High Yield** | Enhanced returns, broader collateral universe |
| **Turbo** | Leveraged approaches |

**By Liquidity Profile:**
| Type | Description |
|------|-------------|
| **Instant** | Variable-rate, immediate redemption |
| **Term** | Fixed-rate, redemption timelocks |

### Current Vault Lineup (as reported)

#### Flagship Branded Vaults

| Vault | TVL | Net APY | Tier |
|-------|-----|---------|------|
| Reservoir USDC | ~$78M | ~5.54% | High Yield (Partnership) |
| Prime Instant WETH | ~$20M | ~1.49% | Prime |
| Prime Instant EURCV | ~$19M | ~0.27% | Prime |
| High Yield Instant USDC | ~$17M | ~8.31% | High Yield |
| Grove x Steakhouse USDC | ~$15M | ~3.01% | High Yield (Partnership) |
| Prime Instant USDT | ~$12M | ~3.27% | Prime |
| High Yield Instant USDT | ~$7.8M | - | High Yield |
| Prime Instant USDC | ~$7.5M | - | Prime |

#### Legacy Vault Names (Morpho V1)

The original vault naming convention used food-themed branding:
- **"steak" prefix** (steakUSDC, steakETH, steakPYUSD, etc.) = Prime tier
- **"bbq" prefix** (bbqUSDC, bbqUSDT, bbqDAI, etc.) = High Yield tier (formerly "Smokehouse" series)

#### Partnership Vaults

Steakhouse curates vaults for institutional partners including:
- **Coinbase** - USDC Prime Instant and High Yield (powers Coinbase DeFi Lend)
- **Ramp Network** - USDC Prime Instant (powers Ramp Earn in-app yield)
- **Safe** - ETH, USDC, wstETH, WBTC vaults
- **Farcaster** - USDC Prime Instant on Base
- **Grove** - USDC High Yield on Ethereum and Base
- **Reservoir / FortunaFi** - USDC High Yield on Ethereum
- **Crypto.com** - USDC High Yield
- **InfiniFi** - USDC High Yield
- **Tron/HTX** - USDC Prime Term

#### Scale Across Networks

- **Mainnet USDC Prime Instant**: ~$317M total deposits, ~3.71% APY
- **Base USDC Prime Instant**: ~$314M total deposits, ~4.05% APY
- **Total across all vaults**: ~$1.5B

---

## 4. Difference Between Vault Tiers

### Prime Instant

- **Target user**: Institutional, conservative depositors
- **Analogy**: DeFi equivalent of a money market fund
- **Collateral**: Blue-chip only (AA/A rated). Includes ETH, wstETH, tokenized BTC (WBTC, cbBTC), and select TradFi assets (wUSDM, USYC)
- **Timelock**: 7-day timelock for any market changes
- **Guardian**: Aragon DAO veto mechanism for depositors
- **Fee**: 5% performance fee for non-yield-bearing assets (ETH, USDC); 10% for yield-bearing assets (wUSDM)
- **Yield source**: Interest from leveraged borrowers seeking more exposure to ETH/BTC price movements
- **Philosophy**: Stability and predictability over maximum yield. Collateral onboarding typically announced in advance.

### High Yield Instant

- **Target user**: Risk-tolerant depositors seeking higher returns
- **Collateral**: Broader universe (CC-rated or above), including exotic assets such as tokenized private credit, structured products, and yield-bearing stablecoins
- **Timelock**: 3-day timelock (shorter for quicker adaptation)
- **Guardian**: Aragon DAO veto mechanism
- **Fee**: 10% performance fee (with temporary waivers at times)
- **Risk parameters**:
  - Minimum rating: CC or above
  - Individual position maturity: Max 3 months
  - Portfolio target duration: 1 day
  - CC-rated assets capped at 25% concentration
  - B/BB-rated assets capped at 50% concentration
- **Yield source**: Carry traders, structured position managers, stablecoin protocol treasuries borrowing against yield-bearing stable assets
- **Philosophy**: Higher yield through broader collateral acceptance, with shorter timelocks for faster market adaptation

### Reservoir

- **Type**: Partnership vault with Reservoir / FortunaFi
- **Strategy**: High Yield classification, liquidity-focused design
- **Description**: Designed to maintain deep redemption capacity while still generating meaningful yield
- **Distinction**: Appears to be a co-curated product tailored to the partner's specific needs rather than a standalone Steakhouse tier

### Summary Comparison

| Feature | Prime Instant | High Yield Instant | Reservoir |
|---------|--------------|-------------------|-----------|
| Risk Profile | Conservative | Moderate-Aggressive | Moderate-Aggressive |
| Min Collateral Rating | AA/A | CC or above | High Yield class |
| Timelock | 7 days | 3 days | Varies |
| Performance Fee | 5-10% | 10% | Varies |
| Collateral Changes | Announced in advance | Not necessarily announced | Partner-governed |
| Target APY | Lower (~1-4%) | Higher (~5-8%+) | Mid-High (~5-6%) |
| Max Position Maturity | N/A specified | 3 months | N/A specified |

---

## 5. Collateral Types and Rationale

### Prime-Eligible Collateral (Blue-Chip)

**Crypto Assets:**
- **wstETH** (Wrapped Staked ETH) - Lido's liquid staking derivative, highest liquidity and Lindy effect
- **WBTC** (Wrapped Bitcoin) - Tokenized BTC, used across most vaults
- **cbBTC** (Coinbase Wrapped BTC) - Coinbase-issued wrapped Bitcoin
- **ETH** - Native Ethereum

**TradFi / RWA Assets:**
- **USYC** (Hashnote US Yield Coin) - Tokenized US Treasury exposure
- **wUSDM** (Mountain Protocol) - Tokenized short-term US government securities

**Rationale**: These assets have deep liquidity, long track records (Lindy effect), strong audit coverage, high economic transparency, and minimal issuer risk. They represent the safest collateral available in DeFi.

### High Yield-Eligible Collateral (Expanded Universe)

- Tokenized private credit (e.g., Fasanara mF-ONE)
- Structured products
- Yield-bearing stablecoins
- Less battle-tested crypto assets
- Assets rated BB, B, or CC on Steakhouse's internal scale

**Rationale**: These assets offer higher yields because borrowers pay interest rates reflecting their credit quality. The broader collateral universe attracts carry traders and structured position managers willing to pay premium rates, which flows back as higher APY to depositors. Steakhouse applies concentration limits (CC capped at 25%, B/BB capped at 50%) and shorter position maturities (max 3 months) to manage the additional risk.

### Dual-Engine Strategy

Steakhouse calls their approach the **"dual engine"** - rotating capital between:
1. **Crypto lending** - Lending against blue-chip crypto collateral (borrowers seeking leverage)
2. **RWA lending** - Lending against tokenized real-world assets (borrowers accessing DeFi liquidity)

Capital allocation shifts between these engines depending on market conditions, optimizing for the best risk-adjusted yield at any given time.

---

## Key Strengths as a Curator

1. **Institutional credibility** - Goldman Sachs, Bain alumni; advisory work with Coinbase, MakerDAO, Lido, Ethena
2. **RWA expertise** - Pioneered the tokenized treasuries category at MakerDAO ($2.5B portfolio)
3. **Governance best practices** - 7-day timelocks, Aragon DAO guardian veto, 5-of-N multisig, Credora A+ ratings
4. **Scale** - Largest curator by vault count (51) and TVL ($1.5B)
5. **Battle-tested** - Processed $108.5M in liquidations in a single day (Feb 5, 2026) with zero redeemability issues
6. **Transparent risk framework** - Published rating methodology with clear layer/pillar/criteria structure
7. **Broad institutional adoption** - Coinbase, Ramp, Crypto.com, Safe all route deposits through Steakhouse-curated vaults

## Key Risks to Monitor

1. **Concentration risk** - Single curator managing $1.5B+ across DeFi with <20 people
2. **High Yield collateral quality** - CC-rated assets and exotic collateral introduce tail risks
3. **Cross-chain complexity** - Operating across 6 chains increases operational surface area
4. **Performance fee structure** - 5-10% fees may reduce net APY attractiveness
5. **RWA dependency** - Tokenized private credit and structured products carry traditional credit risk
6. **Partnership governance** - Partnership vaults may have different governance standards than flagship vaults

---

## Sources

- [Morpho x Steakhouse Case Study](https://morpho.org/stories/steakhouse/)
- [Steakhouse Branded Vaults - Morpho Forum](https://forum.morpho.org/t/key-information-on-steakhouse-branded-vaults/1343)
- [Steakhouse Risk Management Framework](https://www.steakhouse.financial/docs/risk-management)
- [Vault Setup and Controls](https://www.steakhouse.financial/docs/risk-management/monitoring/vault-setup-and-controls)
- [Collateral Layers, Pillars and Criteria](https://www.steakhouse.financial/docs/risk-management/collateral/layers-pillars-and-criteria)
- [Final Market Rating](https://www.steakhouse.financial/docs/risk-management/collateral/final-market-rating)
- [High Yield Instant Docs](https://steakhouse.financial/docs/products/vault-products/current/high-yield-instant)
- [Partnership Vaults](https://www.steakhouse.financial/docs/products/vault-products/partnership-vaults)
- [Summer.fi - Steakhouse Yield Sources](https://blog.summer.fi/meet-the-yield-sources-steakhouse-defis-powerhouse-risk-curator/)
- [The Steakhouse USD Machine](https://kitchen.steakhouse.financial/p/the-steakhouse-usd-machine)
- [Evolution of Steakhouse Vaults on Base - Morpho Forum](https://forum.morpho.org/t/evolution-of-steakhouse-vaults-on-base/1932)
- [Steakhouse Financial Products](https://www.steakhouse.financial/docs/products)
- [Coinbase USDC Lending via Morpho/Steakhouse](https://www.coindesk.com/business/2025/09/18/coinbase-adds-usdc-lending-with-morpho-and-steakhouse-financial/)
- [Steakhouse on DefiLlama](https://defillama.com/protocol/steakhouse-financial)
- [Sebastien Derivaux - Blockworks Speaker Profile](https://blockworks.co/speaker/sebastien-derivaux)
- [Steakhouse on Crunchbase](https://www.crunchbase.com/organization/steakhouse-financial)
