// compiler/buildIR.ts
import { validateIR } from "./validateIR.js";
export function buildIR(ir) {
    validateIR(ir);
    return ir;
}
