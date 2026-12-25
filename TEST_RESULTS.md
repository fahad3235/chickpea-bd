# Test results — Chickpea BD (factory run #743)

Run 2026-12-25, from the build directory. Real output, nothing invented.

## Unit tests — `node tests/run-tests.js`

**UNIT 58/58** (exit 0). Covers: data integrity (8 bilingual sourced facts,
6 detailed + 13 listed varieties, sourced-only tags, early = Chola-11 only,
barind = Chola-3 only, 8 quiz questions); nutrition hand-verified against
USDA per-100 g (dry 100 g = 378 kcal / 20.5 g protein / 557 mcg folate;
cooked 200 g = 328 kcal / 17.7 g protein; cooked carries no dry-only
fields; grams/form validation); planner hand-verified (1 bigha = 0.1335 ha,
row seed 6–6.7 kg, national scenario 155 kg, Chola-3/-4 scenario 240–267 kg;
1 ha broadcast seed 50–60 kg and all four labelled scenarios; 100 decimal =
1 acre; area/unit/method validation); sowing flags (20 Nov & 10 Dec in,
1 Nov barind-early, 15 Dec late, 15 Apr off, impossible date rejected);
harvest window (2026-11-20 + Chola-11 100–106 d = 2027-02-28 → 2027-03-06;
no maturity invented for Chola-5); log validation (trim, future date, kg
cap 100,000) and summary; quiz scoring; Bengali digits/formatting.

## Browser smoke — `node tests/smoke.mjs`

**SMOKE 48/48** (exit 0). Headless Chromium (Playwright headless shell)
over CDP on `file://`, at 1280 px and 390 px, 24 checks each: title, 5
tabs, ছোলা visible, never-average warning, 8 fact cards, no horizontal
overflow, nutrition dry 378 / cooked-200 g 328 / invalid rejected,
varieties listed incl. Hyprochola, early filter isolates Chola-11,
planner seed range 6–6.7 kg, labelled scenarios, in-window flag, harvest
window 2027-02-28, invalid planner rejected, log empty state → add →
persisted → invalid rejected, quiz 24 options → scored, বাংলা toggle,
**zero network requests, zero page errors** at both widths.

## Repairs

None needed — both suites passed on first run (0 repair cycles used).
