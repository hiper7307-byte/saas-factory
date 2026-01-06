// generators/generateUI.ts

export {};

import type { TableIR } from "../ir/index.js";

export type UIListDescriptor = {
  type: "list";
  table: string;
  columns: string[];
};

export type UIFormDescriptor = {
  type: "form";
  table: string;
  fields: string[];
};

export type UIScreenDescriptor =
  | UIListDescriptor
  | UIFormDescriptor;

export function generateUI(
  tables: TableIR[]
): UIScreenDescriptor[] {
  const screens: UIScreenDescriptor[] = [];

  tables.forEach((table) => {
    // List screen
    screens.push({
      type: "list",
      table: table.name,
      columns: table.columns.map((c) => c.name),
    });

    // Create / Edit form
    screens.push({
      type: "form",
      table: table.name,
      fields: table.columns.map((c) => c.name),
    });
  });

  return screens;
}
