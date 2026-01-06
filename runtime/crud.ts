// runtime/crud.ts

export {};

import { queryDatabase } from "./db.js";
import { getTenantContext } from "./tenantContext.js";
import { assertPermission } from "./permissions.js";
import { isTransitionAllowed } from "./workflowRules.js";
import { WorkflowError } from "./errors.js";
import { emitAuditEvent } from "./audit.js";

// ---------- READ ALL ----------
export async function selectAll(
  table: string
): Promise<Record<string, unknown>[]> {
  assertPermission(table, "read");

  const tenant = getTenantContext();

  const result = await queryDatabase(
    `SELECT * FROM ${table} WHERE tenant_id = ?`,
    [tenant.tenantId]
  );

  return result.rows as Record<string, unknown>[];
}

// ---------- READ ONE ----------
export async function selectById(
  table: string,
  id: unknown
): Promise<Record<string, unknown> | null> {
  const tenant = getTenantContext();

  const result = await queryDatabase(
    `SELECT * FROM ${table} WHERE id = ? AND tenant_id = ?`,
    [id, tenant.tenantId]
  );

  return (result.rows[0] as Record<string, unknown>) ?? null;
}

// ---------- CREATE ----------
export async function insertRow(
  table: string,
  data: Record<string, unknown>
): Promise<void> {
  assertPermission(table, "create");

  const tenant = getTenantContext();

  const columns = Object.keys(data);
  const placeholders = columns.map(() => "?").join(", ");
  const values = Object.values(data);

  const sql = `
    INSERT INTO ${table} (${columns.join(", ")}, tenant_id)
    VALUES (${placeholders}, ?)
  `;

  await queryDatabase(sql, [...values, tenant.tenantId]);

  emitAuditEvent({
    tenantId: tenant.tenantId,
    action: "create",
    table,
    metadata: data,
    timestamp: new Date().toISOString(),
  });
}

// ---------- UPDATE (WITH WORKFLOW ENFORCEMENT) ----------
export async function updateRow(
  table: string,
  id: unknown,
  data: Record<string, unknown>
): Promise<void> {
  assertPermission(table, "update");

  const tenant = getTenantContext();

  if ("state" in data) {
    const current = await selectById(table, id);

    const fromState = (current as any)?.state;
    const toState = data.state;

    if (
      typeof fromState === "string" &&
      typeof toState === "string"
    ) {
      const allowed = isTransitionAllowed(
        table,
        fromState,
        toState,
        "update"
      );

      if (!allowed) {
        throw new WorkflowError(
          `Invalid workflow transition ${fromState} → ${toState} on table '${table}'`
        );
      }
    }
  }

  const assignments = Object.keys(data)
    .map((col) => `${col} = ?`)
    .join(", ");

  const values = Object.values(data);

  const sql = `
    UPDATE ${table}
    SET ${assignments}
    WHERE id = ? AND tenant_id = ?
  `;

  await queryDatabase(sql, [...values, id, tenant.tenantId]);

  emitAuditEvent({
    tenantId: tenant.tenantId,
    action: "update",
    table,
    recordId: id,
    metadata: data,
    timestamp: new Date().toISOString(),
  });
}

// ---------- DELETE ----------
export async function deleteRow(
  table: string,
  id: unknown
): Promise<void> {
  assertPermission(table, "delete");

  const tenant = getTenantContext();

  await queryDatabase(
    `DELETE FROM ${table} WHERE id = ? AND tenant_id = ?`,
    [id, tenant.tenantId]
  );

  emitAuditEvent({
    tenantId: tenant.tenantId,
    action: "delete",
    table,
    recordId: id,
    timestamp: new Date().toISOString(),
  });
}
