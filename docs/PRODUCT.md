# Product brief

## Summary

ReplayForge is a developer toolkit for capturing HTTP interactions and replaying them as deterministic scenarios. It is intended to make integration tests reproducible without depending on live third-party services.

## Problem

Integration tests often depend on unstable external APIs, changing fixtures, network availability, and hard-to-reproduce failures. Hand-written mocks can drift away from real service behavior.

## Intended users

- Backend and platform engineers
- Teams maintaining API integrations
- Developers debugging flaky integration tests

## MVP scope

The first usable release should deliver the following coherent workflow:

- A local HTTP recording proxy or client adapter
- Versioned request/response recordings (cassettes)
- Configurable redaction for credentials and sensitive headers/body fields
- Deterministic replay with request matching
- Readable mismatch reports when a replay differs

## Explicit non-goals

- A hosted API monitoring service
- A general-purpose load-testing platform
- A replacement for unit-test mocks
- Capturing secrets or sensitive payloads by default

## Product principles

1. **Useful before impressive:** prioritize a complete, reliable workflow over a large feature list.
2. **Evidence-backed output:** show what was inspected and why a finding was produced.
3. **Safe defaults:** avoid destructive actions, unnecessary data collection, and surprising network behavior.
4. **Clear limitations:** distinguish verified results, heuristics, and items requiring human review.
5. **Reproducible behavior:** make the same inputs produce comparable outputs where practical.

## MVP acceptance criteria

- A new contributor can install and run the project using documented commands.
- The core workflow is demonstrated by at least one realistic example.
- Inputs are validated and errors are actionable.
- Output formats and compatibility limitations are documented.
- Automated checks cover new core behavior and critical edge cases.
- README claims match functionality that exists in the default branch.

## Release boundary

The MVP is not complete merely because the CLI or interface starts. It must complete the primary user workflow, report failures clearly, and include reproducible validation.

## Open decisions

- Confirm the first supported runtime and minimum version.
- Select libraries only after comparing maintenance, license, security, and capability.
- Define the first supported input/output contract.
- Establish compatibility guarantees before publishing a stable release.
