import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync } from "node:fs"; import { PAGINA } from "../src/pagina.ts";
test("page trilingual selector + storage", () => {
  for (const s of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage","ara1737-lang"]) assert.ok(PAGINA.includes(s), s);
  for (const k of ['"tagline"','"runDemo"','"analyze"','"m1"','"limits"'])
    assert.equal(PAGINA.split(k + ":").length - 1, 3, k); });
test("readmes exist and link each other", () => {
  for (const f of ["README.md","README.pt-BR.md","README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const l of ["README.md","README.pt-BR.md","README.es.md","assets/demo.gif"]) assert.ok(t.includes(l), f + " " + l); } });
