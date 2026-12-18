# ARA 1737 · Golf Round Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Recorre la calle hoyo a hoyo y lee tu vuelta.

## Qué hace

Marcador de golf, selección de palos y notas del campo — TypeScript, local-first, trilingual interface (EN/PT/ES, English by default, preference saved in localStorage), dark premium UI: fairway hole map (accent `#f87171`).

## Demo (sin conexión, determinista)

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

Por hoyo: marcador contra el par (birdie/par/bogey…), putts, palo de salida, calle acertada (solo par 4/5) y green in regulation. Los totales, los conteos de calle/GIR y el palo de salida más usado cierran la vuelta.

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

Cero dependencias, solo biblioteca estándar. El servidor escucha **solo** en `127.0.0.1:17370`.

```console
make demo      # deterministic offline demo
make serve     # http://127.0.0.1:17370/
make check     # tests + deterministic chart diff
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1737","porta":17370}`
- `GET /api/demo` → demo result JSON
- `POST /api/round` → analysis JSON (`metrics`, `rows`, `warnings`)

## Pruebas

`make check` runs the full suite (core math, validation, deterministic demo/chart, trilingual UI dictionaries with identical keys, README links) in a clean copy.

## Privacidad

Todo funciona localmente: sin nube, sin CDN, sin telemetría, sin llamadas externas. Tus datos nunca salen de tu máquina.

## Límites honestos

Ayuda de planificación con fórmulas fijas y documentadas y datos ficticios de demo (fecha de referencia 2026-12-18). No sustituye a un entrenador, las reglas oficiales de la federación ni el consejo médico: detente y busca atención profesional si sientes dolor. Verifica las reglas oficiales de marcador/hándicap con tu federación.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
