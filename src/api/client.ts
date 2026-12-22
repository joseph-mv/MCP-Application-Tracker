import type { CallToolResult } from "@modelcontextprotocol/server";
import { config } from "../config.js";
import { formatError, text } from "../formatters/index.js";
import { session } from "./session.js";
import type { ApiEnvelope, Endpoint } from "./types.js";

/**
 * The single function for every Application Tracker API call:
 * build request -> fetch -> parse envelope -> format result for MCP.
 */
export async function callApi(endpoint: Endpoint, input: Record<string, unknown>): Promise<CallToolResult> {
  // 1. Build URL: fill :params, rest goes to query (GET/DELETE) or JSON body.
  const rest = { ...input };
  const path = endpoint.path.replace(/:(\w+)/g, (_, k: string) => {
    const v = rest[k];
    delete rest[k];
    return encodeURIComponent(String(v));
  });
  const url = new URL(config.baseUrl + path);
  const hasBody = endpoint.method === "POST" || endpoint.method === "PATCH";
  if (!hasBody) {
    for (const [k, v] of Object.entries(rest)) if (v !== undefined && v !== "") url.searchParams.set(k, String(v));
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (hasBody) headers["Content-Type"] = "application/json";
  const token = session.get();
  if (endpoint.auth && token) headers.Cookie = `session=${token}`;

  // 2. Fetch
  let res: Response;
  try {
    res = await fetch(url, {
      method: endpoint.method,
      headers,
      body: hasBody ? JSON.stringify(rest) : undefined,
      signal: AbortSignal.timeout(config.timeoutMs),
    });
  } catch (e) {
    return text(`Network error calling ${endpoint.method} ${url.pathname}: ${(e as Error).message}`, true);
  }

  // 3. Parse envelope
  let body: ApiEnvelope;
  try {
    body = (await res.json()) as ApiEnvelope;
  } catch {
    return text(`Unexpected non-JSON response (HTTP ${res.status}) from ${url.pathname}`, true);
  }

  // 4. Format
  if (!body.success) {
    if (body.error.code === "UNAUTHORIZED" && !token) body.error.message += " Call the login tool first.";
    return text(formatError(body.error.code, body.error.message, body.error.fields), true);
  }
  if (endpoint.session === "store") session.captureFrom(res);
  if (endpoint.session === "clear") session.clear();
  return text(endpoint.format(body.data));
}
