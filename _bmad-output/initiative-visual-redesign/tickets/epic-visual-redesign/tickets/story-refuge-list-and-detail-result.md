---
title: 'Refuge list and detail'
type: feature
ticket: '2'
created: '2026-12-31'
status: done
baseline_revision: '4802d5f45ef3f98c7dcf135a8404d16f5c31d51e'
route: full
route_source: auto
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
followup_review_recommended: false
context:
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
  - CLAUDE.md
warnings: [oversized]
deferred: []
---

<intent-contract>

## Intent

**Traces:** REQ-07, REQ-08, REQ-09, REQ-10, REQ-11, INV-1, INV-2, INV-3

**Problem:** The refuge list, the refuge detail and the enlarged photo still have the old look: rounded cards, emoji icons, a black viewer. Altitudes appear in whatever form the content file uses.

**Approach:** Give the three screens the approved design on top of the shared look of story 1.1, format altitudes when they are shown, and rebuild the viewer so it handles focus and keeps working after page transitions.

## Boundaries & Constraints

**Always:**
- INV-1: keep sections, section order, copy, URLs and SEO metadata.
- INV-2: WCAG AA contrast, visible keyboard focus and reduced motion respected.
- INV-3: no sideways scroll from 360 px upwards.
- Content files keep their altitude text as it is. The transition between a card and its detail page still works (`transition:name` on photo and title).
- DESIGN.md is the contract; the mockups decide only where it is silent.

**Never:**
- No new copy or content corrections, no new project dependency, no schema or admin panel change.
- No redesign of Proyecto and Colaboradores (1.3) or Únete, Contacto and legal pages (1.4), and no change to the home page.
- No commit, push or change to ticket files by the implementer.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| REQ-07 | List | `/refugios` at 1360 and 390 px | 17 cards, each with photo, title, location and altitude; matches the mockup | No error expected |
| REQ-08 | Detail, 3 and 8 photos | La Estiva and Hortalán at 1360 and 390 px | Matches the mockup with both photo counts | No error expected |
| REQ-09 | Missing data | Fuenfría: no capacity, no dedication | Neither appears; no empty gap, on the card or the detail | `COMPLETAR` counts as missing, as today |
| REQ-10 | Altitude forms | `1265m`, `1320`, `1640 m` | `1265 m`, `1320 m`, `1640 m` | No error expected |
| REQ-10 | Not a plain number | Any other text | Shown unchanged | No error expected |
| REQ-11 | Viewer controls | Each button; arrow keys; Escape | Moves one photo, stops at both ends, closes; counter follows | No error expected |
| REQ-11 | Viewer closed | By button, Escape or backdrop, also after moving to another photo | Focus returns to the photo that opened it | No error expected |
| REQ-11 | Viewer after navigation | Detail, list, same detail, another detail, through site links | Opens the right photos; one move per action | No error expected |
| REQ-11 | Single photo | Bonicaparra | Opens; previous and next both unavailable | No error expected |
| INV-1 | Same content | Baseline and new builds | Same text and metadata on the refuge pages | Listed exceptions only: decorative emoji removed, altitude format |
| INV-2 | Reduced motion | `prefers-reduced-motion: reduce` | No card, photo or stripe animation | No error expected |
| INV-3 | Narrow screen | 360 px, list and all details | `scrollWidth` equals viewport width | No error expected |

</intent-contract>

## Code Map

- `src/pages/refugios/index.astro` -- hero, card grid, empty state, closing section. Keeps the no-image filter, `CARD_WIDTHS`/`CARD_SIZES` and both transition names.
- `src/pages/refugios/[slug].astro` -- breadcrumb, data header, gallery, viewer, description, dedication and back link, closing section. The viewer script is inline (`define:vars`): Astro does not rerun an identical inline script after a transition, and its document listeners pile up. `brindadoAHtml` turns `**x**` into `<strong>`: keep.
- `src/components/Section.astro` (`tone`, `ridge` 1-5), `src/styles/global.css` -- reuse `.heading-1`, `.heading-2`, `.heading-start`, `.btn*`, `--stripes`, `--focus-color`, section spacing. The `[role='dialog']` focus rule there does not match a native `<dialog>`.
- `src/pages/index.astro` -- how story 1.1 composes sections, square arrows and the `astro:page-load` / `astro:before-swap` setup.
- `src/lib/carousel.ts`, `src/lib/carousel.test.ts` -- pattern for a setup function returning its teardown, with pure logic tested beside it.
- `src/components/Ridge.astro`, `src/assets/ridges/` -- pattern for SVG shapes imported as components.
- `src/layouts/BaseLayout.astro` -- `main` already clears the fixed header and gives the last `section` room for the footer ridge.
- `src/content/refugios/*.md` -- all have altitude; 10 lack capacity; `descripcionLarga` is plain text with blank lines between paragraphs.
- `mockups/` (next to DESIGN.md) `refuge-list-*`, `refuge-detail-*`, `enlarged-photo-*` -- CSS classes: `.card`, `.rc`, `.ph`, `.peak`, `.bd`, `.loc`, `.data`, `.desc`, `.crumb`, `.facts`, `.gal`, `.pic`, `.prose`, `.brin`, `.visor`. Later rules override earlier ones. Icon paths are inline. `refuge-list-web.html` holds nine `.peak` shapes.
- Outside the repo, `/tmp/claude-1000/s/220314500680/scratchpad/pw/`: `lib.mjs` (static server and headless Chromium launch) and `verify.mjs` (story 1.1 checks). Read only: write new scripts in your own scratchpad.

## Tasks & Acceptance

**Execution:**
- [x] `src/lib/refugio.ts`, `src/lib/refugio.test.ts` -- altitude formatting and the "missing or `COMPLETAR`" rule, tested -- used by both pages
- [x] `src/assets/icons/` -- line icons for location, altitude, capacity and dedication, using `currentColor`
- [x] `src/assets/peaks/` -- a few of the card photo ridges from the mockup, tan behind and card colour in front
- [x] `src/styles/global.css` -- shared card surface and linked-card lift with stripes; focus colour for the native dialog -- story 1.3 reuses the card
- [x] `src/components/RefugioCard.astro` -- the refuge card, with a ridge that varies by position
- [x] `src/pages/refugios/index.astro` -- tan header, paper grid, green closing section
- [x] `src/lib/photo-viewer.ts`, `src/lib/photo-viewer.test.ts` -- viewer setup with teardown; its index logic as a tested pure function that stops at the ends
- [x] `src/components/PhotoViewer.astro` -- the enlarged photo markup and look
- [x] `src/pages/refugios/[slug].astro` -- breadcrumb, data header, taped gallery, description, dedication, back link, green closing section

**Acceptance Criteria:**
- REQ-08: WHERE a refuge has no dedication, the back link shall follow the description at the normal spacing.
- REQ-11: WHILE the viewer is open, keyboard focus shall stay inside it and the page behind shall not scroll.
- REQ-11: WHEN next or previous reaches an end, keyboard focus shall not be lost.
- INV-2: Linked cards and gallery photos shall show the same change on keyboard focus as on hover, plus a visible focus outline.
- INV-1: WHEN a visitor goes from a card to its detail page, the photo and title shall keep matching transition names.

## Implementation Notes

- **Dedication:** `COMPLETAR` now counts as missing there too, like altitude and capacity.
- **Viewer width:** from 768 px up the photo leaves room for the side arrows (`100% - 200px`; the mockup has `100% - 40px`), otherwise a wide photo sits under them on a tablet.
- **Viewer image:** each photo gets a fresh `img`. A reused one keeps painting the old photo until the new file arrives.
- **Arrow keys** are heard on the document, because after the last control Tab makes one stop on the browser before it returns to the dialog.
- **Shared styles for later stories:** `.card` (and its lift when it is a link), page header spacing and closer spacing between neighbouring paper sections live in `global.css`.
- **DW-1:** the location text of the refuge card is fixed here. The Contacto and Únete parts remain for story 1.4.

## Plan Change Log

## Review Triage Log

### 2026-12-31 — Review pass
- verdicts: 2 findings — high 0, medium 1, low 1, false 0, maybe-false 0
- findings:
  - `[low]` `[reject]` Tab after the last control leaves the viewer for one stop — the browser check shows it: focus goes to `BODY` once and the next Tab returns to the close button. It never reaches the page behind, which is inert, and arrows and Escape still work. This is how native modal dialogs behave; preventing it needs a hand-written focus trap that would also cut keyboard users off from the browser's own controls.
  - `[medium]` `[patch]` The previous photo stays visible under the new counter while the next one loads — the single `img` was reused. Each photo now gets a fresh element; confirmed with the image responses delayed by 1.5 s.

## Design Notes

- **Viewer:** a native `<dialog>` opened with `showModal()` gives the focus trap, Escape and top layer without code. Focus the opener explicitly on close: Safari does not focus a clicked button. At the ends use `aria-disabled` instead of `disabled`, which would drop focus.
- **Photo data:** pass each full-size URL and alt through the gallery buttons' markup, not `define:vars`, so the module script reads the current page. Do not render an `img` with an empty `src`.
- **Altitude:** a number with an optional `m` becomes `<number> m`; the number itself is not rewritten.
- **Headings:** card titles stay `h2`, as today, although the mockup uses `h3`.
- **Colours:** buttons follow the mockup: green back link; orange in the green closing sections. Icons on tan use `#994426`, location text `#4A6A17`.
- **Paper blocks:** gallery, description and dedication are neighbours on paper, so no divider between them.
- **Data row:** if both altitude and capacity are missing, omit the row with its rules.
- **Peaks:** pure decoration, hidden from assistive technology.

## Verification

**Commands:**
- `pnpm lint`, `pnpm check` and `pnpm test`, started together, then `pnpm build` -- expected: all pass
- A browser script outside the repo against `dist/client` on a static server -- expected: one passing check per matrix row that is not a unit test, with navigation through real link clicks. Build the baseline from `git worktree` or `git archive` in the scratchpad for the INV-1 comparison

**Manual checks:**
- Compare screenshots at 1360 and 390 px of the list, La Estiva, Hortalán, Fuenfría and the open viewer with their mockups.
- Glance at the home page and one page of stories 1.3 and 1.4: unchanged.
- Stop every server when finished.

## Auto Run Result

Status: built

**Summary:** The refuge list, the refuge detail and the enlarged photo have the approved design. Altitudes always show as a number, a space and `m`; missing data leaves no gap; the viewer handles keyboard focus and keeps working after page transitions.

**Files changed:**
- `src/lib/refugio.ts`, `src/lib/refugio.test.ts` -- altitude format and missing-data rule, with tests
- `src/lib/photo-viewer.ts`, `src/lib/photo-viewer.test.ts` -- viewer behaviour, with tests of its index logic
- `src/components/RefugioCard.astro`, `src/components/PhotoViewer.astro` -- refuge card and enlarged photo
- `src/pages/refugios/index.astro`, `src/pages/refugios/[slug].astro` -- both pages in the new look
- `src/styles/global.css` -- shared card, dialog focus colour and scroll lock, section spacing
- `src/assets/icons/`, `src/assets/peaks/` -- four line icons and five card ridges

**Review findings:** 1 patched (medium: previous photo shown while the next loads), 0 deferred, 1 rejected (low: one Tab stop on the browser itself, native dialog behaviour; reason in the triage log).

**Follow-up review recommendation:** false. Patched entries: high 0, medium 1, low 0.

**Verification:**
- `pnpm lint`, `pnpm check`, `pnpm test` (33 tests) and `pnpm build` pass on the final code.
- The browser script passes its 22 checks on the final build: 17 cards, missing data, viewer with 1, 3 and 8 photos before and after navigation, focus, reduced motion, five widths from 360 px. Text and metadata match the baseline on all 26 pages, and pages outside `/refugios` are pixel-identical to it at 1360 and 390 px.
- A second script with delayed images passes its 7 checks.
- Screenshots compared by eye with the mockups before the last viewer fix, which changes no layout.

**Residual risks:**
- Tested only in headless Chromium: Safari and a real phone are untested, focus return in Safari included.
- While a photo loads, the viewer shows a small empty white frame.
