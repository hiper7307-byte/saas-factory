/**
 * IR INVARIANTS
 *
 * These rules must always hold for a valid Intermediate Representation.
 * They are not enforced here, but must be enforced by the compiler.
 *
 * - All table names are unique.
 * - All column names are unique within a table.
 * - All tables include an implicit tenant_id column.
 * - All permissions reference existing roles and tables.
 * - All screens reference existing tables and columns.
 * - Editable columns must also be visible columns.
 * - Workflow states are non-empty and ordered.
 * - Workflow transitions reference valid states and roles.
 * - The IR contains no user-facing abstractions.
 * - The IR is fully deterministic and reproducible.
 */
export type ApplicationIR = {
    id: string;
    version: number;
    tenantModel: "shared-schema";
};
export type TableIR = {
    name: string;
    columns: ColumnIR[];
    primaryKey: "id";
    tenantKey: "tenant_id";
};
export type ColumnIR = {
    name: string;
    type: "string" | "integer" | "boolean" | "date" | "datetime";
    required: boolean;
    unique: boolean;
};
export type RoleIR = {
    name: string;
};
export type PermissionIR = {
    role: string;
    table: string;
    actions: Array<"create" | "read" | "update" | "delete">;
};
export type ScreenIR = {
    name: string;
    type: "list" | "detail" | "form";
    table: string;
    visibleColumns: string[];
    editableColumns: string[];
};
export type WorkflowIR = {
    name: string;
    table: string;
    states: string[];
    transitions: TransitionIR[];
};
export type TransitionIR = {
    fromState: string;
    toState: string;
    allowedRoles: string[];
};
//# sourceMappingURL=irTypes.d.ts.map