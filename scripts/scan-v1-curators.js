#!/usr/bin/env node
/**
 * Quick scan of V1 vault TVL by curator to complement the V2 scan.
 */
import 'dotenv/config';
import { paginateAll } from '../src/graphql.js';

const q = `query V1Vaults($first: Int!, $skip: Int!) {
  vaults(first: $first, skip: $skip, where: { chainId_in: [1], listed: true }, orderBy: TotalAssetsUsd, orderDirection: Desc) {
    items {
      address name symbol
      asset { symbol }
      state {
        totalAssets totalAssetsUsd netApy fee
        curators { id name }
        curator
      }
    }
    pageInfo { count countTotal }
  }
}`;

const vaults = await paginateAll(q, 'vaults', {}, 50);
console.log('V1 listed vaults on Ethereum:', vaults.length);

// Aggregate by curator
const curators = new Map();
for (const v of vaults) {
  const names = (v.state?.curators || []).map(c => c.name).filter(Boolean);
  const key = names[0] || v.state?.curator?.slice(0, 10) || 'unknown';
  if (!curators.has(key)) curators.set(key, { name: key, v1Tvl: 0, v1Count: 0, vaults: [] });
  const c = curators.get(key);
  c.v1Tvl += v.state?.totalAssetsUsd ?? 0;
  c.v1Count++;
  c.vaults.push({ name: v.name, tvl: v.state?.totalAssetsUsd ?? 0, asset: v.asset?.symbol });
}

const sorted = [...curators.values()].sort((a, b) => b.v1Tvl - a.v1Tvl);

console.log('\n' + '='.repeat(80));
console.log('V1 (MetaMorpho) Vault TVL by Curator — Ethereum Mainnet');
console.log('='.repeat(80));
console.log(
  'Curator'.padEnd(32) +
  'V1 TVL'.padStart(14) +
  'Vaults'.padStart(10) +
  '  Top Vaults'
);
console.log('-'.repeat(80));

for (const c of sorted) {
  if (c.v1Tvl < 1000) continue;
  const topVaults = c.vaults
    .sort((a, b) => b.tvl - a.tvl)
    .slice(0, 3)
    .map(v => `${v.name} ($${(v.tvl / 1e6).toFixed(1)}M)`)
    .join(', ');
  console.log(
    c.name.slice(0, 30).padEnd(32) +
    formatUsd(c.v1Tvl).padStart(14) +
    String(c.v1Count).padStart(10) +
    '  ' + topVaults.slice(0, 60)
  );
}

// Now show combined V1+V2
console.log('\n\nTo see combined V1+V2 TVL, cross-reference with output/vault-v2-ranking-latest.json');

function formatUsd(value) {
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}
