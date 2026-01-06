// compiler/blueprintToPermissionsIR.ts
export function blueprintToPermissionsIR(blueprint) {
    if (!Array.isArray(blueprint.permissions)) {
        return [];
    }
    return blueprint.permissions.map((p) => ({
        role: String(p.role),
        table: String(p.table),
        actions: p.actions,
    }));
}
//# sourceMappingURL=blueprintToPermissionsIR.js.map