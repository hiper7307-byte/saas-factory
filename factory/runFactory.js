import fs from "fs";
import path from "path";
import crypto from "crypto";
import { blueprintToIR } from "../compiler/blueprintToIR.js";
import { validateIR } from "../compiler/validateIR.js";
import { diffIRVersions } from "../compiler/diffVersions.js";
import { startServer, registerRoute, setRouteHandlers, } from "../runtime/server.js";
import { recordVersion, getVersionHistory, } from "../runtime/versionHistory.js";
import { generateRoutes, generateRouteHandlers, } from "../generators/generateRoutes.js";
import { generateHttpApp } from "../generators/generateHttpApp.js";
import { createProject, getProjects } from "./projectStore.js";
/* -------------------------------------------------------
   PROJECT + APP (EXPLICIT, NO INFERENCE)
------------------------------------------------------- */
const project = createProject("Demo Project");
const app = {
    id: crypto.randomUUID(),
    name: "orders-service",
    blueprint: {
        tables: [
            {
                name: "orders",
                columns: [
                    { name: "state", type: "string", required: true },
                    { name: "amount", type: "number", required: true },
                ],
            },
        ],
    },
};
project.apps.push(app);
/* -------------------------------------------------------
   RUN FACTORY
------------------------------------------------------- */
export function runFactory() {
    const appIR = blueprintToIR(app.blueprint);
    validateIR(appIR);
    app.ir = appIR;
    recordVersion(appIR);
    const routes = generateRoutes(appIR.tables);
    const handlers = generateRouteHandlers(routes);
    setRouteHandlers(handlers);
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
            const len = history.length;
            if (len < 2) {
                return { message: "Not enough versions to diff" };
            }
            const prev = history[len - 2];
            const next = history[len - 1];
            return diffIRVersions(prev.ir, next.ir);
        },
    });
    registerRoute({
        method: "GET",
        path: "/api/projects",
        handler: async () => {
            return getProjects();
        },
    });
    const generatedSource = generateHttpApp(appIR);
    const outDir = path.resolve("generated");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "app.ts"), generatedSource, "utf8");
    startServer(3000);
}
runFactory();
