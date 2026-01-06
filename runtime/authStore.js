// runtime/authStore.ts
// V1: in-memory store (later → DB)
const tenants = [
    { id: "t1", name: "Demo Tenant" },
];
const users = [
    {
        id: "u1",
        tenantId: "t1",
        email: "admin@demo.com",
        role: "admin",
    },
];
export function getTenantById(id) {
    return tenants.find((t) => t.id === id);
}
export function getUserById(id) {
    return users.find((u) => u.id === id);
}
//# sourceMappingURL=authStore.js.map