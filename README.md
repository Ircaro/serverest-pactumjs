# ServeRest API tests with PactumJS

[![API tests](https://github.com/Ircaro/serverest-pactumjs/actions/workflows/api-tests.yml/badge.svg)](https://github.com/Ircaro/serverest-pactumjs/actions/workflows/api-tests.yml)

API test automation for [ServeRest](https://serverest.dev), a REST API built for practicing test automation. The project follows the same layered architecture I use at work for API testing with PactumJS, Mocha and Chai.

## Stack

| Tool | Role |
|---|---|
| [PactumJS](https://pactumjs.github.io) | HTTP client and request expectations |
| [Mocha](https://mochajs.org) | Test runner, running spec files in parallel |
| [Chai](https://www.chaijs.com) | Assertions on the response body |
| [Joi](https://joi.dev) | Response contract validation |
| [Faker](https://fakerjs.dev) | Dynamic test data |
| TypeScript + [tsx](https://tsx.is) | Typed tests, executed without a build step |
| [Biome](https://biomejs.dev) + [Husky](https://typicode.github.io/husky) | Lint, format and pre-commit checks |
| GitHub Actions | CI running the suite against a fresh ServeRest instance |

## Getting started

Requires Node.js 22.13 or later.

```bash
npm ci
cp .env.example .env
```

Run the API and the tests in two terminals:

```bash
npm run api
npm test
```

Or let the suite start and stop the API by itself, the same way CI does:

```bash
npm run test:ci
```

Run a single test case by its file, or filter by title with `GREP`:

```bash
npx mocha tests/functional/users/USR-006-F.test.ts
GREP=USR-006 npm test
```

## Project structure

```
src/
  config/       environment variables and Mocha root hooks that configure Pactum
  constants/    shared constants such as HTTP status codes
  data/         static test data, expected messages and boundary values
  interfaces/   request and response types
  schemas/      Joi contracts for the responses
  services/     one function per endpoint, wrapping the Pactum request
  utils/        assertion helpers
tests/
  functional/   endpoint-level tests, one file per test case (USR-001-F.test.ts)
```

## Test plan

Test IDs follow the `[<RESOURCE>-<NUMBER>-<LEVEL>]` pattern, where the level is `F` for functional and `E` for end-to-end.

| ID | Endpoint | Scenario | Technique |
|---|---|---|---|
| USR-001-F | `GET /usuarios` | List matches the contract and `quantidade` equals the list size | Contract, invariant |
| USR-002-F | `GET /usuarios` | Email filter returns only the exact match | Equivalence partitioning |
| USR-003-F | `GET /usuarios` | Name filter accepts a partial, case-insensitive value | Equivalence partitioning |
| USR-004-F | `GET /usuarios` | Filter with no match returns an empty list and 200 | Equivalence partitioning |
| USR-005-F | `GET /usuarios` | `administrador=true` returns only admins | Equivalence partitioning |
| USR-006-F | `GET /usuarios` | `administrador` rejects anything other than `true` or `false` | Equivalence partitioning, data-driven |
| USR-007-F | `GET /usuarios` | Malformed email filter is rejected | Error guessing |
| USR-008-F | `GET /usuarios` | Unknown query parameter is rejected | Error guessing |
| USR-009-F | `GET /usuarios/{_id}` | Existing id returns the user within the contract | Contract |
| USR-010-F | `GET /usuarios/{_id}` | Well-formed but unknown id returns "not found" | Equivalence partitioning |
| USR-011-F | `GET /usuarios/{_id}` | Ids with 15, 17 or special characters are rejected | Boundary value analysis |

## API observations

Behaviors found while testing that would be reported as defects or risks in a production API:

- `GET /usuarios` returns every user's password in plain text.
- An unknown id returns `400 Bad Request` instead of `404 Not Found`.
- The email filter is case-sensitive, so `FULANO@qa.com` does not find `fulano@qa.com`.
- `administrador` is a string (`"true"`/`"false"`) instead of a boolean.

The tests assert the current behavior, so a change in any of these points breaks the suite on purpose.
