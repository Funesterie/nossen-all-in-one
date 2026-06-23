# Test Spec — MCP Contract

Target: the mock MCP server in
[`../examples/mock-mcp-server`](../examples/mock-mcp-server).

## `tools/list`

1. Returns a `tools` array.
2. Every entry validates against
   [`../schemas/mcp-tool.schema.json`](../schemas/mcp-tool.schema.json):
   has `name`, `description`, and an object `inputSchema`.
3. Tool names are unique and `snake_case`.
4. The advertised set includes at least: `qflush_sources_status`,
   `qflush_window_capture`, `qflush_mouse_click`, `qflush_keyboard_macro`,
   `qflush_vivy_audio_analyze`.

## `tools/call`

1. Calling a known tool returns `content[0].type === "text"` whose JSON parses to
   an object with `ok` and `mock: true`.
2. Calling an **unknown** tool returns `isError: true` and `ok: false` — and
   performs no side effect.
3. Arguments are validated against the tool's `inputSchema`; missing required
   fields are rejected (e.g. `qflush_mouse_click` without `x`/`y`/`bounds`).

## Determinism & safety

1. Repeated identical calls return equivalent results (mocks are pure).
2. No call produces a real side effect; every result carries `mock: true`.
3. stdout carries only MCP protocol traffic; logs go to stderr.
