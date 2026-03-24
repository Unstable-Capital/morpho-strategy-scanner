# siUSD — InfiniFi Protocol

> Extracted from yield-sources-stablecoins.md, Section 9

| Field | Detail |
|-------|--------|
| **Issuer** | InfiniFi (Ethereum DeFi protocol) |
| **Token standard** | ERC-4626 (staked iUSD, liquid tranche) |
| **Yield mechanism** | Deposit stablecoins for iUSD; stake for siUSD (liquid) or lock for liUSD (illiquid, higher yield); fractional reserve banking model onchain with user-steered asset-liability management |
| **Yield source** | siUSD liquid tranche: lower-risk DeFi money markets (Aave, Fluid); liUSD illiquid tranche: higher-risk strategies (Pendle PTs, sUSDe, etc.) |
| **Yield category** | DeFi lending / structured tranches |
| **Approx APY** | ~8% (siUSD liquid tranche); 11.8-13.4% (liUSD locked tranche) |
| **Risk notes** | Fractional reserve model; loss waterfall: liUSD absorbs first, then siUSD, then base iUSD; transparent reserve ratio onchain |

## TVL

$24M (as collateral on Morpho)

## Risk Classification

Higher Risk — fractional reserve banking model.

## Sources

- [Blockworks/InfiniFi](https://blockworks.com/news/yield-protocol-infinifi-banking-onchain)
- [Nansen research](https://research.nansen.ai/articles/understanding-infini-fi-the-on-chain-fractional-reserve-banking-protocol)
