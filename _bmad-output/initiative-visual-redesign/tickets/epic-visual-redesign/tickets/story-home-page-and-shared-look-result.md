---
title: 'Home page and shared look'
type: feature
ticket: '1'
created: '2026-12-31'
status: done
baseline_revision: '5a658bc4f2dc16446bf29e154f201d6c34b84f2d'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
followup_review_recommended: false
context:
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/home-web.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/home-mobile.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/menu-mobile.html
  - CLAUDE.md
warnings: [oversized]
deferred:
  - summary: >-
      Small orange and lime text on the inner pages is below AA contrast.
    evidence: |-
      `text-sunrise-orange` on the Contacto email link, the form asterisks and the Únete privacy link, and `text-lime-green` on the refuge card location. All of it was there before this change and sits in cards and forms that stories 1.2 and 1.4 rebuild. DESIGN.md gives the replacements: `#994426` for small terracotta text and `#4A6A17` for card locations.
    location: >-
      src/pages/contacto.astro:77, src/pages/unete.astro:179, src/pages/refugios/index.astro:68
    severity: medium
---

<intent-contract>

## Intent

**Traces:** REQ-01, REQ-02, REQ-03, REQ-04, REQ-05, REQ-06, INV-1, INV-2, INV-3, INV-4

**Problem:** The site looks generic, and the home carousel is believed to stop working after returning to the home page through a site link.

**Approach:** Give the home page the approved design and change the pieces every page shares (type, colours, mountain dividers, contour lines, header with mobile menu, footer, buttons). The other pages pick up the shared look at once and stay usable until their own story. Reproduce the carousel fault, then fix it.

## Boundaries & Constraints

**Always:**
- INV-1: keep sections, section order, copy, URLs and SEO metadata.
- INV-2: WCAG AA contrast, visible keyboard focus and reduced motion respected on every page.
- INV-3: no sideways scroll from 360 px upwards.
- INV-4: fonts, textures and decorative shapes are served from the site's own domain.
- The carousel still advances by itself every five seconds and pauses under the pointer; the skip link and page transitions still work.
- DESIGN.md is the contract; the mockups decide only where it is silent.

**Never:**
- No new sections, copy or content corrections, no new project dependency, no admin panel or schema change.
- No page-specific redesign of the refuge list, detail and enlarged photo (1.2), Proyecto and Colaboradores (1.3), Únete, Contacto and legal pages (1.4). Their cards, forms, icons and lightbox wait for those stories.
- No commit, push or change to ticket files by the implementer.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| REQ-01 | Every page | Each public page at 1360 and 390 px | Jost, new header, footer and buttons; nothing overlapping or cut | No error expected |
| REQ-02 | Active link | A refuge detail page | "Refugios" circled on web; `#994426` in the mobile menu, which lists six links | No error expected |
| REQ-03 | Button stripes | Hover, then Tab focus | Line unfolds into three stripes; neighbours' boxes do not move | No error expected |
| REQ-04 | Touch device | `hover: none` | Three stripes visible at rest | No error expected |
| REQ-05 | Home | 1360 and 390 px | Matches the mockups | No error expected |
| REQ-06 | Carousel after navigation | Home, Proyecto, Inicio, repeated twice | Arrow, dot, key and swipe each move exactly as asked, one slide per action | No error expected |
| REQ-06 | Carousel timing | Idle; mouse over; mouse away | Advances every 5 s; pauses; resumes with one timer | No error expected |
| REQ-06 | Carousel ends | Previous on first, next on last | Wraps round | No error expected |
| INV-1 | Same content | Old and new builds | Same text and metadata per page | Listed exceptions only: decorative emoji removed, visible social names |
| INV-2 | Reduced motion | `prefers-reduced-motion: reduce` | No stripe, card, slide or entry animation, pseudo-elements included | No error expected |
| INV-3 | Narrow screen | 360 px, every page, menu open and closed | `scrollWidth` equals viewport width | No error expected |
| INV-4 | Own assets | Every page load | No font, texture or shape requested from another domain | No error expected |

</intent-contract>

## Code Map

- `src/styles/global.css` -- Tailwind v4 `@theme`, Inter `@font-face`, unlayered `.btn*`, `.fade-in-up` and reduced-motion rule. Unlayered rules beat utilities. The reduced-motion `*` rule misses `::before`/`::after`.
- `src/layouts/BaseLayout.astro` -- metadata (do not change), Inter preloads, `ViewTransitions`, skip link, `main` with a 64 px top margin for the fixed header.
- `src/components/Navbar.astro` -- links, `isActive()` (correct, reuse), glass effect on scroll (remove), `astro:page-load` init, English aria labels.
- `src/components/Footer.astro` -- three columns from `global-settings`; round social icons.
- `src/pages/index.astro` -- the five sections and the carousel. Its bundled script runs once, so new DOM after a transition gets no listeners. 17 slides, so 17 dots. Keep `transition:name` on images and the Cloudinary helpers of `src/lib/cloudinary.ts`.
- `src/pages/{proyecto,colaboradores,unete,contacto}.astro`, `src/pages/refugios/{index,[slug]}.astro`, `src/pages/legal/*.astro` -- headings carry `text-4xl md:text-5xl font-bold` style utilities; section backgrounds are `bg-background-dark`, `bg-background-light`, `bg-white`, `bg-tan/30`. `btn-outline` is used only in `proyecto` and `colaboradores`. Card titles are `h2` in the refuge list; the detail's dedication box and the legal pages also have small `h2`.
- `src/assets/icons/*.svg` -- pattern for importing SVG files as Astro components. `contacto.astro` still uses them.
- `src/lib/cloudinary.test.ts` -- pattern for Vitest tests beside the code.
- `mockups/contour.webp`, `mockups/contour-light.webp` and the five `.edge` paths in `home-web.html` -- assets to copy.
- Outside the repo, `/tmp/claude-1000/s/220314500680/scratchpad/`: `baseline-site/` (static build before the change) and `pw/` (playwright-core with a working launch example in `t.mjs`).

## Tasks & Acceptance

**Execution:**
- [x] `public/fonts/` -- replace the Inter files with one Jost variable woff2, latin subset, plus its OFL licence, taken from `@fontsource-variable/jost` downloaded outside the repo -- own assets, no dependency
- [x] `src/assets/textures/`, `src/assets/ridges/` -- copy both contour images; extract the five ridge shapes to SVG files using `currentColor`
- [x] `src/styles/global.css` -- palette, Jost and square-corner theme tokens; heading, button, taped-photo, focus and header-height styles; entry animation that does not block the button lift; complete reduced-motion rule
- [x] `src/components/Ridge.astro`, `src/components/Section.astro` -- divider with a choice of shape, clipped to the page width; section with `paper`, `tan` or `green` tone, its contour lines and optional ridge -- reused by stories 1.2 to 1.4
- [x] `src/layouts/BaseLayout.astro` -- preload Jost, make room for the new header, extra bottom space in the last section so the footer ridge covers no content
- [x] `src/components/Navbar.astro` -- solid fixed header, three-stripe line, circled active link, mobile menu with thin rules and close icon, Spanish labels, Escape closes and returns focus
- [x] `src/components/Footer.astro` -- tan footer with ridge, square social links with their names, dashed rule, closing stripes
- [x] `src/lib/carousel.ts`, `src/lib/carousel.test.ts` -- carousel setup with teardown, and its index and swipe logic as tested pure functions
- [x] `src/pages/index.astro` -- the five sections in the new look, using the shared pieces and the new carousel
- [x] Other pages listed in the Code Map -- swap heading utilities for the shared heading classes on `h1` and section `h2`, put section backgrounds on paper, replace `btn-outline` with the green button; nothing else

**Acceptance Criteria:**
- REQ-06: WHEN the fault is reproduced on the baseline site, the implementer shall record the result in Implementation Notes before fixing it.
- REQ-02: WHILE the page scrolls, the header shall stay fixed with a solid background.
- INV-2: The mobile menu button shall expose its state, and closed menu links and off-screen slides shall not receive keyboard focus.
- INV-2: WHEN the skip link is used, the main content shall not hide behind the header.

## Implementation Notes

- **Carousel fault reproduced on the baseline build, before any change** (headless Chromium, 1360 px, real link clicks). On first load the next arrow, right arrow key and sixth dot moved the track to -100 %, -200 % and -500 %. After Home, Proyecto, Inicio the same three actions left the track without any transform, and it did not advance in 5.6 s idle. The second return gave the same result. Cause: the bundled script runs once, so it stays bound to the elements that the page transition replaced.
- **No `touch-action` on the carousel.** With `pan-y pinch-zoom` on the viewport, Chromium dropped the click of a tap made about 150 ms after a fast swipe (6 of 40 runs; 0 of 40 on the baseline). Without it: 0 of 50. Found when the browser script was re-run.
- **Five ridge shapes, not six:** `home-web.html` holds five.
- **Header switch at 860 px:** the six links do not fit comfortably at 768 px.
- **Carousel and keyboard:** automatic advance waits while a slide link has keyboard focus, because the slide would become inert under the visitor.
- **Mobile menu** also closes when focus moves on to the page.
- **Contacto:** its two column headings keep their small size, as in that page's mockup.

## Plan Change Log

## Review Triage Log

### 2026-12-31 — Review pass
- verdicts: 2 findings — high 0, medium 1, low 1, false 0, maybe-false 0
- findings:
  - `[medium]` `[patch]` Closing button rows on Proyecto and other inner pages shrink, wrap and stretch unevenly — confirmed in the 1360 px screenshot of Proyecto. Added `sm:flex-wrap sm:items-center` to the four rows; every button now measures 70 px high at 640, 768 and 1360 px.
  - `[low]` `[reject]` A two-finger gesture can be read as a swipe — the handler does overwrite the start point with the second finger. It was so before this change, an accidental slide change is harmless, and the fix adds guards for a gesture visitors rarely make there.

## Design Notes

- **Headings:** opt-in classes for the h1 and h2 looks, not bare element rules, because card titles and legal headings are also `h2`. Legal `h2` keep their present size; story 1.4 decides. The curved underline goes below h2 (orange) and h1 (terracotta), the hero title included: its mockup omits it, but DESIGN.md states it.
- **Inner pages on paper:** same-coloured neighbours need no divider, so this avoids straight edges without building the later stories' layouts.
- **Header and footer lines:** three stripes as DESIGN.md says; the mockup CSS has four.
- **Focus:** the mockup's orange outline has under 3:1 contrast on paper and tan. Use green there and paper colour on green sections.
- **Dots:** 17 targets of at least 24 px that wrap on mobile. The current one is exposed with `aria-current`; the others keep at least 3:1 contrast.
- **Carousel:** set up on `astro:page-load`, tear down on `astro:before-swap` (one `AbortController`, one timer). Starting the timer always clears the previous one. Pause only for a real mouse pointer, since a tap also fires `mouseenter` and would pause for good. Off-screen slides are `inert`.
- **Mobile layout** starts below 768 px. If the six links do not fit at 768 px, move the header switch up.
- **Theme tokens** cover inner pages cheaply: zero radii, and bold mapped to 600, the heaviest weight in DESIGN.md.

## Verification

**Commands:**
- `pnpm lint`, `pnpm check` and `pnpm test`, started together, then `pnpm build` (it shares `.astro/` with `check`) -- expected: all pass
- A browser script outside the repo, run against `dist/client` on a static server -- expected: one passing check per matrix row, with REQ-06 run through real link navigation. Check pages in parallel browser contexts (about four at a time) and keep the whole run near one minute

**Manual checks:**
- Compare home screenshots at 1360 and 390 px, and the open menu at 390 px, with `mockups/home-web.webp`, `home-mobile.webp` and `menu-mobile.webp`.
- Look at a screenshot of every other page at 1360 and 390 px for overlaps or cut content.
- Stop every server when finished.

## Auto Run Result

Status: built

**Summary:** The home page has the approved design and every other page uses the new type, colours, header, footer and buttons. The carousel fault was reproduced on the old build and fixed: it now responds after every return to the home page.

**Files changed:**
- `src/styles/global.css` -- palette, Jost, headings, buttons, section tones, taped photo, focus, motion
- `src/components/Section.astro`, `src/components/Ridge.astro` -- new shared section and mountain divider
- `src/components/Navbar.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro` -- new header, mobile menu and footer
- `src/lib/carousel.ts`, `src/lib/carousel.test.ts` -- carousel with teardown, and its tests
- `src/pages/index.astro` -- the five home sections in the new look
- Other pages in `src/pages/` -- heading classes, paper backgrounds, green button instead of the outline one, button rows
- `public/fonts/`, `src/assets/ridges/`, `src/assets/textures/` -- Jost with its licence, ridge shapes, contour lines; Inter removed
- `README.md` -- names the new font

**Review findings:** 1 patched (medium), 1 rejected (low: two-finger gesture, reason in the triage log), 1 item deferred from the implementation report (contrast of small text on inner pages).

**Follow-up review recommendation:** false. Patched entries: high 0, medium 1, low 0.

**Verification:**
- `pnpm lint`, `pnpm check`, `pnpm test` and `pnpm build` pass.
- The browser script passes all its checks on the final build: 26 pages, seven widths from 360 to 1360 px. The home page and the open menu were compared with their mockups by eye.
- Two intermittent failures were investigated. Lost taps after a swipe were a real fault and are fixed (0 of 50 runs). A Tab-focus failure came from the script measuring against the window while the browser scrolled; neighbours stayed in place in 20 of 20 runs.

**Residual risks:**
- Tested only in headless Chromium: Safari and a real phone are untested.
- The hero title has the terracotta underline that DESIGN.md asks for and the home mockup does not show. The owner can decide at the review pause.
