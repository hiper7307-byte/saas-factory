export {};
import type { WorkflowIR } from "../ir/workflowIR.js";
export type CompiledWorkflowRule = {
    table: string;
    from: string;
    to: string;
    action: string;
};
export declare function compileWorkflow(workflow: WorkflowIR): CompiledWorkflowRule[];
//# sourceMappingURL=compileWorkflow.d.ts.map