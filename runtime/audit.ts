// runtime/audit.ts

export {};

type AuditEvent = {
  tenantId: string;
  action: string;
  table: string;
  recordId?: unknown;
  metadata?: Record<string, unknown>;
  timestamp: string;
};

export function emitAuditEvent(event: AuditEvent) {
  // v1: log only
  console.log("[AUDIT]", JSON.stringify(event));
}
