// runtime/audit.ts
export function emitAuditEvent(event) {
    // v1: log only
    console.log("[AUDIT]", JSON.stringify(event));
}
