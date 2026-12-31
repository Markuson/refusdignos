---
title: "Interactive map of the refuges"
ticket: ""
source: "_bmad-output/initiative-visual-redesign/spec-refuge-map.md"
status: built
interactive: true
review: "low (inline)"
baseline_revision: "5b9ddb19e0d209822570753aa642d774ff6ed708"
---

# Interactive map of the refuges: result

`pnpm lint`, `pnpm check`, `pnpm test` (93 tests) and `pnpm build` pass. Browser checks ran on the built site with Chromium; Keystatic checks ran on a disposable copy of the project.

## Rulings

- **Own coordinate field in Keystatic.** `fields.number()` rounds to three decimals and writes the rounded number back when the editor leaves the field, which breaks REQ-04. If a later Keystatic version fixes it, `coordinate-field.tsx` can go.
- **Grouping is stricter than in the mockup.** The mockup lets some pins overlap; REQ-13 does not. The page opens with fewer, larger groups.
- **Pins that still overlap at the maximum zoom stand side by side** (REQ-15), up to a few tens of metres from their stored position on screen. The stored value does not change.
- **`@types/leaflet` is a development dependency.** Leaflet ships no types. It is still the only new runtime dependency.

## Verification & AC Proof

| ID | Implementation | Check | Observed result |
| --- | --- | --- | --- |
| REQ-01 | `keystatic.config.ts` | Local Keystatic | Group after "Capacidad"; clearing both fields stores an empty group |
| REQ-02 | `src/lib/coordinate.ts` | Unit test; 91 and 181 in Keystatic | Save blocked, message in Spanish |
| REQ-03 | `keystatic.config.ts` | Reading | Text covers empty fields, Google Maps and the minus sign |
| REQ-04 | `src/components/admin/coordinate-field.tsx` | Tab through both fields, edit "Altitud", save, `git diff` | Only `altitud` changes |
| REQ-05 | `docs/GUIA_CLIENTE_KEYSTATIC.md` | Reading | Both fields and a how-to section |
| REQ-06 | `src/lib/refugio.ts` | Unit test, `0` included; build with longitude `0` | Pin present |
| REQ-07 | `src/content/config.ts`, `src/lib/refugio.ts` | Build with an empty group, one number and no value; build with latitude 91 | First three pass, list only; 91 fails and names `es-plans.md` |
| REQ-08 | `src/components/RefugeMap.astro` | Build without positions | No frame, no gap, 17 cards, no map code |
| REQ-09 | `src/content/refugios/*.md` | Content test; diff | 13 files with the listed values, 4 without |
| REQ-10 | `src/components/RefugeMap.astro` | Screenshots at 1360 and 390 px | Matches the mockup |
| REQ-11 | `src/lib/refuge-map.ts` | Browser | All 13 refuges framed |
| REQ-12 | `src/components/RefugeMap.astro` | Browser | Logo pin; refuge name as accessible name |
| REQ-13 | `src/lib/pin-groups.ts` | Unit test; browser | No overlap; group shows its number |
| REQ-14 | `src/lib/refuge-map.ts` | Keyboard and mouse | Zooms in; focus moves to a pin of the group |
| REQ-15 | `src/lib/pin-groups.ts` | Unit test; two refuges at one position in the browser | Both open |
| REQ-16 | `src/components/RefugeMap.astro` | Es Plans at both widths | Photo, name, location, 1560 m, 20-25 personas, link works |
| REQ-17 | `src/components/RefugeMap.astro` | Fuenfría at both widths | Capacity omitted |
| REQ-18 | `src/lib/refuge-map.ts` | Keyboard | Focus returns to the pin with Escape and with the button |
| REQ-19 | `src/components/RefugeMap.astro` | Browser | Three buttons work |
| REQ-20 | `src/lib/refuge-map.ts` | Wheel; emulated finger | Page scrolls, map still. Real phone: NOT VERIFIED |
| REQ-21 | `src/lib/refuge-map.ts` | Ctrl and wheel; two emulated fingers | Zooms and moves. Real phone and Cmd key: NOT VERIFIED |
| REQ-22 | `src/lib/refuge-map.ts` | Screenshots | Credit with both links |
| REQ-23 | `src/lib/refuge-map.ts` | `opentopomap.org` blocked | Pins, card and list work |
| REQ-24 | `src/components/RefugeMap.astro` | JavaScript off | List only, no frame |
| REQ-25 | `src/components/RefugeMap.astro`, `src/lib/refuge-map.ts` | Five round trips, some in the middle of a zoom | One map, no errors |
| REQ-26 | `src/lib/refuge-map.ts` | Reduced motion emulated | Group and arrow keys jump at once |
| REQ-27 | `src/pages/legal/privacidad.astro` | Reading | Wording approved by the owner on 2026-12-31 |
| INV-1 | `src/pages/refugios/index.astro` | Browser | 17 cards |
| INV-2 | `src/lib/refugio.ts` | Unit test | No position is guessed |
| INV-3 | `src/components/RefugeMap.astro` | Keyboard; colours from DESIGN.md | Reachable. Contrast by palette, not measured with a tool |
| INV-4 | `src/components/RefugeMap.astro` | 360, 390, 768 and 1360 px | No sideways scroll |
| INV-5 | `src/components/RefugeMap.astro` | Network on home, one refuge and Proyecto | No map code, no tiles |

## Review

Low level, inline. No independent review yet. Defects found and fixed while checking: logo hidden behind the pin, one finger did not scroll the page, Leaflet error when leaving during a zoom, open pin under the credit on phones, coordinate field unreadable in the dark theme of Keystatic.
