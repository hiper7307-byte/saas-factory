export {};
export type BlueprintVersionRecord = {
    blueprintId: string;
    version: number;
    createdAt: string;
    createdBy: string;
    blueprint: unknown;
};
export type IRVersionRecord = {
    blueprintId: string;
    version: number;
    createdAt: string;
    ir: unknown;
};
export type VersionDiff = {
    fromVersion: number;
    toVersion: number;
    summary: string[];
};
//# sourceMappingURL=versionHistory.d.ts.map