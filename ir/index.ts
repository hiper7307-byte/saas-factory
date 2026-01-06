// ir/index.ts

// =======================================================
// APPLICATION
// =======================================================

export type ApplicationIR = {
  id: string;
  version: number;

  tables: TableIR[];
  workflows?: WorkflowIR[];
  permissions?: RolePermissionIR[];
};

// =======================================================
// TABLES
// =======================================================

export type TableIR = {
  name: string;
  columns: ColumnIR[];
};

export type ColumnType =
  | "string"
  | "number"
  | "boolean"
  | "integer";

export type ColumnIR = {
  name: string;
  type: ColumnType;

  // schema constraints
  required: boolean;
  unique: boolean;
};

// =======================================================
// WORKFLOWS
// =======================================================

export type WorkflowIR = {
  table: string;
  states: WorkflowStateIR[];
  transitions: WorkflowTransitionIR[];
};

export type WorkflowStateIR = {
  name: string;
  terminal?: boolean;
};

export type WorkflowTransitionIR = {
  from: string;
  to: string;
  action: "update";
  allowedRoles: string[];
};

// =======================================================
// AUTH / TENANTS
// =======================================================

export type TenantIR = {
  id: string;
  name: string;
};

export type UserIR = {
  id: string;
  tenantId: string;
  email: string;
  role: string;
};

// =======================================================
// PERMISSIONS
// =======================================================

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
