# Architecture

`@nossen/all-in-one` is organized in five layers. **Layers 1–4 are public.
Layer 5 is private and is not part of this repository.**

The guiding rule: a layer may define *contracts* and *mock handlers* publicly, but
anything that touches real endpoints, credentials, or persona assets lives in
Layer 5 and stays private.

```txt
Layer 1 — Public package train
  @nossen/all-in-one
  @nossen/qflush
  @nossen/mcp-*
  @nossen/rome
  @nossen/dragon
  @nossen/bat
  @nossen/beam
  @nossen/freeland
  @nossen/morphing
  @nossen/spyder
  @nossen/zen
  a11-coder

Layer 2 — MCP contracts
  tools/list
  tools/call
  schemas
  safe request builders

Layer 3 — Runtime orchestration
  QFlush
  worker supervision
  job queue
  memory helpers
  media bridge

Layer 4 — Safe agent workflows
  window capture
  bounded mouse/keyboard contracts
  prompt/audio analysis
  logs
  fallback manifests

Layer 5 — Private production adapters   (NOT in this repo)
  real endpoints
  credentials
  private handlers
  voice/persona assets
  deployment infrastructure
```

---

## Layer 1 — Public package train

The installable surface. `@nossen/all-in-one` is the meta-package that pins and
re-exports the family. Each car of the train is a small module with a single
responsibility (see [PACKAGES.md](PACKAGES.md)). You can depend on the whole train
or any single package.

## Layer 2 — MCP contracts

Every capability is described as an MCP-style tool. Two operations matter:

- **`tools/list`** — advertise available tools, each with a name, description, and
  JSON Schema input.
- **`tools/call`** — invoke a tool by name with validated arguments.

This layer is pure contract: schemas (in [`schemas/`](schemas/)) and *safe request
builders* that construct well-formed, validated calls. No side effects.

## Layer 3 — Runtime orchestration

The execution spine, exposed through contracts:

- **QFlush** — the orchestrator.
- **Job queue** — `job_enqueue` / `job_lease` / `job_complete` / `job_fail`.
- **Worker supervision** — `worker_start` / `worker_stop` / `worker_restart` / `worker_status`.
- **Memory helpers** — safe graph read/write with redaction.
- **Media bridge** — a contract surface for media/audio analysis.

In the public repo this layer is documented and contract-defined; live wiring runs
against Layer 5 privately.

## Layer 4 — Safe agent workflows

Composed workflows built on the contracts above:

- **Window capture** — capture intent as a contract (mock returns no image).
- **Bounded mouse/keyboard contracts** — coordinates and macros are *bounded* and
  *dry-runnable*; nothing drives a real input device in public examples.
- **Prompt / audio analysis** — e.g. the Vivy prompt sanitizer and audio diagnostics.
- **Logs** — before/after traces for any sensitive action.
- **Fallback manifests** — provider routing and fallback-reason reporting.

## Layer 5 — Private production adapters (excluded)

This layer is intentionally **absent** from the public repository. It holds the
real endpoints, credentials, private handlers, voice/persona assets, and deployment
infrastructure. The public contracts in Layers 2–4 are designed so that a private
handler can be dropped in behind them without changing the public surface.

> **Boundary statement:** Public packages may define tool contracts and mock
> handlers. Real production handlers must remain private and token-protected.

See [SAFETY.md](SAFETY.md).
