# Sky Money (formerly MakerDAO) -- Morpho Vault Curator

## Overview

Sky Money (rebranded from MakerDAO in 2024) is one of the largest and oldest DeFi protocols,
managing over $7B in TVL through its savings products and $1B+ in staking. Sky operates as a
Morpho vault curator under the "sky.money" brand, deploying stablecoin capital into curated
lending markets on Morpho. As of early 2026, Sky's Morpho vaults hold $300M+ in deposits
across five vaults, with Sky-native assets backing over $400M in Morpho lending markets.

## Relationship with Morpho

Sky chose Morpho as a distribution channel rather than building proprietary lending
infrastructure. By becoming a curator on Morpho's permissionless protocol, Sky gained
immediate access to billions in existing borrowing demand without months of liquidity
bootstrapping.

Key integration points:

1. **sky.money as Curator**: Sky.money curates vaults on Morpho, managing allocation parameters,
   risk controls, and market selection for depositors.

2. **Spark Liquidity Layer (SLL)**: Spark (Sky's DeFi arm) operates the ALM (Asset Liability
   Management) system that programmatically mints USDS via Sky Allocator Vaults, converts to
   USDC via Sky's Peg Stability Module when needed, bridges cross-chain via SkyLink or Circle
   CCTP, and deploys into governance-approved Morpho vaults. The yield generated funds the
   Sky Savings Rate (SSR), with excess routed to the Spark Treasury.

3. **Collateral Primitives**: sUSDS and stUSDS became widely adopted collateral types on Morpho,
   with sUSDS alone backing $325M+ in lending markets. Any Morpho curator can independently
   create markets using these Sky-native assets.

4. **Expanded TAM**: The integration lets USDC and USDT holders earn Sky Savings yield without
   converting to USDS first, expanding Sky's addressable market from ~$10B (native ecosystem)
   to the $260B+ total stablecoin market.

## Yield Strategy

Sky's Morpho vault yield comes from three sources:

1. **Lending Interest**: Borrowers pay interest to borrow stablecoins against their collateral
   (sUSDS, stUSDS, wstETH, WETH, cbBTC, WBTC). Rates are set by Morpho's adaptive interest
   rate model based on utilization.

2. **Sky Savings Rate (SSR)**: Some vaults (Flagship) direct 80% of deposits into the SSR
   (currently ~3.75% APY), with SSR rewards distributed via Merkl.

3. **Incentive Programs**: USDS incentives distributed weekly via Merkl during launch phases.
   Initial programs offered 50,000 USDS/USDT in weeks 1-2, tapering to 25,000 in weeks 3-4,
   intended to transition toward sustainable integration-boost programs aligned with real usage.

All yield generated through the Spark Liquidity Layer flows back to fund the Sky Savings Rate.
Any excess goes to the Spark Treasury. Sky Governance maintains a 25% USDS backing in cash
reserves (primarily USDC) for liquidity and stability.

## Vault Lineup

### 1. USDT Savings Vault
- **TVL**: ~$133M (as reported)
- **Net APY**: ~4.13%
- **Deposit Asset**: USDT
- **Strategy**: Allocates 100% of USDT deposits into the established sUSDS/USDT Morpho market
- **Collateral**: sUSDS (the lower-risk, yield-bearing savings token)
- **LLTV**: 96.5%
- **Risk Profile**: Lowest risk tier. Reuses an established, battle-tested market rather than
  launching new infrastructure. Single-collateral exposure to sUSDS only.
- **Fees**: No fees, no global cap at launch

### 2. USDC Risk Capital Vault
- **TVL**: ~$43M (as reported)
- **Net APY**: ~4.11%
- **Deposit Asset**: USDC
- **Strategy**: Allocates 100% of USDC deposits into the stUSDS/USDC Morpho market
- **Collateral**: stUSDS (higher-yield, higher-risk governance staking token)
- **LLTV**: 86%
- **Risk Profile**: Higher risk than Savings due to stUSDS collateral exposure
- **Fees**: No fees, no global cap at launch

### 3. USDT Risk Capital Vault
- **TVL**: ~$33M (as reported)
- **Net APY**: ~4.01%
- **Deposit Asset**: USDT
- **Strategy**: Allocates 100% of USDT deposits into the stUSDS/USDT Morpho market
- **Collateral**: stUSDS
- **LLTV**: 86%
- **Risk Profile**: Same as USDC Risk Capital -- higher risk from stUSDS collateral
- **Fees**: No fees, no global cap at launch

### 4. USDS Flagship Vault
- **TVL**: ~$31M (as reported)
- **Net APY**: ~4.58%
- **Deposit Asset**: USDS
- **Strategy**: Hybrid allocation model:
  - 80% earns the Sky Savings Rate (SSR), distributed via Merkl
  - 20% actively allocated across curated Morpho lending markets
- **Active Markets** (all 86% LLTV):
  - stUSDS/USDS
  - wstETH/USDS
  - WETH/USDS
  - cbBTC/USDS
- **Risk Profile**: Above vanilla sUSDS yield. The 20% active allocation adds volatile
  bluechip collateral exposure (ETH, BTC derivatives). Single-market cap of 5% of vault.
- **Fees**: No fees, no global cap at launch

### 5. USDS Risk Capital Vault
- **TVL**: ~$4.7M (as reported)
- **Net APY**: ~4.83%
- **Deposit Asset**: USDS
- **Strategy**: Allocates deposits into stUSDS/USDS lending market
- **Collateral**: stUSDS
- **LLTV**: 86%
- **Risk Profile**: Higher risk from stUSDS exposure, highest APY reflecting the risk premium
- **Fees**: No fees, no global cap at launch

## Vault Tier Definitions

### Savings Tier
- **Collateral**: sUSDS only (yield-bearing savings token, lower risk)
- **LLTV**: 96.5% (high, reflecting the stable/pegged nature of sUSDS)
- **Strategy**: Single-market, 100% allocation to one established sUSDS-collateralized market
- **Risk Level**: Lowest -- conservative, battle-tested market
- **Target User**: Depositors seeking stable, predictable yield with minimal risk

### Flagship Tier
- **Collateral**: Mix of sUSDS and volatile bluechip assets (wstETH, WETH, cbBTC)
- **LLTV**: 86% for active markets
- **Strategy**: 80% passive SSR yield + 20% active multi-market allocation
- **Risk Level**: Medium -- above vanilla sUSDS but with diversified exposure and per-market caps
- **Target User**: USDS holders seeking enhanced yield over plain sUSDS savings

### Risk Capital Tier
- **Collateral**: stUSDS only (higher-yield, higher-risk governance staking token)
- **LLTV**: 86%
- **Strategy**: Single-market, 100% allocation to stUSDS-collateralized market
- **Risk Level**: Highest -- stUSDS is a more complex, governance-linked asset with higher
  yield and higher risk than sUSDS
- **Target User**: Depositors comfortable with stUSDS collateral risk seeking the highest
  yields in Sky's vault lineup

### Key Distinction: sUSDS vs stUSDS

- **sUSDS (Savings USDS)**: The standard savings derivative. Deposit USDS into the Sky Savings
  Rate module, receive sUSDS that accrues value over time. Lower risk, stable yield (~3.75%).
  Backs $325M+ in Morpho lending markets. High LLTV (96.5%) reflecting its stability.

- **stUSDS (Staked USDS)**: A higher-risk governance token for expert users. Funds and supports
  liquidity for SKY stakers, encouraging governance participation. Higher yield (~5.45%) but
  more complex risk profile. Lower LLTV (86%) on Morpho reflecting additional risk. Used
  exclusively as collateral in Risk Capital vaults.

## D3M (Direct Deposit Module)

### What is D3M?

The D3M is a Sky Protocol system for directly injecting DAI/USDS liquidity into third-party
lending protocols. It was originally designed for Aave and Compound, and later adapted for
Morpho integration.

### Architecture

Three core components:

1. **D3MHub**: The primary manager contract. Exposes a permissionless `exec(ilk)` function that
   performs all steps to update liquidity within the debt ceiling and external protocol
   constraints.

2. **D3MPool**: Protocol-specific adapter responsible for deposits and withdrawals. Provides
   `maxDeposit()` and `maxWithdraw()` functions to inform the hub about capacity constraints.
   External protocols are viewed through an ERC-4626-like interface where pool adapters convert
   protocol complexity into simplified concepts: Excess Capacity + DAI liquidity + DAI outstanding.

3. **D3MPlan**: The targeting logic that reads state (target rate) and external protocol data
   to determine the debt target.

### Key Parameters

- **Debt Ceiling**: Maximum DAI/USDS the D3M can inject (set by governance)
- **Target Rate**: The borrow rate the D3M aims to maintain
- **tau** (seconds): Expiry timer for bad debt -- when triggered, sends bad debt to the vow
  debt queue. Acts as a failure-mode deadline.

### D3M and Morpho

Sky deployed a 100M DAI D3M to Spark's sUSDe/DAI and USDe/DAI markets on Morpho Blue,
enabling overcollateralized scalable liquidity for Ethena asset exposure. This was one of the
early D3M deployments to Morpho and demonstrated the pattern of Sky minting DAI directly into
Morpho lending markets.

The D3M GitHub repository (sky-ecosystem/dss-direct-deposit) documents pool adapters for Aave
and Compound. The Morpho integration appears to route primarily through Spark's intermediary
layer rather than a standalone D3M pool adapter.

### Evolution: D3M to Spark Liquidity Layer

The D3M concept has evolved into the broader **Spark Liquidity Layer (SLL)**, which provides
more sophisticated capital routing:

1. ALM Planner identifies deployment needs
2. MainnetController mints USDS through Sky Allocator Vaults
3. USDS is swapped for USDC via Sky's Peg Stability Module (when targeting non-USDS markets)
4. Bridged cross-chain using SkyLink (USDS/sUSDS) or Circle CCTP (USDC)
5. ForeignController calls ALMProxy to deploy into Morpho Vaults per governance-approved params

The SLL currently operates across Ethereum, Base, Arbitrum, Optimism, and Unichain,
deploying into SparkLend, Aave, Morpho, and Curve.

## Governance

### Spark Prime Morpho Vault Curation (March 2026)

Recent governance proposals (via Spark Risk Council) introduced four USDT pools for the
Spark Blue Chip USDT Morpho vault:

| Pool              | LLTV  | Absolute Cap | Relative Cap |
|-------------------|-------|-------------|-------------|
| sUSDS/USDT        | 96.5% | Unlimited   | 100%        |
| wstETH/USDT       | 86%   | $250M       | 100%        |
| WBTC/USDT         | 86%   | $100M       | 100%        |
| cbBTC/USDT        | 86%   | $250M       | 100%        |

Approved under Spark Artifact section A.6.1.1.1.3.9, contingent on passage of SAEP-13 risk
framework.

### Key Governance Properties

- Sky Governance exclusively controls the SLL -- no third-party custody
- Governance sets approved networks, protocols, rate limits, and max fund amounts
- All vault allocations follow governance-approved parameters
- Spark Risk Council evaluates and approves market additions

## Risk Considerations for Depositors

1. **Smart Contract Risk**: Morpho protocol, Sky vault contracts, and collateral token contracts
2. **Collateral Risk**: sUSDS depeg risk (low), stUSDS depeg/governance risk (higher),
   bluechip volatile asset liquidation risk (Flagship tier)
3. **Oracle Risk**: Price feed accuracy for collateral assets
4. **Liquidity Risk**: Ability to withdraw in stressed conditions depends on market utilization
5. **Governance Risk**: Sky governance controls allocation parameters and can change strategy
6. **Incentive Dependency**: Some yield comes from USDS incentive programs that may not be
   permanent

## Sources

- [Sky.money - Curator on Morpho (Morpho Forum)](https://forum.morpho.org/t/sky-money-curator-on-morpho/2145)
- [Announcing sky.money USDC & USDT Risk Capital Vaults (Morpho Forum)](https://forum.morpho.org/t/announcing-sky-money-usdc-usdt-risk-capital-vaults/2182)
- [Announcing the sky.money USDT Savings Vault & USDS Flagship Vault (Morpho Forum)](https://forum.morpho.org/t/announcing-the-sky-money-usdt-savings-vault-usds-flagship-vault/2199)
- [Sky Story on Morpho](https://morpho.org/stories/sky/)
- [Spark Liquidity Layer Docs](https://docs.spark.fi/user-guides/spark-liquidity-layer)
- [Sky.money Features](https://sky.money/features)
- [D3M Repository (GitHub)](https://github.com/sky-ecosystem/dss-direct-deposit)
- [Morpho Vault Curation Proposals (Sky Forum)](https://forum.skyeco.com/t/morpho-vault-curation-proposals/27797)
- [D3M Discussion (Sky Forum)](https://forum.sky.money/t/discussion-direct-deposit-dai-module-d3m/7357)
- [Sky D3M 100M DAI Deployment Announcement (X/Twitter)](https://x.com/SkyEcosystem/status/1773722536213102605)
