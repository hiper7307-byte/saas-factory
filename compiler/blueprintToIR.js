import crypto from "node:crypto";
export function blueprintToIR(blueprint) {
    // ---------- TABLES ----------
    const tables = (blueprint.tables ?? []).map((t) => ({
        name: String(t.name),
        columns: (t.columns ?? []).map((c) => ({
            name: String(c.name),
            type: c.type === "integer" ? "number" : c.type,
            required: Boolean(c.required),
            unique: Boolean(c.unique),
        })),
    }));
    // ---------- WORKFLOWS (OPTIONAL) ----------
    let workflows;
    if (Array.isArray(blueprint.workflows)) {
        workflows = blueprint.workflows.map((wf) => ({
            table: String(wf.table),
            states: wf.states.map((s) => ({
                name: String(s.name),
                terminal: Boolean(s.terminal),
            })),
            transitions: wf.transitions.map((t) => ({
                from: String(t.from),
                to: String(t.to),
                action: "update",
                allowedRoles: t.allowedRoles ?? [],
            })),
        }));
    }
    // ---------- PERMISSIONS (OPTIONAL) ----------
    let permissions;
    if (Array.isArray(blueprint.permissions)) {
        permissions = blueprint.permissions.map((p) => ({
            role: String(p.role),
            table: String(p.table),
            actions: p.actions,
        }));
    }
    // ---------- RETURN ----------
    const result = {
        id: crypto.randomUUID(),
        version: 1,
        tables,
    };
    if (workflows)
        result.workflows = workflows;
    if (permissions)
        result.permissions = permissions;
    return result;
}
//# sourceMappingURL=blueprintToIR.js.map