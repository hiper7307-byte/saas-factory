import * as http from "http";
import * as url from "url";

const PORT = 4000;

const db = {
  orders: [],
};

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

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`Generated App running on port ${PORT}`);
});