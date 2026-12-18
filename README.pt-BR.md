# ARA 1737 · Golf Round Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Percorra o fairway buraco a buraco e leia sua volta.

## O que faz

Placar de golfe, seleção de tacos e notas do campo — TypeScript, local-first, trilingual interface (EN/PT/ES, English by default, preference saved in localStorage), dark premium UI: fairway hole map (accent `#f87171`).

## Demo (offline, determinística)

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

Por buraco: placar contra o par (birdie/par/bogey…), putts, taco de saída, fairway acertado (só par 4/5) e green in regulation. Totais, contagens de fairway/GIR e o taco de saída mais usado fecham a volta.

## Print da interface

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

Zero dependências, só biblioteca padrão. O servidor escuta **somente** em `127.0.0.1:17370`.

```console
make demo      # deterministic offline demo
make serve     # http://127.0.0.1:17370/
make check     # tests + deterministic chart diff
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1737","porta":17370}`
- `GET /api/demo` → demo result JSON
- `POST /api/round` → analysis JSON (`metrics`, `rows`, `warnings`)

## Testes

`make check` runs the full suite (core math, validation, deterministic demo/chart, trilingual UI dictionaries with identical keys, README links) in a clean copy.

## Privacidade

Tudo roda localmente: sem nuvem, sem CDN, sem telemetria, sem chamadas externas. Seus dados nunca saem da sua máquina.

## Limites honestos

Apoio de planejamento com fórmulas fixas e documentadas e dados fictícios de demo (data de referência 2026-12-18). Não substitui treinador, regras oficiais da federação nem orientação médica — pare e procure cuidado profissional se sentir dor. Confira regras oficiais de placar/handicap na sua federação.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
