# weETH — EtherFi Wrapped eETH

| Field | Detail |
|-------|--------|
| **Issuer** | EtherFi |
| **Token standard** | ERC-20 (wrapped eETH, non-rebasing) |
| **Yield mechanism** | ETH is staked and restaked via EtherFi's non-custodial staking infrastructure; eETH rebases with staking rewards; weETH wraps it into a non-rebasing token |
| **Yield source** | (1) Ethereum PoS staking rewards (~3-4%), (2) EigenLayer restaking rewards |
| **Yield category** | ETH staking + restaking |
| **Approx APY** | ~3-5% (base staking + variable restaking rewards) |
| **Risk notes** | Restaking adds additional smart contract and slashing risk beyond base ETH staking; EtherFi is the largest liquid restaking protocol |

## Role on Morpho

weETH is accepted as collateral in Sentora, Steakhouse, and other curator vaults. Popular with borrowers seeking leverage on restaking exposure.
