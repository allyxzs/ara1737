import { readFileSync } from "node:fs";
import { analyze, DEMO, VERSION } from "./core.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2).filter(x => !x.startsWith("--lang="));
const cmd = args[0];
try {
  if (cmd === "--version" || cmd === "version") console.log(`ara1737 ${VERSION}`);
  else if (cmd === "demo") console.log(JSON.stringify(analyze(DEMO), null, 2));
  else if (cmd === "round") { if (!args[1]) throw new Error("missing file");
    console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf8"))), null, 2)); }
  else if (cmd === "grafico") process.stdout.write(graficoSVG());
  else if (cmd === "serve") serve();
  else { console.error("usage: ara1737 demo|round <file.json>|grafico|serve|--version"); process.exit(2); }
} catch (e) { console.error("error:", e instanceof Error ? e.message : e); process.exit(1); }
