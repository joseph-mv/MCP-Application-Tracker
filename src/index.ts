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
const port = Number(process.env.PORT ?? 5436);
// host "0.0.0.0" turns off the localhost-only Host header check, which otherwise
// rejects requests to your public domain (e.g. *.onrender.com) with HTTP 403.
const app = createMcpExpressApp({ host: "0.0.0.0" });
const node = toNodeHandler(handler);
app.all("/mcp", (req, res) => void node(req, res, req.body));
app.listen(port, "0.0.0.0", () =>
    console.error(`Application Tracker MCP server running on port ${port} at /mcp (API: ${config.baseUrl})`),
);
