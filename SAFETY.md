# Safety Model

This repository is designed to be safe to publish. Its safety rests on one
principle and a set of concrete guarantees.

> **Core rule:** Public packages may define tool contracts and mock handlers.
> Real production handlers must remain private and token-protected.

---

## Guarantees in the public repo

- **No secrets in public packages.** No tokens, keys, passwords, or connection
  strings. Configuration is via environment variables documented in
  [`.env.example`](.env.example) with placeholder values only.
- **No real browser control in mock examples.** Browser/window/input tools return
  dummy results. Nothing in this repo drives a real browser or input device.
- **No private endpoints.** Only non-sensitive, public endpoint helpers are
  described. Real endpoints live in the private runtime.
- **No credentials.** None committed, none required to run the mocks.
- **No destructive actions.** Mock handlers never delete, overwrite, send, or
  publish anything.

## Safety mechanisms (designed into the contracts)

These are part of the contract surface so that, when a private handler is wired in
behind a public contract, the safety properties are already enforced:

- **Confirmation gates for sensitive operations.** Any tool flagged sensitive
  (input control, writes, sends) requires an explicit confirmation step before a
  real handler may act. Mocks short-circuit before that point.
- **Before/after traces for browser actions.** Every browser/input action emits a
  `before` snapshot and an `after` log entry, so any action is auditable.
- **Bounded coordinates.** Mouse/keyboard contracts require coordinates and ranges
  to fall inside declared bounds; out-of-bounds requests are rejected.
- **Dry-run support.** Sensitive tools accept `dryRun: true` and, in that mode,
  return the action they *would* take without performing it. Public mocks behave as
  if `dryRun` is always on.
- **Secret redaction.** Inputs and outputs pass through redaction before logging or
  return, so accidental secrets never surface in traces.
- **Fallback reason logging.** When a provider or route falls back, the manifest
  records `fallbackUsed` and a machine-readable `fallbackReason` (see the Vivy
  examples).
- **Separation between public contracts and private handlers.** The public contract
  and the private handler are different artifacts in different repositories. The
  contract can be read by anyone; the handler is token-protected.

## Traceability, not throttling

Observability is first-class: actions are traced and auditable. Safety here means
**no real side effects in public code** and a **hard public/private boundary** —
the mocks are inert by construction.

## Pre-publish checklist

Before anything in this tree is pushed or published:

- [ ] Secret scan run, clean.
- [ ] No `.env` files committed (only `.env.example`).
- [ ] No tokens, keys, or credentials anywhere in tracked files.
- [ ] No real / private URLs or endpoints.
- [ ] No voice / persona private assets.
- [ ] No real production handlers (mocks only).
- [ ] No proprietary internal deployment config.

See the boundary diagram in [ARCHITECTURE.md](ARCHITECTURE.md) (Layer 5 is excluded).
