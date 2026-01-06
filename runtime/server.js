import http from "http";
import fs from "fs";
import path from "path";
const explicitRoutes = [];
let generatedHandlers = [];
// -------- PUBLIC API --------
export function registerRoute(route) {
    explicitRoutes.push(route);
}
export function setRouteHandlers(handlers) {
    generatedHandlers = handlers;
}
export function startServer(port) {
    const server = http.createServer(async (req, res) => {
        if (!req.url || !req.method) {
            res.writeHead(400);
            res.end("Bad request");
            return;
        }
        const method = req.method.toUpperCase();
        const url = req.url;
        // 1️⃣ Serve frontend at "/"
        if (method === "GET" && url === "/") {
            const indexPath = path.join(process.cwd(), "frontend", "index.html");
            fs.readFile(indexPath, (err, data) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "text/plain" });
                    res.end("Failed to load index.html");
                    return;
                }
                res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
                res.end(data);
            });
            return;
        }
        // 2️⃣ Explicit routes (versions, diff, etc.)
        const explicit = explicitRoutes.find(r => r.method === method && r.path === url);
        if (explicit) {
            const result = await explicit.handler(req);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(result, null, 2));
            return;
        }
        // 3️⃣ Generated CRUD routes
        const generated = generatedHandlers.find(r => r.method === method && r.path === url);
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
//# sourceMappingURL=server.js.map