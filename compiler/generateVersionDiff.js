// compiler/generateVersionDiff.ts
export {};
import { diffIR } from "./diffIR.js";
export function generateVersionDiff(fromVersion, toVersion, previousTables, nextTables) {
    const plan = diffIR(fromVersion, toVersion, previousTables, nextTables);
    const summary = [];
    plan.steps.forEach((step) => {
        switch (step.type) {
            case "add_table":
                summary.push(`Add table '${step.table}'`);
                break;
            case "add_column":
                summary.push(`Add column '${step.column}' to table '${step.table}'`);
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
//# sourceMappingURL=generateVersionDiff.js.map