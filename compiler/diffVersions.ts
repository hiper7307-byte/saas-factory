// compiler/diffVersions.ts

import type { ApplicationIR } from "../ir/index.js";

export type IRDiff = {
  tablesAdded: string[];
  tablesRemoved: string[];
};

export function diffIRVersions(
  prev: ApplicationIR,
  next: ApplicationIR
): IRDiff {
  const prevTables = new Set(
    prev.tables.map((t) => t.name)
  );
  const nextTables = new Set(
    next.tables.map((t) => t.name)
  );

  const tablesAdded: string[] = [];
  const tablesRemoved: string[] = [];

  for (const name of nextTables) {
    if (!prevTables.has(name)) {
      tablesAdded.push(name);
    }
  }

  for (const name of prevTables) {
    if (!nextTables.has(name)) {
      tablesRemoved.push(name);
    }
  }

  return {
    tablesAdded,
    tablesRemoved,
  };
}
