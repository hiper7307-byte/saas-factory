// compiler/blueprintToPermissionsIR.ts

import type {
  RolePermissionIR,
} from "../ir/index.js";

export function blueprintToPermissionsIR(
  blueprint: any
): RolePermissionIR[] {
  if (!Array.isArray(blueprint.permissions)) {
    return [];
  }

  return blueprint.permissions.map((p: any) => ({
    role: String(p.role),
    table: String(p.table),
    actions: p.actions as RolePermissionIR["actions"],
  }));
}
