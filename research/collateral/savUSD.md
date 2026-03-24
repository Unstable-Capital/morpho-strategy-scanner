# savUSD — Avant Protocol

> Extracted from yield-sources-stablecoins.md, Section 12

| Field | Detail |
|-------|--------|
| **Issuer** | Avant Protocol (Avalanche) |
| **Token standard** | ERC-4626 (staked avUSD, Senior Tranche) |
| **Yield mechanism** | Deposit USDC for avUSD (1:1 backed); stake for savUSD (senior tranche) or avUSDx (junior tranche); yield from delta-neutral strategies |
| **Yield source** | On-chain delta-neutral strategies managed by on-chain asset managers. Details not fully disclosed; designed to perform in all market conditions |
| **Yield category** | Delta-neutral / structured tranches |
| **Approx APY** | Needs manual verification (exchange rate savUSD:avUSD continuously increases) |
| **Risk notes** | Senior tranche protected by avUSDx junior tranche absorbing losses first; Avalanche-native; on-chain only strategies |

## TVL

$10.2M (as collateral on Morpho)

## Important Note

savUSD is issued by Avant Protocol, not Anzen Finance. Anzen Finance issues USDz (RWA-backed stablecoin backed by private credit).

## Risk Classification

Higher Risk — delta-neutral strategies with junior tranche protection.

## Sources

- [Avant Protocol](https://www.avantprotocol.com/)
- [Avant docs — Core Tokens](https://docs.avantprotocol.com/overview/core-tokens)
- [Avant docs — Staking](https://docs.avantprotocol.com/overview/using-avant-protocol/staking-for-savassets)
