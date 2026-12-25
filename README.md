# Chickpea BD — ছোলা

Offline bilingual (EN/বাংলা) guide to chickpea (*Cicer arietinum*, locally
**chhola / ছোলা**) in Bangladesh: the rabi pulse whose area collapsed to a
fraction of its 1980s base while imports grew to hundreds of thousands of
tonnes.

> ⚠ **Figures here come from different sources and years** — national
> average, variety summaries, single trials, USDA nutrition. Every number
> is source-labelled and conflicting figures are kept apart, **never
> averaged**. Dry and cooked nutrition values are not comparable
> gram-for-gram. This app is an educational guide, not agronomic or
> medical advice.

**Factory run #743** · Muse Project Factory Ω · 2026-12-25 (14:00 slot, Asia/Dhaka)
**Live site:** https://fahad3235.github.io/chickpea-bd/

## Why this project (uniqueness note)

BJAR 50(2) (June 2025, using BBS) indexes chickpea area at only **5.8%**
and production at **8.6%** of the 1984–93 base (87,506 ha / 63,048.5 t /
0.724 t/ha); 2022–23 output was ~4.67 thousand tonnes at 1.16 t/ha, while
2021 dry-chickpea imports were 354.14 thousand tonnes (USD 210.94m,
FAOStat). BARI released a long variety line (Chola-2…-9, early Chola-11)
that most chhola eaters never hear about. A bilingual, offline,
source-labelled guide with an honest planner did not exist in the factory
catalogue: stem checks for **chickpea / chhola / cicer** found one
incidental seed-rate mention in the ledger, no existing build directory,
and GitHub searches for all three stems returned `total_count: 0`.

## Features

1. **Guide** — 8 source-labelled facts (rabi identity + desi/kabuli, area
   collapse, small harvest vs big imports, 20 Nov–10 Dec sowing window,
   spacing/seed rate, variety adoption, early Chola-11 + trial-only 2.42
   t/ha, USDA dry-vs-cooked nutrition), each in EN + বাংলা.
2. **Varieties** — BARI Chola-2 (Baral), -3 (Barendra), -4 (Jorafool), -5,
   -9 and early -11 with search and Early / Barind / Wilt-resistant /
   High-yield filters (tags only where a source supports them), plus the
   13 further BAMIS-listed names (BARI Chola-6/7/8, Binchola-1…3,
   Nishchola-4…8, Hyprochola, BSMRU-1) with no invented detail.
3. **Planner** — area in decimal/bigha/acre/hectare (1 bigha = 33 decimal,
   1 acre = 100 decimal, 1 ha = 247.105 decimal); seed kg range by method
   (rows 45–50, broadcast 50–60 kg/ha); yield as four *separately labelled*
   scenarios (national 1.16, Chola-2 1.3–1.6, Chola-3/-4 1.8–2.0, Chola-11
   1.2–1.5 t/ha — never averaged); sowing-date flag (BAMIS window /
   Barind-early / late / off-season); harvest window from the chosen
   variety's sourced maturity range (none invented for Chola-5/-9).
4. **Nutrition scaler** — USDA FoodData Central dry raw (FDC 173756:
   378 kcal, 20.5 g protein, 12.2 g fibre, 557 mcg folate per 100 g) and
   boiled cooked (FDC 173757: 164 kcal, 8.86 g protein, 7.6 g fibre per
   100 g) behind a dry/cooked toggle, labelled not-comparable.
5. **Harvest / kitchen log** — place/date/kg/use with validation (place
   required, no future dates, kg cap), localStorage persistence,
   delete-one, strict JSON export/import (every entry re-validated),
   typed-`DELETE` erase-all, empty state.
6. **Quiz** — 8 bilingual questions from the verified facts, instant
   feedback with explanations, best score persisted.
7. **EN/বাংলা toggle** — persisted, Bengali digits in বাংলা mode,
   responsive down to 390 px, empty/error states throughout.

## Stack

Vanilla HTML/CSS/JS. No dependencies, no build step, zero network
requests. `js/core.js` holds data + pure functions (require-able in Node
for tests); `js/app.js` is the DOM layer.

## Prerequisites

Any modern browser. Node.js only to run the tests.

## Install / run locally

```bash
git clone https://github.com/fahad3235/chickpea-bd.git
cd chickpea-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Development

Edit the text files and reload — there is no build. Keep new facts
source-labelled in `js/core.js` and add a matching test.

## Environment

No environment variables, no secrets, no API keys. All state lives in
`localStorage` (`chickpea-lang`, `chickpea-log`, `chickpea-best`).

## Testing

```bash
node tests/run-tests.js   # unit tests for js/core.js
node tests/smoke.mjs      # headless-Chromium CDP smoke, 1280px + 390px, file://
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from the repo root:
https://fahad3235.github.io/chickpea-bd/ . Any static host works; the app
also runs from `file://` fully offline.

## Sources

- Bangladesh Journal of Agricultural Research 50(2), June 2025 — BBS area/
  production/yield (2022–23: ~4.04k ha, ~4.67k t, 1.16 t/ha; 1984–93 base
  index; 2014–23 at 5.8% area / 8.6% production), FAOStat 2021 imports
  (354.14k t, USD 210.94m), BARI Chola-2…-6 adoption late 1980s–90s.
- BAMIS chickpea page — variety list (BARI Chola-2…9, Binchola-1…3,
  Nishchola-4…8, Hyprochola, BSMRU-1), sowing 20 Nov–10 Dec
  (5–25 Agrahayan), rows 40 cm, seed spacing 5–6 cm, depth 2–3 cm,
  protein ~20–25%.
- Agro News Today variety summary — Barind sowing late Oct–early Nov;
  Chola-2/-3/-4 seed weight, cooking time, protein, maturity, yield,
  wilt resistance; seed rates 45–50 (rows) / 50–60 (broadcast) kg/ha.
- Aktar-Uz-Zaman et al. 2023 — BARI Chola-11 (100–106 d maturity, 47–55 d
  to 50% flowering, 49–57 cm, 37–50 pods/plant, 100-seed 19.5–20.6 g,
  1,200–1,500 kg/ha, rice–rice fit; trials 2014–15 to 2017–18).
- BARI/SAU sowing-window study 2025 — 20 Nov sowing best vs 30 Nov/10 Dec;
  late sowing cuts yield; Chola-11 more resilient, Chola-5 better optimal.
- Rajshahi University trial 2024 — BARI Chola-9 at 2.42 t/ha in that trial
  only (labelled trial-only everywhere it appears); Kabuli/Desi gene pools.
- USDA FoodData Central — 173756 raw mature seeds and 173757 boiled
  cooked, per 100 g.
- Desi vs kabuli as the two broad types: general knowledge, labelled as such.

## Limitations

- Variety detail is limited to what the sources above state; Chola-5/-9
  have no maturity range in them, so no harvest window is shown for those.
- Yield scenarios are reference ranges from their sources, not a forecast
  for any specific field; the Rajshahi 2.42 t/ha is one trial.
- Nutrition values are USDA reference entries, not Bangladeshi lab data.
- Log data is per-browser localStorage only (export JSON to move it).

## Status

Factory run #743, 2026-12-25 14:00 slot. Built and tested locally
(see `TEST_RESULTS.md`); publication state is recorded in the factory
ledger by the parent run.
