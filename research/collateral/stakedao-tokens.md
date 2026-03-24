# StakeDAO Vault Tokens on Morpho

> Extracted from yield-sources-pt-tokens.md, Section 4

## How StakeDAO Curve LP Strategies Work

StakeDAO provides boosted access to Curve Finance liquidity pools through its Liquid Locker infrastructure:

1. **CRV Liquid Locker:** StakeDAO pools CRV from users, locks it as veCRV, and issues sdCRV in return. This pooled veCRV position provides up to **2.5x boosted CRV rewards** for all users without requiring individual 4-year locks.

2. **LP Strategy Deposits:** Users deposit Curve LP tokens into StakeDAO strategies. StakeDAO stakes these LP tokens in Curve gauges using their boosted veCRV position.

3. **Reward Sources:**
   - Boosted CRV emissions from Curve gauges
   - Trading fees from the underlying Curve pool
   - SDT (StakeDAO token) incentives
   - Vote incentive revenue from governance participation

4. **Fee Structure:** 17% performance fee (6% to veSDT, 5.5% treasury, 5% to sdCRV, 0.5% caller incentives)

5. **Reward Distribution:** Accumulated rewards are harvested and streamed to stakers over 7-day periods.

## StakeDAO Vault Tokens on Morpho

These vault tokens represent shares in StakeDAO strategies deposited into Curve pools. They are used as collateral on Morpho to borrow stablecoins.

### stakedao-FrxMsUSD (~$3.8M deposits)

| Field | Detail |
|-------|--------|
| **Underlying Curve pool** | FrxMsUSD (Frax + MetaStreet USD pool) |
| **Yield sources** | Curve trading fees + boosted CRV emissions + SDT rewards |
| **Collateral mechanism** | Vault token appreciates as Curve LP rewards accrue. Used as collateral on Morpho to borrow USDC/stablecoins |

### stakedao-crvfrxUSD (~$1.3M deposits)

| Field | Detail |
|-------|--------|
| **Underlying Curve pool** | crvfrxUSD (Curve's frxUSD/USDC pool) |
| **Yield sources** | Curve trading fees from frxUSD<>USDC swaps + boosted CRV emissions + SDT rewards |
| **Collateral mechanism** | Stablecoin-stablecoin pool (low impermanent loss risk) |

### stakedao-frxUSDOUSD (~$0.2M deposits)

| Field | Detail |
|-------|--------|
| **Underlying Curve pool** | frxUSD/OUSD pool (Frax USD + Origin USD) |
| **Yield sources** | Curve trading fees + boosted CRV emissions + SDT rewards |
| **Collateral mechanism** | OUSD (Origin Dollar) is itself a yield-bearing stablecoin, so the underlying pool contains two yield-generating assets |

## Why Use StakeDAO Vault Tokens as Collateral?

The strategy is similar to PT looping but with Curve LP yield:
1. Deposit stablecoins into a Curve pool, receive LP tokens
2. Deposit LP tokens into StakeDAO strategy, receive vault tokens (earning boosted yield)
3. Use vault tokens as collateral on Morpho, borrow stablecoins
4. Repeat to leverage the yield spread

The key advantage is that StakeDAO's boosted CRV rewards (2.5x) make the yield spread over Morpho borrow rates more attractive than raw Curve LP would be.

## Sources

- [StakeDAO LP Strategies](https://docs.stakedao.org/guides/stake-lp)
- [StakeDAO CRV Liquid Locker](https://www.stakedao.org/lockers/crv)
