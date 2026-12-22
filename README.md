# Application Tracker MCP Server

An [MCP](https://modelcontextprotocol.io) server (Streamable HTTP transport, served with Express) that lets an AI client manage a job-application tracker through its REST API: companies, job posts, roles, application stages and applications.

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

The server loads `.env` with `dotenv` at startup. It is read from the directory you run `node` in, so run from the project root. Real environment variables take precedence over `.env`.

The MCP server itself listens on port `5436` (set in `src/index.ts`), so keep the tracker API on a different port.

## Running

```bash
npm run build
node build/index.js
```

The server speaks MCP over Streamable HTTP (Express) at `http://127.0.0.1:5436/mcp`. Start it first, then point your client at that URL. Rebuild after every source change, because `node` runs `build/`, not `src/`.

### Claude Code

```bash
claude mcp add --transport http application-tracker http://127.0.0.1:5436/mcp
```

Then run `/mcp` inside Claude Code to confirm it is connected.

### Claude Desktop

Add to `claude_desktop_config.json` (Settings → Developer → Edit Config), then restart the app. Use the `mcp-remote` bridge for HTTP servers:

```json
{
  "mcpServers": {
    "application-tracker": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "http://127.0.0.1:5436/mcp"]
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)

```json
{
  "servers": {
    "application-tracker": {
      "type": "http",
      "url": "http://127.0.0.1:5436/mcp"
    }
  }
}
```

### Inspecting manually

With the server running, in a second terminal:

```bash
npx @modelcontextprotocol/inspector@latest
```

In the Inspector set **Transport Type** to `Streamable HTTP` and **URL** to `http://127.0.0.1:5436/mcp`, then **Connect**. If your version has no transport dropdown, pass it on the command line (see `--help` for exact flag names):

```bash
npx @modelcontextprotocol/inspector@latest --transport http --server-url http://127.0.0.1:5436/mcp
```

## Troubleshooting

- `Network error calling ...: fetch failed`: the tracker API at `APP_TRACKER_BASE_URL` is not running or not reachable. If `localhost` fails, try `http://127.0.0.1:<port>`.
- Changes to `src/` have no effect: run `npm run build` again.
- Auth errors on tool calls: call `login` first.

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
  index.ts        # Express + Streamable HTTP entry point (port 5436)
  config.ts       # env-based configuration
  api/            # HTTP client, endpoint table, session cookie handling
  schemas/        # zod input schemas per resource
  formatters/     # API response -> tool output text
  tools/          # registers one MCP tool per endpoint
```

Tools are data-driven: add an entry to `src/api/endpoints.ts` and it is registered automatically.

## Logging

Logs are written to stderr.
