// compiler/generateMigrationSQL.ts
export {};
export function generateMigrationSQL(plan) {
    const statements = [];
    plan.steps.forEach((step) => {
        statements.push(...sqlForStep(step));
    });
    return statements;
}
function sqlForStep(step) {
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
//# sourceMappingURL=generateMigrationSQL.js.map