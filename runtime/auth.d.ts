export type AuthContext = {
    tenantId: string;
    userId: string;
    role: string;
};
/**
 * Set auth context for the current request.
 * MUST be called once per request.
 */
export declare function setAuthContext(ctx: AuthContext): void;
/**
 * Read auth context.
 * Throws if missing.
 */
export declare function getAuthContext(): AuthContext;
/**
 * Clear auth context after request completes.
 */
export declare function clearAuthContext(): void;
//# sourceMappingURL=auth.d.ts.map