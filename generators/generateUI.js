// generators/generateUI.ts
export {};
export function generateUI(tables) {
    const screens = [];
    tables.forEach((table) => {
        // List screen
        screens.push({
            type: "list",
            table: table.name,
            columns: table.columns.map((c) => c.name),
        });
        // Create / Edit form
        screens.push({
            type: "form",
            table: table.name,
            fields: table.columns.map((c) => c.name),
        });
    });
    return screens;
}
//# sourceMappingURL=generateUI.js.map