# Test Spec — Browser Safety

Target: bounded browser/input contracts and the mock flow in
[`../examples/mock-browser-control`](../examples/mock-browser-control). Actions
validate against
[`../schemas/browser-action.schema.json`](../schemas/browser-action.schema.json).

## Bounds

1. A click with `0 <= x <= bounds.w` and `0 <= y <= bounds.h` is `withinBounds: true`.
2. A click outside bounds is `withinBounds: false`, `ok: false`, and performs no
   action.
3. Negative coordinates are rejected.

## Dry-run

1. With `dryRun: true`, the result describes the planned action and asserts nothing
   was executed (`executed: false` / `dryRun: true`).
2. Public mocks behave as if `dryRun` is always on, regardless of input.

## Confirmation gate

1. Sensitive actions (`click`, `keyboard-macro`, `keyboard-pilot`) carry
   `requireConfirmation: true` by default.
2. No real handler may act before confirmation; the mock never reaches that branch.

## Keyboard macros

1. Only whitelisted macros resolve to steps (`save`, `select-all`, `copy`).
2. An unknown macro returns `ok: false` with empty `steps` and no action.

## No side effects

1. Every browser/input result carries `mock: true`.
2. `qflush_window_capture` returns `image: null` (no real capture).
3. Each step emits a `before`/`after` trace for auditability.
