import type { z } from "zod";

export type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
}

export interface ApiFailure {
  success: false;
  error: { code: string; message: string; fields?: Record<string, string[] | undefined> };
}

export type ApiEnvelope<T = unknown> = ApiSuccess<T> | ApiFailure;

/** Declarative description of one Application Tracker API. */
export interface Endpoint<S extends z.ZodObject = z.ZodObject> {
  /** MCP tool name */
  name: string;
  description: string;
  method: HttpMethod;
  /** Path with optional :params, e.g. /api/job-posts/:id */
  path: string;
  /** Zod input schema (also becomes the MCP tool input schema) */
  schema: S;
  /** false for signup/login (no session cookie needed) */
  auth: boolean;
  /** Turns the envelope's `data` into readable text */
  format: (data: any) => string;
  /** Session cookie handling */
  session?: "store" | "clear";
}
