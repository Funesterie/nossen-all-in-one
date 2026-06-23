# @nossen/all-in-one — Modular Agent Runtime Package Train

> NOSSEN / AlphaOnze package train by **Funesterie**

`@nossen/all-in-one` is a public npm package train from the AlphaOnze / Funesterie
ecosystem.

It is **not a single opaque framework**. It is a coordinated set of small,
inspectable modules for agentic workflows, MCP-style tool contracts, orchestration,
browser/media control abstractions, worker supervision, memory helpers, safety
preflight utilities, and developer automation.

## Install

```bash
npm install @nossen/all-in-one
```

This repository is the public documentation, mock examples, schemas, and safety
surface for the package train.

---

## What it is

A *package train*: one meta-package (`@nossen/all-in-one`) that groups a family of
focused modules. Each module does one thing, exposes a clear contract, and can be
read, tested, and replaced on its own. You can install the whole train or pull a
single car.

## Why it exists

Agentic systems tend to collapse into one giant runtime where orchestration, tool
calls, browser control, media analysis, memory, and safety are tangled together.
That makes them hard to inspect, hard to test, and impossible to expose publicly
without leaking production internals.

`@nossen/all-in-one` splits that runtime into independent, inspectable units and
draws a hard line between **public contracts** and **private production handlers**.

## What problems it solves

- **Tool contracts without runtime lock-in** — define MCP-compatible `tools/list` /
  `tools/call` contracts that any compliant client can drive.
- **Safe-by-default simulation** — mock handlers let you exercise full workflows
  (browser control, media analysis, voice routing) with zero real side effects.
- **Inspectable orchestration** — QFlush-style job queue, worker supervision, and
  memory helpers as separate, readable modules.
- **A clean public/private boundary** — the parts safe to share are shared; real
  endpoints, credentials, and persona assets stay private.

## What it groups

| Area | Modules |
| --- | --- |
| Meta | `@nossen/all-in-one` |
| Orchestration | `@nossen/qflush`, `@nossen/qflush-runner`, `@nossen/rome` |
| MCP contracts | `@nossen/mcp-*` packages |
| Routing / pipeline | `@nossen/bat`, `@nossen/dragon`, `@nossen/beam` |
| Data / utilities | `@nossen/freeland`, `@nossen/morphing`, `@nossen/spyder`, `@nossen/zen` |
| Tooling | `a11-coder` |

Full table in [PACKAGES.md](PACKAGES.md).

## How it relates to the rest of the stack

- **QFlush** — the orchestration spine: job queue, worker supervision, leases.
- **MCP** — every capability is exposed as an MCP-style tool contract
  (`tools/list` / `tools/call`), so it is client-agnostic.
- **Browser / media control** — bounded, contract-first abstractions. The public
  repo ships *mock* handlers only.
- **Worker supervision** — start / stop / restart / status as plain contracts.
- **Memory helpers** — safe read/write helpers over a graph store, with redaction.
- **Developer tooling** — `a11-coder`, a coding assistant for VS Code-compatible
  editors (including Kiro), drives development against these contracts.

## Use cases

- Safe browser-control simulations (no real automation).
- Media / audio analysis workflows.
- Voice / music workflow diagnostics (provider routing, fallback reporting).
- MCP-compatible tool contracts for any compliant agent client.
- Agent runtime experiments.
- Codex-compatible development tasks.

## What is public

- Documentation and architecture overview.
- Public package descriptions.
- MCP-compatible tool contracts and JSON schemas.
- Safe mock handlers and example flows.
- Test specifications.
- Non-sensitive manifests and application materials.

## What stays private

- Real production endpoints and adapters.
- Credentials, tokens, API keys.
- Voice / persona assets.
- Deployment infrastructure.
- Private production handlers.

See [SAFETY.md](SAFETY.md) for the full safety model and
[ARCHITECTURE.md](ARCHITECTURE.md) for the layered design.

---

## Repository map

```txt
README.md            This file
ARCHITECTURE.md      Layered architecture (public layers 1–4, private layer 5)
PACKAGES.md          Package train table
SAFETY.md            Safety model and public/private boundary
MCP_MANIFEST.md      Intended MCP tools, grouped by category
ROADMAP.md           Phased roadmap + TODO
APPLICATION.md       Codex Open Source Fund application summary
LICENSE              MIT
.gitignore
.env.example

examples/
  mock-mcp-server/       Minimal MCP server, mock handlers only
  mock-browser-control/  Bounded browser-control example flow (dry-run)
  mock-vivy-workflow/    Prompt sanitizer + voice route manifests

schemas/
  mcp-tool.schema.json
  voice-route-manifest.schema.json
  browser-action.schema.json

tests/
  prompt-sanitizer.test.md
  mcp-contract.test.md
  browser-safety.test.md
```

## Status

Pre-release. Public surface is documentation, contracts, and mock examples. Real
runtime endpoints land in a private / controlled environment (see
[ROADMAP.md](ROADMAP.md)).

## License

[MIT](LICENSE) — © Funesterie.
