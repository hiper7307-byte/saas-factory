export {};
export declare function selectAll(table: string): Promise<Record<string, unknown>[]>;
export declare function selectById(table: string, id: unknown): Promise<Record<string, unknown> | null>;
export declare function insertRow(table: string, data: Record<string, unknown>): Promise<void>;
export declare function updateRow(table: string, id: unknown, data: Record<string, unknown>): Promise<void>;
export declare function deleteRow(table: string, id: unknown): Promise<void>;
//# sourceMappingURL=crud.d.ts.map