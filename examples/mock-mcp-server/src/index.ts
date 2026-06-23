#!/usr/bin/env node
/**
 * Mock MCP server for @nossen/all-in-one.
 *
 * Wires the two standard MCP operations to mock tools:
 *   - tools/list  -> TOOLS (contracts)
 *   - tools/call  -> handlers (safe dummy outputs, no real side effects)
 *
 * Speaks MCP over stdio. Run with `tsx src/index.ts` or build and `node dist/index.js`.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { TOOLS } from "./tools.js";
import { handlers } from "./handlers.js";

const server = new Server(
  { name: "nossen-mock-mcp-server", version: "0.1.0" },
  { capabilities: { tools: {} } },
);

// tools/list
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS,
}));

// tools/call
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const handler = handlers[name];

  if (!handler) {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            { ok: false, error: `Unknown tool: ${name}`, mock: true },
            null,
            2,
          ),
        },
      ],
      isError: true,
    };
  }

  const result = handler(args ?? {});
  return {
    content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
  };
});

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // Log to stderr so stdout stays a clean MCP channel.
  console.error(
    "[nossen-mock-mcp-server] running on stdio (mock mode — no real side effects)",
  );
}

main().catch((err) => {
  console.error("[nossen-mock-mcp-server] fatal:", err);
  process.exit(1);
});
