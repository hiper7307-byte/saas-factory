import type { ApplicationIR } from "../ir/index.js";
export type IRDiff = {
    tablesAdded: string[];
    tablesRemoved: string[];
};
export declare function diffIRVersions(prev: ApplicationIR, next: ApplicationIR): IRDiff;
//# sourceMappingURL=diffVersions.d.ts.map