// runtime/workflowRules.ts
export {};
let rules = [];
export function setWorkflowRules(compiledRules) {
    rules = compiledRules;
}
export function getWorkflowRules() {
    return rules;
}
export function isTransitionAllowed(table, from, to, action) {
    return rules.some((r) => r.table === table &&
        r.from === from &&
        r.to === to &&
        r.action === action);
}
//# sourceMappingURL=workflowRules.js.map