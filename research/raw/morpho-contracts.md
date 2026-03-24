# Morpho On-Chain Contract Research

Research date: 2026-03-24

## 1. Contract Addresses (Ethereum Mainnet)

### Morpho Blue Core

| Contract | Address |
|----------|---------|
| **Morpho (Core)** | `0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb` |
| **Adaptive Curve IRM** | `0x870aC11D48B15DB9a138Cf899d20F13F79Ba00BC` |
| **ChainlinkOracleV2 Factory** | `0x3A7bB36Ee3f3eE32A60e9f2b33c1e5f2E83ad766` |
| **Public Allocator** | `0xfd32fA2ca22c76dD6E550706Ad913FC6CE91c75D` |
| **PreLiquidation Factory** | `0x6FF33615e792E35ed1026ea7cACCf42D9BF83476` |

### MetaMorpho / Vault Factories

| Contract | Address |
|----------|---------|
| **MetaMorpho Factory V1.1** (current) | `0x1897A8997241C1cD4bD0698647e4EB7213535c24` |
| **MetaMorpho Factory (old)** | `0xA9c3D3a366466Fa809d1Ae982Fb2c46E5fC41101` |
| **VaultV2Factory** | `0xA1D94F746dEfa1928926b84fB2596c06926C0405` |

### Vault V2 Adapter Factories

| Contract | Address |
|----------|---------|
| **MorphoVaultV1 AdapterFactory** | `0xD1B8E2dee25c2b89DCD2f98448a7ce87d6F63394` |
| **MorphoMarketV1 AdapterV2Factory** | `0x32BB1c0D48D8b1B3363e86eeB9A0300BAd61ccc1` |
| **MorphoRegistry** | `0x3696c5eAe4a7Ffd04Ea163564571E9CD8Ed9364e` |

### Bundlers

| Contract | Address |
|----------|---------|
| **Bundler3** | `0x6566194141eefa99Af43Bb5Aa71460Ca2Dc90245` |
| **EthereumBundlerV2** | `0x4095F064B8d3c3548A3bebfd0Bbfd04750E30077` |

### Token

| Contract | Address |
|----------|---------|
| **MORPHO Token** | `0x58D97B57BB95320F9a05dC918Aef65434969c2B2` |
| **URD Factory** | `0x9baA51245CDD28D8D74Afe8B3959b616E9ee7c8D` |

---

## 2. Morpho Blue Core Interface (IMorpho)

Source: [morpho-org/morpho-blue](https://github.com/morpho-org/morpho-blue) (`src/interfaces/IMorpho.sol`)

### Key Structs

```solidity
type Id is bytes32;

struct MarketParams {
    address loanToken;
    address collateralToken;
    address oracle;
    address irm;
    uint256 lltv;       // liquidation LTV (e.g. 86e16 = 86%)
}

struct Market {
    uint128 totalSupplyAssets;
    uint128 totalSupplyShares;
    uint128 totalBorrowAssets;
    uint128 totalBorrowShares;
    uint128 lastUpdate;     // timestamp of last interest accrual
    uint128 fee;            // protocol fee (scaled)
}

struct Position {
    uint256 supplyShares;
    uint128 borrowShares;
    uint128 collateral;
}
```

### Market ID Computation

Market IDs are `keccak256` of the ABI-encoded MarketParams:

```solidity
// From MarketParamsLib
uint256 constant MARKET_PARAMS_BYTES_LENGTH = 5 * 32;

function id(MarketParams memory marketParams) internal pure returns (Id marketParamsId) {
    assembly {
        marketParamsId := keccak256(marketParams, MARKET_PARAMS_BYTES_LENGTH)
    }
}
```

In practice (ethers.js/viem):
```javascript
const marketId = ethers.utils.keccak256(
  ethers.utils.defaultAbiCoder.encode(
    ["address", "address", "address", "address", "uint256"],
    [loanToken, collateralToken, oracle, irm, lltv]
  )
);
```

### View Functions

```solidity
// Get market parameters from ID
function idToMarketParams(Id id) external view returns (MarketParams memory);

// Get market state (supply, borrow totals) - values as of lastUpdate
function market(Id id) external view returns (Market memory);

// IMorphoStaticTyping returns individual values instead of struct:
// market(Id) -> (totalSupplyAssets, totalSupplyShares, totalBorrowAssets, totalBorrowShares, lastUpdate, fee)

// Get a user's position in a market
function position(Id id, address user) external view returns (Position memory);

// Protocol-level getters
function owner() external view returns (address);
function feeRecipient() external view returns (address);
function isIrmEnabled(address irm) external view returns (bool);
function isLltvEnabled(uint256 lltv) external view returns (bool);
function isAuthorized(address authorizer, address authorized) external view returns (bool);
function nonce(address authorizer) external view returns (uint256);
function DOMAIN_SEPARATOR() external view returns (bytes32);

// Read arbitrary storage slots
function extSloads(bytes32[] memory slots) external view returns (bytes32[] memory);
```

**Important**: `market()` returns values as of `lastUpdate`. To get current values with accrued interest, use `MorphoBalancesLib.expectedSupplyAssets()` or accrue interest first.

### MorphoBalancesLib (Periphery)

```solidity
// Returns expected supply assets for a user after accruing interest (view only)
function expectedSupplyAssets(
    IMorpho morpho,
    MarketParams memory marketParams,
    address user
) internal view returns (uint256);
```

---

## 3. MetaMorpho Vault Interface (V1 / V1.1)

Source: [morpho-org/metamorpho](https://github.com/morpho-org/metamorpho) (`src/MetaMorpho.sol`, `src/interfaces/IMetaMorpho.sol`)

MetaMorpho vaults are **ERC-4626 compliant** with ERC-2612 permit. Each vault is tied to a single `asset` (loan token) and allocates across multiple Morpho Blue markets.

### Key Structs

```solidity
struct MarketConfig {
    uint184 cap;           // max assets allocatable to this market (0 = disabled for supply)
    bool enabled;          // whether market is in the withdraw queue
    uint64 removableAt;   // timestamp when market can be removed from queue
}

struct PendingUint192 {
    uint192 value;
    uint64 validAt;        // timestamp when pending value becomes active
}

struct PendingAddress {
    address value;
    uint64 validAt;
}

struct MarketAllocation {
    MarketParams marketParams;
    uint256 assets;
}
```

### View Functions - TVL

```solidity
// Total vault assets across all markets (iterates withdrawQueue, includes accrued interest)
function totalAssets() public view returns (uint256 assets);

// Last cached total assets (updated on deposit/withdraw/fee accrual)
function lastTotalAssets() public view returns (uint256);

// ERC-4626 conversions
function convertToShares(uint256 assets) public view returns (uint256);
function convertToAssets(uint256 shares) public view returns (uint256);
function totalSupply() public view returns (uint256);  // total vault shares

// Share price: use convertToAssets(1e18) for reliable share price
```

### View Functions - Allocations (Which Markets a Vault Supplies To)

```solidity
// Supply queue: order in which markets receive deposits
function supplyQueue(uint256 index) public view returns (Id);
function supplyQueueLength() external view returns (uint256);

// Withdraw queue: order in which markets are drawn from for withdrawals
function withdrawQueue(uint256 index) public view returns (Id);
function withdrawQueueLength() external view returns (uint256);

// Per-market config (cap, enabled status, removability)
function config(Id marketId) public view returns (MarketConfig memory);

// Pending cap changes
function pendingCap(Id marketId) external view returns (PendingUint192 memory);
```

**To get actual allocation per market**: read the vault's position in each market via Morpho Blue:

```javascript
// For each market in the withdraw queue:
const marketId = await vault.withdrawQueue(i);
const position = await morpho.position(marketId, vaultAddress);
// position.supplyShares -> convert to assets using market state
```

Or use `MorphoBalancesLib.expectedSupplyAssets(morpho, marketParams, vaultAddress)`.

### View Functions - Metadata

```solidity
// ERC-20 metadata
function name() public view returns (string memory);
function symbol() public view returns (string memory);
function decimals() public view returns (uint8);

// Underlying asset
function asset() public view returns (address);

// Morpho Blue reference
function MORPHO() public view returns (address);
function DECIMALS_OFFSET() public view returns (uint8);

// Governance
function owner() public view returns (address);
function curator() public view returns (address);
function guardian() public view returns (address);
function isAllocator(address) public view returns (bool);
function timelock() public view returns (uint256);

// Fees
function fee() public view returns (uint96);           // performance fee (scaled to 1e18)
function feeRecipient() public view returns (address);
function skimRecipient() public view returns (address);

// Pending governance changes
function pendingGuardian() external view returns (PendingAddress memory);
function pendingTimelock() external view returns (PendingUint192 memory);
```

### Queue Limits

- Maximum queue length: **30 markets** (both supply and withdraw)
- Supply queue may contain duplicates (though inefficient)
- Withdraw queue must contain all enabled markets, no duplicates

---

## 4. Morpho Vault V2 Interface

Source: [morpho-org/vault-v2](https://github.com/morpho-org/vault-v2)

V2 vaults use an **adapter pattern** instead of direct Morpho Blue market allocation. Each adapter translates between the vault and an external yield source.

### Key Differences from V1

| Feature | V1 (MetaMorpho) | V2 |
|---------|-----------------|-----|
| Yield sources | Morpho Blue markets only | Any protocol via adapters |
| Cap system | Simple per-market uint184 caps | Absolute + relative caps on abstract IDs |
| Queue system | supplyQueue / withdrawQueue | Adapter-based allocation/deallocation |
| Factory | MetaMorpho Factory V1.1 | VaultV2Factory |
| ERC-4626 max* | Standard returns | Always returns 0 (gate system) |

### Key V2 Structs

```solidity
struct Caps {
    uint256 allocation;      // current allocated assets
    uint128 absoluteCap;     // max assets for this target
    uint128 relativeCap;     // max percentage of total assets (1e18 scaled)
}
```

### V2 View Functions

```solidity
// TVL
function totalAssets() public view returns (uint256);    // idle + allocated across all adapters
function accrueInterestView() external view returns (
    uint256 newTotalAssets,
    uint256 performanceFeeShares,
    uint256 managementFeeShares
);

// Allocations
function allocation(bytes32 id) public view returns (uint256);  // current allocation for an ID
function absoluteCap(bytes32 id) public view returns (uint128);
function relativeCap(bytes32 id) public view returns (uint128);
function adapters(uint256 index) public view returns (address);
function liquidityAdapter() public view returns (address);
function liquidityData() public view returns (bytes memory);

// Metadata
function owner() public view returns (address);
function curator() public view returns (address);
function isAllocator(address) public view returns (bool);
function isSentinel(address) public view returns (bool);

// Fees
function performanceFee() public view returns (uint256);     // 1e18 scaled
function managementFee() public view returns (uint256);      // 1e18 scaled

// Timelocks
function timelock(bytes4 selector) public view returns (uint256);
function abdicated(bytes4 selector) public view returns (bool);
function executableAt(bytes data) public view returns (uint256);
```

### V2 Adapter Interface

Each adapter must implement:
```solidity
function realAssets() external view returns (uint256);  // current value of invested assets
```

---

## 5. Practical Usage Patterns

### Reading a Vault's Full Allocation (V1)

```javascript
const MORPHO = "0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb";

// 1. Get vault TVL
const tvl = await vault.totalAssets();

// 2. Iterate withdraw queue to find all active markets
const queueLen = await vault.withdrawQueueLength();
const allocations = [];

for (let i = 0; i < queueLen; i++) {
    const marketId = await vault.withdrawQueue(i);

    // 3. Get market params
    const params = await morpho.idToMarketParams(marketId);
    // -> { loanToken, collateralToken, oracle, irm, lltv }

    // 4. Get market state
    const marketState = await morpho.market(marketId);
    // -> { totalSupplyAssets, totalSupplyShares, totalBorrowAssets, totalBorrowShares, lastUpdate, fee }

    // 5. Get vault's position in this market
    const position = await morpho.position(marketId, vaultAddress);
    // -> { supplyShares, borrowShares, collateral }

    // 6. Convert shares to assets (approximate, not interest-accrued)
    const supplyAssets = position.supplyShares * marketState.totalSupplyAssets / marketState.totalSupplyShares;

    // 7. Get vault's cap for this market
    const config = await vault.config(marketId);
    // -> { cap, enabled, removableAt }

    allocations.push({
        marketId, params, supplyAssets,
        cap: config.cap,
        utilization: marketState.totalBorrowAssets * 1e18 / marketState.totalSupplyAssets
    });
}
```

### Reading Market State

```javascript
// Get full market data
const state = await morpho.market(marketId);

const utilization = state.totalSupplyAssets > 0
    ? state.totalBorrowAssets * 10000n / state.totalSupplyAssets
    : 0n;
// utilization in bps (e.g. 8500 = 85%)

const availableLiquidity = state.totalSupplyAssets - state.totalBorrowAssets;
```

### Vault Metadata

```javascript
const name     = await vault.name();
const symbol   = await vault.symbol();
const asset    = await vault.asset();     // underlying token address
const curator  = await vault.curator();   // risk curator
const owner    = await vault.owner();     // vault owner
const fee      = await vault.fee();       // performance fee (V1) - scaled to 1e18
const timelock = await vault.timelock();  // seconds
```

---

## 6. GitHub Repositories

| Repository | Description |
|------------|-------------|
| [morpho-org/morpho-blue](https://github.com/morpho-org/morpho-blue) | Core lending protocol (IMorpho, Morpho.sol, libraries) |
| [morpho-org/metamorpho](https://github.com/morpho-org/metamorpho) | MetaMorpho V1 vault contracts |
| [morpho-org/metamorpho-v1.1](https://github.com/morpho-org/metamorpho-v1.1) | MetaMorpho V1.1 (current factory) |
| [morpho-org/vault-v2](https://github.com/morpho-org/vault-v2) | Vault V2 with adapter pattern |
| [morpho-org/morpho-blue-oracles](https://github.com/morpho-org/morpho-blue-oracles) | Oracle contracts (ChainlinkOracleV2, etc.) |
| [morpho-org/morpho-blue-snippets](https://github.com/morpho-org/morpho-blue-snippets) | Code examples for integration |

---

## 7. Etherscan Links

- Morpho Blue: https://etherscan.io/address/0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb
- MetaMorpho Factory V1.1: https://etherscan.io/address/0x1897A8997241C1cD4bD0698647e4EB7213535c24
- Old MetaMorpho Factory: https://etherscan.io/address/0xA9c3D3a366466Fa809d1Ae982Fb2c46E5fC41101
- VaultV2Factory: https://etherscan.io/address/0xA1D94F746dEfa1928926b84fB2596c06926C0405
- Public Allocator: https://etherscan.io/address/0xfd32fA2ca22c76dD6E550706Ad913FC6CE91c75D
- Adaptive Curve IRM: https://etherscan.io/address/0x870aC11D48B15DB9a138Cf899d20F13F79Ba00BC

---

## 8. Notes and Caveats

1. **Interest accrual**: `market()` returns state as of `lastUpdate`. For current values with accrued interest, use `MorphoBalancesLib.expectedSupplyAssets()` or call `accrueInterest()` first. The `totalAssets()` on MetaMorpho vaults already accounts for this internally.

2. **Share-to-asset conversion**: Use `convertToAssets(1e18)` for reliable share price rather than manual `totalAssets / totalSupply`, which can produce incorrect results during fee accruals.

3. **DECIMALS_OFFSET**: MetaMorpho uses a virtual share offset (typically 6) to mitigate ERC-4626 inflation attacks. This affects share price calculations.

4. **V1 vs V2 vaults**: Most existing vaults in production are V1/V1.1 (MetaMorpho). V2 is newer and uses the adapter pattern. For a strategy scanner, focus on V1.1 first as it covers the majority of TVL.

5. **Market ID stability**: Market IDs are deterministic (keccak256 of params). The same 5-tuple always produces the same ID.

6. **Gas considerations**: `totalAssets()` iterates the full withdraw queue (up to 30 markets), making it gas-heavy. For off-chain reads this is fine; for on-chain composition, consider caching `lastTotalAssets()`.
