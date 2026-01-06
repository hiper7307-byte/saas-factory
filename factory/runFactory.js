// factory/runFactory.ts
import { blueprintToIR } from "../compiler/blueprintToIR.js";
import { validateIR } from "../compiler/validateIR.js";
import { generateRoutes, generateRouteHandlers, } from "../generators/generateRoutes.js";
import { registerRoute, setRouteHandlers, startServer, } from "../runtime/server.js";
import { recordVersion, getVersionHistory, } from "../runtime/versionHistory.js";
import { diffIRVersions } from "../compiler/diffVersions.js";
/**
 * A factory run is allowed to evolve the blueprint over time.
 * Each evolution produces a new IR version.
 */
// ---------- BLUEPRINT EVOLUTION SEQUENCE ----------
const blueprints = [
    // V1
    {
        tables: [
            {
                name: "orders",
                columns: [
                    { name: "state", type: "string", required: true, unique: false },
                    { name: "amount", type: "number", required: true, unique: false },
                ],
            },
        ],
    },
    // V2 — evolved blueprint
    {
        tables: [
            {
                name: "orders",
                columns: [
                    { name: "state", type: "string", required: true, unique: false },
                    { name: "amount", type: "number", required: true, unique: false },
                    { name: "createdAt", type: "string", required: true, unique: false },
                ],
            },
        ],
    },
];
// ---------- RUN FACTORY ----------
export function runFactory() {
    let latestIR = null;
    for (const blueprint of blueprints) {
        const appIR = blueprintToIR(blueprint);
        validateIR(appIR);
        recordVersion(appIR);
        latestIR = appIR;
    }
    if (!latestIR) {
        throw new Error("No IR produced");
    }
    // Generate routes from the latest IR only
    const routes = generateRoutes(latestIR.tables);
    const handlers = generateRouteHandlers(routes);
    setRouteHandlers(handlers);
    // ----- VERSION INSPECTION ROUTES -----
    registerRoute({
        method: "GET",
        path: "/api/versions",
        handler: async () => {
            return getVersionHistory().map(v => ({
                id: v.id,
                version: v.version,
            }));
        },
    });
    registerRoute({
        method: "GET",
        path: "/api/versions/diff",
        handler: async () => {
            const history = getVersionHistory();
            const prev = history.at(-2);
            const next = history.at(-1);
            if (!prev || !next) {
                return { message: "Not enough versions to diff" };
            }
            return diffIRVersions(prev.ir, next.ir);
        },
    });
    // Start server LAST
    startServer(3000);
}
// Auto-run
runFactory();
//# sourceMappingURL=runFactory.js.map