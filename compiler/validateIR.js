// compiler/validateIR.ts
export {};
import { ValidationError } from "../runtime/errors.js";
export function validateIR(ir) {
    if (!Array.isArray(ir.tables) || ir.tables.length === 0) {
        throw new ValidationError("IR must contain at least one table");
    }
    ir.tables.forEach((table) => {
        if (!table.name) {
            throw new ValidationError("Table name is required");
        }
        if (!Array.isArray(table.columns) || table.columns.length === 0) {
            throw new ValidationError(`Table '${table.name}' must have columns`);
        }
        table.columns.forEach((col) => {
            if (!col.name) {
                throw new ValidationError(`Column name missing in table '${table.name}'`);
            }
        });
    });
    if (ir.workflows) {
        ir.workflows.forEach((wf) => {
            if (!wf.table) {
                throw new ValidationError("Workflow table is required");
            }
        });
    }
}
//# sourceMappingURL=validateIR.js.map