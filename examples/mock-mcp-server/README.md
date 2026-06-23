# Mock MCP Server

A minimal [Model Context Protocol](https://modelcontextprotocol.io) server for the
`@nossen/all-in-one` package train. It exposes the two standard operations:

- **`tools/list`** — advertises the mock tools.
- **`tools/call`** — invokes a tool by name and returns a **safe dummy result**.

Every handler is a mock. **Nothing here controls a real browser, real input
devices, real media, or real storage.** This server exists to let MCP clients
exercise the contracts end-to-end with zero side effects.

## Tools exposed

| Tool | Category | Behaviour |
| --- | --- | --- |
| `qflush_sources_status` | browser/control | Returns a fixed list of fake sources |
| `qflush_window_capture` | browser/control | Returns `image: null`, no capture |
| `qflush_mouse_click` | browser/control | Bounds-checked, dry-run, no real click |
| `qflush_keyboard_macro` | browser/control | Echoes the macro steps, no keystrokes |
| `qflush_vivy_audio_analyze` | media/audio | Runs the prompt sanitizer on text input |

## Run it

```bash
npm install
npm run dev      # tsx src/index.ts  (no build step)
# or
npm run build && npm start
```

The server speaks MCP over **stdio**. Point any MCP-compatible client at the
command `node dist/index.js` (or `tsx src/index.ts` in dev).

## Example response

A `tools/call` for `qflush_window_capture` returns:

```json
{
  "ok": true,
  "tool": "qflush_window_capture",
  "mock": true,
  "image": null,
  "message": "Mock capture returned. No real browser access is performed."
}
```

## Files

- [`src/index.ts`](src/index.ts) — server wiring (`tools/list` + `tools/call`).
- [`src/tools.ts`](src/tools.ts) — tool definitions (name, description, input schema).
- [`src/handlers.ts`](src/handlers.ts) — mock handlers (safe dummy outputs).
