// compiler/validateWorkflow.ts

export {};

import type { WorkflowIR } from "../ir/workflowIR.js";

export function validateWorkflow(workflow: WorkflowIR): void {
  if (workflow.states.length === 0) {
    throw new Error(
      `Workflow for table '${workflow.table}' has no states`
    );
  }

  const stateNames = new Set<string>();

  workflow.states.forEach((state) => {
    if (stateNames.has(state.name)) {
      throw new Error(
        `Duplicate state '${state.name}' in workflow for table '${workflow.table}'`
      );
    }
    stateNames.add(state.name);
  });

  const terminalStates = new Set<string>(
    workflow.states
      .filter((s) => s.terminal)
      .map((s) => s.name)
  );

  workflow.transitions.forEach((transition) => {
    if (!stateNames.has(transition.from)) {
      throw new Error(
        `Transition from unknown state '${transition.from}' in workflow for table '${workflow.table}'`
      );
    }

    if (!stateNames.has(transition.to)) {
      throw new Error(
        `Transition to unknown state '${transition.to}' in workflow for table '${workflow.table}'`
      );
    }

    if (terminalStates.has(transition.from)) {
      throw new Error(
        `Invalid transition from terminal state '${transition.from}' in workflow for table '${workflow.table}'`
      );
    }
  });
}
