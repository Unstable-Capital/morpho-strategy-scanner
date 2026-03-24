# EUTBL — Spiko EU Treasury Bills

> Extracted from yield-sources-stablecoins.md, Section 23

| Field | Detail |
|-------|--------|
| **Issuer** | Spiko (French AMF-approved tokenized MMF provider) |
| **Token standard** | ERC-20 (tokenized fund shares, UCITS framework) |
| **Yield mechanism** | EUTBL represents shares in a short-term VNAV money market fund under EU law; fund invests 100% in Eurozone sovereign T-bills |
| **Yield source** | Eurozone government Treasury Bills (investment grade member states); average maturity <60 days; max single-asset maturity <6 months |
| **Yield category** | RWA (Euro sovereign T-bills) |
| **Approx APY** | ~1.7% (30D APY per RWA.xyz; 7D APY 1.81%; reflects ECB rate environment; 0.30% mgmt fee) |
| **Risk notes** | Regulated under EU UCITS; EUR-denominated (currency risk for USD-based strategies); Spiko reached $400M AUM within 12 months; Chainlink integration for 24/7 cross-chain transfers |

## TVL

$1.1M (as collateral on Morpho)

## Risk Classification

Lower Risk (RWA/T-bill backed) — Eurozone T-bills, regulated UCITS.

## Sources

- [Spiko Euro](https://www.spiko.io/spiko-euro)
- [RWA.xyz EUTBL](https://app.rwa.xyz/assets/EUTBL)
- [Usual Tech Docs EUTBL](https://tech.usual.money/smart-contracts/eur0-collateral/eutbl-by-spiko)
