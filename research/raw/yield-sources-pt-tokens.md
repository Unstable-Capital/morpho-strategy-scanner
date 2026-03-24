# Yield Sources: Pendle PT Tokens & StakeDAO Vault Tokens on Morpho

*Research date: 2026-03-24*

---

## 1. How Pendle Principal Tokens (PT) Work

### The Core Concept: Zero-Coupon Bonds for DeFi

Pendle Finance splits yield-bearing assets into two components:
- **PT (Principal Token)** -- represents the principal (face value) of the underlying asset
- **YT (Yield Token)** -- represents the right to all future yield until maturity

The process works in three steps:
1. A yield-bearing token (e.g., sUSDe, srUSDe) is wrapped into **SY (Standardized Yield)**, a Pendle-compatible wrapper
2. SY is split into **PT + YT** with a specific maturity date
3. PT and YT trade independently on Pendle's AMM

### How Fixed Yield Is Achieved

PT tokens trade at a **discount** to their redemption value, exactly like a zero-coupon bond:

- Before maturity: PT trades below $1.00 (e.g., $0.95)
- At maturity: PT is redeemable 1:1 for the underlying asset ($1.00)
- The difference ($0.05) is the **fixed yield**, locked in at purchase time

**Example:** Buy PT-sUSDe at $0.95 with 6 months to maturity. At maturity, redeem for $1.00 of sUSDe. That $0.05 spread on $0.95 over 6 months = ~10.5% annualized fixed yield.

The **Implied APY** shown on Pendle markets is exactly this discount-to-maturity yield. Once purchased, the yield is fixed regardless of how the underlying asset's variable yield fluctuates.

### Key Properties

- PT value **increases over time** as it approaches maturity (time-value drift)
- PT **volatility decreases** as maturity approaches (volatility compression)
- At maturity, PT converges to exactly 1.0x the underlying asset value
- Before maturity, PT can be sold on Pendle's AMM at the prevailing market discount rate

---

## 2. Why PT Tokens Are Used as Collateral on Morpho: The Looping Strategy

### The Core Strategy: Leveraged Fixed-Yield Arbitrage

The PT looping strategy exploits a spread between two rates:
- **PT fixed yield** (what you earn): typically 5-15% APY
- **Morpho borrow rate** (what you pay): typically 2-8% APY

When PT yield > borrow rate, looping amplifies the spread.

### Step-by-Step Looping Mechanism

```
Step 1: Start with $1,000 USDC
Step 2: Buy PT-sUSDe on Pendle (earning ~10% fixed APY)
Step 3: Deposit PT-sUSDe as collateral on Morpho
Step 4: Borrow ~$850 USDC from Morpho (at ~5% borrow rate)
Step 5: Use borrowed USDC to buy more PT-sUSDe on Pendle
Step 6: Deposit new PT-sUSDe as additional collateral on Morpho
Step 7: Borrow more USDC...
(Repeat steps 4-7 several times)
```

### Leverage and Returns

With typical LTVs of 85-90% on PT collateral:
- **Theoretical max leverage**: ~9x (at 88.9% LTV)
- **Practical leverage**: 3-5x is common
- **Achievable yields**: 25-30% APY on the original capital (at 3-5x leverage)
- **Theoretical max yield**: up to ~60% APY at maximum leverage (before gas costs)

### Risk: PT Discount Rate Risk

This is NOT risk-free arbitrage. Key risk:
- PT trades at a variable discount in secondary markets
- If Pendle's implied yield **rises** (e.g., from 10% to 15%), the **price of PT drops**
- This can trigger **liquidation** even though the underlying is a stablecoin
- The PT will still redeem at $1.00 at maturity, but forced liquidation before maturity locks in losses

### Oracle Pricing

PT collateral requires specialized oracles (e.g., RedStone Dynamic PT Oracle) that:
- Use off-chain TWAP engines aggregating trades across venues (1-4 hour windows)
- Apply on-chain exponential pricing: `PT Price = 1 / e^(discount_rate * time_to_maturity)`
- Allow smooth price drift toward redemption value, reducing liquidation shocks

---

## 3. Major PT Tokens on Morpho: Underlying Assets and Yield Sources

### PT-reUSD-25JUN2026 ($33M) -- Resupply Finance

**Underlying:** reUSD (Resupply USD)
**Protocol:** Resupply Finance (built by Convex Finance + Yearn Finance)
**Yield source:** reUSD is a stablecoin borrowed against yield-bearing stablecoin lending positions on Curve Lend and Fraxlend. Users deposit crvUSD or frxUSD as collateral into those lending markets (earning yield), then borrow reUSD against the position. The collateral continues earning lending yield while the user has liquid reUSD.
**Borrow rate design:** Always the higher of: half the market's lending rate, half the sfrxUSD rate, or 2%.
**Risk profile:** Stablecoin-on-stablecoin borrowing. Low volatility risk but smart contract risk across Curve/Frax/Resupply stack.

---

### PT-srUSDe-2APR2026 ($14M) -- Strata Finance (Senior Tranche of Ethena sUSDe)

**Underlying:** srUSDe (Strata Senior USDe)
**Protocol:** Strata Finance, built on top of Ethena
**Yield source:** Strata takes Ethena's sUSDe and splits it into two risk tranches:
- **srUSDe (Senior)** -- capital preservation, guaranteed minimum yield tied to benchmark rate (e.g., Aave supply-weighted lending rate), uncapped upside participation
- **jrUSDe (Junior)** -- absorbs losses and volatility, earns leveraged yield as risk premium

Underlying yield from sUSDe comes from Ethena's delta-neutral strategy:
1. **Perpetual futures funding rates** (short positions earn funding when market is net long)
2. **ETH staking rewards** (from liquid staked ETH collateral)
3. **Interest on stablecoins/Treasuries** (e.g., BlackRock BUIDL)

srUSDe exchange rate to underlying always stays >= 1.0 and increases as yield accrues. The Dynamic Yield Split (DYS) mechanism distributes realized yield between senior and junior tranches.

**Risk profile:** Lower risk than raw sUSDe due to junior tranche absorbing losses first. Still exposed to Ethena smart contract risk and extreme funding rate scenarios.

---

### PT-savUSD-14MAY2026 ($6.8M) -- Avant Protocol

**Underlying:** savUSD (Staked Avant USD)
**Protocol:** Avant Protocol (on Avalanche, bridged to Ethereum)
**Yield source:** Delta-neutral trading strategies managed by on-chain asset managers. Users deposit USDC/USDT, receive avUSD (1:1 stablecoin), then stake avUSD to get savUSD. savUSD accrues value as strategies generate yield -- exchange rate continuously increases.
**Risk structure:** Senior tranche (savUSD) is protected by junior tranche (avUSDx). Losses are absorbed by avUSDx first.
**Risk profile:** Similar architecture to Ethena -- delta-neutral strategies with tranche protection.

---

### PT-avUSD-14MAY2026 ($6.2M) -- Avant Protocol

**Underlying:** avUSD (Avant USD)
**Protocol:** Avant Protocol
**Yield source:** Same as savUSD above, but avUSD is the base stablecoin (not the staked/yield-bearing version). When used in a PT context, the yield captured is from the Pendle discount mechanism itself rather than from the underlying accruing yield. avUSD maintains a $1.00 peg backed by USDC/USDT deposits.
**Risk profile:** Lower yield than savUSD but simpler exposure.

---

### PT-USDG-28MAY2026 ($3.1M) -- Paxos / Global Dollar Network

**Underlying:** USDG (Global Dollar)
**Protocol:** Paxos Digital Singapore
**Yield source:** USDG is a fiat-backed stablecoin (1:1 USD reserves), compliant with Singapore's MAS stablecoin framework. Unlike traditional stablecoins, USDG distributes ~97% of reserve yield to network partners (Robinhood, Kraken, Galaxy Digital, etc.) based on adoption contributions.
**As PT collateral:** USDG itself does not accrue yield for holders. The PT discount provides fixed yield. Partners in the Global Dollar Network earn the reserve yield.
**Risk profile:** Regulated, fiat-backed. Very low depegging risk. Clean collateral for PT strategies.

---

### PT-cUSD-23JUL2026 ($2.6M) -- Cap Money

**Underlying:** cUSD (Cap USD)
**Protocol:** Cap (on MegaETH L2)
**Yield source:** cUSD is backed 1:1 by a basket of regulated stablecoins (USDC, USDT, pyUSD, BUIDL, BENJI). Yield comes from two sources:
1. **Idle asset yields** -- reserves automatically deployed to Aave
2. **Operator lending** -- institutional operators (banks, HFT firms, market makers) borrow from Cap's Credit Engine for private credit strategies. EigenLayer restakers underwrite credit risk.

stcUSD (staked cUSD) earns ~8-12% APY. The hurdle rate mechanism distributes yield: 8% flows to stcUSD holders, 2% to restakers, remainder to operators.
**Risk profile:** Multi-party risk (operators, restakers, EigenLayer). Smart contract risk across MegaETH + bridging.

---

### PT-sNUSD-5MAR2026 ($2.1M) -- Neutrl Protocol

**Underlying:** sNUSD (Staked Neutrl USD)
**Protocol:** Neutrl
**Yield source:** NUSD is a synthetic dollar minted 1:1 against USDC/USDT/USDe. sNUSD is the staked version whose redemption ratio to NUSD increases over time. Yield is generated from:
1. **Discounted OTC arbitrage** -- buying tokens at discounts in over-the-counter markets
2. **Delta-neutral basis trading** -- capturing funding rate spreads
3. **Stablecoin yield** -- deploying reserves into yield-bearing opportunities

As the protocol realizes profits, gains flow into NUSD reserves, increasing the sNUSD:NUSD exchange rate.
**Risk profile:** OTC arbitrage and basis trade strategies. Smart contract risk. Relatively newer protocol.

---

### PT-siUSD-26MAR2026 ($2.0M) -- InfiniFi

**Underlying:** siUSD (Staked InfiniFi USD)
**Protocol:** InfiniFi
**Yield source:** InfiniFi operates an on-chain fractional reserve banking model. Users deposit USDC to mint iUSD, then stake for siUSD (liquid, ~8% APY) or lock for liUSD (illiquid, ~12-13% APY). Capital is deployed into:
1. **Lower-risk money markets** (Aave, Fluid) for the liquid tranche
2. **Higher-risk strategies** (Pendle, Ethena) for the locked tranche

The fractional reserve model amplifies yields by deploying a portion of deposits while maintaining reserves for redemptions.
**Loss waterfall:** liUSD absorbs losses first, then siUSD, then base iUSD.
**Risk profile:** Fractional reserve model means bank-run risk if redemptions exceed reserves. Smart contract risk across multiple deployed protocols.

---

### PT-srNUSD-28MAY2026 ($1.9M) -- Strata Finance (Senior Tranche of Neutrl sNUSD)

**Underlying:** srNUSD (Strata Senior NUSD)
**Protocol:** Strata Finance, built on top of Neutrl's sNUSD
**Yield source:** Same risk-tranching mechanism as srUSDe, but applied to Neutrl's sNUSD:
- **srNUSD (Senior)** -- overcollateralized, capital-preservation tranche with guaranteed minimum yield and uncapped upside
- **jrNUSD (Junior)** -- absorbs volatility and default risk, earns leveraged yield

Underlying yield from sNUSD: OTC arbitrage + delta-neutral basis trading (see sNUSD above).
**Risk profile:** Lower risk than raw sNUSD due to junior tranche protection. But stacked protocol risk: Neutrl + Strata + Pendle.

---

### PT-sUSDE-7MAY2026 ($0.4M) -- Ethena

**Underlying:** sUSDe (Staked Ethena USDe)
**Protocol:** Ethena
**Yield source:** The canonical yield-bearing stablecoin:
1. **Perpetual futures funding rates** -- Ethena holds short perp positions against long spot ETH/BTC. When market is net long, shorts earn funding (historically 9-16% APY)
2. **ETH staking rewards** -- liquid staked ETH (stETH etc.) earns ~3-4% APY
3. **Treasury/stablecoin yields** -- reserves in BlackRock BUIDL and other instruments provide floor yield

Negative yield periods are absorbed by Ethena's reserve fund; sUSDe holders never receive negative yield.
**Risk profile:** Funding rate compression risk, CEX counterparty risk (positions on Binance, Deribit, Hyperliquid), smart contract risk. Well-tested protocol with ~$6B+ TVL.

---

### PT-mHYPER-30APR2026 ($0.1M) -- Midas (Hyperithm Strategy)

**Underlying:** mHYPER (Midas Hyperithm token)
**Protocol:** Midas, with Hyperithm as risk manager
**Yield source:** mHYPER is a tokenized certificate tracking the performance of market-neutral, stablecoin-focused on-chain strategies. Hyperithm (Tokyo/Seoul-based digital asset manager) acts as appointed Risk Manager. Yield is reflected via an auto-compounding token price updated based on strategy NAV.

Midas tokenizes underlying Morpho Vault strategies from curators including MEV Capital, Hyperithm, Edge Capital, and Re7. mHYPER can be used as collateral on Morpho to borrow stablecoins or amplify exposure.
**Risk profile:** Strategy manager risk (Hyperithm), smart contract risk. In Nov 2025, Hyperithm liquidated $75M in mHYPER leveraged positions ($150M in redemptions within 48 hours), demonstrating the leverage risks of this collateral type.

---

## 4. StakeDAO Vault Tokens as Collateral on Morpho

### How StakeDAO Curve LP Strategies Work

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

### StakeDAO Vault Tokens on Morpho

These vault tokens represent shares in StakeDAO strategies deposited into Curve pools. They are used as collateral on Morpho to borrow stablecoins.

#### stakedao-FrxMsUSD (~$3.8M deposits)

**Underlying Curve pool:** FrxMsUSD (Frax + MetaStreet USD pool)
**Yield sources:** Curve trading fees + boosted CRV emissions + SDT rewards
**Collateral mechanism:** Vault token appreciates as Curve LP rewards accrue. Used as collateral on Morpho to borrow USDC/stablecoins.

#### stakedao-crvfrxUSD (~$1.3M deposits)

**Underlying Curve pool:** crvfrxUSD (Curve's frxUSD/USDC pool)
**Yield sources:** Curve trading fees from frxUSD<>USDC swaps + boosted CRV emissions + SDT rewards
**Collateral mechanism:** Same as above. The underlying LP represents a stablecoin-stablecoin pool (low impermanent loss risk).

#### stakedao-frxUSDOUSD (~$0.2M deposits)

**Underlying Curve pool:** frxUSD/OUSD pool (Frax USD + Origin USD)
**Yield sources:** Curve trading fees + boosted CRV emissions + SDT rewards
**Collateral mechanism:** Same pattern. OUSD (Origin Dollar) is itself a yield-bearing stablecoin, so the underlying pool contains two yield-generating assets.

### Why Use StakeDAO Vault Tokens as Collateral?

The strategy is similar to PT looping but with Curve LP yield:
1. Deposit stablecoins into a Curve pool, receive LP tokens
2. Deposit LP tokens into StakeDAO strategy, receive vault tokens (earning boosted yield)
3. Use vault tokens as collateral on Morpho, borrow stablecoins
4. Repeat to leverage the yield spread

The key advantage is that StakeDAO's boosted CRV rewards (2.5x) make the yield spread over Morpho borrow rates more attractive than raw Curve LP would be.

---

## 5. Summary: Yield Source Categories

| Category | Tokens | Yield Mechanism |
|---|---|---|
| **Delta-neutral / Funding rates** | sUSDe, srUSDe, savUSD, sNUSD, srNUSD | Short perp + long spot; funding rate capture |
| **Fractional reserve / Lending** | siUSD, reUSD | Deploy deposits into money markets (Aave, Fluid, Curve Lend) |
| **Fiat-backed / Reserve yield** | USDG | Traditional USD reserves; yield shared with network partners |
| **Operator/Credit strategies** | cUSD, mHYPER | Institutional operators deploy capital; EigenLayer restaking |
| **OTC arbitrage + basis** | sNUSD | Discounted OTC purchases + delta-neutral basis trades |
| **Risk tranching** | srUSDe, srNUSD | Strata wraps yield tokens with junior/senior tranche protection |
| **Boosted Curve LP** | stakedao-* tokens | Curve LP fees + boosted CRV + SDT emissions via Liquid Lockers |

### Key Insight: Stacked Protocol Risk

Many of these collateral types involve 3-5 layers of protocol risk:

```
Example: PT-srUSDe as collateral on Morpho
  Layer 1: Ethena (USDe minting, delta-neutral strategy, CEX counterparty)
  Layer 2: Ethena staking (sUSDe yield accrual)
  Layer 3: Strata (risk tranching into srUSDe/jrUSDe)
  Layer 4: Pendle (PT tokenization, AMM pricing)
  Layer 5: Morpho (lending, liquidation, oracle pricing)
```

Each layer adds smart contract risk and potential failure modes. The high yields available through PT looping on Morpho reflect compensation for this stacked complexity.

---

## Sources

- [Pendle PT Documentation](https://docs.pendle.finance/ProtocolMechanics/YieldTokenization/PT/)
- [RedStone Dynamic PT Oracle](https://blog.redstone.finance/2025/11/20/redstone-dynamic-pt-oracle-unlocking-pendles-principal-tokens-in-defi-lending/)
- [PT Leverage Yield Mechanism and Risks (ChainCatcher)](https://www.chaincatcher.com/en/article/2182427)
- [Contango: The Looping Layer of DeFi](https://medium.com/contango-xyz/contango-the-looping-layer-of-defi-8183bf8ae045)
- [Strata Risk-Tranching Research](https://alearesearch.substack.com/p/strata-risk-tranching)
- [Strata Documentation](https://docs.strata.markets)
- [Ethena Protocol Revenue](https://docs.ethena.fi/solution-overview/protocol-revenue-explanation)
- [Ethena sUSDe Staking](https://docs.ethena.fi/solution-design/staking-usde)
- [Avant Protocol Documentation](https://docs.avantprotocol.com/)
- [Resupply Finance](https://resupply.fi/)
- [Resupply USD (IQ.wiki)](https://iq.wiki/wiki/resupply-usd-reusd)
- [Convex x Yearn Launch Resupply](https://outposts.io/article/convex-and-yearn-launch-resupply-protocol-with-yield-bearing-dc94dbfb-4331-49ee-bde9-7c77b71c24cf)
- [USDG Global Dollar Network](https://globaldollar.com/)
- [Paxos USDG Introduction](https://www.paxos.com/newsroom/introducing-global-dollar-network-an-open-network-to-accelerate-and-reward-global-stablecoin-adoption-driven-by-anchorage-digital-bullish-galaxy-digital-kraken-nuvei-paxos-and-robinhood)
- [Cap Money Documentation](https://docs.cap.app/)
- [Cap Money OAK Research](https://oakresearch.io/en/reports/protocols/cap-money-layer-verifiable-yield-stablecoins-mega-eth)
- [Neutrl Protocol (Whales Market)](https://whales.market/blog/what-is-neutrl/)
- [Neutrl sNUSD (CoinMarketCap)](https://coinmarketcap.com/currencies/neutrl-snusd/)
- [InfiniFi Understanding (Nansen)](https://research.nansen.ai/articles/understanding-infini-fi-the-on-chain-fractional-reserve-banking-protocol)
- [Midas mHYPER (CoinGecko)](https://www.coingecko.com/en/coins/midas-mhyper)
- [Midas on Morpho](https://morpho.org/stories/midas/)
- [StakeDAO LP Strategies](https://docs.stakedao.org/guides/stake-lp)
- [StakeDAO CRV Liquid Locker](https://www.stakedao.org/lockers/crv)
- [Pendle PT as Collateral](https://docs.pendle.finance/Developers/Oracles/PTAsCollateral/)
