import type { ApplicationIR } from "../ir/index.js";


export function generateHttpApp(app: ApplicationIR): string {
  const lines: string[] = [];

  lines.push(`import * as http from "http";`);
  lines.push(`import * as url from "url";`);
  lines.push("");
  lines.push(`const PORT = 4000;`);
  lines.push("");
  lines.push(`const db: Record<string, any[]> = {`);

  for (const table of app.tables) {
    lines.push(`  ${table.name}: [],`);
  }

  lines.push(`};`);
  lines.push("");
  lines.push(`function id() {`);
  lines.push(`  return Math.random().toString(36).slice(2);`);
  lines.push(`}`);
  lines.push("");
  lines.push(`const server = http.createServer((req, res) => {`);
  lines.push(`  if (!req.url || !req.method) {`);
  lines.push(`    res.writeHead(400);`);
  lines.push(`    res.end("Bad request");`);
  lines.push(`    return;`);
  lines.push(`  }`);
  lines.push(`  const { pathname } = url.parse(req.url, true);`);

  for (const table of app.tables) {
    const path = `/api/${table.name}`;

    lines.push(`  if (req.method === "GET" && pathname === "${path}") {`);
    lines.push(`    res.writeHead(200, { "Content-Type": "application/json" });`);
    lines.push(`    res.end(JSON.stringify(db.${table.name}));`);
    lines.push(`    return;`);
    lines.push(`  }`);

    lines.push(`  if (req.method === "POST" && pathname === "${path}") {`);
    lines.push(`    let body = "";`);
    lines.push(`    req.on("data", c => body += c);`);
    lines.push(`    req.on("end", () => {`);
    lines.push(`      try {`);
    lines.push(`        const data = JSON.parse(body || "{}");`);
    lines.push(`        const record = { id: id(), ...data };`);
    lines.push(`        db.${table.name}.push(record);`);
    lines.push(`        res.writeHead(201, { "Content-Type": "application/json" });`);
    lines.push(`        res.end(JSON.stringify(record));`);
    lines.push(`      } catch {`);
    lines.push(`        res.writeHead(400);`);
    lines.push(`        res.end("Invalid JSON");`);
    lines.push(`      }`);
    lines.push(`    });`);
    lines.push(`    return;`);
    lines.push(`  }`);
  }

  lines.push(`  res.writeHead(404);`);
  lines.push(`  res.end("Not found");`);
  lines.push(`});`);
  lines.push("");
  lines.push(`server.listen(PORT, () => {`);
  lines.push(`  console.log("Generated App running on port", PORT);`);
  lines.push(`});`);

  return lines.join("\n");
}
