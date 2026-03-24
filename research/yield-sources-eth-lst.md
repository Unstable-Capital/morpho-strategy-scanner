# Yield Sources: Ethereum Liquid Staking & Restaking Tokens on Morpho Blue

Research date: 2026-03-24

This document covers the yield mechanisms for ETH-denominated liquid staking tokens (LSTs),
liquid restaking tokens (LRTs), and other yield-bearing ETH tokens used as collateral on
Morpho Blue markets.

---

## 1. wstETH -- Lido ($351M TVL)

**Protocol:** Lido Finance
**Token type:** Wrapped liquid staking token (non-rebasing wrapper of stETH)

**Yield mechanism:**
- Users deposit ETH into Lido and receive stETH, a rebasing token
- wstETH wraps stETH into a non-rebasing ERC-20 for DeFi compatibility
- As stETH accrues staking rewards via rebasing, the wstETH-to-stETH exchange rate increases
- When unwrapping, holders receive more stETH than originally deposited

**Yield source:** Ethereum proof-of-stake consensus rewards (block proposals, attestations, MEV)

**Approximate APY:** ~2.5% APR (as displayed on lido.fi)

**Source:** [Lido docs - wstETH](https://docs.lido.fi/contracts/wsteth), [lido.fi](https://lido.fi)

---

## 2. weETH -- EtherFi ($133M TVL)

**Protocol:** EtherFi
**Token type:** Wrapped liquid restaking token (non-rebasing wrapper of eETH)

**Yield mechanism:**
- Users deposit ETH into EtherFi, receiving eETH (rebasing) or weETH (non-rebasing wrapper)
- Pooled ETH is staked on Ethereum validators for consensus rewards
- ETH is simultaneously restaked on EigenLayer via Actively Validated Services (AVSs)
- On-chain oracle periodically reports consensus and execution rewards; rewards are rebased into eETH supply
- EigenLayer restaking rewards distributed as KING tokens via separate claim process

**Yield sources:**
1. Ethereum consensus staking rewards (block proposals, attestations)
2. EigenLayer restaking rewards (AVS fees)

**Approximate APY:** ~2.75% base staking APY (per stakingrewards.com)

**Source:** [EtherFi Whitepaper - Introduction](https://etherfi.gitbook.io/etherfi/ether.fi-whitepaper/introduction)

---

## 3. stUSDS -- Sky/MakerDAO ($91M TVL)

**Protocol:** Sky Protocol (formerly MakerDAO)
**Token type:** Yield-bearing stablecoin (not an ETH LST -- included as Morpho collateral)

**Yield mechanism:**
- Users deposit USDS to receive stUSDS
- stUSDS is described as a risk token that funds and supports liquidity for SKY stakers
- Returns accrue from fees and value generated within the SKY staking system

**Yield source:** Sky Protocol savings rate / staking infrastructure fees. The yield is ultimately
derived from lending protocol revenue and governance participation mechanisms within Sky/Maker.

**Approximate APY:** ~5.45% (as displayed on sky.money)

**Source:** [sky.money](https://sky.money)

---

## 4. ETH+ -- Reserve Protocol ($19M TVL)

**Protocol:** Reserve Protocol
**Token type:** RToken (asset-backed yield-bearing token / diversified LST index)

**Yield mechanism:**
- ETH+ is a Decentralized Token Folio (DTF) bundling multiple ETH liquid staking derivatives
- Collateral consists of a diversified basket: Lido wstETH, Stader ETHx, Frax frxETH, and Rocket Pool rETH
- Yield accrues from the underlying staking rewards of each collateral component
- Revenue can also come from lending collateral tokens on-chain and revenue shares with collateral issuers
- The Reserve Protocol provides self-healing mechanisms: if any collateral depegs, the protocol
  can autonomously rebalance using RSR (Reserve Rights) backstop

**Yield sources:**
1. Ethereum staking rewards from underlying LSTs (wstETH, ETHx, frxETH, rETH)
2. Potential DeFi yield from on-chain deployment of collateral

**Approximate APY:** ~3-4% (blended average of underlying LST yields). Needs manual verification for exact current rate.

**Source:** [Reserve Protocol GitHub](https://github.com/reserve-protocol/protocol), [app.reserve.org](https://app.reserve.org)

---

## 5. OETH -- Origin Protocol ($8.9M TVL)

**Protocol:** Origin Protocol
**Token type:** Rebasing yield-bearing ETH token (LST + DeFi yield aggregator)

**Yield mechanism:**
- Users deposit ETH and receive OETH, which rebases daily to distribute yield
- The vault deploys ETH into multiple yield strategies:
  1. Ethereum beacon chain staking via distributed validator technology (DVT)
  2. AMO (Algorithmic Market Operations) strategy on Curve OETH/ETH pool
  3. Incentive harvesting from DVT platforms, CRV, and CVX tokens
- Rewards tokens are swapped into OETH and auto-compounded in holders' wallets
- Permissionless 1:1 redemption for ETH at any time

**Yield sources:**
1. Ethereum PoS staking rewards
2. Curve LP trading fees
3. CRV and CVX incentives from AMO strategy
4. DVT platform incentives

**Approximate APY:** ~2.65% (30-day trailing APY as displayed on originprotocol.com)

**Source:** [Origin Protocol docs](https://docs.originprotocol.com/yield-bearing-tokens/origin-ether-oeth), [oeth.com](https://www.originprotocol.com/oeth)

---

## 6. ynETHx -- YieldNest ($7.8M TVL)

**Protocol:** YieldNest
**Token type:** MAX Liquid Restaking Token (LRT with DeFi yield overlay)

**Yield mechanism:**
- Users deposit ETH, wETH, ynETH, or ynLSDe and receive ynETHx share tokens
- Assets are deployed across restaking protocols (EigenLayer, Symbiotic) and DeFi strategies
- YieldNest's MAX LRT continuously rebalances assets across multiple tokenized strategies and chains
- Yield auto-compounds; built-in liquidity buffer ensures liquid positions

**Yield sources:**
1. ETH staking rewards
2. EigenLayer restaking rewards (AVS fees)
3. Symbiotic restaking rewards
4. DeFi protocol yields (Aave, Curve, Euler integrations)
5. Governance rewards and airdrops

**Approximate APY:** Variable; protocol targets 10-15% risk-adjusted APY for MAX LRTs.
Early launch offered 12.5% with boost incentives. Current rate not publicly displayed on app.

**Source:** [yieldnest.finance](https://yieldnest.finance), [YieldNest Medium](https://medium.com/@yieldnest/yieldnests-max-lrts-starting-a-defi-renaissance-c68b5ecf6abb)

---

## 7. savETH -- Avant Protocol ($6.4M TVL)

**Protocol:** Avant Protocol
**Token type:** Staked avETH (yield-bearing senior tranche token)

**Yield mechanism:**
- Users deposit ETH on Ethereum Mainnet to receive avETH (1:1 ETH-backed token)
- Staking avETH produces savETH, representing the senior tranche position
- The exchange rate of savETH to avETH grows over time as the protocol generates yield
- Converting savETH back to avETH has a 1-day cooldown (no yield during cooldown)
- Bridgeable across Ethereum, Avalanche, and Linea via Chainlink CCIP

**Yield sources (from Avant Protocol's strategy toolkit):**
1. Basis trades and funding rate arbitrage (spot + short futures)
2. Lending rate arbitrage across protocols
3. Yield token trading (e.g., Pendle PT/YT)
4. Lending market deposits (Aave)
5. DEX liquidity provisioning (Curve, Uniswap)
6. Private liquidity deals and peg arbitrage

**Approximate APY:** Not publicly displayed on website. Needs manual verification.

**Source:** [Avant Protocol docs](https://docs.avantprotocol.com/overview/core-tokens),
[Avant yield strategies](https://docs.avantprotocol.com/yield-strategies-and-revenue/yield-generation)

---

## 8. mHyperETH -- Midas / Hyperithm ($1.9M TVL)

**Protocol:** Midas (tokenization platform), managed by Hyperithm (risk manager)
**Token type:** Liquid Yield Token (LYT) -- tokenized hedge fund strategy

**Yield mechanism:**
- mHyperETH tracks ETH-denominated market-neutral yield strategies across multiple on-chain ecosystems
- Strategies are designed to generate risk-adjusted yield without directional ETH exposure
- Hyperithm acts as appointed Risk Manager and provides weekly NAV updates
- Yield is auto-compounded into the token price (updated weekly)
- Standard redemptions process within ~7 business days; instant redemptions available
  with 1-2% liquidity buffer

**Yield sources:**
1. Market-neutral DeFi strategies (basis trades, funding rate arbitrage)
2. Deployed across multiple on-chain ecosystems
3. Managed by institutional risk manager (Hyperithm)

**Approximate APY:** Historical range of 5-13% for the mHYPER strategy. Needs manual verification for current mHyperETH rate.

**Source:** [Midas docs](https://docs.midas.app/liquid-yield-token),
[CoinGecko - mHyperETH](https://www.coingecko.com/en/coins/midas-hyperithm-eth),
[The Block - Midas LYTs](https://www.theblock.co/post/340580/tokenization-protocol-midas-liquid-yield-tokens-risk-managers)

---

## 9. hgETH -- Kelp DAO / High Growth Vault ($1.4M TVL)

**Protocol:** Kelp DAO (now under KernelDAO)
**Token type:** Tokenized DeFi vault (leveraged yield strategies)

**Yield mechanism:**
- Users deposit ETH, stETH, ETHx, or rsETH into the High Growth Vault and receive hgETH
- hgETH is an ERC-20 liquid token representing a claim on deposited assets
- The vault deploys capital across multiple DeFi protocols using leveraged strategies:
  - Aave v3 leveraged rsETH loop (50% allocation, ~25% target APR)
  - Usual USDC0++ (10% allocation, boosted rewards)
  - Elixir deUSD (10% allocation, boosted rewards)
  - Pendle PT sUSDe (5% allocation, ~20% target APR)
  - Morpho Blue collateral buffer (6% allocation, ~20% target APR)

**Yield sources:**
1. Leveraged ETH staking loop yield (Aave v3)
2. DeFi protocol rewards (Usual, Elixir, Pendle)
3. Lending market interest (Morpho Blue)

**Approximate APY:** Target portfolio APR of ~20%+. Note: uses leverage (liquidation risk).
Withdrawals process as rsETH only with 3-4 day settlement.

**Risk note:** This is a leveraged, multi-strategy vault with materially higher risk than
plain LSTs. Liquidation risk, smart contract risk, and dependency on future protocol reward
distributions are all present.

**Source:** [Kelp GitBook - High Growth Gain](https://kelp.gitbook.io/kelp/kelp-gain/high-growth-gain)

---

## 10. osETH -- StakeWise ($1.2M TVL)

**Protocol:** StakeWise V3
**Token type:** Liquid staking token (overcollateralized)

**Yield mechanism:**
- osETH is a liquid representation of ETH staked through StakeWise
- Validators earn consensus layer rewards which accumulate and increase osETH value over time
- Users can convert osETH back to ETH to access initial deposit plus accumulated rewards
- StakeWise V3 introduced a vault system where users can choose specific node operators
- osETH is overcollateralized: minting ratio ensures osETH is always backed by more ETH than issued

**Yield source:** Ethereum proof-of-stake consensus rewards (block proposals, attestations, MEV)

**Approximate APY:** ~2.5-3.5% (standard ETH staking range). Needs manual verification for exact current rate on app.stakewise.io.

**Source:** [StakeWise docs - osETH](https://docs.stakewise.io/protocol-overview/oseth)

---

## 11. rsETH -- Kelp DAO ($1.0M TVL)

**Protocol:** Kelp DAO (now under KernelDAO)
**Token type:** Liquid restaking token

**Yield mechanism:**
- Users deposit ETH or LSTs (ETHx, stETH, wstETH) to mint rsETH
- Deposited assets are restaked via EigenLayer
- Holders earn EigenLayer Points, Kernel Points, and Kelp Miles
- rsETH maintains liquidity while underlying assets are restaked

**Yield sources:**
1. Ethereum staking rewards (from underlying LSTs)
2. EigenLayer restaking rewards (AVS fees)
3. Protocol incentive programs (points/miles)

**Approximate APY:** ~2.6% base APR (displayed on kerneldao.com/kelp). Additional value from
EigenLayer points and protocol incentives.

**Source:** [Kelp DAO / KernelDAO](https://kerneldao.com/kelp/restake/)

---

## 12. rswETH -- Swell ($1.6M TVL)

**Protocol:** Swell Network
**Token type:** Liquid restaking token

**Yield mechanism:**
- Users deposit ETH and receive rswETH, a liquid restaking token
- ETH is staked on Ethereum and simultaneously restaked into EigenLayer
- Holders earn both Ethereum staking rewards and EigenLayer AVS rewards
- Restaked assets also help secure Swellchain (Swell L2)
- Users accrue EigenLayer restaked points and Pearls (redeemable for SWELL tokens)

**Yield sources:**
1. Ethereum consensus staking rewards
2. EigenLayer restaking rewards (AVS fees)
3. Swell L2 security incentives
4. SWELL token incentives (via Pearls)

**Approximate APY:** ~2.63% APR (as displayed on swellnetwork.io). Additional value from
points programs.

**Source:** [Swell Network](https://www.swellnetwork.io), [Swell rswETH intro](https://www.swellnetwork.io/post/introducing-rsweth)

---

## 13. pufETH -- Puffer Finance ($0.7M TVL)

**Protocol:** Puffer Finance
**Token type:** Liquid restaking token

**Yield mechanism:**
- Users stake ETH to receive pufETH
- ETH is deployed to Ethereum validators and restaked via EigenLayer
- Protocol supports 5,000+ permissionless node operators
- Features industry-first anti-slashing technology (Secure-Signer with Intel SGX)
- Rewards from staking and restaking accrue to pufETH holders

**Yield sources:**
1. Ethereum staking rewards (consensus + execution layer)
2. EigenLayer restaking rewards (AVS fees)
3. Puffer Finance native restaking rewards

**Approximate APY:** ~6.9-7.4% APR (combining staking + restaking rewards, per 2025 data). Needs manual verification for current rate.

**Source:** [Puffer Finance](https://www.puffer.fi), [Puffer docs](https://docs.puffer.fi)

---

## 14. agETH -- Kelp DAO ($0.7M TVL)

**Protocol:** Kelp DAO (now under KernelDAO)
**Token type:** Airdrop Gain vault token

**Yield mechanism:**
- agETH represents the "Airdrop Gain" yield opportunity within Kelp's ecosystem
- Users deposit ETH/rsETH to earn enhanced returns through protocol incentive capture
- The vault is optimized to maximize airdrop and incentive yield from various restaking
  and DeFi protocols

**Yield sources:**
1. EigenLayer restaking rewards
2. Protocol airdrop and incentive capture
3. DeFi yield strategies

**Approximate APY:** ~7.91% APR (displayed on kerneldao.com/kelp)

**Source:** [Kelp DAO / KernelDAO](https://kerneldao.com/kelp/restake/)

---

## 15. ezETH -- Renzo Protocol ($0.1M TVL)

**Protocol:** Renzo Protocol
**Token type:** Liquid restaking token

**Yield mechanism:**
- Users deposit ETH to receive ezETH
- ETH is staked and restaked through EigenLayer
- Protocol manages diverse strategies including RWA vaults, basis/carry trades,
  delta-neutral positioning, and leveraged strategies
- Yield is reflected in ezETH price appreciation
- ~202,335 ETH underlying across the protocol ($471M TVL ecosystem-wide)

**Yield sources:**
1. Ethereum staking rewards
2. EigenLayer restaking rewards (AVS fees)
3. Additional DeFi strategy yield (basis trades, delta-neutral, RWA)

**Approximate APY:** ~2.48% APR (30-day average as displayed on earn.renzoprotocol.com)

**Source:** [Renzo Protocol](https://earn.renzoprotocol.com), [Renzo docs](https://docs.renzoprotocol.com)

---

## 16. wstLINK -- stake.link / Chainlink Staking ($2.4M TVL)

**Protocol:** stake.link (liquid staking wrapper for Chainlink staking)
**Token type:** Wrapped liquid staking token for LINK (non-rebasing)

**Yield mechanism:**
- Users stake LINK through stake.link and receive stLINK (rebasing)
- stLINK can be wrapped into wstLINK (non-rebasing) for DeFi compatibility
- stake.link pools deposits and stakes into both Chainlink's Community Pool and
  the higher-yielding Node Operator Pool
- Users earn a blended reward rate across both pools
- Rewards automatically compound for stLINK; wstLINK value appreciates instead

**Yield source:** Chainlink staking protocol rewards (emissions-based, transitioning
to user fees over time). Chainlink's staking v0.2 distributes a fixed reward amount
per unit of time across all stakers.

**Fee structure:**
- Community Pool: 16% total fees (SDL stakers 10%, DeFi liquidity 3%, core contributors 3%)
- Node Operator Pool: 26% total fees (node ops 5%, SDL stakers 15%, DeFi liquidity 3%, core contributors 3%)
- Displayed APY on stake.link is net of all fees

**Approximate APY:** Base floor reward rate of ~4.5% per year (Chainlink staking v0.2).
Net yield after stake.link fees is lower. Actual rate varies with protocol utilization.

**Source:** [stake.link FAQ](https://docs.stake.link/faq), [Chainlink staking](https://chain.link/staking)

---

## Summary Table

| Token | Protocol | Category | Primary Yield Source | Approx APY |
|-------|----------|----------|---------------------|------------|
| wstETH | Lido | LST | ETH PoS staking | ~2.5% |
| weETH | EtherFi | LRT | ETH staking + EigenLayer restaking | ~2.75% |
| stUSDS | Sky/Maker | Yield stablecoin | Lending protocol revenue | ~5.45% |
| ETH+ | Reserve | Diversified LST index | Blended LST staking yields | ~3-4% |
| OETH | Origin | LST + DeFi aggregator | ETH staking + Curve AMO | ~2.65% |
| ynETHx | YieldNest | MAX LRT | Restaking + DeFi strategies | ~10-15% target |
| savETH | Avant | Basis trade vault (senior) | Basis trades, funding arb, lending | Needs verification |
| mHyperETH | Midas/Hyperithm | Tokenized hedge fund | Market-neutral DeFi strategies | ~5-13% historical |
| hgETH | Kelp DAO | Leveraged DeFi vault | Leveraged staking loops, DeFi | ~20%+ target |
| osETH | StakeWise | LST (overcollateralized) | ETH PoS staking | ~2.5-3.5% |
| rsETH | Kelp DAO | LRT | ETH staking + EigenLayer restaking | ~2.6% |
| rswETH | Swell | LRT | ETH staking + EigenLayer restaking | ~2.63% |
| pufETH | Puffer | LRT | ETH staking + EigenLayer restaking | ~6.9-7.4% |
| agETH | Kelp DAO | Airdrop Gain vault | Restaking + airdrop capture | ~7.91% |
| ezETH | Renzo | LRT | ETH staking + EigenLayer restaking | ~2.48% |
| wstLINK | stake.link | LINK LST | Chainlink staking rewards | ~4.5% gross |

---

## Risk Categories

### Low complexity (vanilla ETH staking):
- wstETH, osETH -- straightforward ETH PoS staking, no restaking or DeFi overlays

### Medium complexity (restaking):
- weETH, rsETH, rswETH, pufETH, ezETH -- ETH staking + EigenLayer restaking.
  Additional smart contract risk from EigenLayer and AVS integrations.
  Slashing risk from AVS misbehavior in addition to validator slashing.

### Higher complexity (multi-strategy / leveraged):
- ynETHx -- multi-protocol restaking + DeFi strategies across chains
- savETH -- basis trade / funding rate arbitrage (Ethena-like model)
- mHyperETH -- tokenized hedge fund with market-neutral strategies, weekly NAV
- hgETH -- leveraged DeFi vault with liquidation risk, 3-4 day withdrawal
- agETH -- airdrop/incentive capture strategies
- ETH+ -- diversified but depends on multiple underlying LST protocols
- OETH -- staking + AMO strategy with CRV/CVX dependency

### Non-ETH:
- stUSDS -- stablecoin yield, different risk profile entirely
- wstLINK -- LINK staking rewards (emissions-based, not ETH PoS)
