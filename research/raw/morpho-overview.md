# Morpho Protocol: Comprehensive Overview

> Last updated: 2026-03-24

## Table of Contents

1. [What is Morpho?](#1-what-is-morpho)
2. [Architecture: The Layered Stack](#2-architecture-the-layered-stack)
3. [Morpho Blue (Market V1): The Permissionless Lending Primitive](#3-morpho-blue-market-v1-the-permissionless-lending-primitive)
4. [MetaMorpho / Morpho Vaults V1: The Curator Layer](#4-metamorpho--morpho-vaults-v1-the-curator-layer)
5. [Morpho Vaults V2: The Next-Generation Curation Standard](#5-morpho-vaults-v2-the-next-generation-curation-standard)
6. [Vault V1 vs V2: Key Differences](#6-vault-v1-vs-v2-key-differences)
7. [The Curator / Provider Model](#7-the-curator--provider-model)
8. [How Vaults Allocate to Underlying Markets](#8-how-vaults-allocate-to-underlying-markets)
9. [Morpho Market V2 (Fixed-Rate): The Next Frontier](#9-morpho-market-v2-fixed-rate-the-next-frontier)
10. [Protocol Scale and Deployments](#10-protocol-scale-and-deployments)
11. [Sources](#11-sources)

---

## 1. What is Morpho?

Morpho is a decentralized lending protocol and infrastructure layer that enables the permissionless creation of isolated, immutable lending markets on EVM-compatible blockchains. Rather than operating as a monolithic lending platform like Aave or Compound, Morpho separates concerns into distinct layers:

- **A minimal, immutable lending primitive** (Morpho Blue / Market V1) that handles the core mechanics of overcollateralized lending.
- **A curation layer** (Morpho Vaults) that sits on top, where third-party risk curators manage capital allocation across markets on behalf of depositors.

This modular architecture means that the core protocol is governance-minimized and runs in perpetuity, while risk management, rate optimization, and strategy are externalized to the vault/curator layer.

**Key stats (as of early 2026):**
- ~$5.8B total value locked
- ~$3.6B in active loans
- 1.4M+ users
- 15+ active curators
- Deployed on 18+ chains (primarily Ethereum and Base, plus Arbitrum, Optimism, Polygon, HyperEVM, and others)

---

## 2. Architecture: The Layered Stack

Morpho's architecture is best understood as a three-layer stack:

```
+----------------------------------------------------------+
|  Layer 3: USER-FACING APPLICATIONS                       |
|  morpho.org, integrators, aggregators, wallets           |
+----------------------------------------------------------+
|  Layer 2: CURATION LAYER (Morpho Vaults V1 / V2)        |
|  Curators (Gauntlet, Steakhouse, Re7, MEV Capital, etc.) |
|  manage risk, set caps, allocate across markets          |
+----------------------------------------------------------+
|  Layer 1: LENDING PRIMITIVE (Morpho Blue / Market V1)    |
|  Immutable singleton contract, ~650 lines of Solidity    |
|  Permissionless isolated lending markets                 |
+----------------------------------------------------------+
|  Layer 0: BLOCKCHAIN (Ethereum, Base, etc.)              |
+----------------------------------------------------------+
```

**The four components of the Morpho ecosystem:**

1. **The Protocol** -- Decentralized smart contracts implementing lending functionality.
2. **Web Interfaces** -- Multiple platforms for user interaction.
3. **Governance** -- Powered by the MORPHO token; limited scope (approving LLTVs and IRMs only).
4. **Morpho Association** -- France-based organization supporting development.

---

## 3. Morpho Blue (Market V1): The Permissionless Lending Primitive

### Design Philosophy

Morpho Blue was designed to address three critical limitations of existing lending platforms:

- **Not trustless**: Platforms like Aave rely on DAOs and trusted contractors to monitor and update hundreds of risk parameters.
- **Not efficient**: They produce inefficient rate spreads, low collateralization factors, and charge fees.
- **Not flexible**: They offer a limited number of listed assets with one-size-fits-all risk profiles.

Morpho Blue solves this by being an immutable, governance-minimized primitive with only ~650 lines of Solidity code.

### Singleton Contract Architecture

All Morpho markets live inside a single deployed smart contract (the "singleton"). Creating a new market is just writing a new `MarketParams` entry into storage -- no new contract deployment needed. This design:

- Reduces gas consumption by ~70% compared to multi-contract platforms.
- Enables free flash loans across all market liquidity.
- Provides a streamlined developer experience with callbacks and account management.

### The Five Immutable Market Parameters

Every Morpho market is defined by exactly five parameters, set at creation and never changeable:

| Parameter | Description |
|-----------|-------------|
| **Loan Asset** | ERC-20 token that lenders supply and borrowers borrow |
| **Collateral Asset** | ERC-20 token that borrowers deposit as collateral |
| **LLTV** | Liquidation Loan-to-Value ratio; max borrowing power before liquidation |
| **Oracle** | Smart contract returning the price of collateral in terms of the loan asset |
| **IRM** | Interest Rate Model contract that calculates borrower rates |

**Governance-approved LLTV tiers**: 0%, 38.5%, 62.5%, 77.0%, 86.0%, 91.5%, 94.5%, 96.5%, 98.0%

Markets are **isolated** (risk is contained within each market), **immutable** (rules never change after creation), and **permissionless** (anyone can create one, though LLTV and IRM must be from governance-approved options).

### Share-Based Accounting

User positions are tracked via shares rather than direct asset amounts:

- `totalSupplyAssets` / `totalSupplyShares` -- track lender positions
- `totalBorrowAssets` / `totalBorrowShares` -- track borrower positions

Interest accrual (`_accrueInterest()`) runs at the beginning of every operation, using Taylor expansion approximation for gas efficiency.

### Core Operations

Markets support five user actions:

1. **Supply** -- Deposit loan tokens to earn interest.
2. **Borrow** -- Deposit collateral, borrow loan tokens (up to LLTV limit).
3. **Withdraw** -- Remove supplied loan tokens.
4. **Repay** -- Return borrowed loan tokens.
5. **Liquidate** -- Repay an underwater borrower's debt, seize their collateral.

**Important**: Depositing collateral does NOT earn interest; it only provides borrowing capacity.

### AdaptiveCurveIRM (Interest Rate Model)

Morpho is IRM-agnostic, but currently all markets use the **AdaptiveCurveIRM**, which has two coordinated mechanisms:

**Curve Mechanism**: Maps utilization directly to rates. Target utilization is 90%.
- At 100% utilization: rates roughly quadruple.
- At 0% utilization: rates roughly divide by four.

**Adaptive Mechanism**: Continuously shifts the entire curve based on deviation from the 90% target.
- Utilization > 90%: curve shifts upward over time (incentivizing repayment).
- Utilization < 90%: curve shifts downward over time (incentivizing borrowing).
- Speed scales with distance from target. At 95% utilization, rates double in ~10 days. At 100%, rates double in ~5 days.

**Rate formulas:**
- Borrow APY: `e^(borrowRate * secondsPerYear) - 1`
- Supply APY: `borrowAPY * utilization * (1 - fee)`

### Liquidation

Liquidation is a direct, first-come-first-served transaction (not an auction). If a borrower's position exceeds the LLTV, any liquidator can repay part of the debt and seize corresponding collateral. If all collateral is depleted but debt remains, the bad debt is socialized across all lenders in that market via reduction of `totalSupplyAssets`.

### Oracle Agnosticity

Morpho Blue has no built-in oracle. Anyone creating a market specifies an address that returns a price. Common oracle providers used include Chainlink, Api3, Redstone, and Pyth.

---

## 4. MetaMorpho / Morpho Vaults V1: The Curator Layer

### Purpose

While Morpho Blue provides the raw lending primitive, most users do not want to manually evaluate and allocate to dozens of individual markets. **MetaMorpho** (now called Morpho Vaults V1) is the curation layer that solves this.

A Morpho Vault is an **ERC-4626 tokenized vault** that:
- Accepts deposits in a single asset (e.g., USDC, WETH).
- Automatically allocates those deposits across multiple Morpho Blue markets.
- Is managed by a third-party **curator** who defines the strategy and risk parameters.
- Is **non-custodial**: curators can reallocate funds but cannot withdraw user deposits.

### How Capital Flows

1. **Deposits**: User assets route through the **Supply Queue** to eligible markets, up to each market's individual cap.
2. **Withdrawals**: Liquidity pulls from the **Withdraw Queue** when users request redemptions.
3. **Reallocation**: The Allocator shifts funds between approved markets to optimize yield.

A maximum of **30 markets** can be enabled on a given MetaMorpho vault.

### Role-Based Governance (V1)

| Role | Responsibilities |
|------|-----------------|
| **Owner** | Appoints Curator and Allocators; sets vault parameters and fees |
| **Curator** | Selects eligible Morpho markets; establishes supply caps (subject to timelock) |
| **Allocator** | Manages supply/withdraw queues; reallocates capital to optimize yield and liquidity |
| **Guardian** | Safety role: can revoke pending timelocked actions from Owner or Curator |

### Risk Management (V1)

- **Supply Caps**: Each market has an absolute cap limiting the vault's maximum exposure.
- **Timelock**: Risk-altering curator actions face mandatory delays, giving depositors a window to exit.
- **Maximum 30 markets** per vault.

### V1.0 vs V1.1

V1.0 realized bad debt atomically, immediately impacting share prices, making it vulnerable to flash loan manipulation. V1.1 introduced a `lostAssets` variable that prevents atomic bad debt realization, protecting against this attack vector. The V1.1 repo is at `morpho-org/metamorpho-v1.1`.

---

## 5. Morpho Vaults V2: The Next-Generation Curation Standard

Launched September 29, 2025, Vaults V2 is a fundamental architectural redesign. The core thesis: V1 was tightly coupled to Morpho Market V1, while V2 is **future-proof** and can allocate to any current or future Morpho protocol.

### Adapter System

The biggest architectural change. Adapters are smart contracts that serve as universal gateways between the vault and external yield sources.

- Each adapter interacts with a specific protocol and implements a `realAssets()` function for automatic asset reporting.
- The vault aggregates `realAssets()` across all adapters to calculate total assets.
- Initial adapters: `MorphoMarketV1AdapterV2` and `MorphoVaultV1Adapter`.
- Curators can deploy new adapters for new protocols/yield sources.
- Vaults remain **immutable** while gaining automatic compatibility with future Morpho protocols.

This means a single Vault V2 can allocate to Morpho Market V1 markets, Morpho Vault V1 vaults, and future Morpho Market V2 (fixed-rate) markets -- all through different adapters.

### ID and Cap System

V1 had simple per-market absolute caps. V2 introduces a **multi-dimensional ID and cap system** for sophisticated risk management:

- Adapters generate abstract `ids` representing shared risk factors (e.g., "stETH collateral", "specific market configuration").
- Curators set **absolute caps** (fixed amounts, e.g., "$50M max stETH exposure") and **relative caps** (percentages of total assets, e.g., "max 30% in any single collateral type").
- This enables cross-market risk limits. Example: cap total stETH exposure across ALL markets to $50M, while limiting individual stETH markets to $30M each.

### Revamped Role System (V2)

| Role | Responsibilities | Recommended Setup |
|------|-----------------|-------------------|
| **Owner** | Appoints Curator and Sentinels; manages top-level permissions; sets ERC-20 name/symbol | 4-of-6 multisig or institutional MPC |
| **Curator** | Chief risk officer: enables/disables adapters, sets caps, fees, interest limits, appoints Allocators, sets Gate contracts (most actions timelocked) | 2-of-4 or 3-of-5 multisig |
| **Allocator** | Active portfolio manager: allocates/deallocates capital to enabled adapters, manages liquidity adapter, sets max growth rate | Hot-key EOA with bot operations |
| **Sentinel** | Safety role: can deallocate from any adapter, decrease caps, revoke pending Curator actions (all instant, risk-reducing only) | Hot key, DAO contract, or trusted third party |

**Critical V2 change**: Unlike V1, the Owner does NOT inherit the powers of other roles. Each role is fully distinct.

### Enhanced Liquidity Management

- Distinguishes between **idle assets** (held in vault) and **allocated capital** (deployed through adapters).
- Optional `liquidityAdapter` automatically supplies funds during withdrawals if idle liquidity is insufficient.
- `forceDeallocate` enables **in-kind redemptions**: users can swap vault shares for direct underlying positions even during illiquidity, backed by flash loan mechanisms.

### Fee Structure

- **Performance fees**: Up to 50% on yield.
- **Management fees**: Up to 5% on total assets.
- **Interest rate controls**: Curators can set `maxRate` to cap asset growth velocity.

### Vault Interest Controller (VIC)

In V2, interest rate management is delegated to an external **Vault Interest Controller** contract, which returns the interest per second. This replaces V1's approach of calculating interest automatically from Morpho Market V1.

### Gates (Access Control)

V2 introduces first-class **Gate contracts** -- optional external contracts that enforce onchain rules for:
- Share transfers
- Deposits
- Withdrawals

Useful for KYC/whitelisting and compliance, though enabling gates may affect noncustodial guarantees. Gates have timelock and abdication guarantees.

### Noncustodial Guarantees

Three mechanisms ensure user sovereignty:

1. **Permissionless in-kind redemptions** via `forceDeallocate` -- redeem shares for underlying positions without vault liquidity.
2. **Comprehensive timelocks** (0-3 weeks) on all risk-increasing Curator actions.
3. **Role separation** -- no single role can unilaterally access or redirect funds.

---

## 6. Vault V1 vs V2: Key Differences

| Feature | Vault V1 | Vault V2 |
|---------|----------|----------|
| **Protocol Support** | Morpho Market V1 only | Any Morpho protocol via Adapters |
| **Yield Sources** | Single (Morpho Blue markets) | Multiple (markets, vaults, future protocols) |
| **Interest Accrual** | Calculated from Market V1 | Aggregated from all adapters; external VIC |
| **Risk Curation** | Simple per-market absolute caps | Multi-dimensional ID system; absolute + relative caps |
| **Role System** | Owner inherits all powers | Four distinct, non-overlapping roles |
| **Safety Role** | Guardian (V1) | Sentinel (V2); multiple Sentinels per vault |
| **Bad Debt Handling** | V1.0: atomic (vulnerable); V1.1: `lostAssets` variable | Automatic via adapter `realAssets()` reporting |
| **Access Control** | Operational workarounds (manipulate queues/caps) | First-class Gate contracts with timelock |
| **Liquidity** | Withdraw queue only | Idle/allocated distinction; liquidity adapter; in-kind redemptions |
| **Fee Types** | Performance fee only | Performance + management fees; `maxRate` control |
| **ERC-4626** | Yes | Yes (functionally identical for deposit/withdraw) |

**For integrators**: Deposit/withdraw operations are identical across V1 and V2 (standard ERC-4626 interface), so integration code works unchanged regardless of vault version.

---

## 7. The Curator / Provider Model

### What Curators Do

Curators are the non-custodial asset managers of the Morpho ecosystem. They:

1. **Define the vault's investment thesis** -- which protocols, asset types, and risk profiles are permissible.
2. **Set risk boundaries** -- exposure limits (caps), acceptable collateral types, oracle requirements.
3. **Appoint Allocators** -- who execute day-to-day portfolio decisions within the curator's parameters.
4. **Manage fees** -- set performance and management fee levels.
5. **Monitor and adjust** -- track vault APYs against benchmarks, assess risks (liquidity, oracle reliability, collateral quality), manage bad debt scenarios.

**Curators cannot withdraw user funds.** Their actions are subject to timelocks, giving depositors time to exit if they disagree.

### Major Curators and Their Profiles

| Curator | Estimated TVL | Strategy Profile | Fee Retention |
|---------|---------------|-----------------|---------------|
| **Gauntlet** | ~$2.0B (27.6%) | Intermediate-to-high beta; 55-80% volatile assets; broad diversification | ~7-8% |
| **Steakhouse Financial** | ~$1.3B (17.8%) | Conservative; 80-90% stablecoins; money-market fund profile; "system's liquidity anchor" | <3% (near cost recovery) |
| **MEV Capital** | ~$0.9B (12.6%) | High-beta; 60-70% volatile assets; selective factor concentration | ~9-10% |
| **Re7 Labs** | ~$0.6B | Active, higher-beta strategies; multi-protocol (Euler, Mellow, Morpho) | ~14-16% |
| **K3 Capital** | ~$0.5B (6.6%) | Intermediate; 40-60% stablecoin, 50-60% volatile; concentrated sector funds | ~9-10% |
| **Block Analitica** | Significant | High network centrality; critical hub for overlapping exposures | ~14-16% |
| **B Protocol** | Moderate | Migrated toward 80-95% stablecoin allocation | ~7-8% |
| **Yearn** | Moderate | Distinct beta exposure; negative tail correlation with core curators | <3% |

### Curator Archetypes

- **Conservative / Liquidity Providers**: Steakhouse, B Protocol. Predominantly stablecoin allocations, low volatility, low fees.
- **Intermediate Risk**: K3 Capital. Balanced stablecoin/volatile mix.
- **High-Beta Managers**: Gauntlet, Re7, MEV Capital, Yearn. Higher volatile-asset allocation with diverse factor exposure. Higher fees justified by higher gross yields.

### Fee Structure

Curators earn a portion of the vault's performance fees. The fee split typically flows:
- Protocol fee (if any) to Morpho governance.
- Curator performance fee (percentage of yield generated).
- Higher-beta curators (Re7, MEV Capital) tend to charge higher fees; conservative curators (Steakhouse) operate near cost recovery.

### Systemic Interconnections

Research shows curators form a network with significant overlapping exposures:
- **B Protocol and Block Analitica** are the most interconnected (eigenvector centrality ~0.43-0.46).
- **Steakhouse** is relatively isolated as a stablecoin specialist (high factor concentration, HHI ~0.8).
- During stress, some curator pairs show synchronized deleveraging (B Protocol-Block Analitica: 0.68 tail correlation), creating potential systemic risk.

---

## 8. How Vaults Allocate to Underlying Markets

### The Allocation Process

#### Step 1: Curator Defines the Universe
The curator enables specific Morpho markets (V1) or adapters (V2) that the vault is allowed to allocate to. Each has a **supply cap** limiting maximum exposure.

#### Step 2: Allocator Manages Day-to-Day Portfolio
The allocator (often a bot or fast-response multisig) makes tactical decisions:

- **Supply Queue**: Ordered list of markets. When deposits arrive, capital flows to markets in queue order, up to each market's cap.
- **Withdraw Queue**: Ordered list for redemptions. When users withdraw, liquidity is pulled from markets in this order.
- **Reallocation**: The allocator can move funds between approved markets to chase yield or manage liquidity.

#### Step 3: Public Allocator (Optional)
Morpho provides a **Public Allocator** mechanism for automated capital reallocation. Curators configure flows between markets with identical risk profiles. This enables:
- Rate optimization by moving capital to higher-utilization markets.
- Liquidity management by pulling from idle markets during demand.
- The Public Allocator respects the curator's cap constraints.

### Allocation Constraints

- **Per-market caps** (V1): Absolute maximum the vault can supply to any single market.
- **ID-based caps** (V2): Absolute and relative caps on abstract risk factors spanning multiple markets.
- **Maximum 30 markets** per vault (V1 constraint).
- **Timelock on cap increases**: Curators cannot instantly raise exposure limits; depositors have a window to exit.
- **Instant cap decreases**: Safety actions (reducing exposure) take effect immediately.

### Practical Example

A Steakhouse USDC vault might:
1. Enable 15 Morpho Blue USDC markets with different collateral types (WETH, wstETH, WBTC, etc.).
2. Set caps: max $20M to any single wstETH/USDC market, max $50M total stETH-collateral exposure.
3. Allocator bot monitors utilization rates, moves capital from low-utilization markets to high-utilization markets.
4. If a new high-quality market appears, curator enables it (timelocked), then allocator can include it.

---

## 9. Morpho Market V2 (Fixed-Rate): The Next Frontier

Unveiled June 12, 2025, Morpho Market V2 represents the next evolution of the lending primitive. It is Morpho's core execution priority for 2026.

### Key Changes from Market V1

| Aspect | Market V1 (Morpho Blue) | Market V2 |
|--------|------------------------|-----------|
| **Rate Model** | Variable rates via AdaptiveCurveIRM | Fixed-rate, fixed-term; market-driven pricing |
| **Matching** | Pool-based (supply into market pool) | Intent-based peer-to-peer |
| **Collateral** | Single collateral per market | Single, multiple, or portfolio collateral (including RWAs) |
| **Rate Discovery** | Protocol-defined formula | Users make offers; rates set by market |
| **Liquidity** | Pre-allocated into pools | Offered, not allocated (no fragmentation) |
| **Cross-Chain** | Single-chain markets | Cross-chain loans straightforward |

### Design Philosophy

Market V2 externalizes rate pricing entirely. Instead of the protocol defining rates through an IRM formula, users submit lending/borrowing intents and the market clears at agreed-upon rates. This brings DeFi lending closer to traditional fixed-income markets.

### Why It Matters

Fixed-rate, fixed-term loans are required for institutional adoption. Enterprises, treasuries, and traditional finance cannot operate with purely variable rates. Market V2 aims to "scale onchain lending into the trillions."

### Integration with Vaults V2

Vaults V2 was designed with Market V2 in mind. Through the adapter system, existing Vault V2 instances will be able to allocate to Market V2 products once new adapters are deployed, without requiring vault migration or upgrades.

---

## 10. Protocol Scale and Deployments

### Current Deployments (as of March 2026)

| Chain | Active Loans | Notes |
|-------|-------------|-------|
| **Ethereum** | ~$1.9B | Primary deployment |
| **Base** | ~$1.8B TVL | Crossed $1B in active loans Jan 2026; ~1000% YoY growth |
| **Arbitrum One** | ~$208M | |
| **HyperEVM** | ~$148M | |
| **OP Mainnet** | Smaller | |
| **Polygon** | Smaller | |
| + others | Various | 18+ chains total |

### Growth Trajectory (2025)

- Users: 67,000 to 1.4M+
- Deposits: $5B to $13B
- Active loans: reached $4.5B
- RWA deposits: $400M

### Notable Institutional Adoption

The Ethereum Foundation deployed 3,400 ETH into Morpho Vaults V2 in March 2026, signaling institutional confidence in the protocol.

### Smart Contract Security

- 25+ audits completed
- Immutable contracts (no upgrade risk)
- Formally verified
- Dual licensing: BUSL-1.1 and GPLv2

---

## 11. Sources

### Official Documentation
- [Morpho Overview -- Morpho Docs](https://docs.morpho.org/learn/)
- [Morpho Market V1 -- Morpho Docs](https://docs.morpho.org/learn/concepts/market/)
- [Morpho Vault V1 -- Morpho Docs](https://docs.morpho.org/learn/concepts/vault/)
- [Morpho Vault V2 -- Morpho Docs](https://docs.morpho.org/learn/concepts/vault-v2/)
- [Curator -- Morpho Docs](https://docs.morpho.org/learn/concepts/curator/)
- [Interest Rate Model -- Morpho Docs](https://docs.morpho.org/learn/concepts/irm/)
- [Roles & Capabilities -- Morpho Docs](https://docs.morpho.org/curate/concepts/roles/)
- [Morpho Curation -- Morpho Docs](https://docs.morpho.org/curate/)
- [Morpho FAQ](https://morpho.org/faq)

### Blog Posts
- [Morpho Blue and How It Enables Our Vision for DeFi Lending](https://morpho.org/blog/morpho-blue-and-how-it-enables-our-vision-for-defi-lending/)
- [Morpho Vaults V2: A New Standard for Asset Curation](https://morpho.org/blog/morpho-vaults-v2-a-new-standard-for-asset-curation/)
- [Morpho Fixed Rate Markets: Liberating the Potential of Onchain Loans](https://morpho.org/blog/morpho-v2-liberating-the-potential-of-onchain-loans/)
- [Morpho 2026](https://morpho.org/blog/morpho-2026/)
- [The Morpho Effect: 2025](https://morpho.org/blog/the-morpho-effect-2025/)

### Technical Deep Dives
- [Modern DeFi Lending Protocols: How It's Made -- Morpho Blue (MixBytes)](https://mixbytes.io/blog/modern-defi-lending-protocols-how-its-made-morpho-blue)
- [Morpho Internals Part 1: Morpho Blue (SunSec / DeFiHackLabs)](https://defihacklabs.substack.com/p/morpho-internals-part-1-morpho-blue)
- [Morpho Blue Whitepaper](https://resources.cryptocompare.com/asset-management/17952/1732199021661.pdf)

### Research and Analysis
- [Institutionalizing Risk Curation in Decentralized Credit (arXiv)](https://arxiv.org/html/2512.11976v1)
- [Morpho: Evolving into Permissionless Lending Infrastructure (Blockworks Research)](https://app.blockworksresearch.com/unlocked/morpho)
- [Inside the Onchain Vault Ecosystem (Cork)](https://www.cork.tech/blog/onchain-vault-ecosystem)

### GitHub Repositories
- [morpho-org/morpho-blue](https://github.com/morpho-org/morpho-blue) -- Morpho Blue (Market V1) singleton contract
- [morpho-org/metamorpho](https://github.com/morpho-org/metamorpho) -- MetaMorpho (Vault V1.0)
- [morpho-org/metamorpho-v1.1](https://github.com/morpho-org/metamorpho-v1.1) -- MetaMorpho V1.1 (bad debt fix)
- [morpho-org/vault-v2](https://github.com/morpho-org/vault-v2) -- Morpho Vault V2

### Market Data
- [Morpho TVL, Fees, Revenue (DefiLlama)](https://defillama.com/protocol/morpho)
- [Morpho TVL (Token Terminal)](https://tokenterminal.com/explorer/projects/morpho/metrics/tvl)

### News
- [Ethereum Foundation Deploys 3,400 ETH into Morpho Vaults](https://coinalertnews.com/news/2026/03/18/ethereum-foundation-morpho-defi-treasury-deployment)
- [Morpho Crosses $1 Billion in Active Loans on Base](https://www.cryptotimes.io/2026/01/13/morpho-crosses-1-billion-in-active-loans-on-base-network/)
- [Crypto Lending Platform Morpho V2 Brings DeFi Closer to TradFi (CoinDesk)](https://www.coindesk.com/business/2025/06/12/crypto-lending-platform-morpho-v2-brings-defi-closer-to-traditional-finance)
