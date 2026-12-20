# ReplayForge

> Record once. Replay deterministically.

ReplayForge is a developer toolkit for capturing HTTP interactions and replaying them as deterministic scenarios. It is intended to make integration tests reproducible without depending on live third-party services.

[Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Development guide](docs/DEVELOPMENT.md)

## Project status

**Early development — documentation and project boundaries are being established.**

The capabilities described here define the intended direction and initial MVP. They are not claims that those features are already implemented. Implementation status will be updated as working functionality is delivered and verified.

## Why this project exists

Integration tests often depend on unstable external APIs, changing fixtures, network availability, and hard-to-reproduce failures. Hand-written mocks can drift away from real service behavior.

## Planned capabilities

- A local HTTP recording proxy or client adapter
- Versioned request/response recordings (cassettes)
- Configurable redaction for credentials and sensitive headers/body fields
- Deterministic replay with request matching
- Readable mismatch reports when a replay differs

## Design principles

- Evidence over assumptions: findings must include the observations that support them.
- Explicit behavior: defaults, limitations, and failure modes must be documented.
- Safe by default: protect user data and constrain operations that can affect external systems.
- Reproducibility: make outputs deterministic where the domain allows it.
- Small, testable modules: keep core logic independent from interfaces and integrations.

## Repository layout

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
    └── (implementation)
```

The repository starts documentation-first. Source modules, package scripts, and runnable commands will be added with the first implementation milestone rather than documented as if they already exist.

## Getting started

There is no runnable application yet. The initial implementation plan and the development setup decision are tracked in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). Once the first executable slice is committed, this section will contain verified installation, configuration, and run commands.

## Documentation

- [Documentation index](docs/README.md)
- [Product brief and MVP](docs/PRODUCT.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development workflow](docs/DEVELOPMENT.md)

## Contributing

Issues and focused contributions are welcome. Before opening a pull request, please read the project documentation and describe the problem, proposed change, and validation performed. Contribution conventions will be expanded when the implementation and CI baseline are in place.

## License

This project is licensed under the [MIT License](LICENSE).
