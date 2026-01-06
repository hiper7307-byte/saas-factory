// runtime/workflowRules.ts

export {};

export type WorkflowRule = {
  table: string;
  from: string;
  to: string;
  action: string;
};

let rules: WorkflowRule[] = [];

export function setWorkflowRules(
  compiledRules: WorkflowRule[]
): void {
  rules = compiledRules;
}

export function getWorkflowRules(): WorkflowRule[] {
  return rules;
}

export function isTransitionAllowed(
  table: string,
  from: string,
  to: string,
  action: string
): boolean {
  return rules.some(
    (r) =>
      r.table === table &&
      r.from === from &&
      r.to === to &&
      r.action === action
  );
}
