# Morpho Blue GraphQL API Schema Research

**Endpoint:** `https://blue-api.morpho.org/graphql`
**Date:** 2026-03-24
**Method:** POST with `Content-Type: application/json`

---

## Table of Contents

1. [Top-Level Queries](#top-level-queries)
2. [Supported Chains](#supported-chains)
3. [Vault Queries (V1 / MetaMorpho)](#vault-queries-v1)
4. [VaultV2 Queries](#vaultv2-queries)
5. [Market Queries](#market-queries)
6. [Curator Queries](#curator-queries)
7. [Type Reference](#type-reference)
8. [Working Query Examples](#working-query-examples)
9. [Complexity Budget](#complexity-budget)

---

## Top-Level Queries

All available root query fields:

| Query | Returns | Key Args |
|-------|---------|----------|
| `chain(id: Int!)` | `Chain!` | chain id |
| `chains` | `[Chain!]!` | none |
| `assetByAddress(address: String!, chainId: Int)` | `Asset!` | |
| `assets(first, skip, where, orderBy, orderDirection)` | `PaginatedAssets!` | |
| `transactions(first, skip, where, orderBy, orderDirection)` | `PaginatedTransactions!` | |
| `userByAddress(address: String!, chainId: Int)` | `User!` | |
| `users(first, skip, where, orderBy, orderDirection)` | `PaginatedUsers!` | |
| `marketCollateralAtRisk(uniqueKey: String!, chainId: Int, numberOfPoints: Int)` | `MarketCollateralAtRisk!` | |
| `marketByUniqueKey(uniqueKey: String!, chainId: Int)` | `Market!` | |
| `markets(first, skip, where, orderBy, orderDirection)` | `PaginatedMarkets!` | |
| `curator(id: String!)` | `Curator!` | |
| `curators(first, skip, where)` | `PaginatedCurators!` | |
| `marketOracleAccuracy(marketId: String!, options: TimeseriesOptions)` | `MarketOracleAccuracy!` | |
| `morphoBlueByAddress(address: String!, chainId: Int)` | `MorphoBlue!` | |
| `morphoBlues(first, skip, where, orderBy, orderDirection)` | `PaginatedMorphoBlues!` | |
| `marketPosition(...)` | `MarketPosition!` | |
| `marketPositions(...)` | `PaginatedMarketPositions!` | |
| `oracleFeedByAddress(address, chainId)` | `OracleFeed!` | |
| `oracleFeeds(...)` | `PaginatedOracleFeeds!` | |
| `oracleVaultByAddress(...)` | `OracleVault!` | |
| `oracleVaults(...)` | `PaginatedOracleVaults!` | |
| `oracleByAddress(...)` | `Oracle!` | |
| `oracles(...)` | `PaginatedOracles!` | |
| `publicAllocator(...)` | `PublicAllocator!` | |
| `publicAllocators(...)` | `PaginatedPublicAllocators!` | |
| `publicAllocatorReallocates(...)` | paginated | |
| `vaultFactoryByAddress(address, chainId)` | `VaultFactory!` | |
| `vaultFactories(...)` | list | |
| `vaultByAddress(address: String!, chainId: Int)` | `Vault!` | |
| **`vaults(first, skip, where, orderBy, orderDirection)`** | `PaginatedVaults!` | |
| `vaultPosition(...)` | `VaultPosition!` | |
| `vaultPositions(...)` | `PaginatedVaultPositions!` | |
| `vaultReallocates(...)` | paginated | |
| **`vaultV2Factories`** | list | no args |
| **`vaultV2MetaMorphoAdapterFactories`** | list | no args |
| **`vaultV2s(first, skip, where, orderBy, orderDirection)`** | `PaginatedVaultV2s!` | |
| **`vaultV2ByAddress(address: String!, chainId: Int!)`** | `VaultV2!` | |
| `vaultV2PositionByAddress(userAddress, vaultAddress, chainId)` | | |
| `vaultV2transactions(first, skip, where, orderBy, orderDirection)` | paginated | |

---

## Supported Chains

| Chain ID | Network |
|----------|---------|
| 1 | Ethereum |
| 8453 | Base |
| 42161 | Arbitrum One |
| 137 | Polygon |
| 130 | Unichain |
| 10 | OP Mainnet |
| 480 | World Chain |
| 143 | Monad |
| 747474 | Katana |
| 999 | HyperEVM |
| 988 | Stable |
| 98866 | Plume |

---

## Vault Queries (V1 / MetaMorpho) {#vault-queries-v1}

### Vault Type

The V1 `Vault` type represents MetaMorpho vaults:

```
Vault {
  id: ID!
  address: Address!
  name: String!
  symbol: String!
  listed: Boolean!
  featured: Boolean!
  creationBlockNumber: Int!
  creationTimestamp: BigInt!
  creatorAddress: Address
  asset: Asset!                          # underlying asset (USDC, ETH, etc.)
  factory: VaultFactory!
  chain: Chain!
  state: VaultState                      # current state with allocations
  historicalState: VaultHistory!
  liquidity: VaultLiquidity              # { underlying: BigInt!, usd: Float! }
  warnings: [VaultWarning!]!
  publicAllocatorConfig: PublicAllocatorConfig
  allocators: [Address!]!
  adminEvents: PaginatedVaultAdminEvent
  metadata: VaultMetadata                # { description, image, forumLink }
}
```

### VaultState (key fields)

```
VaultState {
  totalAssets: BigInt!
  totalAssetsUsd: Float
  totalSupply: BigInt!
  apy: Float!                            # gross APY
  netApy: Float!                         # net APY (including rewards)
  netApyExcludingRewards: Float!
  avgNetApy: Float                       # time-weighted average
  avgNetApyExcludingRewards: Float
  fee: Float!                            # performance fee (0-1)
  sharePriceNumber: Float
  sharePriceUsd: Float
  lastTotalAssets: BigInt!
  timelock: BigInt!
  curator: Address!                      # curator address (on-chain)
  owner: Address!
  guardian: Address!
  feeRecipient: Address!
  skimRecipient: Address!
  pendingOwner: Address
  allocation: [VaultAllocation!]!        # <-- THE KEY: market allocations
  rewards: [VaultStateReward!]!          # { supplyApr, asset { symbol } }
  curators: [Curator!]!                  # curator metadata objects
  curatorMetadata: PaginatedAddressMetadata
  ownerMetadata: PaginatedAddressMetadata
  guardianMetadata: PaginatedAddressMetadata
  pendingConfigs: PaginatedVaultPendingConfig!
}
```

### VaultAllocation (per-market allocation within a vault)

```
VaultAllocation {
  id: ID!
  supplyAssets: BigInt!                  # amount supplied to this market
  supplyAssetsUsd: Float
  supplyShares: BigInt!
  supplyCap: BigInt!                     # max supply allowed
  supplyCapUsd: Float
  supplyQueueIndex: Int                  # position in supply queue (null = not in supply queue)
  withdrawQueueIndex: Int                # position in withdraw queue
  pendingSupplyCap: BigInt
  pendingSupplyCapValidAt: BigInt
  pendingSupplyCapUsd: Float
  removableAt: BigInt
  block: Block
  market: Market!                        # the underlying market
}
```

### VaultFilters (where clause)

```
VaultFilters {
  search: String                         # text search
  listed: Boolean
  featured: Boolean
  countryCode: String
  address_in: [String!]
  address_not_in: [String!]
  ownerAddress_in: [String!]
  creatorAddress_in: [String!]
  factoryAddress_in: [String!]
  curatorAddress_in: [String!]
  symbol_in: [String!]
  chainId_in: [Int!]
  assetAddress_in: [String!]
  assetSymbol_in: [String!]
  assetTags_in: [String!]
  marketUniqueKey_in: [String!]
  apy_gte: Float
  apy_lte: Float
  netApy_gte: Float
  netApy_lte: Float
  fee_gte: Float
  fee_lte: Float
  totalAssets_gte: BigInt
  totalAssets_lte: BigInt
  totalAssetsUsd_gte: Float
  totalAssetsUsd_lte: Float
  totalSupply_gte: BigInt
  totalSupply_lte: BigInt
  publicAllocatorFee_lte: Float
  publicAllocatorFeeUsd_lte: Float
}
```

### VaultOrderBy enum

```
Address | TotalAssets | TotalAssetsUsd | TotalSupply | Fee |
Apy | NetApy | Name | Curator | AvgApy | AvgNetApy | DailyApy | DailyNetApy
```

---

## VaultV2 Queries

VaultV2 is the newer vault architecture with multi-protocol adapters (not just Morpho Blue markets).

### VaultV2 Type

```
VaultV2 {
  id: ID!
  address: Address!
  name: String!
  symbol: String!
  type: VaultV2Type                      # enum: MorphoVault | FeeWrapper
  listed: Boolean!
  creationBlockNumber: BigInt!
  creationTimestamp: BigInt!

  # Financial state (flattened, not nested like V1)
  totalAssets: BigInt
  totalAssetsUsd: Float
  totalSupply: BigInt!
  idleAssets: BigInt!
  idleAssetsUsd: Float
  liquidity: BigInt!
  liquidityUsd: Float
  sharePrice: Float!

  # APY fields
  apy: Float
  netApy: Float
  netApyExcludingRewards: Float
  avgNetApy: Float
  avgNetApyExcludingRewards: Float

  # Fee structure
  performanceFee: Float!
  managementFee: Float!
  performanceFeeRecipient: Address!
  managementFeeRecipient: Address!
  maxRate: BigInt!
  maxApy: Float!

  # Config
  performanceFeeConfig: VaultV2SelectorValueConfig!
  managementFeeConfig: VaultV2SelectorValueConfig!
  performanceFeeRecipientConfig: VaultV2SelectorAddressConfig!
  managementFeeRecipientConfig: VaultV2SelectorAddressConfig!
  gatesConfig: VaultV2GatesConfig        # access control gates

  # Relationships
  curator: Account!                      # on-chain curator account
  owner: Account!                        # on-chain owner account
  asset: Asset!                          # underlying asset
  chain: Chain!
  factory: VaultV2Factory!
  curators: PaginatedCurators!           # curator metadata
  adapters: PaginatedVaultV2Adapters!    # <-- KEY: protocol adapters
  caps: PaginatedVaultV2Caps!            # allocation caps
  liquidityAdapter: VaultV2Adapter       # main liquidity adapter
  liquidityData: VaultV2LiquidityData    # union: MetaMorphoLiquidityData | MarketV1LiquidityData
  rewards: [VaultV2Reward!]!
  allocators: [Address!]!
  sentinels: [Address!]!
  timelocks: [VaultV2Timelock!]!
  warnings: [VaultV2Warning!]!
  positions: PaginatedVaultV2Positions!
  pendingConfigs: PaginatedVaultV2PendingConfig!
  historicalState: VaultV2History!
  metadata: VaultV2Metadata              # { description, image, forumLink }
}
```

### VaultV2 Adapter System

The V2 vault uses adapters to deploy into different protocols:

```
VaultV2Adapter (interface) {
  id: ID!
  address: Address!
  chain: Chain!
  type: VaultV2AdapterType!              # MetaMorpho | MorphoVaultV2 | MorphoMarketV1
  vault: VaultV2!
  factory: VaultV2AdapterFactory!
  assets: BigInt!                        # assets deployed via this adapter
  assetsUsd: Float
  creationBlockNumber: BigInt!
  creationTimestamp: BigInt!
}

# Concrete implementations:
MetaMorphoAdapter extends VaultV2Adapter {
  metaMorpho: Vault!                     # reference to the V1 vault it wraps
  position: VaultPosition
}

MorphoVaultV2Adapter extends VaultV2Adapter { ... }
MorphoMarketV1Adapter extends VaultV2Adapter { ... }
```

**VaultV2AdapterType enum:** `MetaMorpho | MorphoVaultV2 | MorphoMarketV1`

### VaultV2 Caps

```
VaultV2Caps {
  id: HexString!
  idData: HexString!
  type: VaultV2CapType!                  # Adapter | Collateral | MarketV1 | Unknown
  data: VaultV2CapData                   # union: AdapterCapData | CollateralCapData | MarketV1CapData
  absoluteCap: BigInt!
  relativeCap: BigInt!
  allocation: BigInt!
}
```

### VaultV2Type enum

```
MorphoVault | FeeWrapper
```

### VaultV2LiquidityData union

```
MetaMorphoLiquidityData { metaMorpho: Vault }
MarketV1LiquidityData { market: Market }
```

### VaultV2sFilters (where clause)

```
VaultV2sFilters {
  chainId_in: [Int!]
  address_in: [String!]
  listed: Boolean
  type_in: [VaultV2Type!]                # [MorphoVault, FeeWrapper]
  curatorAddress_in: [String!]
  assetAddress_in: [String!]
  ownerAddress_in: [String!]
  performanceFee_gte / _lte: BigInt
  managementFee_gte / _lte: BigInt
  maxRate_gte / _lte: BigInt
  creationTimestamp_gte / _lte: BigInt
  performanceFeeAbdicated: Boolean
  managementFeeAbdicated: Boolean
  totalAssetsUsd_gte / _lte: Float
  totalAssets_gte / _lte: BigInt
  totalSupply_gte / _lte: BigInt
  liquidityUsd_gte / _lte: Float
  liquidity_gte / _lte: BigInt
  apy_gte / _lte: Float
  netApy_gte / _lte: Float
  realAssetsUsd_gte / _lte: Float
  realAssets_gte / _lte: BigInt
  idleAssetsUsd_gte / _lte: Float
  idleAssets_gte / _lte: BigInt
}
```

### VaultV2OrderBy enum

```
Address | TotalAssets | TotalAssetsUsd | TotalSupply |
Liquidity | LiquidityUsd | Apy | NetApy |
RealAssets | RealAssetsUsd | IdleAssets | IdleAssetsUsd
```

---

## Market Queries

### Market Type

```
Market {
  id: ID!
  uniqueKey: MarketId!                   # the market's unique identifier hash
  lltv: BigInt!                          # liquidation LTV (18 decimals, e.g. "860000000000000000" = 86%)
  irmAddress: Address!                   # interest rate model address
  creationBlockNumber: Int!
  creationTimestamp: BigInt!
  listed: Boolean!
  targetBorrowUtilization: BigInt!
  targetWithdrawUtilization: BigInt!

  # Assets
  loanAsset: Asset!
  collateralAsset: Asset                 # null for idle markets (lltv=0)

  # Related entities
  morphoBlue: MorphoBlue!
  oracle: Oracle
  state: MarketState
  historicalState: MarketHistory
  badDebt: MarketBadDebt
  realizedBadDebt: MarketBadDebt
  currentIrmCurve: [IRMCurveDataPoint!]
  reallocatableLiquidityAssets: BigInt!
  warnings: [MarketWarning!]!
  publicAllocatorSharedLiquidity: [PublicAllocatorSharedLiquidity!]
  supplyingVaults: [Vault!]!             # V1 vaults supplying to this market
  supplyingVaultV2s: [VaultV2!]!         # V2 vaults supplying to this market
  preLiquidations: PaginatedPreLiquidations!
}
```

### MarketState (comprehensive)

```
MarketState {
  # Size metrics
  supplyAssets: BigInt!
  supplyAssetsUsd: Float
  borrowAssets: BigInt!
  borrowAssetsUsd: Float
  collateralAssets: BigInt
  collateralAssetsUsd: Float
  liquidityAssets: BigInt!               # available liquidity
  liquidityAssetsUsd: Float
  size: BigInt!                          # total market size
  sizeUsd: Float
  totalLiquidity: BigInt!
  totalLiquidityUsd: Float

  # Utilization & Rates
  utilization: Float!                    # 0-1
  supplyApy: Float!
  borrowApy: Float!
  netSupplyApy: Float                    # including rewards
  netBorrowApy: Float                    # including rewards
  apyAtTarget: Float!
  rateAtTarget: BigInt
  fee: Float!                            # protocol fee

  # Time-averaged APY variants
  avgSupplyApy / avgNetSupplyApy: Float
  avgBorrowApy / avgNetBorrowApy: Float
  dailySupplyApy / dailyNetSupplyApy: Float
  dailyBorrowApy / dailyNetBorrowApy: Float
  weeklySupplyApy / weeklyNetSupplyApy: Float
  weeklyBorrowApy / weeklyNetBorrowApy: Float
  biweeklySupplyApy / biweeklyNetSupplyApy: Float
  biweeklyBorrowApy / biweeklyNetBorrowApy: Float
  monthlySupplyApy / monthlyNetSupplyApy: Float
  monthlyBorrowApy / monthlyNetBorrowApy: Float
  quarterlySupplyApy / quarterlyNetSupplyApy: Float
  quarterlyBorrowApy / quarterlyNetBorrowApy: Float
  yearlySupplyApy / yearlyNetSupplyApy: Float
  yearlyBorrowApy / yearlyNetBorrowApy: Float
  allTimeSupplyApy / allTimeNetSupplyApy: Float
  allTimeBorrowApy / allTimeNetBorrowApy: Float

  # Other
  price: BigInt                          # oracle price
  dailyPriceVariation: Float
  rewards: [MarketStateReward!]!         # { supplyApr, borrowApr, asset { symbol } }
  timestamp: BigInt!
  blockNumber: BigInt!
  block: Block!
}
```

### MarketFilters (where clause)

```
MarketFilters {
  search: String
  selector_in: [String!]
  listed: Boolean
  countryCode: String
  isIdle: Boolean
  uniqueKey_in: [String!]
  chainId_in: [Int!]
  loanAssetAddress_in: [String!]
  loanAssetSelector_in: [String!]
  loanAssetTags_in: [String!]
  collateralAssetAddress_in: [String!]
  collateralAssetSelector_in: [String!]
  collateralAssetTags_in: [String!]
  oracleAddress_in: [String!]
  irmAddress_in: [String!]
  lltv_gte / _lte: BigInt
  borrowAssets_gte / _lte: BigInt
  borrowAssetsUsd_gte / _lte: Float
  supplyAssets_gte / _lte: BigInt
  supplyAssetsUsd_gte / _lte: Float
  borrowShares_gte / _lte: BigInt
  supplyShares_gte / _lte: BigInt
  utilization_gte / _lte: Float
  apyAtTarget_gte / _lte: Float
  supplyApy_gte / _lte: Float
  netSupplyApy_gte / _lte: Float
  borrowApy_gte / _lte: Float
  netBorrowApy_gte / _lte: Float
  fee_gte / _lte: Float
}
```

### MarketOrderBy enum

```
UniqueKey | Lltv | BorrowAssets | BorrowAssetsUsd | SupplyAssets |
SupplyAssetsUsd | BorrowShares | SupplyShares | Utilization |
ApyAtTarget | SupplyApy | NetSupplyApy | BorrowApy | NetBorrowApy |
Fee | LoanAssetSymbol | CollateralAssetSymbol | TotalLiquidityUsd |
AvgBorrowApy | AvgNetBorrowApy | DailyBorrowApy | DailyNetBorrowApy | SizeUsd
```

---

## Curator Queries

### Curator Type

```
Curator {
  id: ID!                                # slug, e.g. "steakhouse", "gauntlet"
  name: String!
  description: String
  verified: Boolean!
  image: String                          # URL to curator image
  ownerOnly: Boolean!
  socials: [CuratorSocial!]!
  addresses: [CuratorAddress!]!          # { address, chainId }
  state: CuratorState                    # { curatorId: ID!, aum: Float! }
}
```

### CuratorFilters

```
CuratorFilters {
  search: String
  chainId_in: [Int!]
  address_in: [String!]
  verified: Boolean
  ownerOnly: Boolean
}
```

---

## Type Reference

### Shared Types

**Asset:**
```
Asset {
  id: ID!
  address: Address!
  decimals: Float!
  name: String!
  symbol: String!
  tags: [String!]
  logoURI: String
  priceUsd: Float
  historicalPriceUsd: [...]
  chain: Chain!
  vault: Vault                           # if asset is a vault token
  yield: AssetYield
  isListed: Boolean!
}
```

**Oracle:**
```
Oracle {
  id: ID!
  address: Address!
  type: OracleType!                      # ChainlinkOracle | ChainlinkOracleV2 | CustomOracle | Unknown
  data: OracleData                       # union type
  chain: Chain!
  markets: [Market!]!
}
```

**Warning types:**
```
MarketWarning { type: String!, level: WarningLevel!, metadata: MarketWarningMetadata }
VaultWarning { type: String!, level: WarningLevel!, metadata: VaultWarningMetadata }
WarningLevel: YELLOW | RED
```

**PublicAllocatorConfig:**
```
PublicAllocatorConfig {
  fee: BigInt!
  accruedFee: BigInt!
  overallFee: BigInt!
  admin: Address!
  flowCaps: [...]
}
```

**PageInfo:**
```
PageInfo {
  countTotal: Int!                       # total matching results
  count: Int!                            # results in this page
  limit: Int!
  skip: Int!
}
```

**OrderDirection enum:** `Asc | Desc`

### Reward Types

**MarketStateReward:**
```
MarketStateReward {
  id: ID!
  asset: Asset!
  supplyApr: Float
  borrowApr: Float
}
```

**VaultStateReward:**
```
VaultStateReward {
  asset: Asset!
  supplyApr: Float
}
```

---

## Working Query Examples

### 1. List Top Vaults (V1) by TVL on Ethereum

```graphql
{
  vaults(
    first: 10
    where: { chainId_in: [1], listed: true }
    orderBy: TotalAssetsUsd
    orderDirection: Desc
  ) {
    items {
      address
      name
      symbol
      asset { symbol address decimals }
      chain { id network }
      state {
        totalAssets
        totalAssetsUsd
        apy
        netApy
        fee
        curator
        owner
        timelock
        curators { id name }
        allocation {
          supplyAssets
          supplyAssetsUsd
          supplyCap
          supplyCapUsd
          supplyQueueIndex
          withdrawQueueIndex
          market {
            uniqueKey
            lltv
            loanAsset { symbol }
            collateralAsset { symbol }
            state {
              supplyApy
              borrowApy
              utilization
              supplyAssetsUsd
              borrowAssetsUsd
            }
          }
        }
        rewards { asset { symbol } supplyApr }
      }
    }
    pageInfo { count countTotal }
  }
}
```

**curl:**
```bash
curl -s -X POST https://blue-api.morpho.org/graphql \
  -H 'Content-Type: application/json' \
  -d '{"query":"{ vaults(first: 10, where: { chainId_in: [1], listed: true }, orderBy: TotalAssetsUsd, orderDirection: Desc) { items { address name symbol asset { symbol address decimals } state { totalAssets totalAssetsUsd apy netApy fee curator owner timelock curators { id name } allocation { supplyAssets supplyAssetsUsd supplyCap supplyCapUsd supplyQueueIndex withdrawQueueIndex market { uniqueKey lltv loanAsset { symbol } collateralAsset { symbol } state { supplyApy borrowApy utilization supplyAssetsUsd } } } rewards { asset { symbol } supplyApr } } } pageInfo { count countTotal } } }"}'
```

### 2. List VaultV2s on Ethereum

```graphql
{
  vaultV2s(
    first: 10
    where: { chainId_in: [1], listed: true }
    orderBy: TotalAssetsUsd
    orderDirection: Desc
  ) {
    items {
      address
      name
      symbol
      type
      totalAssets
      totalAssetsUsd
      idleAssets
      idleAssetsUsd
      liquidity
      liquidityUsd
      sharePrice
      apy
      netApy
      avgNetApy
      performanceFee
      managementFee
      maxApy
      curator { address }
      owner { address }
      asset { symbol address }
      chain { id }
      curators { items { id name } }
      adapters {
        items {
          ... on MetaMorphoAdapter {
            id address type assets assetsUsd
          }
          ... on MorphoVaultV2Adapter {
            id address type assets assetsUsd
          }
          ... on MorphoMarketV1Adapter {
            id address type assets assetsUsd
          }
        }
      }
    }
    pageInfo { count countTotal }
  }
}
```

### 3. Get a Specific Vault by Address

```graphql
{
  vaultByAddress(
    address: "0xBEEF01735c132Ada46AA9aA4c54623cAA92A64CB"
    chainId: 1
  ) {
    name
    symbol
    state {
      totalAssetsUsd
      netApy
      fee
      allocation {
        supplyAssetsUsd
        supplyCap
        supplyQueueIndex
        withdrawQueueIndex
        market {
          uniqueKey
          loanAsset { symbol }
          collateralAsset { symbol }
          state { supplyApy utilization }
        }
      }
    }
  }
}
```

### 4. Query Markets with Full State

```graphql
{
  markets(
    first: 10
    where: { chainId_in: [1], listed: true }
    orderBy: SupplyAssetsUsd
    orderDirection: Desc
  ) {
    items {
      uniqueKey
      lltv
      loanAsset { address symbol decimals }
      collateralAsset { address symbol decimals }
      oracle { address type }
      state {
        supplyAssets
        supplyAssetsUsd
        borrowAssets
        borrowAssetsUsd
        utilization
        supplyApy
        borrowApy
        netSupplyApy
        netBorrowApy
        liquidityAssets
        liquidityAssetsUsd
        fee
        rewards { asset { symbol } supplyApr borrowApr }
      }
      supplyingVaults { address name symbol }
    }
    pageInfo { count countTotal }
  }
}
```

### 5. Query Curators

```graphql
{
  curators(first: 20) {
    items {
      id
      name
      description
      verified
      image
      addresses { address chainId }
      state { aum }
    }
  }
}
```

### 6. Search Vaults by Asset

```graphql
{
  vaults(
    first: 20
    where: {
      chainId_in: [1]
      assetSymbol_in: ["USDC"]
      listed: true
      totalAssetsUsd_gte: 1000000
    }
    orderBy: NetApy
    orderDirection: Desc
  ) {
    items {
      address
      name
      state {
        totalAssetsUsd
        netApy
        fee
        curators { id name }
      }
    }
  }
}
```

### 7. Filter Markets by Collateral Type

```graphql
{
  markets(
    first: 20
    where: {
      chainId_in: [1]
      loanAssetAddress_in: ["0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"]
      listed: true
      supplyAssetsUsd_gte: 100000
    }
    orderBy: SupplyApy
    orderDirection: Desc
  ) {
    items {
      uniqueKey
      lltv
      collateralAsset { symbol }
      state {
        supplyApy
        borrowApy
        utilization
        supplyAssetsUsd
        liquidityAssetsUsd
      }
    }
  }
}
```

### 8. Markets on Base Chain

```graphql
{
  markets(
    first: 10
    where: { chainId_in: [8453], listed: true }
    orderBy: SupplyAssetsUsd
    orderDirection: Desc
  ) {
    items {
      uniqueKey
      loanAsset { symbol }
      collateralAsset { symbol }
      state {
        supplyAssetsUsd
        borrowAssetsUsd
        supplyApy
        utilization
      }
    }
  }
}
```

---

## Complexity Budget

The API enforces a complexity budget:
- **Maximum complexity:** 1,000,000
- Each query reports its complexity in the `extensions` response field
- Simple list queries: ~30-120 complexity
- Vault queries with nested allocations: ~2,000-5,000 complexity
- Deep nested queries with market state inside allocations: ~4,000-25,000 complexity

---

## Key Differences: V1 Vaults vs V2 Vaults

| Aspect | V1 (`vaults`) | V2 (`vaultV2s`) |
|--------|--------------|-----------------|
| State nesting | `state { totalAssets ... }` | Flat: `totalAssets` directly on VaultV2 |
| Allocations | `state.allocation[]` with per-market data | `adapters { items { ... } }` with adapter types |
| Fee model | Single `fee` field (performance fee) | Separate `performanceFee` + `managementFee` |
| APY | `state.apy`, `state.netApy` | `apy`, `netApy`, `avgNetApy`, `netApyExcludingRewards` directly |
| Curator reference | `state.curator` (address) + `state.curators[]` | `curator { address }` + `curators { items[] }` |
| Type field | none | `type: VaultV2Type` (MorphoVault / FeeWrapper) |
| Protocol support | Morpho Blue markets only | Multi-protocol via adapters (MetaMorpho, MorphoVaultV2, MorphoMarketV1) |
| Caps | Via `allocation[].supplyCap` | Via `caps { items[] }` with adapter/collateral/market cap types |
| Timelock | `state.timelock` (single value) | `timelocks[]` (multiple) |
| Gates | none | `gatesConfig` (send/receive share/asset gates) |
| Idle | Not directly exposed | `idleAssets`, `idleAssetsUsd` |
| Count (Ethereum) | larger set | 74 listed (as of 2026-03-24) |

---

## Observed Data Examples

### Top V1 Vaults on Ethereum by TVL (sample as of 2026-03-24)

1. **Sentora PYUSD** (`senPYUSD`) - $273.8M TVL, 2.2% net APY, 9 market allocations
2. **Steakhouse USDC** (`steakUSDC`) - $206.5M TVL, 3.0% net APY, featured vault

### VaultV2 on Ethereum (sample)

1. **Hyperithm USDC Core** - $1.0M TVL, 3.8% net APY, type=MorphoVault, 1 MetaMorpho adapter
2. **Keyrock USDC** - $1.8M TVL, 4.2% net APY, type=MorphoVault, 1 MetaMorpho adapter

### Curator Examples

| ID | Name | AUM | Verified |
|----|------|-----|----------|
| 9summits | 9Summits | $1.5M | true |
| alphaping | AlphaPing | $28.8M | true |
| anthias-labs | Anthias Labs | $36.4M | true |
| api3 | Api3 | $13.2M | true |
| apostro | Apostro | $0.4M | true |

---

## Notes

- **LLTV values** are in 18-decimal format: `"860000000000000000"` = 86% LLTV
- **BigInt values** for assets use the token's native decimals (e.g., USDC uses 6 decimals, so `273903105974690` = ~$273.9M)
- **APY/APR values** are decimal (not percentage): `0.027` = 2.7%
- **Idle markets** have `lltv: 0` and `collateralAsset: null` - these are used by vaults as idle capital buffer
- **Supply queue index** of `null` means the market is not in the vault's supply queue (deposit disabled), but may still be in withdraw queue
- The `rewards` arrays on both markets and vaults represent external token incentives (e.g., MORPHO tokens)
- `netApy` includes rewards; `apy` or `netApyExcludingRewards` excludes them
- Pagination uses `first` + `skip` (not cursor-based)
