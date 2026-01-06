// runtime/audit.ts
export {};
export function emitAuditEvent(event) {
    // v1: log only
    console.log("[AUDIT]", JSON.stringify(event));
}
//# sourceMappingURL=audit.js.map