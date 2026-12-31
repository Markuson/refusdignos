---
title: 'Proyecto and Colaboradores'
type: feature
ticket: '3'
created: '2026-12-31'
status: done
baseline_revision: 'b5d0bf20e3367108d8866bd4e33aefb5663af613'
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
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/proyecto-web.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/proyecto-mobile.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/colaboradores-web.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/colaboradores-mobile.html
  - CLAUDE.md
warnings: [oversized]
deferred: []
---

<intent-contract>

## Intent

**Traces:** REQ-12, REQ-13, REQ-14, REQ-15, INV-1, INV-2, INV-3

**Problem:** Proyecto and Colaboradores have the shared type, header and buttons but still their old layout, and the client types the icon of each value as an emoji, which the design no longer allows.

**Approach:** Give both pages the layout of their mockups with the shared pieces of stories 1.1 and 1.2, and turn the icon field into a closed list of seven line icons, with a default for any stored value outside it.

## Boundaries & Constraints

**Always:**
- INV-1: keep sections, section order, copy, URLs, link targets and SEO metadata.
- INV-2: WCAG AA contrast, visible keyboard focus and reduced motion respected.
- INV-3: no sideways scroll from 360 px upwards.
- The client still adds, removes and reorders values, checklist items and figures.
- DESIGN.md is the contract; the mockups decide only where it is silent.

**Never:**
- No new copy or content corrections, no new project dependency, no admin change beyond the value icon.
- No redesign of Únete, Contacto or legal pages (1.4).
- No commit, push or change to ticket files by the implementer.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| REQ-12 | Both pages | 1360 and 390 px | Match the mockups | No error expected |
| REQ-12 | Extra value | Four values instead of three | The fourth card starts a second row, same width as the others | No error expected |
| REQ-12 | No sponsors | Empty sponsor list | The existing invitation and its button appear in the new style | No error expected |
| REQ-13 | Logos | 4 sponsors and 9 collaborators, white logo included | Every logo loads and is legible on the card | No error expected |
| REQ-14 | Icon list | Local admin panel, change an icon and save | A closed list of seven icons; Proyecto shows the new one | No error expected |
| REQ-15 | Unknown icon | Stored emoji, empty text or a name like `toString` | The default icon appears and the build passes | Falls back to the default |
| INV-1 | Same content | Old and new builds | Same text and metadata on both pages | Listed exceptions: value emoji and the `✓` characters become icons |
| INV-3 | Narrow screen | 360 px, both pages | `scrollWidth` equals viewport width | No error expected |

</intent-contract>

## Code Map

- `src/pages/proyecto.astro`, `src/pages/colaboradores.astro` -- the two pages. Do not change the `BaseLayout` props.
- `src/pages/refugios/index.astro` -- closest pattern: tan page header, `Section` with `tone` and `ridge`, page-scoped classes `intro`, `text`, `actions`.
- `src/components/Section.astro`, `src/components/Ridge.astro` -- reuse as they are. Neighbouring paper sections take no ridge; their closer spacing is already in `global.css`.
- `src/styles/global.css` -- reuse `.heading-1`, `.heading-2`, `.btn*`, `.card` (it lifts and shows stripes only as a link) and `.taped-photo`.
- `src/components/RefugioCard.astro` -- pattern for a card component with its own styles.
- `src/assets/icons/*.svg` -- line icons imported as components (24 px box, stroke 1.5). `Altitude.svg` is the mockup's mountain, `Capacity.svg` its people, `Dedication.svg` its heart. The recycling and check shapes are in `proyecto-web.html`.
- `src/content/proyecto-page/index.json` -- imported directly, with no Zod schema: `src/content/config.ts` needs no change.
- `keystatic.config.ts:479` -- the `icono` field; line 254 shows a `fields.select`. Storage is local under `astro dev`. A select rejects a stored value outside its options, so the three current values must change in the same commit.
- `src/content/colaboradores/*.md` -- read only. Five logos are external URLs. Checked on the card colour: only Julián Mairal's is white; the file named `conpiedra-logo-white.svg` is grey and legible.
- `src/lib/refugio.ts` and its test -- pattern for small pure functions with Vitest.
- Outside the repo, `/tmp/claude-1000/s/491631375463/scratchpad/`: `baseline-site/` (static build before this change) and `pw/` (playwright-core; `logos.mjs` is a working launch example).

## Tasks & Acceptance

**Execution:**
- [x] `src/lib/value-icons.ts`, `src/lib/value-icons.test.ts` -- the list (value and Spanish label), its default and the lookup of a stored value; tests for known, emoji, empty and inherited-name values, and that every value in `index.json` is in the list -- one source for the admin panel and the page
- [x] `src/assets/icons/` -- add recycling, tools, house, leaf and check
- [x] `src/components/ValueIcon.astro` -- draws the icon of a stored value, decorative for assistive technology
- [x] `keystatic.config.ts`, `src/content/proyecto-page/index.json` -- `icono` becomes a select fed by the list; the three values take mountain, people and recycling
- [x] `src/pages/proyecto.astro` -- the five sections in the new look
- [x] `src/components/ColaboradorCard.astro` -- linked card shared by sponsors and collaborators: logo, name, type, description
- [x] `src/pages/colaboradores.astro` -- the six sections in the new look, empty sponsor state included

**Acceptance Criteria:**
- REQ-14: The type check shall fail if an icon of the list has no drawing.
- REQ-13: The dark filter shall apply to the white logo file, not to a collaborator's name, so a new logo is shown with its own colours.
- INV-2: WHEN a sponsor or collaborator card receives keyboard focus, the card shall show the focus outline.

## Implementation Notes

- **Icons reused:** mountain, people and heart are the existing `Altitude`, `Capacity` and `Dedication` drawings. Recycling and check come from the mockup; tools, house and leaf are new drawings.
- **White logos** are a list of file URLs in `ColaboradorCard.astro`. Only Julián Mairal's is white today.
- **Empty sponsor state** loses its decorative coin icon; its text and button stay. The mockups do not cover it.
- **Tablet width:** values and collaborators use two columns from 768 px and three from 1024 px, like the refuge list.

## Plan Change Log

## Review Triage Log

### 2026-12-31 — Review pass
- verdicts: 2 findings — high 0, medium 0, low 2, false 0, maybe-false 0
- findings:
  - `[low]` `[patch]` Long unbroken words widen the mobile cards and get cut — the single column was an implicit `auto` track, unlike the mobile mockups. Both grids now use `minmax(0, 1fr)` and the whole card breaks long words; confirmed at 360 px with an 85-letter word in the title and texts.
  - `[low]` `[patch]` Stale comment in `logo-field.tsx` — the `<img>` it names moved to `ColaboradorCard.astro`. Comment corrected.

## Design Notes

- **Icon values** are Spanish words without accents, like the other stored options (`colaborador`): `montana`, `personas`, `reciclaje`, `corazon`, `herramientas`, `casa`, `hoja`. Default: `montana`.
- **Order of colours:** Proyecto: tan, paper, tan (values), paper, green. Colaboradores: tan, paper (intro), paper (sponsors), tan (collaborators), paper (thanks), green.
- **Buttons in the closing section** follow the mockups: on Proyecto the middle one is orange, on Colaboradores "Contáctanos". The order of the links stays.
- **Large figures** use `#C16544`: they sit on paper. The sponsor and collaborator type uses `#994426`.
- **Figures** come in any number and length ("~1000€"): they wrap instead of overflowing.
- **Taped photos** tilt in opposite directions; the tape must not cause sideways scroll at 360 px.
- **Logos** use `multiply` so white image backgrounds disappear on the card.

## Verification

**Commands:**
- `pnpm lint`, `pnpm check` and `pnpm test`, started together in one call, then `pnpm build` (it shares `.astro/` with `check`) -- expected: all pass
- A browser script outside the repo against `dist/client` on a static server -- expected: one passing check per matrix row that is not a unit test, comparing text and metadata with `baseline-site`. Check pages in parallel contexts (about four) and keep the run near one minute
- The admin row, the four values, the stored emoji and the empty sponsor list need edited content: use `astro dev` on a copy of the repo in the scratchpad, never on the working tree

**Manual checks:**
- Compare screenshots of both pages at 1360 and 390 px with their mockups.
- Glance at the home page and the refuge list: unchanged.
- Stop every server when finished.

## Auto Run Result

Status: built

**Summary:** Proyecto and Colaboradores have the approved design. The admin panel offers the icon of each value as a closed list of seven line icons, and a stored value outside the list shows the mountain.

**Files changed:**
- `src/lib/value-icons.ts`, `src/lib/value-icons.test.ts` -- icon list, default and lookup, with tests
- `src/components/ValueIcon.astro`, `src/components/ColaboradorCard.astro` -- icon of a value; card of a sponsor or collaborator
- `src/pages/proyecto.astro`, `src/pages/colaboradores.astro` -- both pages in the new look
- `keystatic.config.ts`, `src/content/proyecto-page/index.json` -- icon field as a list; the three stored emoji replaced
- `src/assets/icons/` -- recycling, tools, house, leaf and check
- `src/components/admin/logo-field.tsx` -- file name in a comment

**Review findings:** 2 patched (low), 0 deferred, 0 rejected.

**Follow-up review recommendation:** false. Patched entries: high 0, medium 0, low 2.

**Verification:**
- `pnpm lint`, `pnpm check`, `pnpm test` (47 tests) and `pnpm build` pass on the final code.
- The browser script passes its 29 checks on the final build: text, links and metadata equal to the old build, no sideways scroll at six widths from 360 px, 13 logos loaded, card focus, reduced motion, home and refuge list unchanged. The long-word check passes on both pages.
- Before the review fixes, on a copy of the repo: icon changed and saved in the local admin panel and shown on Proyecto, four values, stored emoji, empty sponsor list.
- Screenshots at 1360 and 390 px compared by eye with the mockups, before the review fixes, which do not alter the layout of the current content.

**Residual risks:**
- If the client saves the Proyecto page on `main` before this ships, the stored emoji come back when `main` is merged into `dev`. The page would show the mountain, but a unit test would fail and the admin panel could not open the page until the values in `index.json` are corrected.
- A new white logo needs its URL added to the list in `ColaboradorCard.astro`.
- Five logos still load from the companies' own sites, as before.
- Tested only in headless Chromium.
