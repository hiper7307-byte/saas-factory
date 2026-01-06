// compiler/diffIR.ts
export {};
export function diffIR(fromVersion, toVersion, previousTables, nextTables) {
    const steps = [];
    const prevTableMap = new Map();
    previousTables.forEach((t) => prevTableMap.set(t.name, t));
    const nextTableMap = new Map();
    nextTables.forEach((t) => nextTableMap.set(t.name, t));
    // --- New tables ---
    nextTables.forEach((table) => {
        if (!prevTableMap.has(table.name)) {
            steps.push({
                type: "add_table",
                table: table.name,
            });
        }
    });
    // --- New columns ---
    nextTables.forEach((table) => {
        const prevTable = prevTableMap.get(table.name);
        if (!prevTable)
            return;
        const prevColumns = new Map();
        prevTable.columns.forEach((c) => prevColumns.set(c.name, c));
        table.columns.forEach((column) => {
            if (!prevColumns.has(column.name)) {
                steps.push({
                    type: "add_column",
                    table: table.name,
                    column: column.name,
                });
            }
        });
    });
    // --- Reject removed tables ---
    previousTables.forEach((table) => {
        if (!nextTableMap.has(table.name)) {
            throw new Error(`Unsafe migration: table '${table.name}' was removed`);
        }
    });
    // --- Reject removed or changed columns ---
    previousTables.forEach((table) => {
        const nextTable = nextTableMap.get(table.name);
        if (!nextTable)
            return;
        const nextColumns = new Map();
        nextTable.columns.forEach((c) => nextColumns.set(c.name, c));
        table.columns.forEach((column) => {
            const nextColumn = nextColumns.get(column.name);
            if (!nextColumn) {
                throw new Error(`Unsafe migration: column '${column.name}' removed from table '${table.name}'`);
            }
            if (column.type !== nextColumn.type) {
                throw new Error(`Unsafe migration: column '${table.name}.${column.name}' type changed`);
            }
            if (column.required !== nextColumn.required) {
                throw new Error(`Unsafe migration: column '${table.name}.${column.name}' required flag changed`);
            }
            if (column.unique !== nextColumn.unique) {
                throw new Error(`Unsafe migration: column '${table.name}.${column.name}' unique flag changed`);
            }
        });
    });
    return {
        fromVersion,
        toVersion,
        steps,
    };
}
//# sourceMappingURL=diffIR.js.map