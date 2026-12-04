# mutant-dna-analyzer

REST API that tells whether a DNA sequence is mutant and keeps stats of every sequence checked.

![Public](https://img.shields.io/badge/visibility-public-green) ![Node.js](https://img.shields.io/badge/Node.js-Express-339933) ![License: MIT](https://img.shields.io/badge/license-MIT-blue)

## What it is

The DNA is an N×N grid of the letters `A`, `T`, `C` and `G`, sent as an array of strings. It is
mutant when four equal letters line up horizontally, vertically or diagonally. Each sequence is
stored once in PostgreSQL, and `/stats` returns the mutant/human counts and their ratio.

## Stack

- Node.js + [Express](https://expressjs.com/)
- PostgreSQL through [Sequelize](https://sequelize.org/) 5 and `pg` 7
- [Jest](https://jestjs.io/) + Supertest for tests

## Getting started

Prerequisites: Node 12 (the pinned `pg@7` does not connect on Node 14 or later) and a PostgreSQL
database with a `dna_landing` table (the test suite creates it, dropping any existing data).

```bash
npm install
NODE_ENV=production DATABASE_HOSTNAME=localhost DATABASE_NAME=dna \
DATABASE_USERNAME=postgres DATABASE_PASSWORD=postgres npm start   # http://localhost:5000
```

Environment variables:

| Variable | Purpose | Default |
|---|---|---|
| `NODE_PORT` | HTTP port | `5000` |
| `NODE_ENV` | Picks the config in `src/database/config/config.js` (`production` reads the `DATABASE_*` variables) | — |
| `DATABASE_HOSTNAME`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` | PostgreSQL connection | — |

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
| `npm start` | Start the API |
| `npm run dev` | Start with nodemon (not a dependency; install it globally) |
| `npm test` | Jest with coverage |

## Status

Unmaintained; kept as a code sample. The `dev` and `test` configs point to a hosted database that
no longer exists, so use `NODE_ENV=production` with your own database.

## License

[MIT](LICENSE)
