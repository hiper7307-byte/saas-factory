// compiler/compileWorkflow.ts

export {};

import type { WorkflowIR } from "../ir/workflowIR.js";

export type CompiledWorkflowRule = {
  table: string;
  from: string;
  to: string;
  action: string;
};

export function compileWorkflow(
  workflow: WorkflowIR
): CompiledWorkflowRule[] {
  return workflow.transitions.map((t) => ({
    table: workflow.table,
    from: t.from,
    to: t.to,
    action: t.action,
  }));
}
