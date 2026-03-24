# Morpho SDK & API Research

**Date:** 2026-03-24

---

## Table of Contents

1. [API Overview](#1-morpho-graphql-api)
2. [SDK Packages](#2-sdk-packages)
3. [GraphQL Query Reference](#3-graphql-query-reference)
4. [Vault V1 vs V2 Architecture](#4-vault-v1-vs-v2-architecture)
5. [GitHub Repositories](#5-github-repositories)
6. [Practical Usage Patterns](#6-practical-usage-patterns)

---

## 1. Morpho GraphQL API

### Endpoint

- **URL:** `https://api.morpho.org/graphql`
- **Protocol:** GraphQL (POST)
- **Authentication:** None required (public API)
- **Rate Limit:** 5,000 requests per 5 minutes
- **Max Query Complexity:** 1,000,000
- **Default Result Limit:** 100 items (max 1,000 via `first` parameter)
- **No SLA** — recommended to implement fallback mechanisms

### Supported Networks

Ethereum, Base, Arbitrum, OP Mainnet, Polygon, Unichain, HyperEVM, Katana, Monad, Stable.

### Old Endpoint Note

The old endpoint `https://blue-api.morpho.org/graphql` still works but the canonical endpoint is now `https://api.morpho.org/graphql`.

---

## 2. SDK Packages

### Architecture (3 layers)

```
Core (framework-agnostic)
  └── Viem integration
       └── Wagmi/React integration
```

### Core Packages

| Package | Purpose |
|---------|---------|
| `@morpho-org/blue-sdk` | Core entity classes: `Market`, `Vault`, `Position`, `Token`, `MarketParams`, `VaultConfig`, `VaultMarketAllocation` |
| `@morpho-org/simulation-sdk` | Simulate supply, borrow, deposit before executing onchain |
| `@morpho-org/blue-api-sdk` | GraphQL client with TypeScript types from the API schema + Apollo cache controller |

### Viem Integration Packages

| Package | Purpose |
|---------|---------|
| `@morpho-org/blue-sdk-viem` | Viem-based fetchers for live market/position/vault data from chain |
| `@morpho-org/liquidity-sdk-viem` | Calculate available liquidity including PublicAllocator funds |
| `@morpho-org/liquidation-sdk-viem` | Utilities for building liquidation bots |

### React/Wagmi Packages

| Package | Purpose |
|---------|---------|
| `@morpho-org/blue-sdk-wagmi` | React hooks for Morpho entities |
| `@morpho-org/simulation-sdk-wagmi` | React hooks for simulation states |

### blue-sdk Core Classes

#### MarketParams
```
Properties: loanToken, collateralToken, oracle, irm, lltv, id (computed), liquidationIncentiveFactor (computed)
```

#### Market
```
Properties: params, totalSupplyAssets, totalBorrowAssets, totalSupplyShares, totalBorrowShares,
            lastUpdate, fee, price, rateAtTarget
Computed:   utilization, liquidity, apyAtTarget, borrowApy
Methods:    accrueInterest(timestamp), toSupplyAssets(shares)
```

#### Position / AccrualPosition
```
Position:        user, marketId, supplyShares, borrowShares, collateral
AccrualPosition: borrowAssets, isHealthy, maxBorrowableAssets, accrueInterest(timestamp)
```

#### Vault
```
Methods: fetch(vaultAddress, client, options?), toAssets(shares)
```

### blue-sdk-viem Fetch Methods

All follow the pattern: `ClassName.fetch(identifier, client, { blockNumber? })`

```typescript
import { Market, MarketParams, AccrualPosition, Vault } from "@morpho-org/blue-sdk-viem";

const params = await MarketParams.fetch(marketId, client);
const market = await Market.fetch(marketId, client);
const position = await AccrualPosition.fetch(userAddress, marketId, client);
const vault = await Vault.fetch(vaultAddress, client);

// Historical query at specific block
const historicalMarket = await Market.fetch(marketId, client, { blockNumber: 12345678n });
```

### blue-api-sdk (GraphQL Client)

```typescript
import { ApolloClient, InMemoryCache } from "@apollo/client";
// Types exported: BigInt, HexString, Address, MarketId
// Includes Apollo cache controller for efficient caching
```

Install: `npm i @morpho-org/blue-api-sdk`

---

## 3. GraphQL Query Reference

### 3.1 Listing All Vaults

#### Vaults V2

```graphql
query {
  vaultV2s(first: 1000, where: { chainId_in: [1, 8453] }) {
    items {
      address
      symbol
      name
      listed
      asset {
        id
        address
        decimals
      }
      chain {
        id
        network
      }
    }
  }
}
```

#### Vaults V1

```graphql
query {
  vaults(first: 1000, where: { chainId_in: [1, 8453] }) {
    items {
      address
      symbol
      name
      listed
      asset {
        id
        address
        decimals
      }
      chain {
        id
        network
      }
    }
  }
}
```

### 3.2 Vault TVL / Total Assets

#### V2 — Single Vault

```graphql
query {
  vaultV2ByAddress(
    address: "0x04422053aDDbc9bB2759b248B574e3FCA76Bc145"
    chainId: 1
  ) {
    address
    totalAssets
    totalAssetsUsd
    totalSupply
    liquidity
    liquidityUsd
    idleAssetsUsd
    sharePrice
  }
}
```

#### V2 — Bulk TVL

```graphql
query {
  vaultV2s(first: 1000, where: { chainId_in: [1, 8453] }) {
    items {
      address
      name
      totalAssets
      totalAssetsUsd
      totalSupply
      liquidityUsd
      idleAssetsUsd
    }
  }
}
```

#### V1 — Single Vault

```graphql
query {
  vaultByAddress(
    address: "0xBEEF01735c132Ada46AA9aA4c54623cAA92A64CB"
    chainId: 1
  ) {
    address
    state {
      totalAssets
      totalAssetsUsd
      totalSupply
      sharePrice
      sharePriceUsd
    }
    liquidity {
      underlying
      usd
    }
  }
}
```

### 3.3 Vault Allocations (Strategy Breakdown)

#### V2 — Adapters-Based Allocation

V2 vaults allocate through **adapters** (not directly to markets). Each adapter is a smart contract that translates to a target protocol.

```graphql
query {
  vaultV2ByAddress(
    address: "0x04422053aDDbc9bB2759b248B574e3FCA76Bc145"
    chainId: 1
  ) {
    totalAssetsUsd
    totalAssets
    totalSupply
    adapters {
      items {
        address
        assets
        assetsUsd
        type
      }
    }
  }
}
```

For fee wrapper vaults, adapters can reference inner vaults:

```graphql
query {
  vaultV2ByAddress(
    address: "0xd4468EF3745c315949a97090eD27b3F73b9b7C02"
    chainId: 8453
  ) {
    type
    adapters {
      items {
        type
        address
        ... on MorphoVaultV2Adapter {
          address
          innerVault {
            address
            name
          }
        }
      }
    }
  }
}
```

#### V1 — Market-Based Allocation

V1 vaults allocate directly to Morpho Blue markets with supply caps.

```graphql
query {
  vaultByAddress(
    address: "0xBEEF01735c132Ada46AA9aA4c54623cAA92A64CB"
    chainId: 1
  ) {
    address
    state {
      allocation {
        market {
          uniqueKey
          loanAsset { name symbol }
          collateralAsset { name symbol }
          oracleAddress
          irmAddress
          lltv
        }
        supplyCap
        supplyAssets
        supplyAssetsUsd
        supplyQueueIndex
        withdrawQueueIndex
      }
    }
  }
}
```

### 3.4 Market Collateral Data

```graphql
query {
  markets(
    first: 100
    orderBy: SupplyAssetsUsd
    orderDirection: Desc
    where: { chainId_in: [1, 8453] }
  ) {
    items {
      uniqueKey
      lltv
      loanAsset { address symbol decimals }
      collateralAsset { address symbol decimals }
      oracleAddress
      irmAddress
      state {
        collateralAssets
        collateralAssetsUsd
        borrowAssets
        borrowAssetsUsd
        supplyAssets
        supplyAssetsUsd
        liquidityAssets
        liquidityAssetsUsd
        utilization
        fee
        borrowApy
        supplyApy
      }
    }
  }
}
```

#### Single Market by Key

```graphql
query {
  marketByUniqueKey(
    uniqueKey: "0x9103c3b4e834476c9a62ea009ba2c884ee42e94e6e314a26f04d312434191836"
    chainId: 8453
  ) {
    uniqueKey
    loanAsset { address symbol }
    collateralAsset { address symbol }
    lltv
    irmAddress
    oracleAddress
    state {
      collateralAssets
      collateralAssetsUsd
      borrowAssets
      supplyAssets
      utilization
      supplyApy
      borrowApy
    }
    supplyingVaults {
      address
      symbol
      metadata { description }
    }
  }
}
```

### 3.5 Curator / Provider Info

#### V2 Vault Configuration

```graphql
query {
  vaultV2ByAddress(
    address: "0x04422053aDDbc9bB2759b248B574e3FCA76Bc145"
    chainId: 1
  ) {
    address
    name
    listed
    metadata {
      description
      forumLink
      image
    }
    allocators {
      allocator {
        address
      }
    }
    owner {
      address
    }
    curators {
      items {
        addresses {
          address
        }
      }
    }
    sentinels {
      sentinel {
        address
      }
    }
    timelocks {
      duration
      selector
      functionName
    }
    performanceFee
    managementFee
    maxRate
  }
}
```

#### V1 Vault Configuration

```graphql
query {
  vaultByAddress(
    address: "0xBEEF01735c132Ada46AA9aA4c54623cAA92A64CB"
    chainId: 1
  ) {
    address
    name
    listed
    metadata { description }
    allocators { address }
    state {
      owner
      curator
      guardian
      timelock
      curators {
        name
        socials { type url }
        image
      }
      fee
    }
  }
}
```

### 3.6 APY Queries

#### V2 Vault APY

Net APY = Native APY * (1 - Performance Fee) + Underlying Token Yield + Sum(Rewards APR) - Management Fee

```graphql
query {
  vaultV2ByAddress(
    address: "0x04422053aDDbc9bB2759b248B574e3FCA76Bc145"
    chainId: 1
  ) {
    avgApy
    avgNetApy
    performanceFee
    managementFee
    maxRate
    rewards {
      asset { address chain { id } }
      supplyApr
      yearlySupplyTokens
    }
  }
}
```

#### V1 Vault APY (more granular)

```graphql
query {
  vaultByAddress(
    address: "0xBEEF01735c132Ada46AA9aA4c54623cAA92A64CB"
    chainId: 1
  ) {
    state {
      apy
      netApy
      netApyWithoutRewards
      avgApy
      avgNetApy
      dailyApy
      weeklyApy
      monthlyApy
      rewards {
        asset { address chain { id } }
        supplyApr
        yearlySupplyTokens
      }
    }
  }
}
```

### 3.7 Market APY with Rewards

```graphql
query {
  markets(
    first: 100
    orderBy: SupplyAssetsUsd
    orderDirection: Desc
    where: { chainId_in: [1, 8453] }
  ) {
    items {
      uniqueKey
      state {
        borrowApy
        avgBorrowApy
        avgNetBorrowApy
        supplyApy
        avgSupplyApy
        avgNetSupplyApy
        rewards {
          asset { address chain { id } }
          supplyApr
          borrowApr
        }
      }
    }
  }
}
```

### 3.8 Historical Data

```graphql
query VaultApys($options: TimeseriesOptions) {
  vaultByAddress(address: "0x73e65DBD630f90604062f6E02fAb9138e713edD9") {
    historicalState {
      apy(options: $options) { x y }
      netApy(options: $options) { x y }
    }
  }
}
```

Variables:
```json
{
  "options": {
    "startTimestamp": 1740000000,
    "endTimestamp": 1742564817,
    "interval": "DAY"
  }
}
```

**Note:** `historicalState` is only accessible through individual vault/market queries (not through list queries).

TimeseriesOptions intervals: `YEAR`, `QUARTER`, `MONTH`, `WEEK`, `DAY`, `HOUR`

### 3.9 Warnings / Risk

```graphql
query {
  vaultV2s(first: 100) {
    items {
      name
      address
      warnings { type level }
    }
  }
}
```

Warning types: `unrecognized_deposit_asset`, `unrecognized_vault_curator`, `not_whitelisted`, `unrecognized_collateral_asset`, `unrecognized_oracle`, `unrecognized_loan_asset`, `bad_debt_unrealized`, `bad_debt_realized`

Warning levels: `YELLOW`, `RED`

### 3.10 Public Allocator

```graphql
query {
  vaultByAddress(address: "VAULT_ADDRESS", chainId: 1) {
    state {
      publicAllocatorConfig {
        fee
        flowCaps {
          market { uniqueKey }
          maxIn
          maxOut
        }
      }
    }
  }
}
```

### 3.11 Pagination

```graphql
query {
  markets(first: 100, skip: 200) {
    items { uniqueKey }
    pageInfo { count countTotal }
  }
}
```

---

## 4. Vault V1 vs V2 Architecture

### Key Differences

| Aspect | V1 (MetaMorpho) | V2 |
|--------|------------------|----|
| **Protocol Support** | Morpho Blue markets only | Any protocol via adapters |
| **Allocation** | Direct to Morpho Blue markets | Through adapter smart contracts |
| **Risk Curation** | Per-market supply caps | Granular absolute + relative caps on IDs |
| **Roles** | Owner + Guardian | Owner, Curator, Allocator, Sentinel |
| **Bad Debt** | Not tracked by vault | Reported via adapters |
| **Liquidity** | Single pool across markets | Idle assets + optional liquidityAdapter |
| **Gating** | Not supported | Native onchain gating |
| **Fee Types** | Performance fee | Performance fee + Management fee |
| **API Root Query** | `vaults` / `vaultByAddress` | `vaultV2s` / `vaultV2ByAddress` |

### V2 Adapters

Adapters are smart contracts that act as translators to interact with specific protocols:
- Execute supply logic on target protocols
- Implement `realAssets()` to report current value
- Enable integration with any future protocol without vault upgrades
- Initial adapters: Morpho Market V1 adapter, Vault V1 adapter

### V2 Roles

| Role | Responsibility |
|------|---------------|
| **Owner** | Administrative; appoints Curator and Sentinels |
| **Curator** | Chief risk manager; sets adapters, caps, fees, interest rate limits |
| **Allocator** | Tactical portfolio manager; allocates within Curator-defined boundaries |
| **Sentinel** | Safety role; can reduce risk and revoke pending actions |

### Curator Capabilities (V2)

- Enable any protocol via adapters
- Set ID & Cap system (absolute and relative exposure limits)
- Set `maxRate` interest rate limits
- Deploy gate contracts for compliance
- Manage performance and management fees

---

## 5. GitHub Repositories

### SDK & API

| Repo | Description |
|------|-------------|
| [morpho-org/sdks](https://github.com/morpho-org/sdks) | Monorepo: blue-sdk, blue-sdk-viem, simulation-sdk, liquidation-sdk, liquidity-sdk, bundler-sdk, wagmi hooks, test fixtures. TypeScript 96.6%, MIT. |
| [morpho-org/morpho-blue-api-metadata](https://github.com/morpho-org/morpho-blue-api-metadata) | JSON metadata for API: vault-v2 listings, market blacklists, price feeds, tokens, exchange rates, curator listings. **Only V2 listings accepted.** |
| [morpho-org/blue-points-sdk](https://github.com/morpho-org/blue-points-sdk) | Points/rewards SDK |

### Vault Contracts

| Repo | Description |
|------|-------------|
| [morpho-org/vault-v2](https://github.com/morpho-org/vault-v2) | Vault V2 contracts (adapter-based, multi-protocol) |
| [morpho-org/metamorpho-v1.1](https://github.com/morpho-org/metamorpho-v1.1) | Latest V1 vault contracts |
| [morpho-org/metamorpho](https://github.com/morpho-org/metamorpho) | Original V1 vault contracts |
| [morpho-org/vault-v2-adapter-registries](https://github.com/morpho-org/vault-v2-adapter-registries) | Adapter registry contracts for V2 |
| [morpho-org/vault-v2-deployment](https://github.com/morpho-org/vault-v2-deployment) | V2 deployment scripts |

### Bots & Tools

| Repo | Description |
|------|-------------|
| [morpho-org/vault-v2-reallocation-bot](https://github.com/morpho-org/vault-v2-reallocation-bot) | Automates V2 vault rebalancing. Strategies: equalize utilization, APY range maintenance. Uses RPC + Morpho API. Node.js/TypeScript. |
| [morpho-org/public-allocator-scripts](https://github.com/morpho-org/public-allocator-scripts) | Scripts for public allocator operations |
| [morpho-org/morpho-blue-oracles](https://github.com/morpho-org/morpho-blue-oracles) | Oracle implementations |

### Examples & Apps

| Repo | Description |
|------|-------------|
| [morpho-org/earn-basic-app](https://github.com/morpho-org/earn-basic-app) | React application template for vault integration |
| [morpho-org/morpho-blue-snippets](https://github.com/morpho-org/morpho-blue-snippets) | Solidity code examples |

### Third-Party

| Repo | Description |
|------|-------------|
| [billyjitsu/morphomonitor](https://github.com/billyjitsu/morphomonitor) | Monitors lending/borrowing positions, LLTV alerts via Telegram |
| [crazyrabbitLTC/mcp-morpho-server](https://glama.ai/mcp/servers/@crazyrabbitLTC/mcp-morpho-server) | Morpho API MCP Server |

---

## 6. Practical Usage Patterns

### Pattern 1: Scan All Vaults with TVL (for Strategy Scanner)

```graphql
# Step 1: Get all V2 vaults with TVL
query {
  vaultV2s(first: 1000, where: { chainId_in: [1, 8453] }) {
    items {
      address
      name
      symbol
      listed
      totalAssets
      totalAssetsUsd
      totalSupply
      liquidityUsd
      idleAssetsUsd
      avgApy
      avgNetApy
      performanceFee
      managementFee
      asset { address symbol decimals }
      chain { id network }
      curators {
        items {
          addresses { address }
        }
      }
      adapters {
        items {
          address
          assets
          assetsUsd
          type
        }
      }
      warnings { type level }
    }
  }
}

# Step 2: Get all V1 vaults with TVL and allocations
query {
  vaults(first: 1000, where: { chainId_in: [1, 8453] }) {
    items {
      address
      name
      symbol
      listed
      asset { address symbol decimals }
      chain { id network }
      state {
        totalAssets
        totalAssetsUsd
        totalSupply
        sharePrice
        apy
        netApy
        avgApy
        avgNetApy
        fee
        curator
        owner
        curators { name image }
        allocation {
          market {
            uniqueKey
            loanAsset { symbol }
            collateralAsset { symbol }
            lltv
            state {
              supplyApy
              borrowApy
              utilization
              supplyAssets
              borrowAssets
            }
          }
          supplyCap
          supplyAssets
          supplyAssetsUsd
        }
      }
    }
  }
}
```

### Pattern 2: Deep Dive on a Single Vault

```graphql
query VaultDeepDive($address: String!, $chainId: Int!) {
  vaultV2ByAddress(address: $address, chainId: $chainId) {
    address
    name
    symbol
    type
    listed
    totalAssets
    totalAssetsUsd
    totalSupply
    sharePrice
    liquidityUsd
    idleAssetsUsd
    avgApy
    avgNetApy
    performanceFee
    managementFee
    maxRate
    metadata { description forumLink image }
    asset { address symbol decimals }
    owner { address }
    curators { items { addresses { address } } }
    allocators { allocator { address } }
    sentinels { sentinel { address } }
    timelocks { duration selector functionName }
    adapters {
      items {
        address
        assets
        assetsUsd
        type
      }
    }
    rewards {
      asset { address symbol }
      supplyApr
      yearlySupplyTokens
    }
    warnings { type level }
    positions(first: 10) {
      items {
        user { address }
        assets
        assetsUsd
        shares
      }
    }
  }
}
```

### Pattern 3: Using the SDK (TypeScript/Viem)

```typescript
import { createPublicClient, http } from "viem";
import { mainnet } from "viem/chains";
import { Market, MarketParams, Vault, AccrualPosition } from "@morpho-org/blue-sdk-viem";

const client = createPublicClient({
  chain: mainnet,
  transport: http("https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY"),
});

// Fetch vault state from chain
const vault = await Vault.fetch("0xBEEF01735c132Ada46AA9aA4c54623cAA92A64CB", client);
const assets = vault.toAssets(vault.totalSupply); // convert shares to assets

// Fetch market data
const market = await Market.fetch(marketId, client);
console.log(market.utilization);  // e.g., 0.92
console.log(market.liquidity);    // available liquidity in loan assets

// Fetch user position
const position = await AccrualPosition.fetch(userAddress, marketId, client);
console.log(position.isHealthy);
console.log(position.maxBorrowableAssets);
```

### Pattern 4: Using the GraphQL API with fetch (Node.js)

```typescript
const MORPHO_API = "https://api.morpho.org/graphql";

async function queryMorpho(query: string, variables?: Record<string, any>) {
  const res = await fetch(MORPHO_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  return json.data;
}

// Example: Get all V2 vaults with TVL
const data = await queryMorpho(`
  query {
    vaultV2s(first: 1000, where: { chainId_in: [1, 8453] }) {
      items {
        address
        name
        totalAssetsUsd
        avgNetApy
        adapters { items { address assetsUsd type } }
      }
    }
  }
`);
```

---

## Key Terminology

| Term | Definition |
|------|-----------|
| `uniqueKey` | Market identifier hash (bytes32) |
| `lltv` | Liquidation Loan-to-Value threshold |
| `avgApy` | 6-hour average native APY excluding rewards, before performance fee |
| `avgNetApy` | 6-hour average APY including rewards, after performance fee |
| `totalAssets` | Raw token amount of total vault deposits |
| `totalAssetsUsd` | USD value of total vault deposits (TVL) |
| `adapters` | V2 smart contracts that translate vault allocations to protocols |
| `supplyCap` | V1 maximum supply amount for a market within a vault |
| `sharePrice` | Current vault share price (use API field, not manual calculation) |
| `idleAssetsUsd` | Unallocated capital sitting in the vault |

---

## API Field Reference: Key Differences V1 vs V2

| Data Point | V1 Query Path | V2 Query Path |
|------------|---------------|---------------|
| List all | `vaults(...)` | `vaultV2s(...)` |
| Single vault | `vaultByAddress(address, chainId)` | `vaultV2ByAddress(address, chainId)` |
| Total assets | `state.totalAssets` | `totalAssets` (top-level) |
| Total assets USD | `state.totalAssetsUsd` | `totalAssetsUsd` (top-level) |
| APY | `state.avgApy` | `avgApy` (top-level) |
| Net APY | `state.avgNetApy` | `avgNetApy` (top-level) |
| Fee | `state.fee` | `performanceFee` + `managementFee` |
| Allocation | `state.allocation[].market` | `adapters.items[]` |
| Curator | `state.curator` / `state.curators` | `curators.items[].addresses` |
| Owner | `state.owner` | `owner.address` |
| Share price | `state.sharePrice` | `sharePrice` (top-level) |
| Positions | `vaultPositions(where: {vaultAddress_in})` | `positions(first, skip)` nested |
| Transactions | `transactions(where: {vaultAddress_in})` | `vaultV2transactions(where: {vaultAddress_in})` |
| Historical | `historicalState.apy(options)` | `historicalState.sharePrice(options)` |
