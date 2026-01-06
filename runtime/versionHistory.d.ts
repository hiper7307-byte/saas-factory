type VersionRecord = {
    id: string;
    version: number;
    timestamp: string;
    ir: any;
};
export declare function recordVersion(ir: any): void;
export declare function getVersionHistory(): VersionRecord[];
export {};
//# sourceMappingURL=versionHistory.d.ts.map