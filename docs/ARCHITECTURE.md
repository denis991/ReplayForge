# Architecture proposal

## Status

This is an initial architecture proposal, not a description of implemented modules. The design may change after a small technical spike, provided the product boundaries and safety requirements remain intact.

## Proposed baseline

- Language: TypeScript.
- Runtime: Node.js for the initial developer-tool implementation.
- Interfaces: begin with a focused CLI or library API; add a web interface only if it materially improves the core workflow.
- Validation: type checking, focused unit tests for new pure logic, and integration tests for external boundaries.
- Distribution: choose package and release conventions after the first working vertical slice.

## Component boundaries

- Capture adapter: observes outbound HTTP traffic through an explicit integration
- Recording codec: validates and serializes versioned interaction records
- Redaction engine: applies deterministic header and body-field rules
- Matcher: compares method, URL, selected headers, and body according to policy
- Replay engine: returns recorded responses and emits structured mismatch diagnostics
- CLI: manages recording sets and runs replay scenarios

## Dependency direction

Keep domain logic independent of command-line parsing, filesystem access, network clients, and presentation. Adapters should translate external formats into explicit internal models. Report generation should consume normalized results rather than re-running probes or parsing inputs.

## Cross-cutting requirements

- Validate all untrusted input at system boundaries.
- Use bounded timeouts and resource limits for external or untrusted data.
- Avoid logging secrets, credentials, or unnecessary personal data.
- Make errors typed or otherwise machine-distinguishable.
- Keep output deterministic where possible and include timestamps/context where results are time-dependent.
- Document unsupported cases instead of silently guessing.

## Known technical risks

- Unredacted recordings can expose credentials or personal data; safe defaults and visible warnings are mandatory.
- Matching rules that are too strict create brittle tests; rules that are too loose can hide regressions.
- Streaming, binary bodies, timing, retries, and nondeterministic headers need explicit documented semantics.

## Architecture decision process

Record significant decisions in this directory as short Architecture Decision Records (ADRs) when a decision affects public interfaces, supported formats, security boundaries, or compatibility. Each ADR should include context, decision, alternatives, and consequences.
