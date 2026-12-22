# Application Tracker MCP Server

An [MCP](https://modelcontextprotocol.io) server (stdio transport) that lets an AI client manage a job-application tracker through its REST API: companies, job posts, roles, application stages and applications.

Built with `@modelcontextprotocol/server` and `zod`.

## Prerequisites

- Node.js 20+
- A running Application Tracker REST API (default `http://localhost:3000`)

## Setup

```bash
npm install
npm run build        # compiles to build/index.js
cp .env.example .env # optional, see Configuration
```

## Configuration

| Variable                 | Default                 | Description                          |
| ------------------------ | ----------------------- | ------------------------------------ |
| `APP_TRACKER_BASE_URL`   | `http://localhost:3000` | Base URL of the tracker API          |
| `APP_TRACKER_TIMEOUT_MS` | `15000`                 | Per-request timeout in milliseconds  |

The server reads `process.env` only and does not load `.env` itself. Pass values through your MCP client's `env` setting (below), or run with `node --env-file=.env build/index.js`.

## Running with an MCP client

The server speaks MCP over stdio, so the client launches it. Use the **absolute path** to `build/index.js`.

### Claude Code

```bash
claude mcp add application-tracker \
  --env APP_TRACKER_BASE_URL=http://localhost:3000 \
  -- node C:/path/to/MCP-App-Tracker/build/index.js
```

Then run `/mcp` inside Claude Code to confirm it is connected.

### Claude Desktop

Add to `claude_desktop_config.json` (Settings → Developer → Edit Config), then restart the app:

```json
{
  "mcpServers": {
    "application-tracker": {
      "command": "node",
      "args": ["C:/path/to/MCP-App-Tracker/build/index.js"],
      "env": {
        "APP_TRACKER_BASE_URL": "http://localhost:3000"
      }
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)

```json
{
  "servers": {
    "application-tracker": {
      "type": "stdio",
      "command": "node",
      "args": ["${workspaceFolder}/build/index.js"],
      "env": { "APP_TRACKER_BASE_URL": "http://localhost:3000" }
    }
  }
}
```

### Inspecting manually

```bash
npx @modelcontextprotocol/inspector@latest node build/index.js
```

## Authentication

Call the `login` tool first. The server captures the API's `session` cookie from the response and sends it on every later authenticated call. The session lives in memory only, so it is lost when the server restarts. `logout` clears it.

## Tools

| Tool                         | Description                                   |
| ---------------------------- | --------------------------------------------- |
| `login`                      | Log in; stores the session for later calls    |
| `logout`                     | Log out                                       |
| `search_companies`           | Search companies by name                      |
| `create_company`             | Create a company                              |
| `search_job_posts`           | Search job posts by text and/or company       |
| `create_job_post`            | Create a job post                             |
| `get_job_post`               | Get a job post by id                          |
| `update_job_post`            | Update fields of a job post                   |
| `delete_job_post`            | Delete a job post                             |
| `search_roles`               | Search roles                                  |
| `create_role`                | Create a role                                 |
| `search_application_stages`  | Search application stages                     |
| `create_application_stage`   | Create an application stage                   |
| `search_applications`        | Search applications by job post and/or stage  |
| `create_application`         | Create an application for a job post          |

## Project layout

```
src/
  index.ts        # stdio entry point
  config.ts       # env-based configuration
  api/            # HTTP client, endpoint table, session cookie handling
  schemas/        # zod input schemas per resource
  formatters/     # API response -> tool output text
  tools/          # registers one MCP tool per endpoint
```

Tools are data-driven: add an entry to `src/api/endpoints.ts` and it is registered automatically.

## Logging

Logs go to stderr only; stdout is reserved for the MCP protocol.
