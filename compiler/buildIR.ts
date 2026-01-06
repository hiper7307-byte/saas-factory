// compiler/buildIR.ts

export {};

import type { ApplicationIR } from "../ir/index.js";
import { validateIR } from "./validateIR.js";

export function buildIR(ir: ApplicationIR): ApplicationIR {
  validateIR(ir);
  return ir;
}
