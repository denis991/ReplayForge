<div align="center">
  <img src="docs/images/replayforge-mark.svg" width="96" height="96" alt="ReplayForge mark">

  # ReplayForge

  **Record an HTTP interaction once. Replay it whenever your tests need it.**

  Deterministic HTTP recordings for integration tests that should not depend on live services.

  [English](README.md) · Translations planned: Русский · Español · 한국어 · 日本語 · 中文

  [![Project brief](https://img.shields.io/badge/Explore-Product%20brief-20c7d9?style=for-the-badge&labelColor=131619)](docs/PRODUCT.md)
  [![MIT License](https://img.shields.io/badge/License-MIT-4e49ff?style=for-the-badge&labelColor=131619)](LICENSE)
  ![Status](https://img.shields.io/badge/Stage-Design%20phase-687782?style=for-the-badge&labelColor=131619)

  ![HTTP testing](https://img.shields.io/badge/HTTP-Testing-20c7d9)
  ![Record and replay](https://img.shields.io/badge/Record%20%26%20Replay-Deterministic-20c7d9)
  ![Safe recordings](https://img.shields.io/badge/Recordings-Redaction%20first-20c7d9)
</div>

![ReplayForge planned workflow](docs/images/replayforge-workflow.svg)

<p align="center"><sub>Product workflow concept — not a screenshot of a running application.</sub></p>

## What you get

| Capture | Replay | Understand |
| --- | --- | --- |
| Preserve real HTTP exchanges through an explicitly configured adapter. | Return recorded responses without calling the original service. | See why a request did not match and which fields changed. |

ReplayForge is being designed around one practical workflow: capture an interaction, remove sensitive data, keep the recording with your tests, and replay it predictably.

- **Versioned recordings** give stored interactions a format that can evolve without silently changing their meaning.
- **Redaction before persistence** helps prevent API keys, session cookies, and configured private fields from entering fixtures.
- **Explicit request matching** makes the comparison policy visible instead of hiding it in ad hoc test mocks.
- **Useful mismatch reports** show the parts of a request that differ from the saved interaction.
- **Machine-readable results** are planned alongside readable diagnostics for developer workflows and CI.

## How it works

1. **Capture** an HTTP exchange through a supported proxy or client integration.
2. **Redact** credentials and sensitive values before writing the recording.
3. **Review and version** the resulting cassette with the test fixtures.
4. **Replay** the exchange in a test without depending on the live service.
5. **Diagnose** mismatches when the application sends a different request.

The recording format is a core product boundary. It should not depend on the adapter used to capture traffic.

## Quick start

ReplayForge is in the design phase. The repository currently contains its product brief and architecture proposal; it does not yet include an executable package or a runnable test command.

To explore the project:

```bash
git clone https://github.com/denis991/ReplayForge.git
cd ReplayForge
```

| Command | What it does |
| --- | --- |
| `git clone` | Downloads the current documentation and project structure. |
| `cd ReplayForge` | Opens the repository locally. |

There is no `npm run`, build, or test command to document yet. Those commands will be added from the actual package scripts when the first executable slice is ready.

## Recording format and safety

HTTP fixtures can contain credentials, personal information, and private response data. Redaction must therefore be part of the recording write path, not a cleanup step that runs after a file has already been saved.

The implementation also needs clear rules for binary bodies, streaming responses, timing, retries, and nondeterministic headers. Unsupported cases must be visible in the result rather than silently recorded with misleading semantics.

## Develop

The planned components have separate responsibilities:

| Component | Responsibility |
| --- | --- |
| Capture adapter | Observe HTTP traffic through an explicit integration. |
| Recording codec | Validate and serialize versioned interaction records. |
| Redaction engine | Apply deterministic header and body-field rules before persistence. |
| Request matcher | Compare method, URL, selected headers, and body according to policy. |
| Replay engine | Return recorded responses and produce structured mismatch diagnostics. |
| CLI and reporters | Manage recording sets and present results. |

The repository starts with a small layout:

```text
ReplayForge/
├── README.md
├── LICENSE
├── docs/
│   ├── images/
│   │   ├── replayforge-mark.svg
│   │   └── replayforge-workflow.svg
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

Keep domain logic independent from the CLI, filesystem, and network adapter. Add implementation directories only when a real module needs them.

## Project boundaries

ReplayForge is an integration-testing tool. It is not a hosted API monitoring service, a load-testing platform, or a replacement for every unit-test mock. It should never capture secrets by default.

## Documentation

- [Product brief and MVP](docs/PRODUCT.md)
- [Project roadmap](docs/ROADMAP.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development guide](docs/DEVELOPMENT.md)
- [Documentation index](docs/README.md)

## Contributing

Focused issues and contributions are welcome. Include a reproducible example, the capture or replay conditions, and the checks you ran. Changes to the recording format, redaction behavior, or matching rules should explain their compatibility impact.

## License

ReplayForge is released under the [MIT License](LICENSE).
