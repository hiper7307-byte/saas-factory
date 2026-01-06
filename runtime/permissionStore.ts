// runtime/permissionStore.ts

import type { RolePermissionIR } from "../ir/index.js";

// V1: static permissions (later → generated from blueprint)
let permissions: RolePermissionIR[] = [];

export function loadPermissions(
  perms: RolePermissionIR[]
) {
  permissions = perms;
}

export function getPermissions(): RolePermissionIR[] {
  return permissions;
}
