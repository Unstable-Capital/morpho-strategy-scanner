#!/usr/bin/env node
/**
 * Morpho Vault V2 TVL Scanner
 *
 * Produces two ranking lists:
 * 1. Collateral token ranking: aggregate collateral TVL across all markets that V2 vaults allocate to
 * 2. V2 vault TVL ranking: vault TVL (supply side) with curator/provider info
 *
 * Flow:
 *   V2 vault → adapters → {V1 vaults → markets, or direct MorphoMarketV1} → collateral breakdown
 */
import 'dotenv/config';
import { query, paginateAll } from '../src/graphql.js';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, '..', 'output');
mkdirSync(OUTPUT_DIR, { recursive: true });

const CHAIN_ID = 1; // Ethereum mainnet

// ──────────────────────────────────────────────
// Step 1: Fetch all V2 vaults with adapter info
// ──────────────────────────────────────────────

// Phase A: lightweight vault list (no nested adapters — keeps complexity low)
const V2_VAULTS_QUERY = `
  query VaultV2List($first: Int!, $skip: Int!) {
    vaultV2s(
      first: $first
      skip: $skip
      where: { chainId_in: [${CHAIN_ID}] }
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
        apy
        netApy
        netApyExcludingRewards
        performanceFee
        managementFee
        curator { address }
        owner { address }
        asset { symbol address decimals priceUsd }
        curators { items { id name } }
      }
      pageInfo { count countTotal }
    }
  }
`;

// Phase B: fetch adapters for a single V2 vault
const V2_VAULT_ADAPTERS_QUERY = `
  query VaultV2Adapters($address: String!) {
    vaultV2ByAddress(address: $address, chainId: ${CHAIN_ID}) {
      address
      adapters {
        items {
          ... on MetaMorphoAdapter {
            id address type assets assetsUsd
            metaMorpho { address name symbol }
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
  }
`;

// ──────────────────────────────────────────────
// Step 2: Fetch V1 vault allocations (market breakdown)
// ──────────────────────────────────────────────

const V1_VAULT_ALLOCATION_QUERY = `
  query VaultAllocation($address: String!) {
    vaultByAddress(address: $address, chainId: ${CHAIN_ID}) {
      address
      name
      symbol
      state {
        totalAssets
        totalAssetsUsd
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
            loanAsset { symbol address decimals priceUsd }
            collateralAsset { symbol address decimals priceUsd }
            state {
              supplyAssets
              supplyAssetsUsd
              borrowAssets
              borrowAssetsUsd
              collateralAssets
              collateralAssetsUsd
              utilization
              supplyApy
              borrowApy
              netSupplyApy
            }
          }
        }
      }
    }
  }
`;

// ──────────────────────────────────────────────
// Step 3: For MorphoMarketV1Adapters, fetch market details via adapter address
// We need to look up markets that have the adapter as a supplier
// ──────────────────────────────────────────────

const MARKET_QUERY = `
  query MarketDetails($uniqueKey: String!) {
    marketByUniqueKey(uniqueKey: $uniqueKey, chainId: ${CHAIN_ID}) {
      uniqueKey
      lltv
      loanAsset { symbol address decimals priceUsd }
      collateralAsset { symbol address decimals priceUsd }
      state {
        supplyAssets
        supplyAssetsUsd
        borrowAssets
        borrowAssetsUsd
        collateralAssets
        collateralAssetsUsd
        utilization
        supplyApy
        borrowApy
      }
    }
  }
`;

async function main() {
  console.log('=== Morpho V2 Vault Scanner ===\n');

  // 1. Fetch all V2 vaults (lightweight, no adapters)
  console.log('Fetching V2 vaults on Ethereum mainnet...');
  const v2Vaults = await paginateAll(V2_VAULTS_QUERY, 'vaultV2s', {}, 50);
  console.log(`Found ${v2Vaults.length} V2 vaults\n`);

  // 2. Fetch adapters for each V2 vault (batched)
  console.log('Fetching adapter details for each V2 vault...');
  const ADAPTER_BATCH = 10;
  for (let i = 0; i < v2Vaults.length; i += ADAPTER_BATCH) {
    const batch = v2Vaults.slice(i, i + ADAPTER_BATCH);
    const results = await Promise.all(
      batch.map(async (vault) => {
        try {
          const resp = await query(V2_VAULT_ADAPTERS_QUERY, { address: vault.address });
          return resp.vaultV2ByAddress?.adapters?.items || [];
        } catch (err) {
          console.warn(`  Failed to fetch adapters for ${vault.name}: ${err.message}`);
          return [];
        }
      })
    );
    for (let j = 0; j < batch.length; j++) {
      batch[j].adapters = { items: results[j] };
    }
    if (i % 50 === 0 && i > 0) console.log(`  Fetched adapters for ${i}/${v2Vaults.length} vaults`);
  }
  console.log(`  Fetched adapters for all ${v2Vaults.length} vaults\n`);

  // 3. Collect all unique V1 vault addresses referenced by MetaMorpho adapters
  const v1VaultAddresses = new Set();
  for (const vault of v2Vaults) {
    for (const adapter of vault.adapters?.items || []) {
      if (adapter.type === 'MetaMorpho' && adapter.metaMorpho?.address) {
        v1VaultAddresses.add(adapter.metaMorpho.address.toLowerCase());
      }
    }
  }
  console.log(`Found ${v1VaultAddresses.size} unique V1 vaults referenced by V2 adapters\n`);

  // 3. Fetch V1 vault allocations (parallel, batched)
  console.log('Fetching V1 vault allocations...');
  const v1Allocations = new Map(); // address -> allocation data
  const v1Addresses = [...v1VaultAddresses];
  const BATCH = 10;
  for (let i = 0; i < v1Addresses.length; i += BATCH) {
    const batch = v1Addresses.slice(i, i + BATCH);
    const results = await Promise.all(
      batch.map(async (addr) => {
        try {
          const resp = await query(V1_VAULT_ALLOCATION_QUERY, { address: addr });
          return [addr, resp.vaultByAddress];
        } catch (err) {
          console.warn(`  Failed to fetch V1 vault ${addr}: ${err.message}`);
          return [addr, null];
        }
      })
    );
    for (const [addr, data] of results) {
      if (data) v1Allocations.set(addr, data);
    }
    if (i + BATCH < v1Addresses.length) {
      console.log(`  Fetched ${Math.min(i + BATCH, v1Addresses.length)}/${v1Addresses.length} V1 vaults`);
    }
  }
  console.log(`Fetched allocations for ${v1Allocations.size} V1 vaults\n`);

  // ──────────────────────────────────────────────
  // Build Ranking List 1: V2 Vault TVL Ranking
  // ──────────────────────────────────────────────

  console.log('Building V2 vault TVL ranking...');
  const vaultRanking = v2Vaults
    .filter(v => v.type !== 'FeeWrapper') // exclude fee wrappers
    .map(v => {
      const curatorNames = (v.curators?.items || []).map(c => c.name).filter(Boolean);
      const curatorIds = (v.curators?.items || []).map(c => c.id).filter(Boolean);

      // Trace adapters
      const adapterSummary = (v.adapters?.items || []).map(a => ({
        type: a.type,
        address: a.address,
        assetsUsd: a.assetsUsd ?? 0,
        target: a.metaMorpho?.name || a.metaMorpho?.address || a.address,
      }));

      return {
        address: v.address,
        name: v.name,
        symbol: v.symbol,
        asset: v.asset?.symbol,
        totalAssetsUsd: v.totalAssetsUsd ?? 0,
        totalAssets: v.totalAssets,
        idleAssetsUsd: v.idleAssetsUsd ?? 0,
        netApy: v.netApy,
        netApyExcludingRewards: v.netApyExcludingRewards,
        performanceFee: v.performanceFee,
        managementFee: v.managementFee,
        curatorAddress: v.curator?.address,
        curatorNames,
        curatorIds,
        ownerAddress: v.owner?.address,
        adapters: adapterSummary,
      };
    })
    .sort((a, b) => b.totalAssetsUsd - a.totalAssetsUsd);

  // ──────────────────────────────────────────────
  // Build Ranking List 2: Collateral TVL Ranking
  // ──────────────────────────────────────────────

  console.log('Building collateral TVL ranking...');

  // Track: collateral address -> { symbol, totalCollateralUsd, markets: Set, vaults: Set }
  const collateralMap = new Map();
  // Track which markets we've already counted (avoid double counting)
  const countedMarkets = new Set();

  for (const v2Vault of v2Vaults) {
    if (v2Vault.type === 'FeeWrapper') continue;

    for (const adapter of v2Vault.adapters?.items || []) {
      if (adapter.type === 'MetaMorpho' && adapter.metaMorpho?.address) {
        // Trace through V1 vault -> markets
        const v1Data = v1Allocations.get(adapter.metaMorpho.address.toLowerCase());
        if (!v1Data?.state?.allocation) continue;

        for (const alloc of v1Data.state.allocation) {
          const market = alloc.market;
          if (!market?.collateralAsset?.address) continue; // skip idle markets
          if (countedMarkets.has(market.uniqueKey)) {
            // Already counted this market, but still record the vault connection
            const existing = collateralMap.get(market.collateralAsset.address.toLowerCase());
            if (existing) {
              existing.v2Vaults.add(v2Vault.address);
              existing.v1Vaults.add(adapter.metaMorpho.address);
            }
            continue;
          }
          countedMarkets.add(market.uniqueKey);

          const addr = market.collateralAsset.address.toLowerCase();
          if (!collateralMap.has(addr)) {
            collateralMap.set(addr, {
              address: market.collateralAsset.address,
              symbol: market.collateralAsset.symbol,
              decimals: market.collateralAsset.decimals,
              priceUsd: market.collateralAsset.priceUsd,
              totalCollateralUsd: 0,
              totalCollateralAssets: 0n,
              markets: new Set(),
              v2Vaults: new Set(),
              v1Vaults: new Set(),
            });
          }
          const entry = collateralMap.get(addr);
          entry.totalCollateralUsd += market.state?.collateralAssetsUsd ?? 0;
          entry.markets.add(market.uniqueKey);
          entry.v2Vaults.add(v2Vault.address);
          entry.v1Vaults.add(adapter.metaMorpho.address);
        }
      }
      // MorphoMarketV1 adapters: adapter directly references a market
      // We'd need to look up which market the adapter targets
      // For now, log these for manual review
      if (adapter.type === 'MorphoMarketV1') {
        console.log(`  MorphoMarketV1 adapter ${adapter.address} in vault ${v2Vault.name} (${adapter.assetsUsd?.toFixed(0) ?? '?'} USD)`);
      }
    }
  }

  const collateralRanking = [...collateralMap.values()]
    .map(c => ({
      address: c.address,
      symbol: c.symbol,
      priceUsd: c.priceUsd,
      totalCollateralUsd: c.totalCollateralUsd,
      marketCount: c.markets.size,
      v2VaultCount: c.v2Vaults.size,
      v1VaultCount: c.v1Vaults.size,
      markets: [...c.markets],
    }))
    .sort((a, b) => b.totalCollateralUsd - a.totalCollateralUsd);

  // ──────────────────────────────────────────────
  // Output Results
  // ──────────────────────────────────────────────

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

  // Vault ranking table
  console.log('\n' + '='.repeat(120));
  console.log('RANKING LIST 1: V2 Vault TVL (Supply Side)');
  console.log('='.repeat(120));
  console.log(
    '#'.padStart(4) + '  ' +
    'Vault Name'.padEnd(40) +
    'Asset'.padEnd(8) +
    'TVL (USD)'.padStart(16) +
    'Net APY'.padStart(10) +
    'Perf Fee'.padStart(10) +
    'Curator/Provider'.padEnd(30)
  );
  console.log('-'.repeat(120));

  for (let i = 0; i < vaultRanking.length; i++) {
    const v = vaultRanking[i];
    const curatorStr = v.curatorNames.length > 0 ? v.curatorNames.join(', ') : v.curatorIds.join(', ') || v.curatorAddress?.slice(0, 10) || 'N/A';
    console.log(
      String(i + 1).padStart(4) + '  ' +
      v.name.slice(0, 38).padEnd(40) +
      (v.asset || '').padEnd(8) +
      formatUsd(v.totalAssetsUsd).padStart(16) +
      formatPct(v.netApy).padStart(10) +
      formatPct(v.performanceFee).padStart(10) +
      curatorStr.slice(0, 28).padEnd(30)
    );
  }

  // Collateral ranking table
  console.log('\n' + '='.repeat(100));
  console.log('RANKING LIST 2: Collateral TVL (Borrower-Deposited Collateral)');
  console.log('='.repeat(100));
  console.log(
    '#'.padStart(4) + '  ' +
    'Collateral Token'.padEnd(20) +
    'Collateral TVL (USD)'.padStart(22) +
    'Markets'.padStart(10) +
    'V2 Vaults'.padStart(12) +
    'V1 Vaults'.padStart(12) +
    'Price (USD)'.padStart(14)
  );
  console.log('-'.repeat(100));

  for (let i = 0; i < collateralRanking.length; i++) {
    const c = collateralRanking[i];
    console.log(
      String(i + 1).padStart(4) + '  ' +
      c.symbol.slice(0, 18).padEnd(20) +
      formatUsd(c.totalCollateralUsd).padStart(22) +
      String(c.marketCount).padStart(10) +
      String(c.v2VaultCount).padStart(12) +
      String(c.v1VaultCount).padStart(12) +
      formatUsd(c.priceUsd).padStart(14)
    );
  }

  // Save detailed JSON outputs
  const vaultOutput = {
    timestamp: new Date().toISOString(),
    chainId: CHAIN_ID,
    totalV2Vaults: vaultRanking.length,
    totalTvlUsd: vaultRanking.reduce((s, v) => s + v.totalAssetsUsd, 0),
    vaults: vaultRanking,
  };

  const collateralOutput = {
    timestamp: new Date().toISOString(),
    chainId: CHAIN_ID,
    totalCollateralTokens: collateralRanking.length,
    totalCollateralTvlUsd: collateralRanking.reduce((s, c) => s + c.totalCollateralUsd, 0),
    collaterals: collateralRanking,
  };

  // Also build a detailed per-V2-vault collateral breakdown
  const vaultCollateralBreakdown = [];
  for (const v2Vault of v2Vaults) {
    if (v2Vault.type === 'FeeWrapper') continue;
    const breakdown = { vault: v2Vault.name, address: v2Vault.address, totalAssetsUsd: v2Vault.totalAssetsUsd, markets: [] };
    for (const adapter of v2Vault.adapters?.items || []) {
      if (adapter.type === 'MetaMorpho' && adapter.metaMorpho?.address) {
        const v1Data = v1Allocations.get(adapter.metaMorpho.address.toLowerCase());
        if (!v1Data?.state?.allocation) continue;
        for (const alloc of v1Data.state.allocation) {
          const m = alloc.market;
          if (!m?.collateralAsset?.address) continue;
          breakdown.markets.push({
            v1Vault: v1Data.name,
            v1VaultAddress: v1Data.address,
            marketId: m.uniqueKey,
            collateral: m.collateralAsset.symbol,
            collateralAddress: m.collateralAsset.address,
            loanAsset: m.loanAsset?.symbol,
            lltv: m.lltv,
            vaultSupplyUsd: alloc.supplyAssetsUsd ?? 0,
            marketCollateralUsd: m.state?.collateralAssetsUsd ?? 0,
            marketSupplyUsd: m.state?.supplyAssetsUsd ?? 0,
            marketBorrowUsd: m.state?.borrowAssetsUsd ?? 0,
            utilization: m.state?.utilization ?? 0,
            supplyApy: m.state?.supplyApy ?? 0,
          });
        }
      }
    }
    if (breakdown.markets.length > 0) {
      vaultCollateralBreakdown.push(breakdown);
    }
  }

  writeFileSync(join(OUTPUT_DIR, `vault-v2-ranking-${timestamp}.json`), JSON.stringify(vaultOutput, null, 2));
  writeFileSync(join(OUTPUT_DIR, `collateral-ranking-${timestamp}.json`), JSON.stringify(collateralOutput, null, 2));
  writeFileSync(join(OUTPUT_DIR, `vault-collateral-breakdown-${timestamp}.json`), JSON.stringify(vaultCollateralBreakdown, null, 2));

  // Also write latest symlink-style files (overwrite)
  writeFileSync(join(OUTPUT_DIR, 'vault-v2-ranking-latest.json'), JSON.stringify(vaultOutput, null, 2));
  writeFileSync(join(OUTPUT_DIR, 'collateral-ranking-latest.json'), JSON.stringify(collateralOutput, null, 2));
  writeFileSync(join(OUTPUT_DIR, 'vault-collateral-breakdown-latest.json'), JSON.stringify(vaultCollateralBreakdown, null, 2));

  console.log(`\nOutput saved to ${OUTPUT_DIR}/`);
  console.log(`  vault-v2-ranking-${timestamp}.json`);
  console.log(`  collateral-ranking-${timestamp}.json`);
  console.log(`  vault-collateral-breakdown-${timestamp}.json`);

  // Summary
  console.log('\n=== Summary ===');
  console.log(`V2 Vaults: ${vaultRanking.length}`);
  console.log(`Total V2 TVL: ${formatUsd(vaultOutput.totalTvlUsd)}`);
  console.log(`Collateral Tokens: ${collateralRanking.length}`);
  console.log(`Total Collateral TVL: ${formatUsd(collateralOutput.totalCollateralTvlUsd)}`);
  console.log(`V1 Vaults referenced: ${v1Allocations.size}`);
  console.log(`Unique markets: ${countedMarkets.size}`);
}

function formatUsd(value) {
  if (value == null) return 'N/A';
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
  return `$${value.toFixed(2)}`;
}

function formatPct(value) {
  if (value == null) return 'N/A';
  return `${(value * 100).toFixed(2)}%`;
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
