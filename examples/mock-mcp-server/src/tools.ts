/**
 * Tool definitions for the mock MCP server.
 *
 * These are pure contracts: a name, a description, and a JSON Schema for input.
 * They are returned verbatim by `tools/list`. The matching mock handlers live in
 * `handlers.ts` and produce safe dummy outputs only.
 */

export interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
    additionalProperties?: boolean;
  };
}

export const TOOLS: ToolDefinition[] = [
  {
    name: "qflush_sources_status",
    description:
      "List capturable sources (windows/screens) and their availability. Read-only. Mock returns a fixed list.",
    inputSchema: {
      type: "object",
      properties: {
        refresh: { type: "boolean", description: "Re-scan sources before returning." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "qflush_window_capture",
    description:
      "Capture the selected window. Mock performs NO real capture and returns image: null.",
    inputSchema: {
      type: "object",
      properties: {
        sourceId: { type: "string", description: "Source to capture." },
        dryRun: { type: "boolean", description: "Plan only; never executes in mock." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "qflush_mouse_click",
    description:
      "Propose a bounded mouse click. Coordinates must fall within bounds. Mock is always dry-run; no real input is generated.",
    inputSchema: {
      type: "object",
      properties: {
        x: { type: "number", description: "X coordinate." },
        y: { type: "number", description: "Y coordinate." },
        bounds: {
          type: "object",
          description: "Allowed bounds for the click.",
          properties: {
            w: { type: "number" },
            h: { type: "number" },
          },
          required: ["w", "h"],
        },
        dryRun: { type: "boolean", description: "Plan only; always true in mock." },
      },
      required: ["x", "y", "bounds"],
      additionalProperties: false,
    },
  },
  {
    name: "qflush_keyboard_macro",
    description:
      "Run a named, pre-declared keyboard macro. Mock echoes the resolved steps; no keystrokes are emitted.",
    inputSchema: {
      type: "object",
      properties: {
        macro: { type: "string", description: "Name of a whitelisted macro." },
        dryRun: { type: "boolean", description: "Plan only; always true in mock." },
      },
      required: ["macro"],
      additionalProperties: false,
    },
  },
  {
    name: "qflush_vivy_audio_analyze",
    description:
      "Analyze an audio prompt. Mock runs the prompt sanitizer on the provided text and reports what would be stripped before TTS.",
    inputSchema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "Lyric/prompt text to analyze." },
        audioRef: { type: "string", description: "Optional reference to an audio segment." },
      },
      additionalProperties: false,
    },
  },
];
