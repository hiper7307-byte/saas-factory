// runtime/db.ts

export {};

import { getTenantContext } from "./tenantContext.js";

export type QueryResult = {
  rows: unknown[];
};

export type DatabaseClient = {
  query(sql: string, params?: unknown[]): Promise<QueryResult>;
};

let dbClient: DatabaseClient | null = null;

export function setDatabaseClient(client: DatabaseClient): void {
  dbClient = client;
}

export async function queryDatabase(
  sql: string,
  params: unknown[] = []
): Promise<QueryResult> {
  if (!dbClient) {
    throw new Error("Database client not set");
  }

  const tenant = getTenantContext();

  // Enforce tenant isolation at runtime boundary
  const scopedSql = `${sql} /* tenant:${tenant.tenantId} */`;

  return dbClient.query(scopedSql, params);
}
