// runtime/permissions.ts
import { getAuthContext } from "./auth.js";
import { getPermissions } from "./permissionStore.js";
export function assertPermission(table, action) {
    const { role } = getAuthContext();
    const permissions = getPermissions();
    const allowed = permissions.some((perm) => {
        if (perm.role !== role)
            return false;
        if (perm.table !== "*" && perm.table !== table)
            return false;
        return perm.actions.includes(action);
    });
    if (!allowed) {
        throw new Error(`Permission denied: role=${role} table=${table} action=${action}`);
    }
}
//# sourceMappingURL=permissions.js.map