// runtime/schemaVersion.ts

export {};

import { queryDatabase } from "./db.js";

export async function ensureSchemaVersionTable(): Promise<void> {
  await queryDatabase(`
    CREATE TABLE IF NOT EXISTS schema_versions (
      version INTEGER NOT NULL
    );
  `);
}

export async function getCurrentSchemaVersion(): Promise<number> {
  const result = await queryDatabase(
    `SELECT MAX(version) as version FROM schema_versions;`
  );

  const row = result.rows[0] as { version: number | null } | undefined;

  return row?.version ?? 0;
}
