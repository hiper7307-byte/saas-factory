// runtime/permissionStore.ts
// V1: static permissions (later → generated from blueprint)
let permissions = [];
export function loadPermissions(perms) {
    permissions = perms;
}
export function getPermissions() {
    return permissions;
}
//# sourceMappingURL=permissionStore.js.map