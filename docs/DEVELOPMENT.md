# Development guide

## Current state

This repository is documentation-first. No application entry point, dependency manifest, or runnable development command has been added yet. Do not assume that `npm run dev`, tests, or builds are available until their scripts are committed and verified.

## Planned toolchain

TypeScript and Node.js are the proposed baseline. The exact Node.js version, package manager, module format, scripts, and dependencies will be selected in the first implementation task and recorded here.

## Planned repository conventions

- Keep implementation code under `src/`.
- Keep product, architecture, and contributor documentation under `docs/`.
- Add tests alongside the test strategy selected for the first implementation; avoid duplicating coverage.
- Keep configuration files at the root only when required by the toolchain.
- Prefer small modules with explicit responsibilities and stable interfaces.
- Do not add dependencies without a concrete requirement.

## Commands

The commands below are intentionally not listed yet: there is no package manifest or executable code to run. The first implementation change must add the actual scripts and replace this section with commands copied from the verified package configuration.

## Engineering workflow

1. Read the product brief and architecture proposal before changing scope.
2. Inspect the existing implementation and current branch state before editing.
3. Preserve correct existing behavior; make the smallest change that solves the task.
4. Add or update tests for genuinely new behavior and regressions in the existing test suite.
5. Run focused checks first; do not repeat unusually long checks without a clear reason.
6. Review the final diff for unrelated changes, secrets, generated files, and inaccurate documentation.
7. Update documentation when behavior, configuration, or supported formats change.

## Definition of done

A change is complete when its acceptance criteria are met, relevant checks pass, limitations are documented, and the repository documentation accurately reflects the resulting code.
