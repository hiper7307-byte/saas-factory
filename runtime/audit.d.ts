export {};
type AuditEvent = {
    tenantId: string;
    action: string;
    table: string;
    recordId?: unknown;
    metadata?: Record<string, unknown>;
    timestamp: string;
};
export declare function emitAuditEvent(event: AuditEvent): void;
//# sourceMappingURL=audit.d.ts.map