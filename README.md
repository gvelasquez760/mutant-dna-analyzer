# mutant-dna-analyzer

REST API that tells whether a DNA sequence is mutant and keeps stats of every sequence checked.

![Public](https://img.shields.io/badge/visibility-public-green) ![Node.js](https://img.shields.io/badge/Node.js-Express-339933) ![License: MIT](https://img.shields.io/badge/license-MIT-blue)

## What it is

The DNA is an N×N grid of the letters `A`, `T`, `C` and `G`, sent as an array of strings. It is
mutant when four equal letters line up horizontally, vertically or diagonally. Each sequence is
stored once in PostgreSQL, and `/stats` returns the mutant/human counts and their ratio.

## Stack

- Node.js 26 (LTS) + [Express](https://expressjs.com/) 5, pnpm
- PostgreSQL through [Sequelize](https://sequelize.org/) 6 and `pg` 8
- [Jest](https://jestjs.io/) 30 + Supertest 7 for tests

## Getting started

Prerequisites: Node 26 (see `.nvmrc`), pnpm and a PostgreSQL
database with a `dna_landing` table (the test suite creates it, dropping any existing data).

```bash
pnpm install
NODE_ENV=production DATABASE_HOSTNAME=localhost DATABASE_NAME=dna \
DATABASE_USERNAME=postgres DATABASE_PASSWORD=postgres pnpm start   # http://localhost:5000
```

Environment variables:

| Variable | Purpose | Default |
|---|---|---|
| `NODE_PORT` | HTTP port | `5000` |
| `NODE_ENV` | Picks the config in `src/database/config/config.js`: `dev`, `test` or `production` | — (`test` under Jest) |
| `DATABASE_HOSTNAME` | PostgreSQL host | `localhost` in `dev` and `test` |
| `DATABASE_NAME` | Database name | `dna` in `dev` and `test` |
| `DATABASE_USERNAME` | Database user | `postgres` in `dev` and `test` |
| `DATABASE_PASSWORD` | Database password | `postgres` in `dev` and `test` |

`production` has no defaults: set the four `DATABASE_*` variables.

`pnpm test` drops and recreates the `dna_landing` table in the database these variables point to, so
never run it with the variables of a database you want to keep.

Try it:

```bash
# 200 if mutant, 403 if human, 400/422 if the input is invalid
curl -X POST http://localhost:5000/mutant \
  -H "Content-Type: application/json" \
  -d '{"dna":["AATA","CTAT","ATCT","TTAA"]}'

# {"count_mutant_dna": ..., "count_human_dna": ..., "ratio": ...}
curl http://localhost:5000/stats
```

## Scripts

| Script | What it does |
|---|---|
| `pnpm start` | Start the API |
| `pnpm dev` | Start with nodemon (not a dependency; install it globally) |
| `pnpm test` | Jest with coverage |

## Status

Unmaintained; kept as a code sample.

## License

[MIT](LICENSE)
