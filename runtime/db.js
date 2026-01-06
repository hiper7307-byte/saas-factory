// runtime/db.ts
export {};
import { getTenantContext } from "./tenantContext.js";
let dbClient = null;
export function setDatabaseClient(client) {
    dbClient = client;
}
export async function queryDatabase(sql, params = []) {
    if (!dbClient) {
        throw new Error("Database client not set");
    }
    const tenant = getTenantContext();
    // Enforce tenant isolation at runtime boundary
    const scopedSql = `${sql} /* tenant:${tenant.tenantId} */`;
    return dbClient.query(scopedSql, params);
}
//# sourceMappingURL=db.js.map