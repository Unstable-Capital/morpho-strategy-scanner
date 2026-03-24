# reUSD — Resupply Protocol

> Extracted from yield-sources-stablecoins.md, Section 16

| Field | Detail |
|-------|--------|
| **Issuer** | Resupply Protocol (subDAO of Convex Finance + Yearn Finance) |
| **Token standard** | Stablecoin (borrowable against yield-bearing collateral) |
| **Yield mechanism** | Users deposit yield-bearing stablecoin lending positions (Curve Lend, Fraxlend) as collateral; borrow reUSD at dynamically set low rates; continue earning yield on collateral while borrowing |
| **Yield source** | reUSD itself is NOT yield-bearing -- it is a borrowed stablecoin. The yield comes from the underlying collateral positions (crvUSD/frxUSD lending markets). Borrow rate = max(half lending rate, half sfrxUSD rate, 2%) |
| **Yield category** | Borrowing mechanism against yield-bearing collateral (not a yield-bearing stablecoin per se) |
| **Approx APY** | N/A -- reUSD is the borrowed asset; borrow rate is ~half the collateral yield |
| **Risk notes** | Smart contract risk across Curve/Frax/Convex/Yearn stack; launched March 2025 |

## TVL

$4.7M (as collateral on Morpho)

## Risk Classification

Medium Risk (DeFi lending) — stablecoin-on-stablecoin borrowing, smart contract risk across multiple protocols.

## Sources

- [Resupply docs](https://mirror.xyz/0x521CB9b35514E9c8a8a929C890bf1489F63B2C84/qb7JOc-MccEJjrNSPUdl7sx2PkBDqEgdD1qf74MFEK0)
- [IQ.wiki Resupply](https://iq.wiki/wiki/resupply-usd-reusd)
