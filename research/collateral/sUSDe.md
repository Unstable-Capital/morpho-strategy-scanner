# sUSDe — Ethena Staked USDe

> Extracted from yield-sources-stablecoins.md, Section 2

| Field | Detail |
|-------|--------|
| **Issuer** | Ethena Labs |
| **Token standard** | ERC-4626 (value-accruing, not rebasing) |
| **Yield mechanism** | Stake USDe to receive sUSDe; token value appreciates as protocol revenue accrues |
| **Yield source** | (1) Perpetual futures funding rates from delta-neutral basis trade (long stETH spot + short ETH perps), (2) ETH staking yield (~3-4% from stETH collateral) |
| **Yield category** | Basis trade / funding rate arbitrage + ETH staking |
| **Approx APY** | ~3.7% (Q1 2026 per Messari; historically higher in bull markets) |
| **Risk notes** | Funding rates can turn negative; centralized exchange counterparty risk; custody risk on collateral |

## TVL

$191M (as collateral on Morpho)

## Risk Classification

Higher Risk (Basis trade / Structured) — basis trade, funding rate dependent.

## Sources

- [Ethena docs](https://docs.ethena.fi/)
- [Messari sUSDe](https://messari.io/project/ethena-staked-usde)
- [BlockEden analysis](https://blockeden.xyz/blog/2026/02/08/yield-bearing-stablecoin-mechanics/)
