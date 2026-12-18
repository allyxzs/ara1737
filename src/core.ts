// ARA 1737 Golf Round Notebook — core (stdlib only, erasable types for Node 22+).
export const AGENT = "ara1737"; export const PORT = 17370; export const VERSION = "1.0.0";
export interface Hole { hole: number; par: number; strokes: number; putts: number; fairway: boolean; gir: boolean; club: string }
export interface Input { holes: Hole[] }
export interface Row { label: string; value: number; note: string }
export interface Result { agent: string; headline: string; metrics: { m1: string; m2: string; m3: string }; rows: Row[]; warnings: string[] }
export const DEMO: Input = {
 "holes": [
  {
   "hole": 1,
   "par": 4,
   "strokes": 5,
   "putts": 2,
   "fairway": true,
   "gir": false,
   "club": "driver"
  },
  {
   "hole": 2,
   "par": 3,
   "strokes": 3,
   "putts": 2,
   "fairway": false,
   "gir": true,
   "club": "7-iron"
  },
  {
   "hole": 3,
   "par": 5,
   "strokes": 4,
   "putts": 1,
   "fairway": true,
   "gir": true,
   "club": "driver"
  },
  {
   "hole": 4,
   "par": 4,
   "strokes": 4,
   "putts": 2,
   "fairway": true,
   "gir": true,
   "club": "3-wood"
  },
  {
   "hole": 5,
   "par": 4,
   "strokes": 6,
   "putts": 3,
   "fairway": false,
   "gir": false,
   "club": "driver"
  },
  {
   "hole": 6,
   "par": 3,
   "strokes": 2,
   "putts": 1,
   "fairway": false,
   "gir": true,
   "club": "9-iron"
  },
  {
   "hole": 7,
   "par": 5,
   "strokes": 5,
   "putts": 2,
   "fairway": true,
   "gir": false,
   "club": "driver"
  },
  {
   "hole": 8,
   "par": 4,
   "strokes": 4,
   "putts": 2,
   "fairway": true,
   "gir": true,
   "club": "hybrid"
  },
  {
   "hole": 9,
   "par": 4,
   "strokes": 5,
   "putts": 2,
   "fairway": false,
   "gir": false,
   "club": "driver"
  }
 ]
};
const NAMES: Record<number,string> = { [-3]:"albatross", [-2]:"eagle", [-1]:"birdie", 0:"par", 1:"bogey", 2:"double bogey" };
export function holeName(diff: number): string { return NAMES[diff] ?? (diff > 2 ? `+${diff}` : `${diff}`); }
export function analyze(input: Input): Result {
  const holes = input?.holes;
  if (!Array.isArray(holes) || holes.length === 0) throw new Error("holes must be a non-empty array");
  const seen = new Set<number>();
  for (const h of holes) {
    if (!Number.isInteger(h.hole) || h.hole < 1 || h.hole > 18 || seen.has(h.hole)) throw new Error(`invalid or repeated hole ${h.hole}`);
    seen.add(h.hole);
    if (![3,4,5].includes(h.par)) throw new Error(`hole ${h.hole}: par must be 3, 4 or 5`);
    if (!(h.strokes >= 1) || !(h.putts >= 0) || h.putts > h.strokes) throw new Error(`hole ${h.hole}: strokes/putts out of range`);
    if (!h.club) throw new Error(`hole ${h.hole}: club is required`);
  }
  const sorted = [...holes].sort((x,y) => x.hole - y.hole);
  const strokes = sorted.reduce((s,h) => s+h.strokes, 0), par = sorted.reduce((s,h) => s+h.par, 0);
  const putts = sorted.reduce((s,h) => s+h.putts, 0);
  const par45 = sorted.filter(h => h.par > 3), fw = par45.filter(h => h.fairway).length;
  const gir = sorted.filter(h => h.gir).length;
  const clubs = new Map<string,number>();
  for (const h of sorted) clubs.set(h.club, (clubs.get(h.club) ?? 0) + 1);
  const topClub = [...clubs.entries()].sort((x,y) => y[1]-x[1])[0];
  const rows = sorted.map(h => ({ label: `Hole ${h.hole} (par ${h.par})`, value: h.strokes - h.par,
    note: `${holeName(h.strokes-h.par)} · ${h.putts} putts · ${h.club}${h.gir ? " · GIR" : ""}` }));
  const warnings: string[] = [];
  if (sorted.length < 18) warnings.push(`Partial round: ${sorted.length} of 18 holes logged.`);
  if (putts / sorted.length > 2) warnings.push("Over 2 putts per hole on average — green reading practice may help.");
  const vs = strokes - par;
  return { agent: AGENT,
    headline: `${strokes} strokes (${vs >= 0 ? "+" : ""}${vs} vs par ${par}), ${putts} putts, fairways ${fw}/${par45.length}, GIR ${gir}/${sorted.length}, most-used tee club: ${topClub[0]} (${topClub[1]}x).`,
    metrics: { m1: String(strokes), m2: (vs >= 0 ? "+" : "") + vs, m3: String(putts) }, rows, warnings };
}
