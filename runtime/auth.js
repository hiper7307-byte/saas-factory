// runtime/auth.ts
let currentAuth = null;
/**
 * Set auth context for the current request.
 * MUST be called once per request.
 */
export function setAuthContext(ctx) {
    currentAuth = ctx;
}
/**
 * Read auth context.
 * Throws if missing.
 */
export function getAuthContext() {
    if (!currentAuth) {
        throw new Error("Auth context not set");
    }
    return currentAuth;
}
/**
 * Clear auth context after request completes.
 */
export function clearAuthContext() {
    currentAuth = null;
}
//# sourceMappingURL=auth.js.map