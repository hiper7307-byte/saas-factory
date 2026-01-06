export type PermissionAction = "read" | "create" | "update" | "delete";
export type RolePermissionIR = {
    role: string;
    table: string;
    actions: PermissionAction[];
};
//# sourceMappingURL=permissionsIR.d.ts.map