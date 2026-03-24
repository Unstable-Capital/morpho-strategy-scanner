import { request, gql } from 'graphql-request';

const BLUE_API_URL = 'https://blue-api.morpho.org/graphql';

/**
 * Execute a GraphQL query against the Morpho Blue API.
 */
export async function query(queryString, variables = {}) {
  return request(BLUE_API_URL, gql`${queryString}`, variables);
}

/**
 * Paginate through a top-level query, collecting all items.
 * @param {string} queryString - Must use $first/$skip variables and return { items, pageInfo { countTotal } }
 * @param {string} field - The root field name (e.g. 'vaults', 'vaultV2s')
 * @param {object} variables - Extra variables (excluding first/skip)
 * @param {number} pageSize - Items per page (default 100)
 */
export async function paginateAll(queryString, field, variables = {}, pageSize = 100) {
  const all = [];
  let skip = 0;
  while (true) {
    const resp = await query(queryString, { ...variables, first: pageSize, skip });
    const data = resp[field];
    if (!data || !data.items || data.items.length === 0) break;
    all.push(...data.items);
    if (all.length >= data.pageInfo.countTotal) break;
    skip += data.items.length;
  }
  return all;
}
