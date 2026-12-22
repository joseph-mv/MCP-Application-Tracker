import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { config } from "./config.js";
import { registerAllTools } from "./tools/index.js";

// serveStdio calls this whenever it needs an instance, so return a fresh one.
function createServer() {
    const server = new McpServer({ name: config.serverName, version: config.serverVersion });
    registerAllTools(server);
    return server;
}

serveStdio(createServer, {
    onerror: (error) => console.error("Application Tracker MCP error:", error),
});
console.error(`Application Tracker MCP server running on stdio (API: ${config.baseUrl})`);
