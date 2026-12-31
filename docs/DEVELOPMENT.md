# Development guide

## Runtime and dependencies

ReplayForge uses native Node.js ES modules and Node.js built-ins. Node.js 22 or newer is required. The initial core has no runtime dependencies.

## Install and validate

```bash
node --version
npm test
npm run check
```

No compilation step is required. The test suite uses Node's built-in test runner.

## Current MVP workflow

1. Prepare a JSON array containing HTTP interaction objects with `request` and `response` fields.
2. Run `node src/cli.mjs record --input interactions.json --out cassette.json`. Sensitive headers, URL query values, JSON body keys, and non-JSON bodies are redacted before persistence.
3. Prepare a JSON array of requests that should be replayed.
4. Run `node src/cli.mjs replay --cassette cassette.json --requests requests.json`.
5. A replay mismatch is reported as structured JSON; the command exits with status 2 when one or more requests have no matching cassette entry.

The current MVP imports captured interactions from JSON. It does not yet include a transparent HTTP proxy or an outbound-client capture adapter.

## Recording safety

- The format identifier and version are validated before use.
- The recording limit is 10,000 entries.
- Authorization/cookie/token/password/API-key-like headers and JSON fields are redacted by default.
- URL query parameters whose names look secret-bearing are redacted.
- Non-JSON bodies are replaced with a redaction marker; raw binary bodies are not supported.
- Files are written through a temporary file with owner-only permissions before atomic rename.

## Test boundaries

Unit tests cover recording validation, redaction, request normalization, deterministic matching, aggregate replay results, and mismatch behavior. Network capture, streaming bodies, binary payloads, timing, retries, and concurrent replay are not part of this first slice.
