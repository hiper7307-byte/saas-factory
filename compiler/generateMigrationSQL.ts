// compiler/generateMigrationSQL.ts

export {};

import type {
  MigrationPlan,
  MigrationStep,
} from "./migrationPlan.js";

export function generateMigrationSQL(
  plan: MigrationPlan
): string[] {
  const statements: string[] = [];

  plan.steps.forEach((step) => {
    statements.push(...sqlForStep(step));
  });

  return statements;
}

function sqlForStep(step: MigrationStep): string[] {
  switch (step.type) {
    case "add_table":
      return [
        `CREATE TABLE ${step.table} (
          id INTEGER PRIMARY KEY,
          tenant_id INTEGER NOT NULL
        );`,
      ];

    case "add_column":
      return [
        `ALTER TABLE ${step.table}
         ADD COLUMN ${step.column} TEXT;`,
      ];
  }
}
