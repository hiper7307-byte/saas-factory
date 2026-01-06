// runtime/tenantContext.ts

export {};

export type TenantContext = {
  tenantId: string;
  userId: string;
  role: string;
};

let currentTenantContext: TenantContext | null = null;

export function setTenantContext(context: TenantContext): void {
  currentTenantContext = context;
}

export function getTenantContext(): TenantContext {
  if (!currentTenantContext) {
    throw new Error("Tenant context not set");
  }

  return currentTenantContext;
}

export function clearTenantContext(): void {
  currentTenantContext = null;
}
