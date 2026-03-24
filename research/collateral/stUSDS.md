# stUSDS — Sky Staked USDS

| Field | Detail |
|-------|--------|
| **Issuer** | Sky Protocol (formerly MakerDAO) |
| **Token standard** | Staked governance token |
| **Yield mechanism** | Higher-risk governance token for expert users. Funds and supports liquidity for SKY stakers, encouraging governance participation |
| **Yield source** | Sky Protocol governance staking rewards |
| **Yield category** | Governance staking |
| **Approx APY** | ~5.5% |
| **Risk notes** | Higher yield but more complex risk profile than sUSDS; used exclusively as collateral in Sky Money's Risk Capital vaults on Morpho (86% LLTV vs 96.5% for sUSDS) |

## Role on Morpho

stUSDS is the collateral backing Sky Money's Risk Capital vaults (USDC Risk Capital, USDT Risk Capital, USDS Risk Capital). Its higher risk profile compared to sUSDS is reflected in a lower LLTV (86% vs 96.5%).

## Key Distinction: sUSDS vs stUSDS

- **sUSDS**: Standard savings derivative, lower risk, stable yield (~3.75%), backs $325M+ in lending markets, 96.5% LLTV
- **stUSDS**: Higher-risk governance token, higher yield (~5.45%), 86% LLTV, Risk Capital tier only
