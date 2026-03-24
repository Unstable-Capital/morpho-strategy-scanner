# wstETH — Lido Wrapped Staked ETH

| Field | Detail |
|-------|--------|
| **Issuer** | Lido Finance |
| **Token standard** | ERC-20 (wrapped version of stETH, non-rebasing) |
| **Yield mechanism** | ETH is staked via Lido's validator network; stETH rebases daily to reflect staking rewards; wstETH wraps stETH into a non-rebasing token whose value appreciates over time |
| **Yield source** | Ethereum Proof-of-Stake validation rewards (consensus + execution layer tips) |
| **Yield category** | ETH staking |
| **Approx APY** | ~3-4% |
| **Risk notes** | Blue-chip, highest liquidity LST; long track record (Lindy effect); smart contract risk; slashing risk (low historically) |

## Role on Morpho

wstETH is the most widely accepted ETH collateral across Morpho vaults. Used in Prime-tier vaults by Steakhouse, Gauntlet, Sentora, kpk, and others. Borrowers post wstETH to borrow stablecoins, paying interest that generates yield for depositors.
