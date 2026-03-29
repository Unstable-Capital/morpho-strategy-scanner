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

---

## Pendle Finance — Job Opportunities

### Open Positions (as of 2026-03-29)

**Source: [Pendle Finance Website](https://www.pendle.finance/)**

No dedicated careers page found on pendle.finance. Pendle does not maintain a public careers section on their main website.

**Source: [TalentTribe Asia](https://www.talenttribe.asia/companies/pendle-finance)**

TalentTribe lists 3 open positions at Pendle (job IDs: 7WUPoQ, KWdn5l, DT4CNB) at their Singapore office (38 N Canal Rd, Singapore 059294). Specific job titles and descriptions are not publicly rendered on the page due to client-side rendering.

**Source: [Bondex — Product Manager](https://network.bondex.app/job/pendle/product-manager/9729565)**

1. **Product Manager** — Singapore (Hybrid, 2 days/week in office) | Full-Time
   - **Salary:** $72,000 – $100,000/year
   - **Level:** Mid-Level
   - **Referral bounty:** $7,000
   > Pendle seeks a self-driven and creative Product Manager to lead the end-to-end lifecycle of product features, from research and ideation to execution and evaluation. The role involves identifying user friction points and designing solutions considering technical constraints, collaborating with engineers to implement proposed features, conducting user research and analyzing market trends, and executing A/B testing and cross-functional initiatives. Requirements: Fast learner capable of adapting to emerging challenges; strong DeFi interest with blockchain protocol familiarity; proficiency in roadmapping, strategy, and stakeholder management; experience with user research, product analysis, and team leadership.

**Source: [Bondex — Algorithmic Trading Strategist](https://network.bondex.app/job/pendle/algorithmic-trading-strategist/6658538)**

2. **Algorithmic Trading Strategist** — Remote (Singapore, Malaysia, Vietnam) | Full-Time
   - **Salary:** Competitive (not disclosed)
   - **Level:** Junior
   - **Referral bounty:** $5,000
   > Pendle seeks a sharp, highly motivated Algorithmic Trading Strategist to join their core team and play a crucial role in the launch and growth of Boros. The role involves designing, building, and optimizing market-making systems that will contribute to liquidity on the Boros platform, working directly with founders and core engineering team. Requirements: Strong understanding of market microstructure, order book dynamics, and trading strategies (market making, arbitrage, etc.); programming experience with Python, Typescript, Go, or Rust; data analysis capabilities; risk management expertise.

**Source: [Wellfound — Expression of Interest](https://wellfound.com/jobs/2855485-product)**

3. **General Expression of Interest (Product & Other Roles)** — Hong Kong, Japan, Singapore, Indonesia, Malaysia, Taiwan, Vietnam, Thailand | Open
   > Pendle welcomes expressions of interest from blockchain developers, product managers, operations specialists, designers, and DeFi enthusiasts. Applicants should include a resume/CV, a brief cover letter outlining interest in Pendle and DeFi, and a summary of relevant experience and what kind of role they envision at Pendle. This is an open-ended talent pool rather than a specific job posting.

**Source: [LinkedIn — Pendle](https://www.linkedin.com/company/pendlefinance)**

Pendle has 37 employees and 968 followers on LinkedIn. No specific job postings found on LinkedIn as of this date.

**Source: [Web3.career](https://web3.career/web3-companies/pendle_finance)**

Previously listed a Solidity Developer role ($50K–$120K, Singapore, Full-Time) — now marked as closed/expired.

**Source: [CryptocurrencyJobs.co](https://cryptocurrencyjobs.co/startups/pendle/)**

No open positions. Previously listed a Social Media Account Manager (Singapore/Remote, $40K–$54K) — now closed.

**Source: [CryptoJobsList](https://cryptojobslist.com/companies/pendle)**

*No open positions listed as of March 2026.*

**Source: [Spartan Group Job Board](https://jobs.spartangroup.io/companies/pendle-finance)**

*No open positions listed — "This company does not have jobs relevant to this job board at this time."*

### Summary

Pendle Finance (11–50 employees, Singapore HQ) has **2 confirmed active job postings** (Product Manager and Algorithmic Trading Strategist) plus a **general expression-of-interest pipeline** for various roles across Asia-Pacific. No positions found on major web3 job boards (web3.career, crypto.jobs, cryptocurrencyjobs.co) — Pendle appears to recruit primarily through Bondex, Wellfound, and TalentTribe.

---

## Strata Finance (Frontera Labs) — Job Opportunities

Strata is a generalized risk-tranching protocol that packages on-chain and off-chain yield strategies into tokenized senior and junior tranches (srUSDe/jrUSDe, srNUSD/jrNUSD). Strata is developed by **Frontera Labs**, which raised $3M in a seed round (Dec 2025) led by Maven 11 with backing from Lightspeed Faction. Originally accelerated by Ethena and backed early by the Ethena Foundation. TVL: $210M+. The $STRATA token launch is expected after Epoch 2 ends (April 2026).

### Open Positions (as of 2026-03-29)

**Source: [strata.markets](https://strata.markets)**

*No open positions found.* The website is a minimal DeFi application interface with no careers page, team page, or hiring links identified.

**Source: Frontera Labs (Protocol Developer)**

*No open positions found.* Frontera Labs does not appear to have a public careers page or LinkedIn company page dedicated to the Strata DeFi protocol. Web searches for "Frontera Labs" return unrelated companies (Frontera Health, Frontera Consulting, etc.). The team appears to be small and early-stage following their $3M seed round.

**Source: [LinkedIn](https://www.linkedin.com/)** — No LinkedIn company page found for Frontera Labs (Strata DeFi). A "Strata Labs" LinkedIn page exists but appears unrelated.

**Source: Web3 Job Boards ([web3.career](https://web3.career), [crypto.jobs](https://crypto.jobs), [cryptocurrencyjobs.co](https://cryptocurrencyjobs.co))** — *No listings found for Strata Finance, Strata Markets, or Frontera Labs.*

**How to reach:** Community channels for Strata include Twitter/X (@strata_money), Discord, and the protocol's docs at [docs.strata.markets](https://docs.strata.markets). Given the early stage (seed-funded, pre-token), hiring is likely informal and may be announced via Twitter or Discord.
