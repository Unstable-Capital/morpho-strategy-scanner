# sUSN — Noon Capital

> Extracted from yield-sources-stablecoins.md, Section 11

| Field | Detail |
|-------|--------|
| **Issuer** | Noon Capital |
| **Token standard** | Staked USN token |
| **Yield mechanism** | Mint USN 1:1 with USDT/USDC; stake for sUSN; protocol mints USN equal to 80% of daily returns into staking contract, increasing sUSN value |
| **Yield source** | Smart rebalancing between: (1) delta-neutral funding rate arbitrage, (2) tokenized treasury bills — rotated based on market conditions and risk assessment |
| **Yield category** | Blended: basis trade + RWA (T-bills) |
| **Approx APY** | ~4.2% (net APY, Feb 2026; 80% of gross returns go to sUSN holders, 10% insurance, 10% operations) |
| **Risk notes** | USN always backed 1:1 with USDT, USDC, or short-term T-bills; onchain proof of solvency; strategy rotation adds complexity |

## TVL

$10.5M (as collateral on Morpho)

## Risk Classification

Higher Risk — rotating strategies between basis trade and T-bills.

## Sources

- [Noon docs — USN & sUSN](https://docs.noon.capital/noon-the-details/our-stablecoin-usn-and-susn)
- [Noon — How it works](https://docs.noon.capital/noon-the-basics/how-it-works)
- [Noon — Return generation](https://docs.noon.capital/built-for-high-yields/our-stablecoin-usn-and-susn/return-generation)
