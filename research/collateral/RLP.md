# RLP — Resolv Liquidity Provider Token

> Extracted from yield-sources-stablecoins.md, Section 24

## EXPLOIT WARNING

**CRITICAL: Resolv was exploited on ~March 23, 2026. Attacker minted 80M unbacked USR tokens, extracting ~$25M. USR crashed to $0.27 (72% loss). Protocol paused. RLP holders exposed to losses. wstUSR collateral on Morpho/Gauntlet vaults affected.**

| Field | Detail |
|-------|--------|
| **Issuer** | Resolv Protocol |
| **Token standard** | ERC-20 |
| **Yield mechanism** | RLP holders provide liquidity and absorb risks (market volatility, counterparty, negative funding rates) to protect USR stablecoin; in exchange receive higher portion of collateral pool profits |
| **Yield source** | Leveraged exposure to Resolv's delta-neutral strategy profits (ETH/BTC collateral + short perps); acts as insurance/junior tranche for USR |
| **Yield category** | Leveraged basis trade (risk-absorption layer) |
| **Approx APY** | Needs manual verification (higher than USR base rate due to risk premium) |
| **Risk notes** | Leveraged risk absorption layer; protocol was exploited March 2026; RLP holders are directly exposed to losses as the junior tranche |

## TVL

$12.5M (as collateral on Morpho, pre-exploit)

## Risk Classification

Higher Risk (EXPLOITED) — leveraged risk absorption layer, protocol compromised.

## Sources

- [Resolv docs — RLP](https://docs.resolv.xyz/litepaper/overview/rlp)
- [Resolv exploit coverage](https://www.theblock.co/post/394582/resolvs-usr-stablecoin-depegs-after-attacker-mints-80-million-unbacked-tokens-extracts-roughly-25-million)
