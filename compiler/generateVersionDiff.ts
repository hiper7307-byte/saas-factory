// compiler/generateVersionDiff.ts

export {};

import type { TableIR } from "../ir/index.js";
import type { VersionDiff } from "./versionHistory.js";
import { diffIR } from "./diffIR.js";

export function generateVersionDiff(
  fromVersion: number,
  toVersion: number,
  previousTables: TableIR[],
  nextTables: TableIR[]
): VersionDiff {
  const plan = diffIR(
    fromVersion,
    toVersion,
    previousTables,
    nextTables
  );

  const summary: string[] = [];

  plan.steps.forEach((step) => {
    switch (step.type) {
      case "add_table":
        summary.push(`Add table '${step.table}'`);
        break;

      case "add_column":
        summary.push(
          `Add column '${step.column}' to table '${step.table}'`
        );
        break;
    }
  });

  if (summary.length === 0) {
    summary.push("No schema changes");
  }

  return {
    fromVersion,
    toVersion,
    summary,
  };
}
