# Roadmap

## Phase 1 — Public foundation (this repo)

- Public documentation (README, architecture, packages, safety).
- Package manifest and tool catalog.
- Mock MCP server (`tools/list` + `tools/call`, mock handlers only).
- Safety docs and public/private boundary.
- Examples (browser-control flow, Vivy workflow, prompt sanitizer).
- Test specifications.

## Phase 2 — Controlled runtime

- Real QFlush MCP endpoint in a **private / controlled** environment.
- Improved `tools/list` and `tools/call` JSON schemas (per-tool validation).
- Browser capture bridge (behind confirmation gates + bounds).
- Bounded control loop (dry-run by default, before/after traces).
- Voice route manifest in production routing.
- Fallback diagnostics (provider routing + machine-readable reasons).

## Phase 3 — Hardening & demonstration

- CI tests (contract + safety smoke tests).
- Package health checks.
- `qflush doctor` diagnostic command.
- Public demo videos.
- Integration examples (third-party MCP clients).

---

## TODO

```txt
- Fix qflush CLI shebang/wrapper so npx qflush --help works reliably.
- Add full JSON schema for each MCP tool.
- Add real /mcp endpoint in QFlush.
- Add provider/fallback manifest for Vivy audio generation.
- Add prompt sanitizer tests.
- Add dry-run mode for browser actions.
- Add secret scanning before publishing.
- Add CI smoke tests.
```
