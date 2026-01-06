export {};
export type BlueprintInput = {
    name: string;
    description?: string;
    tables: {
        name: string;
        columns: {
            name: string;
            type: "string" | "integer" | "boolean";
            required?: boolean;
            unique?: boolean;
        }[];
    }[];
    workflows?: {
        table: string;
        states: {
            name: string;
            terminal?: boolean;
        }[];
        transitions: {
            from: string;
            to: string;
            action: "update";
        }[];
    }[];
};
//# sourceMappingURL=blueprintInput.d.ts.map