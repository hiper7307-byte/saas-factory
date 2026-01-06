// runtime/tenantContext.ts
export {};
let currentTenantContext = null;
export function setTenantContext(context) {
    currentTenantContext = context;
}
export function getTenantContext() {
    if (!currentTenantContext) {
        throw new Error("Tenant context not set");
    }
    return currentTenantContext;
}
export function clearTenantContext() {
    currentTenantContext = null;
}
//# sourceMappingURL=tenantContext.js.map