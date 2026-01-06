// ir/permissionsIR.ts

export type PermissionAction =
  | "read"
  | "create"
  | "update"
  | "delete";

export type RolePermissionIR = {
  role: string;
  table: string; // "*" allowed
  actions: PermissionAction[];
};
