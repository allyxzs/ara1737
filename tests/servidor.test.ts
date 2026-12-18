import { test } from "node:test"; import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";
test("health + demo endpoints", async () => {
  const srv = makeServer(); await new Promise<void>(r => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try { const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.equal(h.agente, "ara1737"); assert.equal(h.porta, 17370);
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(d.metrics.m1, "38"); } finally { srv.close(); } });
