# Submission — OpenAI Codex Open Source Fund

Copy-ready answers for the application form. Keep this file in sync with
[APPLICATION.md](APPLICATION.md).

---

## Project name

`@nossen/all-in-one — NOSSEN / AlphaOnze package train by Funesterie`

## Short description

A modular public package train for agentic workflows, MCP-style tool contracts,
QFlush orchestration, browser/media control abstractions, worker supervision,
memory helpers, safety utilities, and developer automation. Public surface is
documentation, contracts, JSON schemas, and safe mock handlers; production runtime
stays private behind those contracts.

## GitHub repository

`https://github.com/Funesterie/nossen-all-in-one`

> Placeholder — repository not yet created. The public file tree is prepared
> locally and will be pushed after manual approval (see
> [PUBLISH_CHECKLIST.md](PUBLISH_CHECKLIST.md)).

## npm

The package train is published publicly on npm under the `@nossen/*` scope
(meta-package: `@nossen/all-in-one`), plus `a11-coder`. See
[PACKAGES.md](PACKAGES.md) for the full list with current versions.

## How API credits would be used

- Model-assisted refactoring of the package train into smaller, cleaner modules.
- Test generation (contract tests, prompt-sanitizer tests, safety smoke tests).
- MCP contract validation against the JSON schemas.
- Documentation (per-package docs, tool references, examples).
- Mock handler examples for each MCP tool.
- Safety evaluation (redaction, bounds, dry-run, confirmation gates).
- Codex-driven development tasks across the repo.
- Prompt / audio workflow diagnostics (Vivy routing, fallback analysis).

## Privacy / public–private boundary

> Private production endpoints, credentials, voice/persona assets, and deployment
> infrastructure remain private and are **not** included in this public repo.

Public: documentation, package contracts, JSON schemas, mock handlers, examples,
tests. Private (Layer 5 in [ARCHITECTURE.md](ARCHITECTURE.md)): real endpoints,
credentials/tokens, private production handlers, voice/persona assets, deployment
infrastructure. The public contracts are designed so a private handler can sit
behind them without changing the public surface. See [SAFETY.md](SAFETY.md).

## Maintainer

Sole maintainer: **Funesterie** (independent developer). The project is solo-built
and self-funded; requested API credits would directly fund the validation,
documentation, and test work above that a single maintainer cannot otherwise scale.

## License

MIT — see [LICENSE](LICENSE).
