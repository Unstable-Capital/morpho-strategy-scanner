# reUSD — Resupply Protocol

> Extracted from yield-sources-stablecoins.md, Section 16

| Field | Detail |
|-------|--------|
| **Issuer** | Resupply Protocol (subDAO of Convex Finance + Yearn Finance) |
| **Token standard** | Stablecoin (borrowable against yield-bearing collateral) |
| **Yield mechanism** | Users deposit yield-bearing stablecoin lending positions (Curve Lend, Fraxlend) as collateral; borrow reUSD at dynamically set low rates; continue earning yield on collateral while borrowing |
| **Yield source** | reUSD itself is NOT yield-bearing -- it is a borrowed stablecoin. The yield comes from the underlying collateral positions (crvUSD/frxUSD lending markets). Borrow rate = max(half lending rate, half sfrxUSD rate, 2%) |
| **Yield category** | Borrowing mechanism against yield-bearing collateral (not a yield-bearing stablecoin per se) |
| **Approx APY** | N/A -- reUSD is the borrowed asset; borrow rate is ~half the collateral yield |
| **Risk notes** | Smart contract risk across Curve/Frax/Convex/Yearn stack; launched March 2025 |

## TVL

$4.7M (as collateral on Morpho)

## Risk Classification

Medium Risk (DeFi lending) — stablecoin-on-stablecoin borrowing, smart contract risk across multiple protocols.

## Sources

- [Resupply docs](https://mirror.xyz/0x521CB9b35514E9c8a8a929C890bf1489F63B2C84/qb7JOc-MccEJjrNSPUdl7sx2PkBDqEgdD1qf74MFEK0)
- [IQ.wiki Resupply](https://iq.wiki/wiki/resupply-usd-reusd)

---

## Job Opportunities

### Resupply Finance

#### Open Positions (as of 2026-03-29)

**Source: [Resupply.fi](https://resupply.fi)**

*No open positions found.* Resupply is a subDAO of Convex Finance and Yearn Finance. The protocol does not have a dedicated careers page. Its website links to Docs, Blog, Gov Forum, Analytics, GitHub, X (@Resupplyfi), and Discord — contributors likely join via those community channels.

**Source: Web3 Job Boards ([web3.career](https://web3.career), [crypto.jobs](https://crypto.jobs), [cryptocurrencyjobs.co](https://cryptocurrencyjobs.co))**

*No listings found for Resupply Finance.*

---

### Convex Finance

#### Open Positions (as of 2026-03-29)

**Source: [convexfinance.com](https://www.convexfinance.com)**

*No open positions found.* Convex Finance does not have a careers or hiring page on its website. The site is purely a DeFi application interface (Curve, Prisma, Frax, f(x) Protocol integrations, governance, and treasury). No job listings were found on LinkedIn, Glassdoor, web3.career, crypto.jobs, or cryptocurrencyjobs.co for Convex Finance (the DeFi protocol). Convex Finance operates as a DAO; contributors likely join via Discord or governance forums.

**Source: [LinkedIn — Convex Finance](https://www.linkedin.com/company/convex-finance/)** — No company page specifically for Convex Finance DeFi was found with job listings. Multiple unrelated companies named "Convex" exist (Convex dev platform, Convex Insurance, Convex commercial services).

**Source: Web3 Job Boards** — *No listings found for Convex Finance (DeFi protocol).*

---

### Yearn Finance

#### Open Positions (as of 2026-03-29)

**Source: [yearn.fi](https://yearn.fi) / [DAOmatch — Yearn](https://daomatch.xyz/dao/yearn)**

*No open positions currently listed.* Yearn operates as a decentralized collective (not a corporation) and uses a "proof of work" contributor model. Previously listed roles (all now **closed**) included:

- Technical Writer
- Sr. Security Auditor
- Sr. Smart Contract Engineer
- Smart Contracts Engineer
- Software Engineer
- Front-end Developer
- Product Owner
- General Application
- Marketing Coordinator/Researcher
- Project Manager
- Typescript Developer
- DevOps Engineer

Yearn welcomes both part-time and full-time contributors who earn competitive grants. Contributors are added to Coordinape (monthly grants payroll). To express interest, email **people@yearn.finance** with a brief note on why you want to join, your fit, and supporting materials (e.g., GitHub links). No formal interview process; proof of work and alignment with principles is the model.

**Source: [web3.career — Yearn.finance](https://web3.career/web3-companies/yearn-finance-1)**

1. **Smart Contract Engineer** — Remote (Anywhere) | Full-time — **CLOSED** (posted Nov 2021)
   > Yearn seeks an enthusiastic and self-motivated engineer to build the next generation of decentralized financial products. Responsibilities: collaborate with dev team, product owner, and designers to iterate and launch products; own products end-to-end including backend development and testing; perform internal code reviews and audits; drive integration efforts with other protocols; handle technical documentation; contribute to strategies development. Requirements: 3+ years development experience; JavaScript and Python preferred; deep Ethereum/EVM cryptography understanding; extensive Solidity knowledge (1+ year smart contract dev); proficiency with Git, Gitflow, and GitHub.

**Source: [LinkedIn — yearn.finance](https://www.linkedin.com/company/iearn-finance)** — Company page exists but no active job postings found.

**Source: [crypto.jobs](https://crypto.jobs/companies/yearn-finance-passive-income-yfpi)** — *No active listings.*
