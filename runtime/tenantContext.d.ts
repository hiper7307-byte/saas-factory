export {};
export type TenantContext = {
    tenantId: string;
    userId: string;
    role: string;
};
export declare function setTenantContext(context: TenantContext): void;
export declare function getTenantContext(): TenantContext;
export declare function clearTenantContext(): void;
//# sourceMappingURL=tenantContext.d.ts.map