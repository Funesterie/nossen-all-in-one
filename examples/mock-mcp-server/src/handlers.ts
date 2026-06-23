/**
 * Mock handlers for the MCP server.
 *
 * SAFETY: none of these functions perform real side effects. No browser is
 * controlled, no input device is driven, no media is fetched, no storage is
 * written. Every handler returns a safe dummy object with `mock: true`.
 */

type Args = Record<string, unknown>;
type MockResult = Record<string, unknown>;
export type Handler = (args: Args) => MockResult;

/** Strip lyric metadata / cues that must never be sent to TTS. */
export function sanitizePrompt(input: string): { sanitized: string; issues: string[] } {
  const issues: string[] = [];
  const lines = input.split(/\r?\n/);
  const kept: string[] = [];

  for (const raw of lines) {
    let line = raw;

    // Drop metadata lines: **Genre:** / Instrumentale: / Production: etc.
    if (/^\s*\**\s*(genre|instrumentale|instrumental|production|style)\s*\**\s*:/i.test(line)) {
      issues.push(`metadata-line-stripped: ${line.trim()}`);
      continue;
    }

    // Drop section markers like [Intro], [Chorus].
    if (/^\s*\[[^\]]*\]\s*$/.test(line)) {
      issues.push(`section-marker-stripped: ${line.trim()}`);
      continue;
    }

    // Drop parenthetical instrumental/ambience cues on their own line.
    if (/^\s*\([^)]*\)\s*$/.test(line)) {
      issues.push(`instrumental-cue-stripped: ${line.trim()}`);
      continue;
    }

    // Strip markdown bullets and bold markers from kept lyric lines.
    const before = line;
    line = line.replace(/^\s*[-*+]\s+/, "").replace(/\*\*/g, "");
    if (line !== before) {
      issues.push(`markdown-stripped: ${before.trim()}`);
    }

    if (line.trim().length > 0) kept.push(line.trim());
  }

  return { sanitized: kept.join("\n"), issues };
}

export const handlers: Record<string, Handler> = {
  qflush_sources_status: () => ({
    ok: true,
    tool: "qflush_sources_status",
    mock: true,
    sources: [
      { id: "win-0001", title: "Mock Window A", available: true },
      { id: "win-0002", title: "Mock Window B", available: false },
    ],
    message: "Mock source list. No real enumeration performed.",
  }),

  qflush_window_capture: () => ({
    ok: true,
    tool: "qflush_window_capture",
    mock: true,
    image: null,
    message: "Mock capture returned. No real browser access is performed.",
  }),

  qflush_mouse_click: (args) => {
    const x = Number(args.x ?? 0);
    const y = Number(args.y ?? 0);
    const bounds = (args.bounds as { w?: number; h?: number }) ?? { w: 0, h: 0 };
    const w = Number(bounds.w ?? 0);
    const h = Number(bounds.h ?? 0);
    const withinBounds = x >= 0 && y >= 0 && x <= w && y <= h;
    return {
      ok: withinBounds,
      tool: "qflush_mouse_click",
      mock: true,
      action: "click",
      x,
      y,
      bounds: { w, h },
      withinBounds,
      dryRun: true,
      message: withinBounds
        ? "Mock click planned (dry-run). No real input generated."
        : "Rejected: coordinates out of bounds. No action taken.",
    };
  },

  qflush_keyboard_macro: (args) => {
    const macro = String(args.macro ?? "");
    const known: Record<string, string[]> = {
      "save": ["ctrl", "s"],
      "select-all": ["ctrl", "a"],
      "copy": ["ctrl", "c"],
    };
    const steps = known[macro] ?? [];
    return {
      ok: steps.length > 0,
      tool: "qflush_keyboard_macro",
      mock: true,
      macro,
      steps,
      dryRun: true,
      message:
        steps.length > 0
          ? "Mock macro resolved (dry-run). No keystrokes emitted."
          : "Rejected: macro not in whitelist. No action taken.",
    };
  },

  qflush_vivy_audio_analyze: (args) => {
    const prompt = typeof args.prompt === "string" ? args.prompt : "";
    const { sanitized, issues } = sanitizePrompt(prompt);
    return {
      ok: true,
      tool: "qflush_vivy_audio_analyze",
      mock: true,
      sanitized,
      issues,
      message: "Mock analysis. Sanitizer ran on provided text only; no audio processed.",
    };
  },
};
