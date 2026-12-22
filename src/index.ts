import "dotenv/config";
import { McpServer, createMcpHandler } from "@modelcontextprotocol/server";
import { createMcpExpressApp } from "@modelcontextprotocol/express";
import { toNodeHandler } from "@modelcontextprotocol/node";
import { config } from "./config.js";
import { registerAllTools } from "./tools/index.js";

// The handler calls this per request, so return a fresh one.
function createServer() {
    const server = new McpServer({ name: config.serverName, version: config.serverVersion });
    registerAllTools(server);
    return server;
}

const handler = createMcpHandler(createServer);
const app = createMcpExpressApp();
const node = toNodeHandler(handler);
app.all("/mcp", (req, res) => void node(req, res, req.body));
app.listen(5436, () =>
    console.error(`Application Tracker MCP server running on http://127.0.0.1:5436/mcp (API: ${config.baseUrl})`),
);
