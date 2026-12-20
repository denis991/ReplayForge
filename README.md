<a name="top"></a>
<div align="center">

# ReplayForge

**Record real HTTP behavior. Replay it when your tests need it.**

A developer toolkit for turning HTTP interactions into versioned, reviewable recordings and deterministic integration-test scenarios.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Project status](https://img.shields.io/badge/status-documentation--first-lightgrey)

English · Russian (planned) · Spanish (planned) · Korean (planned) · Japanese (planned) · Chinese (planned)

</div>

---

## Why ReplayForge?

Integration tests become fragile when they depend on live APIs, network availability, changing test accounts, or services you do not control. Hand-written mocks help, but they can drift away from the behavior your application actually receives.

ReplayForge is designed to capture an HTTP interaction once and replay it in a controlled test environment. The goal is straightforward: keep integration tests repeatable without making every test run depend on an external service.

## What it is designed to do

The initial product scope is a focused recording-to-replay workflow:

| Capability | What it is for |
|---|---|
| HTTP capture | Record interactions through an explicit proxy or client integration |
| Versioned recordings | Store request and response data in a format that can evolve safely |
| Sensitive-data redaction | Remove or mask credentials and configured private fields before saving |
| Deterministic replay | Match a test request to a recorded interaction and return its recorded response |
| Mismatch diagnostics | Explain which parts of a request differ from the recording |
| Structured reports | Make replay results useful to both developers and automated checks |

These are planned capabilities. The repository currently contains product and architecture documentation, not a working recorder or replay engine.

## How the workflow should fit together

1. **Capture** an interaction through an explicitly configured integration.
2. **Redact** credentials and sensitive values before the recording reaches disk.
3. **Review and version** the resulting recording with the test fixtures.
4. **Replay** the interaction without contacting the original service.
5. **Inspect** a structured mismatch report when the request no longer matches.

The recording format and redaction policy are core product boundaries. They must not depend on a particular capture adapter.

## Architecture boundaries

| Component | Responsibility |
|---|---|
| Capture adapter | Observe HTTP traffic through a supported integration |
| Recording codec | Validate and serialize versioned interaction records |
| Redaction engine | Apply deterministic header and body-field rules |
| Request matcher | Compare method, URL, selected headers, and body according to policy |
| Replay engine | Return recorded responses and report mismatches |
| CLI and reporters | Manage recording sets and present results |

The proposed architecture keeps the matching and replay logic independent from the command-line interface, filesystem, and network client.

## Safety and recording policy

HTTP recordings can contain API keys, session cookies, personal data, and private response content. ReplayForge must therefore treat redaction as part of the write path, not as an optional cleanup step after a file has been saved.

The design also needs explicit rules for binary bodies, streaming responses, timing, retries, and nondeterministic headers. Unsupported cases should be reported rather than silently recorded in a misleading form.

## Project status

<badge color="warning">Documentation-first</badge>

The repository currently has no executable application, package manifest, or automated test suite. The first implementation milestone is tracked in the portfolio backlog:

- Versioned recording format
- Safe redaction defaults
- A minimal deterministic replay path

No installation or run command is published yet because there is nothing runnable to install.

## Repository layout

The current repository is intentionally small:

```text
ReplayForge/
├── README.md
├── LICENSE
├── docs/
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

Planned source responsibilities are described in [the architecture proposal](docs/ARCHITECTURE.md). Directories will be added when their first implementation module is ready.

## Documentation

- [Documentation index](docs/README.md)
- [Product brief and MVP](docs/PRODUCT.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development workflow](docs/DEVELOPMENT.md)

## Contributing

Focused issues and contributions are welcome. Before proposing a change, check the product boundaries and describe the behavior you want to improve. Include the tests or manual checks you performed. Contribution and release conventions will become more specific when the first executable slice is in place.

## License

ReplayForge is released under the [MIT License](LICENSE).
