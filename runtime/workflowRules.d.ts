export {};
export type WorkflowRule = {
    table: string;
    from: string;
    to: string;
    action: string;
};
export declare function setWorkflowRules(compiledRules: WorkflowRule[]): void;
export declare function getWorkflowRules(): WorkflowRule[];
export declare function isTransitionAllowed(table: string, from: string, to: string, action: string): boolean;
//# sourceMappingURL=workflowRules.d.ts.map