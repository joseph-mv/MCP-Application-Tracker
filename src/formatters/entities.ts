import { formatData } from "./index.js";

/** Per-resource formatters; each takes the envelope's `data`. */
export const fmt = {
  user: (d: unknown) => `Signed in/registered user:\n${formatData(d)}`,
  loggedOut: () => "Logged out.",
  deleted: (d: { deleted?: boolean }) => (d?.deleted ? "Deleted successfully." : formatData(d)),
  created: (what: string) => (d: unknown) => `${what} created:\n${formatData(d)}`,
  list: (what: string) => (d: unknown) => formatData(d, what),
  one: (d: unknown) => formatData(d),
};
