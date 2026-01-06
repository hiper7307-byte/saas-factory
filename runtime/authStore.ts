// runtime/authStore.ts

import type { TenantIR, UserIR } from "../ir/index.js";

// V1: in-memory store (later → DB)
const tenants: TenantIR[] = [
  { id: "t1", name: "Demo Tenant" },
];

const users: UserIR[] = [
  {
    id: "u1",
    tenantId: "t1",
    email: "admin@demo.com",
    role: "admin",
  },
];

export function getTenantById(id: string): TenantIR | undefined {
  return tenants.find((t) => t.id === id);
}

export function getUserById(id: string): UserIR | undefined {
  return users.find((u) => u.id === id);
}
