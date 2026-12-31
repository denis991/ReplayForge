<div align="center">
  <img src="docs/images/replayforge-mark.svg" width="96" height="96" alt="ReplayForge mark">

  # ReplayForge

  **Record HTTP interactions safely. Replay them deterministically.**

  A local Node.js toolkit for versioned HTTP cassettes, secret redaction, and repeatable request replay.

  [Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md)
</div>

## Implemented in the first MVP

- Versioned JSON recording format with strict input validation.
- Deterministic normalization of HTTP methods, URLs, query parameter order, and JSON request bodies.
- Redaction of authorization, cookie, token, password, and API-key-like headers and JSON fields.
- Redaction of sensitive URL query parameters.
- Conservative handling of non-JSON bodies: they are replaced with a marker rather than persisted unredacted.
- Deterministic request matching and explicit mismatch results.
- JSON CLI commands for importing recording arrays and replaying request arrays.
- Atomic local cassette writes with restrictive file permissions.
- Unit tests using Node's built-in test runner.

The current MVP imports already-captured interactions from JSON. It does **not** yet provide an HTTP proxy or automatic outbound-client instrumentation.

## Quick start

Requirements: Node.js 22 or newer. There are no runtime dependencies.

```bash
git clone https://github.com/denis991/ReplayForge.git
cd ReplayForge
npm test
npm run check
```

To import an array of captured HTTP exchanges:

```bash
node src/cli.mjs record --input interactions.json --out cassette.json
```

To replay requests against a cassette:

```bash
node src/cli.mjs replay --cassette cassette.json --requests requests.json
```

A replay command prints structured JSON. It exits with status `2` when requests do not match a recorded entry, and `1` for invalid input or I/O errors.

## Recording input shape

Each input item contains an optional `id`, a request, and a response:

```json
[
  {
    "id": "get-user",
    "request": {
      "method": "GET",
      "url": "https://api.example.test/users/42",
      "headers": { "accept": "application/json" },
      "body": ""
    },
    "response": {
      "status": 200,
      "headers": { "content-type": "application/json" },
      "body": "{\"id\":42}"
    }
  }
]
```

The generated cassette records `format: "replayforge-recording"` and `version: 1`. Redaction is on by default.

## Safety and limitations

- Sensitive header names, URL parameters, and JSON object keys are redacted before writing.
- Non-JSON request/response bodies are not retained by this MVP.
- Embedded URL credentials and unsupported protocols are rejected.
- The first version does not capture streaming or binary traffic, model timing/retries, or run a network proxy.
- Cassettes can still contain private data in fields not recognized as sensitive; review fixtures before committing them.
- No live third-party service is contacted during replay.
- This is a deterministic integration-test helper, not a hosted API monitor or load-testing system.

## Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for runtime, tests, safety policy, and current boundaries.

## License

MIT. See [LICENSE](LICENSE).
