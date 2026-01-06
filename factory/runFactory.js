import fs from "fs";
import path from "path";
import { blueprintToIR } from "../compiler/blueprintToIR.js";
import { validateIR } from "../compiler/validateIR.js";
import { diffIRVersions } from "../compiler/diffVersions.js";
import { startServer, registerRoute, setRouteHandlers, } from "../runtime/server.js";
import { recordVersion, getVersionHistory, } from "../runtime/versionHistory.js";
import { generateRoutes, generateRouteHandlers, } from "../generators/generateRoutes.js";
import { generateHttpApp } from "../generators/generateHttpApp.js";
/* ---------------- HARD-CODED BLUEPRINT ---------------- */
const blueprint = {
    tables: [
        {
            name: "orders",
            columns: [
                { name: "state", type: "string", required: true },
                { name: "amount", type: "number", required: true },
            ],
        },
    ],
};
/* ---------------- RUN FACTORY ---------------- */
export function runFactory() {
    // 1. Compile blueprint → IR
    const appIR = blueprintToIR(blueprint);
    validateIR(appIR);
    // 2. Record version
    recordVersion(appIR);
    // 3. Register generated CRUD routes (factory runtime)
    const routes = generateRoutes(appIR.tables);
    const handlers = generateRouteHandlers(routes);
    setRouteHandlers(handlers);
    // 4. Version inspection APIs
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
    // 5. Generate standalone HTTP app
    const generatedSource = generateHttpApp(appIR);
    const outDir = path.resolve("generated");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "app.ts"), generatedSource, "utf8");
    // 6. Start factory server LAST
    startServer(3000);
}
// auto-run
runFactory();
//# sourceMappingURL=runFactory.js.map