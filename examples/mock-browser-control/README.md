# Mock Browser Control

A documented, **dry-run** browser-control flow. It demonstrates the bounded,
contract-first control loop end to end **without any real browser automation**.

The flow in [`example-flow.json`](example-flow.json):

1. **list sources** — `qflush_sources_status`
2. **select source** — `qflush_sources_select`
3. **capture window** — `qflush_window_capture` (returns `image: null`)
4. **analyze screen** — `qflush_media_analyze` (mock analysis)
5. **propose bounded click** — `qflush_mouse_click` with `bounds`, checked
6. **dry-run click** — same call with `dryRun: true`; nothing is executed
7. **return after-action log** — `before` / `after` trace entries

## Safety properties shown

- **Bounded coordinates** — the click is validated against declared `bounds`.
- **Dry-run** — `dryRun: true` means the action is planned, never performed.
- **Before/after traces** — every step records an auditable log entry.
- **No real automation** — all steps are mock; no browser or input device is touched.

See [`schemas/browser-action.schema.json`](../../schemas/browser-action.schema.json)
for the action shape and [SAFETY.md](../../SAFETY.md) for the model.
