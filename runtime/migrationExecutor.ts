// runtime/migrationExecutor.ts

export {};

import type { MigrationPlan } from "../compiler/migrationPlan.js";
import { generateMigrationSQL } from "../compiler/generateMigrationSQL.js";
import { queryDatabase } from "./db.js";
import {
  ensureSchemaVersionTable,
  getCurrentSchemaVersion,
} from "./schemaVersion.js";

export async function applyMigration(
  plan: MigrationPlan
): Promise<void> {
  // Ensure version tracking exists
  await ensureSchemaVersionTable();

  // Read current schema version
  const currentVersion = await getCurrentSchemaVersion();

  // Enforce strict version ordering
  if (plan.fromVersion !== currentVersion) {
    throw new Error(
      `Migration version mismatch: current=${currentVersion}, expected=${plan.fromVersion}`
    );
  }

  // Generate SQL from migration plan
  const statements = generateMigrationSQL(plan);

  // Apply statements in order
  for (const sql of statements) {
    await queryDatabase(sql);
  }

  // Record new schema version
  await queryDatabase(
    `INSERT INTO schema_versions (version) VALUES (?);`,
    [plan.toVersion]
  );
}
