#!/usr/bin/env node
/**
 * Morpho All-Markets Collateral Scanner
 *
 * Simplified approach: enumerate ALL Morpho Blue lending markets on mainnet
 * and tally collateral TVL directly, regardless of which vault allocates to them.
 *
 * Output: Collateral token ranking by total collateral TVL across all markets.
 */
import 'dotenv/config';
import { paginateAll } from '../src/graphql.js';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, '..', 'output');
mkdirSync(OUTPUT_DIR, { recursive: true });

const CHAIN_ID = 1; // Ethereum mainnet

const MARKETS_QUERY = `
  query AllMarkets($first: Int!, $skip: Int!) {
    markets(
      first: $first
      skip: $skip
      where: { chainId_in: [${CHAIN_ID}], isIdle: false }
      orderBy: SupplyAssetsUsd
      orderDirection: Desc
    ) {
      items {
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
          netBorrowApy
          liquidityAssetsUsd
        }
        supplyingVaults { address name }
        supplyingVaultV2s { address name }
      }
      pageInfo { count countTotal }
    }
  }
`;

async function main() {
  console.log('=== Morpho All-Markets Collateral Scanner ===\n');

  console.log('Fetching all non-idle markets on Ethereum mainnet...');
  const markets = await paginateAll(MARKETS_QUERY, 'markets', {}, 50);
  console.log(`Found ${markets.length} markets\n`);

  // Aggregate collateral by token
  const collateralMap = new Map();

  for (const m of markets) {
    if (!m.collateralAsset?.address) continue;
    const addr = m.collateralAsset.address.toLowerCase();
    const collateralUsd = m.state?.collateralAssetsUsd ?? 0;

    if (!collateralMap.has(addr)) {
      collateralMap.set(addr, {
        address: m.collateralAsset.address,
        symbol: m.collateralAsset.symbol,
        decimals: m.collateralAsset.decimals,
        priceUsd: m.collateralAsset.priceUsd,
        totalCollateralUsd: 0,
        totalSupplyUsd: 0,
        totalBorrowUsd: 0,
        marketCount: 0,
        v1VaultCount: 0,
        v2VaultCount: 0,
        markets: [],
      });
    }
    const entry = collateralMap.get(addr);
    entry.totalCollateralUsd += collateralUsd;
    entry.totalSupplyUsd += m.state?.supplyAssetsUsd ?? 0;
    entry.totalBorrowUsd += m.state?.borrowAssetsUsd ?? 0;
    entry.marketCount++;
    entry.v1VaultCount += m.supplyingVaults?.length ?? 0;
    entry.v2VaultCount += m.supplyingVaultV2s?.length ?? 0;
    entry.markets.push({
      uniqueKey: m.uniqueKey,
      loanAsset: m.loanAsset?.symbol,
      collateralUsd,
      supplyUsd: m.state?.supplyAssetsUsd ?? 0,
      borrowUsd: m.state?.borrowAssetsUsd ?? 0,
      utilization: m.state?.utilization ?? 0,
      supplyApy: m.state?.supplyApy ?? 0,
      lltv: m.lltv,
      v1Vaults: (m.supplyingVaults || []).map(v => v.name),
      v2Vaults: (m.supplyingVaultV2s || []).map(v => v.name),
    });
  }

  const ranking = [...collateralMap.values()]
    .sort((a, b) => b.totalCollateralUsd - a.totalCollateralUsd);

  // Print table
  console.log('='.repeat(120));
  console.log('Collateral Token Ranking (All Morpho Blue Markets on Ethereum)');
  console.log('='.repeat(120));
  console.log(
    '#'.padStart(4) + '  ' +
    'Token'.padEnd(24) +
    'Collateral TVL'.padStart(18) +
    'Supply TVL'.padStart(16) +
    'Borrow TVL'.padStart(16) +
    'Markets'.padStart(10) +
    'V1 Vaults'.padStart(12) +
    'V2 Vaults'.padStart(12) +
    'Price'.padStart(12)
  );
  console.log('-'.repeat(120));

  for (let i = 0; i < ranking.length; i++) {
    const c = ranking[i];
    if (c.totalCollateralUsd < 100) continue; // skip dust
    console.log(
      String(i + 1).padStart(4) + '  ' +
      c.symbol.slice(0, 22).padEnd(24) +
      formatUsd(c.totalCollateralUsd).padStart(18) +
      formatUsd(c.totalSupplyUsd).padStart(16) +
      formatUsd(c.totalBorrowUsd).padStart(16) +
      String(c.marketCount).padStart(10) +
      String(c.v1VaultCount).padStart(12) +
      String(c.v2VaultCount).padStart(12) +
      formatUsd(c.priceUsd).padStart(12)
    );
  }

  // Save output
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const output = {
    timestamp: new Date().toISOString(),
    chainId: CHAIN_ID,
    totalMarkets: markets.length,
    totalCollateralTokens: ranking.length,
    totalCollateralTvlUsd: ranking.reduce((s, c) => s + c.totalCollateralUsd, 0),
    collaterals: ranking,
  };

  writeFileSync(join(OUTPUT_DIR, `all-markets-collateral-${timestamp}.json`), JSON.stringify(output, null, 2));
  writeFileSync(join(OUTPUT_DIR, 'all-markets-collateral-latest.json'), JSON.stringify(output, null, 2));

  console.log(`\nSaved to output/all-markets-collateral-${timestamp}.json`);
  console.log(`\nSummary: ${markets.length} markets, ${ranking.length} collateral tokens, ${formatUsd(output.totalCollateralTvlUsd)} total collateral TVL`);
}

function formatUsd(value) {
  if (value == null) return 'N/A';
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
  return `$${value.toFixed(2)}`;
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
