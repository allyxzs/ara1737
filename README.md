# ARA 1737 · Golf Round Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Walk the fairway hole by hole and read your round.

## What it does

Golf score, club selection and course notes — TypeScript, local-first, trilingual interface (EN/PT/ES, English by default, preference saved in localStorage), dark premium UI: fairway hole map (accent `#f87171`).

## Demo (offline, deterministic)

```console
$ ./bin/ara1737 demo
{
  "agent": "ara1737",
  "headline": "38 strokes (+2 vs par 36), 17 putts, fairways 5/7, GIR 5/9, most-used tee club: driver (5x).",
  "metrics": {
    "m1": "38",
    "m2": "+2",
    "m3": "17"
  },
```

Input example ([exemplo/volta.json](exemplo/volta.json)):

```json
{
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
}
```

```console
$ ./bin/ara1737 round exemplo/volta.json
```

Per hole: score vs par (birdie/par/bogey…), putts, tee club, fairway hit (par 4/5 only) and green in regulation. Totals, fairway/GIR counts and the most-used tee club close the round.

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

Zero dependencies, standard library only. The server binds **only** to `127.0.0.1:17370`.

```console
make demo      # deterministic offline demo
make serve     # http://127.0.0.1:17370/
make check     # tests + deterministic chart diff
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1737","porta":17370}`
- `GET /api/demo` → demo result JSON
- `POST /api/round` → analysis JSON (`metrics`, `rows`, `warnings`)

## Tests

`make check` runs the full suite (core math, validation, deterministic demo/chart, trilingual UI dictionaries with identical keys, README links) in a clean copy.

## Privacy

Everything runs locally: no cloud, no CDN, no telemetry, no external network calls. Your data never leaves your machine.

## Honest limits

Planning aid with fixed, documented formulas and fictional demo data (reference date 2026-12-18). It does not replace a coach, official federation rules, or medical advice — stop and seek professional care if you feel pain. Verify official scoring/handicap rules with your federation.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
