import type { CallToolResult } from "@modelcontextprotocol/server";

export const text = (t: string, isError = false): CallToolResult => ({
  content: [{ type: "text", text: t }],
  ...(isError ? { isError: true } : {}),
});

const show = (v: unknown): string =>
  v === null || v === undefined || v === "" ? "—" : typeof v === "object" ? JSON.stringify(v) : String(v);

const label = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

/** One record -> "Key: value" lines. */
export function formatRecord(rec: Record<string, unknown>): string {
  return Object.entries(rec)
    .map(([k, v]) => `${label(k)}: ${show(v)}`)
    .join("\n");
}

/** `{ key: record | record[] | scalar }` -> readable text. */
export function formatData(data: unknown, title?: string): string {
  if (data === null || typeof data !== "object") return show(data);
  const parts: string[] = [];
  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    if (Array.isArray(value)) {
      const name = title ?? label(key);
      if (!value.length) parts.push(`No ${name.toLowerCase()} found.`);
      else
        parts.push(
          `${value.length} ${name.toLowerCase()}:\n\n` +
            value.map((r) => formatRecord(r as Record<string, unknown>)).join("\n---\n"),
        );
    } else if (value && typeof value === "object") {
      parts.push(formatRecord(value as Record<string, unknown>));
    } else parts.push(`${label(key)}: ${show(value)}`);
  }
  return parts.join("\n\n");
}

export function formatError(code: string, message: string, fields?: Record<string, string[] | undefined>): string {
  const lines = [`Error [${code}]: ${message}`];
  for (const [f, msgs] of Object.entries(fields ?? {})) if (msgs?.length) lines.push(`  - ${f}: ${msgs.join("; ")}`);
  return lines.join("\n");
}
