# RLP — Resolv Liquidity Provider Token

> Extracted from yield-sources-stablecoins.md, Section 24

## EXPLOIT WARNING

**CRITICAL: Resolv was exploited on ~March 23, 2026. Attacker minted 80M unbacked USR tokens, extracting ~$25M. USR crashed to $0.27 (72% loss). Protocol paused. RLP holders exposed to losses. wstUSR collateral on Morpho/Gauntlet vaults affected.**

| Field | Detail |
|-------|--------|
| **Issuer** | Resolv Protocol |
| **Token standard** | ERC-20 |
| **Yield mechanism** | RLP holders provide liquidity and absorb risks (market volatility, counterparty, negative funding rates) to protect USR stablecoin; in exchange receive higher portion of collateral pool profits |
| **Yield source** | Leveraged exposure to Resolv's delta-neutral strategy profits (ETH/BTC collateral + short perps); acts as insurance/junior tranche for USR |
| **Yield category** | Leveraged basis trade (risk-absorption layer) |
| **Approx APY** | Needs manual verification (higher than USR base rate due to risk premium) |
| **Risk notes** | Leveraged risk absorption layer; protocol was exploited March 2026; RLP holders are directly exposed to losses as the junior tranche |

## TVL

$12.5M (as collateral on Morpho, pre-exploit)

## Risk Classification

Higher Risk (EXPLOITED) — leveraged risk absorption layer, protocol compromised.

## Sources

- [Resolv docs — RLP](https://docs.resolv.xyz/litepaper/overview/rlp)
- [Resolv exploit coverage](https://www.theblock.co/post/394582/resolvs-usr-stablecoin-depegs-after-attacker-mints-80-million-unbacked-tokens-extracts-roughly-25-million)

## Job Opportunities

### Open Positions (as of 2026-03-29)

**Source: [Resolv Website — Careers](https://resolv.xyz/career)**
*The careers page exists but explicitly states: **"No open positions today."** The protocol was exploited on March 23, 2026 (~$23M extracted), and operations are paused, which likely explains the hiring freeze.*

**Source: [LinkedIn — Resolv Labs](https://vg.linkedin.com/company/resolvlabs)**
*No open positions listed. Company based in Singapore, Spain, and Poland.*

**Source: [Wellfound — Resolv Labs](https://wellfound.com/company/resolv-labs-1)**
*Company profile exists (1-10 employees, Blockchain/Cryptocurrency, locations: Singapore, Spain, Poland). No open positions listed. Page offers job alert notifications for when new roles are posted.*

**Source: [Glassdoor — Resolv](https://www.glassdoor.com/Overview/Working-at-Resolv-EI_IE6745087.11,17.htm)**
*Company profile exists. No confirmed open positions specific to Resolv Labs (the DeFi protocol).*

**Source: [Cryptocurrency Jobs](https://cryptocurrencyjobs.co)**
*No listings found for Resolv or Resolv Labs.*

**Source: [Web3.career](https://web3.career)**
*No listings found for Resolv or Resolv Labs.*

### Summary

Resolv Labs has **no open positions** as confirmed by their own careers page. The March 23, 2026 exploit ($23M extracted, protocol paused, USR depegged to $0.27) has likely put all hiring on hold indefinitely. The team is small (1-10 employees) across Singapore, Spain, and Poland. Any future hiring will depend on whether the protocol can recover and resume operations.
