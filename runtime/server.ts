import http from "http";
import fs from "fs";
import path from "path";
import { URL } from "url";

export type RouteHandler = {
  method: string;
  path: string;
  handler: (req: http.IncomingMessage) => Promise<any> | any;
};

const explicitRoutes: RouteHandler[] = [];
let generatedRoutes: RouteHandler[] = [];

export function registerRoute(route: RouteHandler) {
  explicitRoutes.push(route);
}

export function setRouteHandlers(routes: RouteHandler[]) {
  generatedRoutes = routes;
}

export function startServer(port: number) {
  const server = http.createServer(async (req, res) => {
    if (!req.url || !req.method) {
      res.writeHead(400);
      res.end("Bad request");
      return;
    }

    const parsed = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsed.pathname;
    const method = req.method.toUpperCase();

    // 1️⃣ Frontend
    if (method === "GET" && pathname === "/") {
      const file = path.join(process.cwd(), "frontend", "index.html");
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(fs.readFileSync(file, "utf8"));
      return;
    }

    // 2️⃣ Explicit routes
    const explicit = explicitRoutes.find(
      r => r.method === method && r.path === pathname
    );

    if (explicit) {
      const result = await explicit.handler(req);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(result, null, 2));
      return;
    }

    // 3️⃣ Generated routes
    const generated = generatedRoutes.find(
      r => r.method === method && r.path === pathname
    );

    if (generated) {
      const result = await generated.handler(req);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(result, null, 2));
      return;
    }

    // 4️⃣ Fallback
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  });

  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}
