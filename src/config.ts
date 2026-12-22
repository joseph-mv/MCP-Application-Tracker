export const config = {
  baseUrl: (process.env.APP_TRACKER_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  timeoutMs: Number(process.env.APP_TRACKER_TIMEOUT_MS ?? 15000),
  serverName: "application-tracker",
  serverVersion: "1.0.0",
};
