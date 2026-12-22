# Project roadmap — ReplayForge

**Repository:** [denis991/ReplayForge](https://github.com/denis991/ReplayForge)  
**Current stage:** Documentation-first design. No executable recorder or replay engine is committed.

## Product goal

Make HTTP integration tests reproducible by recording real interactions, removing sensitive data before persistence, and replaying the recorded responses without contacting the original service.

## Roadmap

### P0 — Decide and document the runtime baseline

- Select the runtime, package manager, TypeScript settings, module format, test runner, and formatting/linting checks in the shared toolchain decision.
- Record exceptions only when this project has a concrete technical need.
- Avoid adding a package manifest or dependencies before that decision.

**Exit criteria:** the toolchain and supported runtime are explicit and a clean clone can install the chosen dependencies.

### P1 — Implement a versioned recording format

- Define a stable interaction model for method, URL, selected headers, body representation, response status/headers/body, and optional timing metadata.
- Version the serialized format and validate it on read and write.
- Define how binary bodies, streaming responses, retries, and nondeterministic headers are represented.
- Preserve deterministic serialization and useful errors for unsupported data.

**Exit criteria:** fixtures round-trip through the codec; invalid or unsupported records fail with structured diagnostics.

### P1 — Add safe redaction

- Redact authorization headers, cookies, and configured sensitive fields before a recording reaches disk.
- Provide explicit allow/deny rules for headers and JSON body fields.
- Never store secrets by default and do not claim arbitrary binary payloads are safely redacted.
- Make redaction visible in reports and document irreversible transformations.

**Exit criteria:** tests prove secret values do not appear in persisted recordings; default policy is safe and documented.

### P1 — Deliver deterministic replay

- Match requests using a documented policy for method, URL, headers, and body.
- Return the recorded response for an exact or policy-approved match.
- Produce field-level mismatch diagnostics for changed requests.
- Keep codec and matcher independent from the capture integration.

**Exit criteria:** a fixture-driven test can load a recording, replay a matching request, and produce a useful diagnostic for a mismatch.

### P2 — Capture integration and CLI

- Select the first capture adapter after the replay core is stable.
- Add a focused CLI or library API for record/replay workflows.
- Define filesystem layout, cassette naming, update/re-record policy, and CI integration.
- Add integration tests for the supported adapter boundary.

**Exit criteria:** a complete local capture → redact → persist → replay workflow is reproducible and documented.

## Non-goals

- No hosted API monitoring service.
- No general-purpose load-testing platform.
- No capture of secrets or sensitive payloads by default.
- No replacement for every unit-test mock.

## Next execution milestone

Implement the versioned format, safe redaction defaults, and a minimal deterministic replay vertical slice before adding a capture proxy or broad integrations.
