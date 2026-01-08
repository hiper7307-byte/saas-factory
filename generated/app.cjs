"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// generated/app.ts
const http = require("http");
const url = require("url");
const PORT = 4000;
// In-memory data store (per table)
const db = {
    orders: [],
};
// Simple ID generator
function id() {
    return Math.random().toString(36).slice(2);
}
const server = http.createServer((req, res) => {
    if (!req.url || !req.method) {
        res.writeHead(400);
        res.end("Bad request");
        return;
    }
    const { pathname } = url.parse(req.url, true);
    // ---- GET /api/orders ----
    if (req.method === "GET" && pathname === "/api/orders") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(db.orders));
        return;
    }
    // ---- POST /api/orders ----
    if (req.method === "POST" && pathname === "/api/orders") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            try {
                const data = JSON.parse(body || "{}");
                const record = { id: id(), ...data };
                db.orders.push(record);
                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify(record));
            }
            catch {
                res.writeHead(400);
                res.end("Invalid JSON");
            }
        });
        return;
    }
    // ---- fallback ----
    res.writeHead(404);
    res.end("Not found");
});
server.listen(PORT, () => {
    console.log(`Generated App running on port ${PORT}`);
    console.log("Tables:", Object.keys(db).join(", "));
});
