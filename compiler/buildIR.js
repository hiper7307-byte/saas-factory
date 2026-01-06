// compiler/buildIR.ts
export {};
import { validateIR } from "./validateIR.js";
export function buildIR(ir) {
    validateIR(ir);
    return ir;
}
//# sourceMappingURL=buildIR.js.map