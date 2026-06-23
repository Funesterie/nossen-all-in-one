# Application — OpenAI Codex Open Source Fund

## Project

**`@nossen/all-in-one` — NOSSEN / AlphaOnze package train by Funesterie**

## Short description

A modular public package train for agentic workflows, MCP-style tool contracts,
QFlush orchestration, browser/media control abstractions, worker supervision,
memory helpers, safety utilities, and developer automation.

## What it is

`@nossen/all-in-one` groups a family of small, inspectable modules instead of one
opaque framework. Each module exposes a clear, MCP-compatible contract and can be
read, tested, and replaced independently. The public surface is documentation,
contracts, JSON schemas, and safe mock handlers; the production runtime stays
private behind those contracts.

## Why it matters

Agentic runtimes usually entangle orchestration, tool calls, browser/media control,
memory, and safety into one unit that cannot be inspected or shared. This project
demonstrates a clean separation: **public contracts + mock handlers** anyone can
audit, and **private production handlers** that are token-protected. It makes
agent tooling legible and testable without leaking internals.

## How API credits would be used

- Model-assisted refactoring of the package train into smaller, cleaner modules.
- Test generation (contract tests, prompt-sanitizer tests, safety smoke tests).
- MCP contract validation against the JSON schemas.
- Documentation (per-package docs, tool references, examples).
- Mock handler examples for each MCP tool.
- Safety evaluation (redaction, bounds, dry-run, confirmation gates).
- Codex-compatible development tasks (driven via `a11-coder`).
- Prompt / audio workflow diagnostics (Vivy routing, fallback analysis).

## Open-source posture

- License: MIT.
- Public repo contains documentation, contracts, schemas, mock handlers, examples,
  and tests.
- Contributions can target contracts and mocks without any access to private infra.

## Privacy note

> Private production endpoints, credentials, voice/persona assets, and deployment
> infrastructure remain private and are not included in this public repo.

See [SAFETY.md](SAFETY.md) and [ARCHITECTURE.md](ARCHITECTURE.md) (Layer 5 is
excluded from the public repository).
