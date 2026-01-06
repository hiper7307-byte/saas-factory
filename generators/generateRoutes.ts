import type { IncomingMessage } from "http";
import type { RouteHandler } from "../runtime/server.js";

/**
 * Generate route definitions from tables.
 * We intentionally keep this loosely typed for now.
 */
export function generateRoutes(tables: any[]) {
  const routes: { method: string; path: string }[] = [];

  for (const table of tables) {
    const base = `/api/${table.name}`;

    routes.push(
      { method: "GET", path: base },
      { method: "GET", path: `${base}/:id` },
      { method: "POST", path: base },
      { method: "PUT", path: `${base}/:id` },
      { method: "DELETE", path: `${base}/:id` }
    );
  }

  return routes;
}

/**
 * Generate placeholder handlers for CRUD routes.
 * No params/body parsing yet — runtime is native http.
 */
export function generateRouteHandlers(
  routes: { method: string; path: string }[]
): RouteHandler[] {
  return routes.map(route => ({
    method: route.method,
    path: route.path,
    handler: async (_req: IncomingMessage) => {
      return {
        message: "Generated CRUD route (handler not implemented yet)",
        method: route.method,
        path: route.path,
      };
    },
  }));
}
