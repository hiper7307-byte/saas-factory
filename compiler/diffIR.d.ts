export {};
import type { TableIR } from "../ir/index.js";
import type { MigrationPlan } from "./migrationPlan.js";
export declare function diffIR(fromVersion: number, toVersion: number, previousTables: TableIR[], nextTables: TableIR[]): MigrationPlan;
//# sourceMappingURL=diffIR.d.ts.map