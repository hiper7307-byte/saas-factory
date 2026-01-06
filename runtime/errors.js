// runtime/errors.ts
export {};
export class PermissionError extends Error {
    constructor(message) {
        super(message);
        this.name = "PermissionError";
    }
}
export class WorkflowError extends Error {
    constructor(message) {
        super(message);
        this.name = "WorkflowError";
    }
}
export class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
//# sourceMappingURL=errors.js.map