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
  builders/     data builders that generate valid payloads with Faker and accept overrides
  config/       environment variables and Mocha root hooks that configure Pactum
  constants/    shared constants such as HTTP status codes
  data/         static test data, expected messages and boundary values
  interfaces/   request and response types
  schemas/      Joi contracts for the responses
  services/     one function per endpoint, wrapping the Pactum request
  utils/        assertion helpers and session setup (creates a user and returns its token)
tests/
  functional/   endpoint-level tests, one file per test case (USR-001-F.test.ts)
    users/      /usuarios
    login/      /login
    products/   /produtos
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
| USR-012-F | `POST /usuarios` | Valid user is created and the stored data matches the payload | Contract, persistence |
| USR-013-F | `POST /usuarios` | Email already in use is rejected | Equivalence partitioning |
| USR-014-F | `POST /usuarios` | Empty body lists every required field | Error guessing |
| USR-015-F | `POST /usuarios` | Blank and malformed fields are rejected field by field | Equivalence partitioning |
| USR-016-F | `PUT /usuarios/{_id}` | Existing user has all data replaced | Persistence |
| USR-017-F | `PUT /usuarios/{_id}` | Unknown id creates a new user with a different id | Error guessing |
| USR-018-F | `PUT /usuarios/{_id}` | Changing to another user's email is rejected | Equivalence partitioning |
| USR-019-F | `DELETE /usuarios/{_id}` | Deleted user can no longer be found | State transition |
| USR-020-F | `DELETE /usuarios/{_id}` | Unknown id reports that nothing was deleted | Equivalence partitioning |
| USR-021-F | `DELETE /usuarios/{_id}` | User with a cart cannot be deleted | Business rule |
| LGN-001-F | `POST /login` | Valid credentials return a Bearer JWT | Contract |
| LGN-002-F | `POST /login` | Wrong password, unknown email and uppercase email are refused | Equivalence partitioning, data-driven |
| LGN-003-F | `POST /login` | Empty body lists the required fields | Error guessing |
| PRD-001-F | `GET /produtos` | List matches the contract and `quantidade` equals the list size | Contract, invariant |
| PRD-002-F | `POST /produtos` | Admin creates a product and the stored data matches the payload | Contract, persistence |
| PRD-003-F | `POST /produtos` | Duplicate product name is rejected | Equivalence partitioning |
| PRD-004-F | `POST /produtos` | Missing, forged or malformed token is refused | Error guessing, data-driven |
| PRD-005-F | `POST /produtos` | Non-admin user is forbidden | Authorization |
| PRD-006-F | `POST /produtos` | Price 0 and below, quantity -1 and blank description are rejected | Boundary value analysis, data-driven |
| PRD-007-F | `GET /produtos/{_id}` | Unknown product id returns "not found" | Equivalence partitioning |

## API observations

Behaviors found while testing that would be reported as defects or risks in a production API:

- `GET /usuarios` returns every user's password in plain text.
- An unknown id returns `400 Bad Request` instead of `404 Not Found`, for users and products alike.
- The email filter is case-sensitive, so `FULANO@qa.com` does not find `fulano@qa.com`. Login behaves the same way and refuses the uppercase email.
- `administrador` is a string (`"true"`/`"false"`) instead of a boolean.
- `PUT /usuarios/{_id}` with an unknown id silently creates a new user under a different id, so the caller cannot tell an edit from an insert by the URL it called.
- `DELETE /usuarios/{_id}` with an unknown id returns `200 OK` with "Nenhum registro excluído" instead of `404 Not Found`.

The tests assert the current behavior, so a change in any of these points breaks the suite on purpose.
