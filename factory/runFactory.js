import fs from "fs";
import path from "path";
import crypto from "crypto";
import url from "url";

import { FsAppStore } from "../store/fsAppstore.js";

import { blueprintToIR } from "../compiler/blueprintToIR.js";
import { validateIR } from "../compiler/validateIR.js";
import { diffIRVersions } from "../compiler/diffVersions.js";

import {
  startServer,
  registerRoute,
  setRouteHandlers,
} from "../runtime/server.js";

import {
  generateRoutes,
  generateRouteHandlers,
} from "../generators/generateRoutes.js";

import { generateHttpApp } from "../generators/generateHttpApp.js";
import { createProject, getProjects } from "./projectStore.js";

/* ---------------- BOOTSTRAP ---------------- */

const PROJECT_NAME = "Demo Project";
const APP_NAME = "orders-service";

const project = createProject(PROJECT_NAME);
const store = new FsAppStore();

let app = project.apps.find(a => a.name === APP_NAME);

if (!app) {
  app = {
    id: crypto.randomUUID(),
    name: APP_NAME,
    blueprint: {
      tables: [
        {
          name: "orders",
          columns: [
            { name: "state", type: "string", required: true },
            { name: "amount", type: "number", required: true },
            { name: "createdAt", type: "string", required: true },
          ],
        },
      ],
    },
  };
  project.apps.push(app);
}

/* ---------------- LOAD STATE ---------------- */

const versions = store.listVersions(app.id);

let appIR;

if (versions.length === 0) {
  appIR = blueprintToIR(app.blueprint);
  validateIR(appIR);
  store.appendVersion(app.id, appIR);
} else {
  appIR = store.loadVersion(app.id, versions[versions.length - 1].versionId);
}

/* ---------------- RUNTIME ---------------- */

const routes = generateRoutes(appIR.tables);
const handlers = generateRouteHandlers(routes);
setRouteHandlers(handlers);

/* ---------------- APIs ---------------- */

registerRoute({
  method: "GET",
  path: "/api/apps",
  handler: async () => getProjects(),
});
registerRoute({
  method: "GET",
  path: "/api/apps/blueprint",
  handler: async (req) => {
    const { query } = url.parse(req.url ?? "", true)
    const appId = query.appId

    const versions = store.listVersions(appId)
    if (versions.length === 0) {
      return app.blueprint
    }

    const latest = versions[versions.length - 1]
    const ir = store.loadVersion(appId, latest.versionId)

    return ir.blueprint ?? app.blueprint
  },
})

registerRoute({
  method: "GET",
  path: "/api/apps/versions",
  handler: async (req) => {
    const { query } = url.parse(req.url ?? "", true);
    return store.listVersions(query.appId);
  },
});

registerRoute({
  method: "POST",
  path: "/api/apps/versions",
  handler: async () => {
    const ir = blueprintToIR(app.blueprint);
    validateIR(ir);
    return store.appendVersion(app.id, ir);
  },
});

registerRoute({
  method: "GET",
  path: "/api/apps/versions/diff",
  handler: async (req) => {
    const { query } = url.parse(req.url ?? "", true);
    const versions = store.listVersions(query.appId);

    if (versions.length < 2) {
      return { message: "Not enough versions to diff" };
    }

    const prev = store.loadVersion(query.appId, versions[versions.length - 2].versionId);
    const next = store.loadVersion(query.appId, versions[versions.length - 1].versionId);

    return diffIRVersions(prev, next);
  },
});

/* ---------------- OUTPUT ---------------- */

const source = generateHttpApp(appIR);
const outDir = path.resolve("generated", app.name);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "app.ts"), source, "utf8");

/* ---------------- START ---------------- */

startServer(3000);
