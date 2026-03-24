# Yearn -- Morpho Vault Curator

*~$4.9M TVL, 2 vaults*

## Vaults

OG USDC, OUSD Vault V2

## Background & Expertise

- One of the most recognized DeFi protocols, pioneered automated yield optimization (launched 2020).
- Started curating on Morpho to ensure strategies align with internal risk appetites.
- Yearn Curation originated from an internal need to handle risk scores for Yearn strategies depositing into Morpho Vaults.
- OEV-boosted USDC vault received A rating (alongside Steakhouse and Gauntlet).

## Yield Strategy

- **Style**: Moderate (OG tier -- "risk level 2")
- Three-tier system across Morpho: **Yearn** (blue-chip, lowest risk), **Yearn OG** (moderate risk), **Yearn Degen** (risk level 3+).
- Automated hourly reallocation: Systems check and shift funds when APY improvements justify gas costs.
- Always targets max 95% utilization to maintain liquidity while preserving yields.
- Auto-compounds Morpho rewards into more underlying assets through corresponding Yearn vaults.
- Also curates OEV-Boosted vaults in partnership with Api3.

## Risk Framework

- **Supply caps**: Per-market exposure limits adjusted based on real-time liquidity and borrower liquidation proximity.
- **Collateral monitoring**: Evaluates risky positions' collateral against available DEX liquidity.
- **72-hour timelock** for major changes; designated Guardian, Reallocator, Owner roles.
- **Automated monitoring**: Tracks governance activities, peg stability, market risk metrics, bad debt levels via GitHub Actions and Tenderly Alerts.
- Data-driven: On-chain data and simulations for market liquidity analysis.

## Unique Edge

Brand recognition and track record unmatched among smaller curators. Multi-tier risk structure (Yearn / OG / Degen) offers clear depositor choice. Automated monitoring infrastructure (GitHub Actions, Tenderly) more sophisticated than most. Api3 OEV partnership brings unique yield source. Note: Lower TVL on Morpho ($4.9M) relative to brand -- Morpho is a small part of broader Yearn ecosystem.
