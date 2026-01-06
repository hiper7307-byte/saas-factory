export type ApplicationIR = {
    id: string;
    version: number;
    tables: TableIR[];
    workflows?: WorkflowIR[];
    permissions?: RolePermissionIR[];
};
export type TableIR = {
    name: string;
    columns: ColumnIR[];
};
export type ColumnType = "string" | "number" | "boolean" | "integer";
export type ColumnIR = {
    name: string;
    type: ColumnType;
    required: boolean;
    unique: boolean;
};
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
export type PermissionAction = "read" | "create" | "update" | "delete";
export type RolePermissionIR = {
    role: string;
    table: string;
    actions: PermissionAction[];
};
//# sourceMappingURL=index.d.ts.map