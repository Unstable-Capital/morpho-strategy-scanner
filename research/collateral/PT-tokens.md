# PT Tokens — Pendle Principal Tokens on Morpho

> Extracted from yield-sources-pt-tokens.md

## How Pendle Principal Tokens (PT) Work

### The Core Concept: Zero-Coupon Bonds for DeFi

Pendle Finance splits yield-bearing assets into two components:
- **PT (Principal Token)** -- represents the principal (face value) of the underlying asset
- **YT (Yield Token)** -- represents the right to all future yield until maturity

The process:
1. A yield-bearing token (e.g., sUSDe, srUSDe) is wrapped into **SY (Standardized Yield)**
2. SY is split into **PT + YT** with a specific maturity date
3. PT and YT trade independently on Pendle's AMM

### How Fixed Yield Is Achieved

PT tokens trade at a **discount** to their redemption value, like a zero-coupon bond:
- Before maturity: PT trades below $1.00 (e.g., $0.95)
- At maturity: PT is redeemable 1:1 for the underlying asset ($1.00)
- The difference is the **fixed yield**, locked in at purchase time

**Example:** Buy PT-sUSDe at $0.95 with 6 months to maturity = ~10.5% annualized fixed yield.

### Key Properties

- PT value **increases over time** as it approaches maturity (time-value drift)
- PT **volatility decreases** as maturity approaches (volatility compression)
- At maturity, PT converges to exactly 1.0x the underlying asset value
- Before maturity, PT can be sold on Pendle's AMM at the prevailing market discount rate

## Why PT Tokens Are Used as Collateral on Morpho: The Looping Strategy

### The Core Strategy: Leveraged Fixed-Yield Arbitrage

The PT looping strategy exploits a spread between:
- **PT fixed yield** (what you earn): typically 5-15% APY
- **Morpho borrow rate** (what you pay): typically 2-8% APY

With typical LTVs of 85-90% on PT collateral:
- **Practical leverage**: 3-5x is common
- **Achievable yields**: 25-30% APY on the original capital

### Risk: PT Discount Rate Risk

This is NOT risk-free arbitrage:
- If Pendle's implied yield **rises**, the **price of PT drops**
- This can trigger **liquidation** even though the underlying is a stablecoin
- The PT will still redeem at $1.00 at maturity, but forced liquidation before maturity locks in losses

### Oracle Pricing

PT collateral requires specialized oracles (e.g., RedStone Dynamic PT Oracle) using off-chain TWAP engines and on-chain exponential pricing.

---

## Major PT Tokens on Morpho

### PT-reUSD-25JUN2026 ($33M)
- **Underlying:** reUSD (Resupply Finance, built by Convex + Yearn)
- **Yield source:** Stablecoin borrowed against yield-bearing stablecoin lending positions on Curve Lend and Fraxlend
- **Risk:** Stablecoin-on-stablecoin borrowing. Low volatility but smart contract risk across Curve/Frax/Resupply stack

### PT-srUSDe-2APR2026 ($14M)
- **Underlying:** srUSDe (Strata Senior USDe)
- **Yield source:** Strata takes sUSDe and splits into senior (srUSDe) and junior (jrUSDe) tranches. Underlying from Ethena's delta-neutral strategy
- **Risk:** Lower risk than raw sUSDe due to junior tranche absorbing losses first

### PT-savUSD-14MAY2026 ($6.8M)
- **Underlying:** savUSD (Avant Protocol)
- **Yield source:** Delta-neutral trading strategies. Senior tranche protected by avUSDx junior tranche
- **Risk:** Similar to Ethena architecture with tranche protection

### PT-avUSD-14MAY2026 ($6.2M)
- **Underlying:** avUSD (Avant Protocol base stablecoin)
- **Yield source:** Pendle discount mechanism. avUSD maintains $1.00 peg
- **Risk:** Lower yield than savUSD but simpler exposure

### PT-USDG-28MAY2026 ($3.1M)
- **Underlying:** USDG (Paxos / Global Dollar Network)
- **Yield source:** Fiat-backed stablecoin. PT discount provides fixed yield
- **Risk:** Regulated, fiat-backed. Very low depegging risk

### PT-cUSD-23JUL2026 ($2.6M)
- **Underlying:** cUSD (Cap Money on MegaETH)
- **Yield source:** Idle asset yields (Aave) + operator lending via Credit Engine (EigenLayer restakers underwrite credit risk). stcUSD earns ~8-12% APY
- **Risk:** Multi-party risk (operators, restakers, EigenLayer). Smart contract risk across MegaETH + bridging

### PT-sNUSD-5MAR2026 ($2.1M)
- **Underlying:** sNUSD (Neutrl Protocol)
- **Yield source:** Discounted OTC arbitrage + delta-neutral basis trading + stablecoin yield
- **Risk:** OTC arbitrage and basis trade strategies. Newer protocol

### PT-siUSD-26MAR2026 ($2.0M)
- **Underlying:** siUSD (InfiniFi)
- **Yield source:** On-chain fractional reserve banking model. Liquid tranche deploys to Aave, Fluid (~8% APY)
- **Risk:** Fractional reserve model means bank-run risk. Smart contract risk across multiple deployed protocols

### PT-srNUSD-28MAY2026 ($1.9M)
- **Underlying:** srNUSD (Strata Senior NUSD, built on Neutrl's sNUSD)
- **Yield source:** Same risk-tranching as srUSDe but applied to sNUSD. Senior tranche with guaranteed minimum yield
- **Risk:** Stacked protocol risk: Neutrl + Strata + Pendle

### PT-sUSDE-7MAY2026 ($0.4M)
- **Underlying:** sUSDe (Ethena)
- **Yield source:** Perpetual futures funding rates + ETH staking rewards + Treasury/stablecoin yields
- **Risk:** Funding rate compression risk, CEX counterparty risk. Well-tested protocol (~$6B+ TVL)

### PT-mHYPER-30APR2026 ($0.1M)
- **Underlying:** mHYPER (Midas / Hyperithm)
- **Yield source:** Tokenized certificate tracking market-neutral, stablecoin-focused on-chain strategies
- **Risk:** Strategy manager risk. In Nov 2025, $75M in mHYPER leveraged positions were liquidated

---

## Key Insight: Stacked Protocol Risk

Many PT collateral types involve 3-5 layers of protocol risk:

```
Example: PT-srUSDe as collateral on Morpho
  Layer 1: Ethena (USDe minting, delta-neutral strategy, CEX counterparty)
  Layer 2: Ethena staking (sUSDe yield accrual)
  Layer 3: Strata (risk tranching into srUSDe/jrUSDe)
  Layer 4: Pendle (PT tokenization, AMM pricing)
  Layer 5: Morpho (lending, liquidation, oracle pricing)
```

The high yields available through PT looping reflect compensation for this stacked complexity.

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
- [USDG Global Dollar Network](https://globaldollar.com/)
- [Cap Money Documentation](https://docs.cap.app/)
- [Neutrl Protocol](https://whales.market/blog/what-is-neutrl/)
- [InfiniFi (Nansen)](https://research.nansen.ai/articles/understanding-infini-fi-the-on-chain-fractional-reserve-banking-protocol)
- [Midas mHYPER (CoinGecko)](https://www.coingecko.com/en/coins/midas-mhyper)
- [Pendle PT as Collateral](https://docs.pendle.finance/Developers/Oracles/PTAsCollateral/)
