// generators/generateSQL.ts

export {};

import type { TableIR } from "../ir/index.js";

export function generateSQL(tables: TableIR[]): string {
  const statements: string[] = [];

  tables.forEach((table) => {
    statements.push(generateCreateTable(table));
  });

  return statements.join("\n\n");
}

function generateCreateTable(table: TableIR): string {
  const lines: string[] = [];

  lines.push(`CREATE TABLE ${table.name} (`);

  // Primary key
  lines.push(`  id INTEGER PRIMARY KEY,`);

  // Tenant key
  lines.push(`  tenant_id INTEGER NOT NULL,`);

  table.columns.forEach((column, index) => {
    const sqlType = mapColumnType(column.type);
    const nullable = column.required ? "NOT NULL" : "";
    const unique = column.unique ? "UNIQUE" : "";

    const comma = index === table.columns.length - 1 ? "" : ",";

    lines.push(
      `  ${column.name} ${sqlType} ${nullable} ${unique}${comma}`
    );
  });

  lines.push(`);`);

  return lines.join("\n");
}

function mapColumnType(type: string): string {
  switch (type) {
    case "string":
      return "TEXT";
    case "integer":
      return "INTEGER";
    case "boolean":
      return "BOOLEAN";
    case "date":
      return "DATE";
    case "datetime":
      return "TIMESTAMP";
    default:
      return "TEXT";
  }
}
