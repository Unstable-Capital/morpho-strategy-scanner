# wsrUSD — Reservoir Protocol

> Extracted from yield-sources-stablecoins.md, Section 4

| Field | Detail |
|-------|--------|
| **Issuer** | Reservoir Protocol |
| **Token standard** | ERC-4626 (wrapped version of srUSD, non-rebasing, per-block interest accrual, no fees) |
| **Yield mechanism** | Deposit rUSD stablecoin; stake into srUSD/wsrUSD; yield accrues from underlying collateral strategies |
| **Yield source** | Blended: tokenized US Treasuries, over-collateralized onchain lending, funding rate strategies. Reservoir is a multi-collateral yield-bearing stablecoin acting as an onchain capital allocator |
| **Yield category** | Blended: RWA (T-bills) + lending + basis trade |
| **Approx APY** | Needs manual verification (governance-set rate; TVL >$250M across protocol) |
| **Risk notes** | Multi-strategy risk; governed rate that can only increase price in rUSD terms (floor at 1:1) |

## TVL

$144M (as collateral on Morpho)

## Important Note

This is NOT the Resolv Protocol wstUSR token. wsrUSD is issued by Reservoir Protocol.

## Risk Classification

Medium Risk (Lending/Credit) — multi-strategy blended.

## Sources

- [Reservoir docs](https://docs.reservoir.xyz/products/savings-srusd-and-wsrusd/srusd-and-wsrusd-calculations)
- [IQ.wiki Reservoir](https://iq.wiki/wiki/reservoir-srusd)
- [Exponential DeFi](https://exponential.fi/protocols/reservoir/4e3f296c-f2e2-44c2-8174-d7a1a3328419)
