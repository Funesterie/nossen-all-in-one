# Packages

The `@nossen/all-in-one` package train. All packages below are **published, public
npm packages**. What stays private is the production layer they can wire to — real
endpoints, credentials, private handlers, voice/persona assets, and deployment
infrastructure (Layer 5 in [ARCHITECTURE.md](ARCHITECTURE.md)).

> Roles and purposes are **verified against published npm metadata** (npm registry,
> 2026-06-23). The versions column reflects the latest published version on that
> date.

| Package | Role | Public/Private | Main purpose | Notes (version) |
| --- | --- | --- | --- | --- |
| `@nossen/all-in-one` | Meta / train | Public | Installs every public NOSSEN module as one coordinated set | v0.1.6 |
| `@nossen/qflush` | Orchestrator (CLI) | Public | Portable command-line orchestrator for local modules, workflows, and supervised services | v2.0.4 |
| `@nossen/qflush-runner` | Runner | Public | Invokes QFlush in lightweight automation contexts | v2.0.2 |
| `@nossen/mcp-qflush-control` | MCP contract — control | Public | Bounded gamepad, keyboard and mouse command contracts for QFlush-compatible controller bridges | v0.1.2; contracts only, real control private |
| `@nossen/mcp-media-bridge` | MCP contract — media | Public | Request builders for window capture, source selection, vision/audio analysis, and combined media summaries | v0.1.2 |
| `@nossen/mcp-tool-manifest` | MCP manifest | Public | Grouped manifest for NOSSEN-compatible MCP tools and safe public profiles | v0.1.2 |
| `@nossen/mcp-public-endpoints` | MCP endpoint profiles | Public | Endpoint profile helpers for public read-only MCP clients (ChatGPT, Gemini, Claude, Grok) | v0.1.2; read-only |
| `@nossen/mcp-job-queue` | MCP job queue | Public | Safe declarative job-queue builders: enqueue, lease, heartbeat, complete, recover | v0.1.2 |
| `@nossen/mcp-memory-graph` | MCP memory/graph | Public | Secret-safe memory and graph request builders for Neo4j-style MCP profiles | v0.1.2; redaction by default |
| `@nossen/mcp-worker-supervisor` | MCP worker control | Public | Contracts for bounded worker status, start/stop/restart, task dispatch, task result polling | v0.1.2 |
| `@nossen/mcp-security-preflight` | MCP safety | Public | Secret redaction, token-presence summaries, and preflight-safe helpers for MCP clients | v0.1.2 |
| `@nossen/mcp-web-drafts` | MCP web drafts | Public | Append-only website draft contracts for MCP agents that must never deploy directly to production | v0.1.2 |
| `@nossen/mcp-agent-bus` | MCP agent bus | Public | Request builders for agent presence, inbox, discussions, and bounded handoffs | v0.1.2 |
| `@nossen/mcp-cloud-assets` | MCP cloud assets | Public | Read-only search/fetch contracts plus generated-asset bucket request builders for trusted MCP profiles | v0.1.2; bucket `put_*` are guarded writes |
| `@nossen/mcp-chopper-mixer` | MCP diagnostics / mixer | Public | Read-only planning contracts for runtime hooks, doctor/chopper diagnostics, and mixer routing | v0.1.2 |
| `@nossen/mcp-retro-session` | MCP retro session | Public | Retro session contracts for SNES/KI/RomStation state and bounded controller plans | v0.1.2 |
| `@nossen/mcp-toolkit` | MCP helpers | Public | Dependency-free helpers for JSON-RPC MCP calls, endpoint normalization, and tool-call payloads | v0.1.2 |
| `@nossen/rome` | Orchestration vocabulary | Public | Runtime orchestration and command vocabulary used by QFlush, A11, and local automation flows | v2.0.3 |
| `@nossen/dragon` | Control-plane daemon | Public | Dragon control-plane daemon for the Funesterie ecosystem | v2.0.2 |
| `@nossen/bat` | Request-control primitive | Public | Adaptive request-control: ears for sensing, wings for routing, fangs for guarded execution | v2.0.2; routing + guarded execution |
| `@nossen/beam` | Pipeline primitive | Public | Pipeline orchestration primitives for routing work through Funesterie and A11 systems | v2.0.1 |
| `@nossen/freeland` | Normalization layer | Public | Neutral normalization for values crossing Funesterie, A11, and runtime module boundaries | v2.0.2 |
| `@nossen/morphing` | Transport shapes | Public | Compact 4-byte value shapes and RGBA/cube helpers for low-friction transport | v2.1.0 |
| `@nossen/spyder` | Local assistant / scanner | Public | Lightweight local assistant and scanner primitives for NOSSEN/Funesterie developer tooling | v2.0.2 |
| `@nossen/zen` | Archive codec | Public | Zero-Exposed NEZ archive encoder/decoder for `.zen` corpus containers | v0.1.2 |
| `a11-coder` | Coding assistant | Public | NOSSEN coding assistant for VS Code-compatible editors, including Kiro | v1.0.1 |

## Conventions

- **Contracts over implementations.** The `mcp-*` packages define *what* a tool is
  and *how it is shaped*, not the private *how it runs*. Production handlers and
  endpoints stay private (Layer 5).
- **Mock first in this repo.** Every handler in `examples/` is a mock with no real
  side effects.
- **One responsibility per car.** Packages stay small and inspectable.
- **Routing & concurrency use the native primitives** (`bat`, `rome`, `dragon`,
  `beam`) rather than ad-hoc manual retry loops.

See [MCP_MANIFEST.md](MCP_MANIFEST.md) for the tool-level detail of the `mcp-*`
packages.
