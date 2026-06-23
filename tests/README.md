# Tests

Test **specifications** for the public surface. These describe what must hold for
the contracts and mock handlers. They are written as readable specs so they can be
turned into executable tests (Phase 3 in [ROADMAP.md](../ROADMAP.md)).

| Spec | Covers |
| --- | --- |
| [`prompt-sanitizer.test.md`](prompt-sanitizer.test.md) | Lyric metadata/cue stripping before TTS |
| [`mcp-contract.test.md`](mcp-contract.test.md) | `tools/list` + `tools/call` contract conformance |
| [`browser-safety.test.md`](browser-safety.test.md) | Bounds, dry-run, confirmation, no real side effects |

## Principles

- A failing safety assertion is a release blocker.
- Mock handlers must never produce real side effects; tests assert `mock: true`.
- Contracts must validate against the JSON schemas in [`../schemas/`](../schemas/).
