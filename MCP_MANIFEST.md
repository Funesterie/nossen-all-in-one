# MCP Manifest

Public MCP tool catalog for the `@nossen/all-in-one` train.

> **Verified against published npm packages on 2026-06-23.** Every tool name below
> was read from the exported `tools` array of its published `@nossen/mcp-*`
> package. Names are real; tools not found in any published package are listed
> separately under [Planned / private / not yet public](#planned--private--not-yet-public).

## How these packages work

The published `@nossen/mcp-*` packages are **tool-name registries + request
builders**, not full server implementations. Each exports:

- a `tools` array of **tool names** (strings),
- helpers: `createToolsList()`, `createToolCall(name, args)`, `assertKnownTool()`,
  `parseMcpResponse()`, `normalizeEndpoint()`, `redactSecretLikeText()`, `describe()`.

The two standard MCP operations are built with those helpers:

- **`tools/list`** — `createToolsList()` builds the JSON-RPC request.
- **`tools/call`** — `createToolCall(name, args)` builds the JSON-RPC request.

**Per-tool input/output JSON Schemas are enforced by the private runtime and are
NOT shipped in the public packages.** The one-line glosses below are derived from
the tool names; treat exact input/output semantics as *to verify* against the
runtime. Tools flagged *(to verify)* have names whose meaning is not self-evident.

## Legend

- **[mock ✓]** — implemented as a safe mock in [`examples/mock-mcp-server`](examples/mock-mcp-server).
- **[write ⚠]** — name implies a state change; guarded / confirmation-gated in the
  runtime, **not** mock-implemented here.
- *(to verify)* — semantics not confirmable from the name alone.

---

## Browser / input control — `@nossen/mcp-qflush-control` (9)

Bounded gamepad, keyboard and mouse command contracts for QFlush-compatible
controller bridges.

- `qflush_gamepad_status` — gamepad bridge status *(to verify)*
- `qflush_gamepad_play` — play a bounded gamepad input sequence *(to verify)* **[write ⚠]**
- `qflush_gamepad_pilot` — supervised gamepad pilot loop *(to verify)* **[write ⚠]**
- `qflush_keyboard_play` — play a bounded keyboard sequence **[write ⚠]**
- `qflush_keyboard_macro` — run a whitelisted keyboard macro **[mock ✓]**
- `qflush_keyboard_pilot` — supervised keyboard pilot loop **[write ⚠]**
- `qflush_mouse_click` — bounded mouse click **[mock ✓]**
- `romstation_mouse` — RomStation-scoped mouse control *(to verify)* **[write ⚠]**
- `romstation_keyboard` — RomStation-scoped keyboard control *(to verify)* **[write ⚠]**

## Media / capture / audio — `@nossen/mcp-media-bridge` (8)

Request builders for window capture, source selection, vision/audio analysis and
combined media summaries.

- `qflush_sources_status` — list capturable sources **[mock ✓]**
- `qflush_sources_select` — select the active source
- `qflush_window_capture` — capture the selected window **[mock ✓]**
- `qflush_janus_status` — Janus media component status
- `qflush_janus_analyze` — analyze a media stream/segment via Janus
- `qflush_vivy_audio_status` — Vivy audio pipeline status
- `qflush_vivy_audio_analyze` — analyze an audio prompt/segment **[mock ✓]**
- `qflush_media_analyze` — generic media analysis entry point

## Runtime job queue — `@nossen/mcp-job-queue` (9)

Safe declarative job-queue builders for MCP workers.

- `job_queue_schema` — queue schema descriptor
- `job_enqueue` — enqueue a job **[write ⚠]**
- `job_worker_heartbeat` — worker heartbeat **[write ⚠]**
- `job_lease` — lease the next job **[write ⚠]**
- `job_start` — mark a job started **[write ⚠]**
- `job_heartbeat` — job progress heartbeat **[write ⚠]**
- `job_complete` — mark a job complete **[write ⚠]**
- `job_fail` — mark a job failed **[write ⚠]**
- `job_recover_expired` — recover expired leases **[write ⚠]**

## Memory / graph — `@nossen/mcp-memory-graph` (15)

Secret-safe memory and graph request builders for Neo4j-style MCP profiles.

- `memory_governance_schema`, `memory_semantic_schema` — schema descriptors
- `memory_write_safe` — guarded, redacted memory write **[write ⚠]**
- `neo4j_status`, `neo4j_temporal_status`, `neo4j_temporal_schema` — status / schema
- `neo4j_temporal_emit_event` — emit a temporal event (traceability) **[write ⚠]**
- `neo4j_temporal_emit_decision` — emit a temporal decision **[write ⚠]**
- `neo4j_temporal_reliability` — temporal reliability metrics *(to verify)*
- `neo4j_read_query` — read-only Cypher
- `neo4j_write_query` — guarded write Cypher **[write ⚠]**
- `graph_write_safe` — guarded graph write **[write ⚠]**
- `public_neo4j_status`, `public_neo4j_read_query`, `public_neo4j_projection_guard` — public projection read / guard

## Worker & task supervision — `@nossen/mcp-worker-supervisor` (10)

Contracts for bounded worker status, start/stop/restart, task dispatch and result
polling.

- `codex_remote_status` — remote Codex status
- `codex_task_create` — create a Codex task **[write ⚠]**
- `codex_task_status`, `codex_task_result` — Codex task status / result
- `a11_worker_status` — worker status
- `a11_worker_start`, `a11_worker_stop`, `a11_worker_restart` — worker lifecycle **[write ⚠]**
- `a11_task_dispatch` — dispatch a task **[write ⚠]**
- `a11_agent_jobs_status` — agent jobs status

## Security preflight — `@nossen/mcp-security-preflight` (5)

Secret redaction, token-presence summaries and preflight-safe helpers.

- `explain_env` — summarize environment with redaction *(to verify)*
- `a11_shared_mcp_status` — shared MCP status
- `a11_mcp_dimension_status` — MCP dimension status *(to verify)*
- `a11_route_map` — route map *(to verify)*
- `a11_identity_route` — identity route *(to verify)*

## Public endpoint helpers — `@nossen/mcp-public-endpoints` (11)

Endpoint profile helpers for public read-only MCP clients (ChatGPT, Gemini,
Claude, Grok).

- `search`, `fetch` — public read-only search / fetch
- `external_agent_onboarding` — onboarding info for external agents
- `a11_status`, `kaen44_status`, `ki_state` — public status
- `public_neo4j_status`, `public_neo4j_read_query`, `public_neo4j_projection_guard` — public graph read / guard
- `generated_bucket_status`, `generated_bucket_public_url` — public bucket status / URL

## Cloud assets — `@nossen/mcp-cloud-assets` (15)

Read-only search/fetch contracts plus generated-asset bucket request builders for
trusted MCP profiles.

- `search`, `fetch` — read-only
- `search_project`, `shared_context_index`, `cloud_roots_index`, `search_cloud_roots`, `read_cloud_doc`, `read_shared_doc` — cloud document index / read
- `generated_bucket_status`, `generated_bucket_public_url`, `generated_bucket_list`, `generated_bucket_head`, `generated_bucket_read_text` — bucket read ops
- `generated_bucket_put_text`, `generated_bucket_put_base64` — bucket write ops **[write ⚠]**

## Agent bus — `@nossen/mcp-agent-bus` (11)

Request builders for agent presence, inbox, discussions and bounded handoffs.

- `agent_presence`, `agent_heartbeat` — presence / heartbeat
- `agent_role_route` — route by role
- `agent_inbox_check` — check inbox
- `agent_call_friend` — bounded handoff to another agent **[write ⚠]**
- `agent_jobs` — agent jobs
- `discussion_list`, `discussion_read` — read discussion threads
- `discussion_open`, `discussion_post`, `discussion_set_status` — create / post / update threads **[write ⚠]**

## Diagnostics / mixer — `@nossen/mcp-chopper-mixer` (12)

Read-only planning contracts for runtime hooks, doctor/chopper diagnostics and
mixer routing.

- `a11_runtime_hooks_status`, `doctor_status`, `chopper_doctor_status`, `a11_chopper_doctor` — diagnostics
- `piccolo_repair_plan`, `a11_chopper_plan`, `a11_chopper_recipes` — planning *(to verify)*
- `a11_chopper_status`, `a11_chopper_rumble` — *(to verify)*
- `a11_funesterie_mixer_status`, `a11_funesterie_mixer_route` — mixer status / routing
- `logic_reduce` — *(to verify)*

## Retro session — `@nossen/mcp-retro-session` (11)

Retro session contracts for SNES/KI/RomStation state and bounded controller plans.

- `retro_snes_index`, `retro_snes_training_brief`, `retro_snes_session_plan` — SNES session planning
- `ki_play`, `ki_state` — KI play / state *(to verify)*
- `romstation_state` — RomStation state
- `romstation_mouse`, `romstation_keyboard` — RomStation-scoped control **[write ⚠]**
- `br_play`, `br_state`, `br_pilot` — *(to verify)*

## Toolkit / meta — `@nossen/mcp-toolkit` (3)

Small dependency-free helpers for JSON-RPC MCP calls.

- `tools/list` — build a JSON-RPC `tools/list` request
- `tools/call` — build a JSON-RPC `tools/call` request
- `ping` — connectivity check

## Aggregate — `@nossen/mcp-tool-manifest`

Grouped manifest of the full public catalog: **101 unique tool names** across the
train (the union of the lists above). Some tools — `search`, `fetch`,
`generated_bucket_status`, `generated_bucket_public_url`, `public_neo4j_*`,
`romstation_mouse`, `romstation_keyboard` — appear in more than one package.

---

## Mock-implemented in this repo (5)

The mock server in [`examples/mock-mcp-server`](examples/mock-mcp-server) implements
a safe subset. All return `mock: true` and perform no real side effects.

| Tool | Mock behaviour |
| --- | --- |
| `qflush_sources_status` | Returns a fixed fake source list |
| `qflush_window_capture` | Returns `image: null` — no real capture |
| `qflush_mouse_click` | Bounds-checked, always dry-run, no real input |
| `qflush_keyboard_macro` | Resolves whitelisted macros only, no keystrokes |
| `qflush_vivy_audio_analyze` | Runs the prompt sanitizer on provided text |

See [`tests/mcp-contract.test.md`](tests/mcp-contract.test.md) and
[`tests/browser-safety.test.md`](tests/browser-safety.test.md).

## Safety notes

- **Write-capable tools** (flagged **[write ⚠]**) — job-queue mutations, memory /
  graph writes, temporal event emission, worker lifecycle, controller play/pilot,
  bucket `put_*`, and discussion writes — change state in the runtime. They are
  guarded / confirmation-gated privately and are **not** mock-implemented here.
- **Public read-only profiles** (`@nossen/mcp-public-endpoints`,
  `@nossen/mcp-cloud-assets` read ops) are designed for untrusted public MCP
  clients; they expose only non-sensitive, public data.
- **Redaction** — every package ships `redactSecretLikeText()` and the security
  preflight tools; secrets are stripped before logging or return.
- The public packages carry **no endpoints, credentials, or schemas** for the real
  handlers; those live in the private runtime (Layer 5 in
  [ARCHITECTURE.md](ARCHITECTURE.md)).

## Planned / private / not yet public

These were referenced in earlier drafts of this document but are **not** present in
any published package as named:

- `qflush_status` — no such public tool. QFlush/runtime status is surfaced via each
  package's `describe()` and the various `*_status` tools above (e.g.
  `a11_shared_mcp_status`, `doctor_status`).
- `worker_status`, `worker_start`, `worker_stop`, `worker_restart` — superseded by
  the real published names `a11_worker_status` / `a11_worker_start` /
  `a11_worker_stop` / `a11_worker_restart` in `@nossen/mcp-worker-supervisor`.

---

## Schemas

- Tool definition shape (for the mock server): [`schemas/mcp-tool.schema.json`](schemas/mcp-tool.schema.json)
- Voice route manifest: [`schemas/voice-route-manifest.schema.json`](schemas/voice-route-manifest.schema.json)
- Browser action: [`schemas/browser-action.schema.json`](schemas/browser-action.schema.json)
