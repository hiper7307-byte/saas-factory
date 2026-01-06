// runtime/index.ts
import { startServer, setRouteHandlers } from "./server.js";
import { loadPermissions } from "./permissionStore.js";
/**
 * V1 BOOTSTRAP
 * ------------
 * - Auth is enforced in server.ts
 * - Permissions are loaded here
 * - Routes are attached later (DAY 20)
 */
// TEMP permissions (until compiler wires them)
loadPermissions([
    {
        role: "admin",
        table: "*",
        actions: ["read", "create", "update", "delete"],
    },
]);
// No routes yet — server + auth only
setRouteHandlers([]);
// Start HTTP server
startServer(3000);
//# sourceMappingURL=index.js.map