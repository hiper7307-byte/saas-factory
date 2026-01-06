// compiler/diffVersions.ts
export function diffIRVersions(prev, next) {
    const prevTables = new Set(prev.tables.map((t) => t.name));
    const nextTables = new Set(next.tables.map((t) => t.name));
    const tablesAdded = [];
    const tablesRemoved = [];
    for (const name of nextTables) {
        if (!prevTables.has(name)) {
            tablesAdded.push(name);
        }
    }
    for (const name of prevTables) {
        if (!nextTables.has(name)) {
            tablesRemoved.push(name);
        }
    }
    return {
        tablesAdded,
        tablesRemoved,
    };
}
//# sourceMappingURL=diffVersions.js.map