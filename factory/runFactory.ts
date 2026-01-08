import fs from "fs"
import path from "path"
import crypto from "crypto"
import url from "url"

import { FsAppStore } from "../store/fsAppstore.js"

import { blueprintToIR } from "../compiler/blueprintToIR.js"
import { validateIR } from "../compiler/validateIR.js"
import { diffIRVersions } from "../compiler/diffVersions.js"

import {
  startServer,
  registerRoute,
  setRouteHandlers,
} from "../runtime/server.js"

import {
  generateRoutes,
  generateRouteHandlers,
} from "../generators/generateRoutes.js"

import { generateHttpApp } from "../generators/generateHttpApp.js"
import { createProject, getProjects } from "./projectStore.js"

/* ---------------- PROJECT ---------------- */

const project = createProject("Demo Project")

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
          { name: "createdAt", type: "string", required: true },
        ],
      },
    ],
  },
}

project.apps.push(app as any)

/* ---------------- RUN FACTORY ---------------- */

export function runFactory() {
  const store = new FsAppStore()

  const appIR = blueprintToIR(app.blueprint)
  validateIR(appIR)

  // persist version
  store.appendVersion(app.id, appIR)

  // Generated CRUD routes
  const routes = generateRoutes(appIR.tables)
  const handlers = generateRouteHandlers(routes)
  setRouteHandlers(handlers)

  // ---- APIs ----

  registerRoute({
    method: "GET",
    path: "/api/apps",
    handler: async () => getProjects(),
  })

  registerRoute({
    method: "GET",
    path: "/api/apps/versions",
    handler: async (req) => {
      const { query } = url.parse(req.url ?? "", true)
      const appId = query.appId as string
      return store.listVersions(appId)
    },
  })

  registerRoute({
    method: "GET",
    path: "/api/apps/versions/diff",
    handler: async (req) => {
      const { query } = url.parse(req.url ?? "", true)
      const appId = query.appId as string

      const versions = store.listVersions(appId)
      if (versions.length < 2) {
        return { message: "Not enough versions to diff" }
      }

      const prev = store.loadVersion(appId, versions[versions.length - 2].versionId)
      const next = store.loadVersion(appId, versions[versions.length - 1].versionId)

      return diffIRVersions(prev, next)
    },
  })

  // ---- Generate standalone app ----

  const source = generateHttpApp(appIR)
  const outDir = path.resolve("generated", app.name)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, "app.ts"), source, "utf8")

  startServer(3000)
}

runFactory()
