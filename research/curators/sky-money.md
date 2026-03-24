# Sky Money (formerly MakerDAO) -- Morpho Vault Curator

## Overview

Sky Money (rebranded from MakerDAO in 2024) is one of the largest and oldest DeFi protocols, managing over $7B in TVL through its savings products and $1B+ in staking. Sky operates as a Morpho vault curator under the "sky.money" brand, deploying stablecoin capital into curated lending markets on Morpho. As of early 2026, Sky's Morpho vaults hold $300M+ in deposits across five vaults, with Sky-native assets backing over $400M in Morpho lending markets.

## Relationship with Morpho

Sky chose Morpho as a distribution channel rather than building proprietary lending infrastructure. Key integration points:

1. **sky.money as Curator**: Manages allocation parameters, risk controls, and market selection
2. **Spark Liquidity Layer (SLL)**: Programmatically mints USDS, converts to USDC via PSM when needed, bridges cross-chain, and deploys into governance-approved Morpho vaults. Yield generated funds the Sky Savings Rate (SSR)
3. **Collateral Primitives**: sUSDS and stUSDS became widely adopted collateral types on Morpho (sUSDS alone backing $325M+ in lending markets)
4. **Expanded TAM**: Lets USDC/USDT holders earn Sky Savings yield without converting to USDS first

## Yield Strategy

Three yield sources:

1. **Lending Interest**: Borrowers pay interest against their collateral (sUSDS, stUSDS, wstETH, WETH, cbBTC, WBTC)
2. **Sky Savings Rate (SSR)**: Some vaults direct 80% of deposits into SSR (~3.75% APY), distributed via Merkl
3. **Incentive Programs**: USDS incentives distributed weekly via Merkl during launch phases

## Vault Lineup

### 1. USDT Savings Vault (~$133M TVL, ~4.13% APY)
- Deposit: USDT | Collateral: sUSDS | LLTV: 96.5%
- Strategy: 100% allocation to established sUSDS/USDT market
- Risk: Lowest tier -- single-collateral, battle-tested market

### 2. USDC Risk Capital Vault (~$43M TVL, ~4.11% APY)
- Deposit: USDC | Collateral: stUSDS | LLTV: 86%
- Strategy: 100% allocation to stUSDS/USDC market
- Risk: Higher -- stUSDS collateral exposure

### 3. USDT Risk Capital Vault (~$33M TVL, ~4.01% APY)
- Deposit: USDT | Collateral: stUSDS | LLTV: 86%
- Strategy: 100% allocation to stUSDS/USDT market
- Risk: Same as USDC Risk Capital

### 4. USDS Flagship Vault (~$31M TVL, ~4.58% APY)
- Deposit: USDS | 80% SSR + 20% active allocation across stUSDS/USDS, wstETH/USDS, WETH/USDS, cbBTC/USDS
- Risk: Medium -- 20% active allocation adds volatile bluechip collateral exposure

### 5. USDS Risk Capital Vault (~$4.7M TVL, ~4.83% APY)
- Deposit: USDS | Collateral: stUSDS | LLTV: 86%
- Risk: Highest APY reflecting stUSDS risk premium

## Vault Tier Definitions

### Savings Tier
- Collateral: sUSDS only | LLTV: 96.5% | Risk: Lowest

### Flagship Tier
- Collateral: Mix of sUSDS + volatile bluechip assets | LLTV: 86% for active markets | Risk: Medium

### Risk Capital Tier
- Collateral: stUSDS only | LLTV: 86% | Risk: Highest

### Key Distinction: sUSDS vs stUSDS
- **sUSDS**: Standard savings derivative, lower risk, ~3.75% yield, 96.5% LLTV
- **stUSDS**: Higher-risk governance token, ~5.45% yield, 86% LLTV

## D3M and Spark Liquidity Layer

The D3M (Direct Deposit Module) evolved into the Spark Liquidity Layer (SLL), providing sophisticated capital routing:
1. ALM Planner identifies deployment needs
2. MainnetController mints USDS through Sky Allocator Vaults
3. USDS swapped for USDC via PSM when targeting non-USDS markets
4. Bridged cross-chain using SkyLink or Circle CCTP
5. Deployed into Morpho Vaults per governance-approved params

Operates across Ethereum, Base, Arbitrum, Optimism, and Unichain.

## Governance

Sky Governance exclusively controls the SLL. All vault allocations follow governance-approved parameters. Spark Risk Council evaluates and approves market additions.

## Risk Considerations

1. Smart contract risk (Morpho, Sky vault contracts, collateral tokens)
2. Collateral risk (sUSDS depeg low; stUSDS depeg/governance risk higher)
3. Oracle risk
4. Liquidity risk (withdrawal depends on market utilization)
5. Governance risk
6. Incentive dependency

## Sources

- [Sky.money - Curator on Morpho (Morpho Forum)](https://forum.morpho.org/t/sky-money-curator-on-morpho/2145)
- [Sky.money Risk Capital Vaults (Morpho Forum)](https://forum.morpho.org/t/announcing-sky-money-usdc-usdt-risk-capital-vaults/2182)
- [Sky Story on Morpho](https://morpho.org/stories/sky/)
- [Spark Liquidity Layer Docs](https://docs.spark.fi/user-guides/spark-liquidity-layer)
- [D3M Repository (GitHub)](https://github.com/sky-ecosystem/dss-direct-deposit)
