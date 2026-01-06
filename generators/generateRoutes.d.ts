import type { RouteHandler } from "../runtime/server.js";
/**
 * Generate route definitions from tables.
 * We intentionally keep this loosely typed for now.
 */
export declare function generateRoutes(tables: any[]): {
    method: string;
    path: string;
}[];
/**
 * Generate placeholder handlers for CRUD routes.
 * No params/body parsing yet — runtime is native http.
 */
export declare function generateRouteHandlers(routes: {
    method: string;
    path: string;
}[]): RouteHandler[];
//# sourceMappingURL=generateRoutes.d.ts.map