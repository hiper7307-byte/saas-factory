export {};
export type QueryResult = {
    rows: unknown[];
};
export type DatabaseClient = {
    query(sql: string, params?: unknown[]): Promise<QueryResult>;
};
export declare function setDatabaseClient(client: DatabaseClient): void;
export declare function queryDatabase(sql: string, params?: unknown[]): Promise<QueryResult>;
//# sourceMappingURL=db.d.ts.map