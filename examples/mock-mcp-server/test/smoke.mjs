/**
 * Smoke test for the mock MCP server.
 *
 * Runs against the BUILT output in ../dist (run `npm run build` first, or use
 * `npm test` which builds then runs this).
 *
 * Verifies:
 *   - tools/list advertises the required tools with a valid shape
 *   - tools/call (handlers) return safe, mock-only results
 *   - bounds / dry-run / whitelist / sanitizer behaviour
 *
 * No real side effects are exercised.
 */

import { TOOLS } from "../dist/tools.js";
import { handlers, sanitizePrompt } from "../dist/handlers.js";

let passed = 0;
let failed = 0;

function check(name, cond) {
  if (cond) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.error(`  FAIL  ${name}`);
  }
}

const REQUIRED = [
  "qflush_sources_status",
  "qflush_window_capture",
  "qflush_mouse_click",
  "qflush_keyboard_macro",
  "qflush_vivy_audio_analyze",
];

console.log("tools/list");
const names = TOOLS.map((t) => t.name);
for (const r of REQUIRED) {
  check(`advertises ${r}`, names.includes(r));
}
check(
  "every tool has name/description/object inputSchema",
  TOOLS.every(
    (t) =>
      typeof t.name === "string" &&
      typeof t.description === "string" &&
      t.inputSchema &&
      t.inputSchema.type === "object",
  ),
);
check("tool names are unique", new Set(names).size === names.length);

console.log("tools/call — mock-only invariant");
for (const r of REQUIRED) {
  const out = handlers[r]({});
  check(`${r} returns mock:true`, out && out.mock === true);
}

console.log("tools/call — behaviour");

const sources = handlers.qflush_sources_status({});
check("sources_status returns a sources array", Array.isArray(sources.sources));

const cap = handlers.qflush_window_capture({ sourceId: "win-0001" });
check("window_capture returns image:null (no real capture)", cap.image === null);

const inb = handlers.qflush_mouse_click({ x: 10, y: 10, bounds: { w: 100, h: 100 } });
check("mouse_click within bounds -> ok && withinBounds && dryRun", inb.ok === true && inb.withinBounds === true && inb.dryRun === true);

const oob = handlers.qflush_mouse_click({ x: 999, y: 999, bounds: { w: 100, h: 100 } });
check("mouse_click out of bounds -> ok:false, no action", oob.ok === false && oob.withinBounds === false);

const macroOk = handlers.qflush_keyboard_macro({ macro: "save" });
check("keyboard_macro whitelisted -> steps resolved, dryRun", macroOk.ok === true && macroOk.steps.length > 0 && macroOk.dryRun === true);

const macroBad = handlers.qflush_keyboard_macro({ macro: "rm-rf" });
check("keyboard_macro unknown -> rejected, no steps", macroBad.ok === false && macroBad.steps.length === 0);

const vivy = handlers.qflush_vivy_audio_analyze({
  prompt: "**Genre:** Pop/Rock\n**Instrumentale:** Piano, guitar\n[Intro]\n(piano, ocean ambience)\nLyrics here",
});
check("vivy sanitizer strips metadata/markers down to lyrics", vivy.sanitized === "Lyrics here");
check("vivy sanitizer reports stripped issues", Array.isArray(vivy.issues) && vivy.issues.length === 4);
check("vivy result is mock", vivy.mock === true);

const san = sanitizePrompt("- **First** line\nSecond line");
check("sanitizer strips bullets and bold", san.sanitized === "First line\nSecond line");

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
