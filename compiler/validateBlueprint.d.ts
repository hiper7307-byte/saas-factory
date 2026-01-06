export {};
export type ValidationError = {
    path: string;
    message: string;
};
export type ValidationResult = {
    valid: true;
} | {
    valid: false;
    errors: ValidationError[];
};
export declare function validateBlueprintStructure(input: unknown): ValidationResult;
//# sourceMappingURL=validateBlueprint.d.ts.map