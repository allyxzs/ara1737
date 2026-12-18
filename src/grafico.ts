import { analyze, DEMO } from "./core.ts";
// Deterministic SVG bar chart of score vs par per hole.
export function graficoSVG(): string {
  const r = analyze(DEMO); const max = Math.max(1, ...r.rows.map(x => Math.abs(x.value)));
  const h = 90 + r.rows.length * 34; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}"><rect width="760" height="${h}" fill="#0a0e14"/>`;
  s += `<text x="28" y="42" font-family="sans-serif" font-size="24" font-weight="bold" fill="#e8eef6">ARA 1737 · Golf Round Notebook (vs par)</text>`;
  r.rows.forEach((row, i) => { const y = 70 + i*34, w = Math.round(Math.abs(row.value)/max*300);
    s += `<text x="28" y="${y+16}" font-family="sans-serif" font-size="15" fill="#a9b8ca">${row.label}</text>`;
    s += `<rect x="300" y="${y}" width="${Math.max(w,4)}" height="20" rx="7" fill="#f87171"/>`;
    s += `<text x="${312+Math.max(w,4)}" y="${y+16}" font-family="sans-serif" font-size="15" fill="#e8eef6">${row.value >= 0 ? "+" : ""}${row.value}</text>`; });
  return s + "</svg>\n";
}
