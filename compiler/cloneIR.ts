// compiler/cloneIR.ts

import type { ApplicationIR } from "../ir/index.js";

export function cloneIR(
  source: ApplicationIR
): ApplicationIR {
  return {
    ...structuredClone(source),
    id: crypto.randomUUID(),
    version: source.version + 1,
  };
}
