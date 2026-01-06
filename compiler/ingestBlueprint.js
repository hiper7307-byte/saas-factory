// compiler/ingestBlueprint.ts
export {};
import { ValidationError } from "../runtime/errors.js";
export function ingestBlueprint(input) {
    if (typeof input !== "object" || input === null) {
        throw new ValidationError("Blueprint must be an object");
    }
    if ("error" in input) {
        const err = input.error;
        if (err === "UNSUPPORTED_PRODUCT") {
            throw new ValidationError("Unsupported product request");
        }
    }
    const bp = input;
    if (!bp.name || typeof bp.name !== "string") {
        throw new ValidationError("Blueprint name is required");
    }
    if (!Array.isArray(bp.tables) || bp.tables.length === 0) {
        throw new ValidationError("At least one table is required");
    }
    bp.tables.forEach((table) => {
        if (!table.name || typeof table.name !== "string") {
            throw new ValidationError("Table name is required");
        }
        if (!Array.isArray(table.columns) || table.columns.length === 0) {
            throw new ValidationError(`Table '${table.name}' must have at least one column`);
        }
        table.columns.forEach((col) => {
            if (!col.name || typeof col.name !== "string") {
                throw new ValidationError(`Invalid column name in table '${table.name}'`);
            }
            if (col.type !== "string" &&
                col.type !== "integer" &&
                col.type !== "boolean") {
                throw new ValidationError(`Invalid type for column '${col.name}' in table '${table.name}'`);
            }
        });
    });
    if (bp.workflows) {
        bp.workflows.forEach((wf) => {
            if (!wf.table || typeof wf.table !== "string") {
                throw new ValidationError("Workflow table is required");
            }
            if (!Array.isArray(wf.states) || wf.states.length === 0) {
                throw new ValidationError(`Workflow for table '${wf.table}' must define states`);
            }
            if (!Array.isArray(wf.transitions)) {
                throw new ValidationError(`Workflow for table '${wf.table}' must define transitions`);
            }
        });
    }
    return bp;
}
//# sourceMappingURL=ingestBlueprint.js.map