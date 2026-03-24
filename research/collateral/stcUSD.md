# stcUSD — Cap Protocol

> Extracted from yield-sources-stablecoins.md, Section 7

| Field | Detail |
|-------|--------|
| **Issuer** | Cap Protocol (Covered Agent Protocol) |
| **Token standard** | ERC-4626 (staked cUSD) |
| **Yield mechanism** | Deposit cUSD (1:1 redeemable stablecoin backed by PYUSD, BUIDL, BENJI); stake for stcUSD; yield from three-party system of lenders, operators, and restakers (EigenLayer-backed) |
| **Yield source** | Operators borrow stablecoins to deploy yield strategies (primarily Aave lending, accounting for >90% of returns); restakers underwrite operator credit risk |
| **Yield category** | DeFi lending (operator-mediated) |
| **Approx APY** | ~5.2% (90-day average hurdle rate); reported up to ~12% |
| **Risk notes** | Operator risk underwritten by EigenLayer restakers; loss waterfall protects stcUSD holders; $4M cumulative yield generated |

## TVL

$31M (as collateral on Morpho)

## Risk Classification

Medium Risk (Lending/Credit) — operator-mediated, EigenLayer-backed.

## Sources

- [Cap docs](https://docs.cap.app/protocol-overview/stcusd-mechanics)
- [Cap/Aave integration](https://aave.com/blog/cap)
