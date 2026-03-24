# Api3 -- Morpho Vault Curator

*~$13M TVL, 3 vaults*

## Vaults

Core USDC, dCOMP USDC

## Background & Expertise

- First-party oracle provider by design -- approaches curation from a structurally different position than most curators.
- Already performs core curator functions (asset evaluation, price precision assessment) through oracle operations.
- Partnerships with data sources including CoinGecko and NCFX for multi-source pricing.

## Yield Strategy

- **Style**: Moderate
- Focuses on providing liquidity to high-quality assets currently underserved by existing curator strategies.
- Initial OEV-Boosted Market: wstETH collateral / USDC borrowing (highest historical liquidation activity on Morpho).
- Vaults exclusively allocate capital to OEV-Boosted Markets, benefiting from value recaptured via oracle-layer auctions.
- OEV rewards distributed monthly via Merkl to suppliers and borrowers.
- Commits own treasury capital into curated vaults -- direct alignment with depositors.

## Risk Framework

- Routinely evaluates whether an asset can be supported safely and determines required price precision.
- Oracle infrastructure enables support for assets beyond what single providers typically offer.
- **OEV-enabled update flow**: Price feeds update as granularly as needed for precise, partial liquidations -- reduces over-liquidation risk.

## Unique Edge: Oracle Extractable Value (OEV)

- Internalizes value traditionally lost to MEV searchers/block builders, generating additional yield that other curators cannot access without subsidies.
- **Self-reinforcing flywheel**: Protocols capture OEV -> fund user incentives -> increased activity -> more liquidation events -> more OEV.
- Yearn Finance was inaugural curator partner for OEV-Boosted Vaults (received A rating alongside Steakhouse and Gauntlet).
- Structurally unique -- no other curator is also an oracle provider.
