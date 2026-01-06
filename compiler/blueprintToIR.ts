import crypto from "node:crypto";
import type {
  ApplicationIR,
  TableIR,
  WorkflowIR,
  RolePermissionIR,
} from "../ir/index.js";

export function blueprintToIR(blueprint: any): ApplicationIR {
  // ---------- TABLES ----------
  const tables: TableIR[] = (blueprint.tables ?? []).map((t: any) => ({
    name: String(t.name),
    columns: (t.columns ?? []).map((c: any) => ({
      name: String(c.name),
      type: c.type === "integer" ? "number" : c.type,
      required: Boolean(c.required),
      unique: Boolean(c.unique),
    })),
  }));

  // ---------- WORKFLOWS (OPTIONAL) ----------
  let workflows: WorkflowIR[] | undefined;

  if (Array.isArray(blueprint.workflows)) {
    workflows = blueprint.workflows.map((wf: any) => ({
      table: String(wf.table),
      states: wf.states.map((s: any) => ({
        name: String(s.name),
        terminal: Boolean(s.terminal),
      })),
      transitions: wf.transitions.map((t: any) => ({
        from: String(t.from),
        to: String(t.to),
        action: "update",
        allowedRoles: t.allowedRoles ?? [],
      })),
    }));
  }

  // ---------- PERMISSIONS (OPTIONAL) ----------
  let permissions: RolePermissionIR[] | undefined;

  if (Array.isArray(blueprint.permissions)) {
    permissions = blueprint.permissions.map((p: any) => ({
      role: String(p.role),
      table: String(p.table),
      actions: p.actions,
    }));
  }

  // ---------- RETURN ----------
  const result: ApplicationIR = {
    id: crypto.randomUUID(),
    version: 1,
    tables,
  };

  if (workflows) result.workflows = workflows;
  if (permissions) result.permissions = permissions;

  return result;
}
