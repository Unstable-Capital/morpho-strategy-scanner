# sNUSD — Neutrl Protocol

> Extracted from yield-sources-stablecoins.md, Section 10

| Field | Detail |
|-------|--------|
| **Issuer** | Neutrl Protocol |
| **Token standard** | ERC-4626 (staked NUSD) |
| **Yield mechanism** | Mint NUSD 1:1 with USDC/USDT/USDe; stake for sNUSD which auto-appreciates as protocol revenue accrues |
| **Yield source** | (1) OTC arbitrage: discounted token purchases (30-70% discount) via STIX OTC marketplace from VCs/foundations, delta-hedged. (2) Delta-neutral funding rate / basis arbitrage (long spot, short perps) |
| **Yield category** | OTC arbitrage + basis trade |
| **Approx APY** | ~13.8% (30-day APY per Stablewatch; historically 16-17%; early beta 30-50%) |
| **Risk notes** | NUSD backed by liquid stablecoins + delta-neutral crypto exposures; locked-token positions may create liquidity stress; redemptions can be queued during extreme conditions |

## TVL

$12M (as collateral on Morpho)

## Risk Classification

Higher Risk — OTC arbitrage + basis trade strategies.

## Sources

- [Neutrl docs](https://docs.neutrl.fi/protocol-design/snusd)
- [Neutrl overview](https://docs.neutrl.fi/introduction/what-is-neutrl)
- [Stablewatch sNUSD](https://www.stablewatch.io/analytics/assets/sNUSD-Neutrl)
