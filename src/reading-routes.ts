/**
 * The way each unreadable page is to be read, from `config/reading-routes.json`. It never turns a
 * page into a pass: it tells whoever reads the report what to do, and when that advice is too old.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import { ROOT } from "./paths.ts";
import { compileSchema } from "./schema.ts";
import type { ReadingRoute, ReadingRoutes } from "./types/reading-routes.ts";

export const ROUTES_PATH = path.join(ROOT, "config/reading-routes.json");

export function loadReadingRoutes(file = ROUTES_PATH): ReadingRoute[] {
  const schema = compileSchema<ReadingRoutes>("schema/reading-routes.schema.json");
  const data: unknown = JSON.parse(readFileSync(file, "utf8"));
  if (!schema.accepts(data))
    throw new Error(`${path.relative(ROOT, file)} is not a list of reading routes: ${schema.errors(data).join("; ")}`);
  return data.routes;
}

/** The route for an address: the longest matching path of its host. */
export function routeFor(url: string, routes: readonly ReadingRoute[]): ReadingRoute | undefined {
  const { host, pathname } = new URL(url);
  return routes
    .filter((route) => route.host === host && pathname.startsWith(route.path ?? "/"))
    .toSorted((a, b) => (b.path ?? "/").length - (a.path ?? "/").length)[0];
}

/** One line per unread address, saying how to read it. */
export function describeUnread(url: string, routes: readonly ReadingRoute[], today: string): string {
  const route = routeFor(url, routes);
  if (!route) return `${url} (no route recorded)`;
  return `${url} (${route.method}${route.expiresOn < today ? ", advice expired: look again" : ""})`;
}
