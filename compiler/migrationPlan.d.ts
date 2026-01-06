export {};
export type AddTableMigration = {
    type: "add_table";
    table: string;
};
export type AddColumnMigration = {
    type: "add_column";
    table: string;
    column: string;
};
export type MigrationStep = AddTableMigration | AddColumnMigration;
export type MigrationPlan = {
    fromVersion: number;
    toVersion: number;
    steps: MigrationStep[];
};
//# sourceMappingURL=migrationPlan.d.ts.map