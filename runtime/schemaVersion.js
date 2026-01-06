// runtime/schemaVersion.ts
export {};
import { queryDatabase } from "./db.js";
export async function ensureSchemaVersionTable() {
    await queryDatabase(`
    CREATE TABLE IF NOT EXISTS schema_versions (
      version INTEGER NOT NULL
    );
  `);
}
export async function getCurrentSchemaVersion() {
    const result = await queryDatabase(`SELECT MAX(version) as version FROM schema_versions;`);
    const row = result.rows[0];
    return row?.version ?? 0;
}
//# sourceMappingURL=schemaVersion.js.map