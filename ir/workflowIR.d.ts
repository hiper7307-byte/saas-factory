export {};
export type WorkflowState = {
    name: string;
    terminal?: boolean;
};
export type WorkflowTransition = {
    from: string;
    to: string;
    action: string;
};
export type WorkflowIR = {
    table: string;
    states: WorkflowState[];
    transitions: WorkflowTransition[];
};
//# sourceMappingURL=workflowIR.d.ts.map