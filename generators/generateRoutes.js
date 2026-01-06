/**
 * Generate route definitions from tables.
 * We intentionally keep this loosely typed for now.
 */
export function generateRoutes(tables) {
    const routes = [];
    for (const table of tables) {
        const base = `/api/${table.name}`;
        routes.push({ method: "GET", path: base }, { method: "GET", path: `${base}/:id` }, { method: "POST", path: base }, { method: "PUT", path: `${base}/:id` }, { method: "DELETE", path: `${base}/:id` });
    }
    return routes;
}
/**
 * Generate placeholder handlers for CRUD routes.
 * No params/body parsing yet — runtime is native http.
 */
export function generateRouteHandlers(routes) {
    return routes.map(route => ({
        method: route.method,
        path: route.path,
        handler: async (_req) => {
            return {
                message: "Generated CRUD route (handler not implemented yet)",
                method: route.method,
                path: route.path,
            };
        },
    }));
}
//# sourceMappingURL=generateRoutes.js.map