import * as http from "http";
import * as url from "url";

const PORT = 4000;

const db: Record<string, any[]> = {
  orders: [],
};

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
  if (req.method === "GET" && pathname === "/api/orders") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(db.orders));
    return;
  }
  if (req.method === "POST" && pathname === "/api/orders") {
    let body = "";
    req.on("data", c => body += c);
    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        const record = { id: id(), ...data };
        db.orders.push(record);
        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify(record));
      } catch {
        res.writeHead(400);
        res.end("Invalid JSON");
      }
    });
    return;
  }
  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log("Generated App running on port", PORT);
});