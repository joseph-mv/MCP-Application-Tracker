import type { McpServer } from "@modelcontextprotocol/server";
import { callApi } from "../api/client.js";
import { endpoints } from "../api/endpoints.js";

/** Registers one MCP tool per endpoint; no per-tool handler code. */
export function registerAllTools(server: McpServer) {
  for (const ep of endpoints) {
    server.registerTool(
      ep.name,
      { description: ep.description, inputSchema: ep.schema },
      async (input: Record<string, unknown>) => callApi(ep, input),
    );
  }
}
