# Publish Checklist

Run through this before creating the public repo or pushing anything. Nothing here
publishes automatically — every push/init step is gated on manual approval.

## Quality / build

- [ ] **Secret scan** run over the whole tree, clean (keys, tokens, JWT, private
      keys, `password=`/`secret=`/`api_key=`).
- [ ] **npm build** for the mock server succeeds:
      `cd examples/mock-mcp-server && npm install && npm run build`.
- [ ] **Smoke test** passes: `npm test` (in `examples/mock-mcp-server`).
- [ ] **All URLs reviewed** — only placeholders / public docs / GitHub namespace;
      no private or internal hosts.
- [ ] **Package descriptions reviewed** — `PACKAGES.md` matches published npm
      metadata.

## Privacy / boundary

- [ ] Confirm **no private endpoints**.
- [ ] Confirm **no tokens / credentials** committed.
- [ ] Confirm **no voice / persona assets**.
- [ ] Confirm **no real production handlers** (mocks only in `examples/`).
- [ ] Confirm **no proprietary deployment / infra config**.
- [ ] Confirm **no `.env`** committed (only `.env.example`).

## Repository (manual approval required)

- [ ] **`git init`** — only after manual approval.
- [ ] Create public repo **`Funesterie/nossen-all-in-one`** — not `alphaonze`, not
      `.codex`, not the private monorepo.
- [ ] **Push** — only after manual approval.

## After publish

- [ ] Verify the rendered README and links on GitHub.
- [ ] Optionally record a short demo video (see [ROADMAP.md](ROADMAP.md) Phase 3).
- [ ] Paste form answers from [SUBMISSION.md](SUBMISSION.md).
