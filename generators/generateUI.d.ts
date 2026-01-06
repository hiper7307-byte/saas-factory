export {};
import type { TableIR } from "../ir/index.js";
export type UIListDescriptor = {
    type: "list";
    table: string;
    columns: string[];
};
export type UIFormDescriptor = {
    type: "form";
    table: string;
    fields: string[];
};
export type UIScreenDescriptor = UIListDescriptor | UIFormDescriptor;
export declare function generateUI(tables: TableIR[]): UIScreenDescriptor[];
//# sourceMappingURL=generateUI.d.ts.map