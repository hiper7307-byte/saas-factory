// runtime/auth.ts

export type AuthContext = {
  tenantId: string;
  userId: string;
  role: string;
};

let currentAuth: AuthContext | null = null;

/**
 * Set auth context for the current request.
 * MUST be called once per request.
 */
export function setAuthContext(ctx: AuthContext) {
  currentAuth = ctx;
}

/**
 * Read auth context.
 * Throws if missing.
 */
export function getAuthContext(): AuthContext {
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
