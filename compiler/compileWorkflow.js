// compiler/compileWorkflow.ts
export function compileWorkflow(workflow) {
    return workflow.transitions.map((t) => ({
        table: workflow.table,
        from: t.from,
        to: t.to,
        action: t.action,
    }));
}
