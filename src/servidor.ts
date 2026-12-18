import { createServer } from "node:http";
import { analyze, DEMO, PORT } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (url === "/") { res.writeHead(200, {"Content-Type":"text/html; charset=utf-8"}); res.end(PAGINA); return; }
    if (url === "/api/health") { res.writeHead(200, {"Content-Type":"application/json"});
      res.end(JSON.stringify({ ok: true, agente: "ara1737", porta: 17370 })); return; }
    if (url === "/api/demo") { res.writeHead(200, {"Content-Type":"application/json"});
      res.end(JSON.stringify(analyze(DEMO), null, 2)); return; }
    if (url === "/api/round" && req.method === "POST") {
      let body = ""; req.on("data", c => { body += c; if (body.length > 1e6) req.destroy(); });
      req.on("end", () => { try { res.writeHead(200, {"Content-Type":"application/json"});
        res.end(JSON.stringify(analyze(JSON.parse(body)), null, 2)); }
        catch (e) { res.writeHead(400, {"Content-Type":"application/json"});
          res.end(JSON.stringify({ error: String(e instanceof Error ? e.message : e) })); } });
      return; }
    res.writeHead(404); res.end("not found");
  });
}
export function serve(): void { makeServer().listen(PORT, "127.0.0.1",
  () => console.log(`ARA 1737 Golf Round Notebook at http://127.0.0.1:${PORT}/`)); }
