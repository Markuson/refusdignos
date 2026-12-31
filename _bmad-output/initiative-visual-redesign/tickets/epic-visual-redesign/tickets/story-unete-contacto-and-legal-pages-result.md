---
title: 'Únete, Contacto and legal pages'
type: feature
ticket: '4'
created: '2026-12-31'
status: blocked
baseline_revision: 'abdd83b30f0f66cc869e8b95664a101bad04ae8a'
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
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/unete-web.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/unete-mobile.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/contacto-web.html
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/contacto-mobile.html
  - CLAUDE.md
warnings: [oversized]
deferred: []
operator_actions:
  - "Send one real message from the membership form on /unete of the deployed preview and confirm that the email arrives."
  - "Send one real message from the contact form on /contacto of the deployed preview and confirm that the email arrives."
  - "Review the whole site on the deployed preview before it goes to main."
blocked_at: "2026-12-31"
blocked_reason: "awaiting operator: Send one real message from the membership form on /unete of the deployed preview and confirm that the email arrives.; Send one real message from the contact form on /contacto of the deployed preview and confirm that the email arrives.; Review the whole site on the deployed preview before it goes to main."
---

<intent-contract>

## Intent

**Traces:** REQ-16, REQ-17, REQ-18, REQ-19, INV-1, INV-2, INV-3, INV-4

**Problem:** Únete and Contacto have the shared type, header and buttons but still their old layout, cards and forms, with small orange text below AA contrast. Nobody has yet checked the whole redesigned site against the site it replaces.

**Approach:** Give both pages the layout of their mockups with the shared pieces of stories 1.1 to 1.3, restyle the forms and their messages without touching what they send, keep the legal pages' layout, and then check every page and the home page scores.

## Boundaries & Constraints

**Always:**
- INV-1: keep sections, section order, copy, URLs, link targets and SEO metadata.
- INV-2: WCAG AA contrast, visible keyboard focus and reduced motion respected.
- INV-3: no sideways scroll from 360 px upwards.
- INV-4: fonts, textures and decorative shapes come from the site's own domain.
- Form fields, names, validation, messages, spam protection (`botcheck`), hidden values and recipient key stay as they are.
- Bank details come from the global settings, and the copy-IBAN button works.
- DESIGN.md is the contract; the mockups decide only where it is silent.

**Never:**
- No real message to Web3Forms: every test intercepts the request and blocks that domain by default.
- No new copy or content corrections, no new project dependency, no schema or admin panel change, no layout for the legal pages.
- No commit, push or change to ticket files by the implementer.

## I/O & Edge-Case Matrix

| ID | Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----|----------|--------------|---------------------------|----------------|
| REQ-16 | Both pages | 1360 and 390 px | Match the mockups, with the real bank details | No error expected |
| REQ-16 | Copy IBAN | Click each of the two buttons on Únete | Clipboard holds the IBAN without spaces; that button shows its check | Clipboard refused: nothing breaks |
| REQ-17 | Success | Each form, response simulated as success | Success message on screen, form emptied; same field names, hidden values and key as the baseline sent | No error expected |
| REQ-17 | Invalid phone | Membership form, phone `123` | "Por favor, introduce un número de teléfono válido."; nothing sent | No error expected |
| REQ-17 | No connection | Each form, request aborted | "Error de conexión. Por favor, verifica tu conexión a internet."; button usable again | No error expected |
| REQ-17 | Server refusal | Each form, response 400 with an `error` text | That text appears | No error expected |
| REQ-17 | After navigation | Leave each page and return through site links, then submit | One request, one message | No error expected |
| REQ-18 | Legal pages | The three, 1360 and 390 px | New type, header and footer; same layout and text | No error expected |
| REQ-19 | Scores | Mobile Lighthouse on the built home page, served locally | Performance 86 or more, Accessibility 92 or more | No error expected |
| INV-1 | Same content | All pages, epic baseline and new build | Same sections, text, links and metadata | Listed exceptions: those recorded by stories 1.1 to 1.3; `✓` and `•` become icons; decorative arrows |
| INV-3 | Narrow screen | 360 px, every page | `scrollWidth` equals viewport width | No error expected |
| INV-4 | Own assets | Requests of each public page | No font, texture or shape from another domain | Refuge images and logos are content, not shapes |

</intent-contract>

## Code Map

- `src/pages/unete.astro`, `src/pages/contacto.astro` -- the two pages. Keep the `BaseLayout` props, element ids and form scripts (`astro:page-load`); the scripts toggle Tailwind's `hidden`.
- `src/components/BankDetails.astro` -- used twice on Únete with repeated ids, so only the first copy button works today. Labels keep their colon.
- `src/pages/colaboradores.astro` -- closest pattern: `Section` with `tone` and `ridge`, page classes `intro`, `text`, `actions`, `minmax(0, 1fr)` grids.
- `src/pages/proyecto.astro` -- how check-icon lists and cards were built in story 1.3.
- `src/components/Section.astro`, `src/components/Ridge.astro` -- reuse as they are.
- `src/styles/global.css` -- reuse `.heading-1`, `.heading-2`, `.heading-start`, `.btn-secondary`, `.card`, colour tokens. Unlayered and scoped rules beat Tailwind utilities, `hidden` included.
- `src/assets/icons/` -- `Check.svg` exists; `Instagram.svg`, `Facebook.svg` and `TikTok.svg` are used only by Contacto. Envelope and copy shapes: `contacto-web.html` and the current `BankDetails.astro`.
- `src/pages/legal/*.astro` -- already carry the shared look. The `prose` classes do nothing: no typography plugin. Their `h2` have body size.
- `src/config/constants.ts`, `src/content/{unete-page,contacto-page,global-settings}/index.json` -- read only.
- Outside the repo, read only: `/tmp/claude-1000/s/220314500680/scratchpad/baseline-site/` (static build of `dev` where the epic started) and its `pw/lib.mjs` (static server and headless Chromium launch, with playwright-core in `pw/node_modules`). Write new scripts in your own scratchpad. Full Chromium: `~/.cache/ms-playwright/chromium-1260/`.

## Tasks & Acceptance

**Execution:**
- [x] `src/components/BankDetails.astro` -- card with rule-separated rows; copy button set up per card, without ids -- both cards must work
- [x] `src/components/FormMessage.astro` -- success or error message, shared by both forms, announced to assistive technology
- [x] `src/styles/global.css` -- shared form fields (bottom line, orange thick line on focus, visible label, required mark in `#994426`), secondary card colour, check list if it is not already shared
- [x] `src/pages/unete.astro` -- the seven sections in the new look, with the two numbered steps
- [x] `src/pages/contacto.astro` -- social links, email card and form in the new look; delete the three social icon files once unused
- [x] Both form scripts -- scroll to the message without animation when reduced motion is set; nothing else
- [x] `src/pages/legal/*.astro` -- underline the links inside the text; nothing else unless a check fails
- [x] Final check -- every matrix row over all pages; fix in place what this epic broke, and report anything that was already wrong

**Acceptance Criteria:**
- INV-2: The small text of both pages shall reach 4.5:1 contrast, which closes the remaining part of DW-1.
- INV-2: WHEN a field receives focus, the change of its bottom line shall be visible without relying on colour alone.
- INV-2: WHEN an IBAN is copied, the button shall announce it without adding visible copy.
- REQ-17: WHILE a request is under way, the button shall be disabled and read "Enviando...".
- REQ-16: The IBAN shall fit its card at 360 px together with its copy button.

## Implementation Notes

- **Copy IBAN:** both cards on Únete now work. The old page repeated the ids, so the second button did nothing.
- **Check list** moved from Proyecto to `global.css`, because Únete uses it three times. Proyecto looks the same.
- **Message box of Contacto** keeps its 6 rows (the mockup shows 5), so its card is about 44 px taller.
- **Legal pages:** besides the underlined links, the 14 px notes went from 70 % to 80 % opacity to reach AA contrast.
- **Lighthouse 13.9.1, mobile, home page, local server with compression.** Performance / Accessibility per run. Implementation: 91/100, 100/100, 100/100. Before the review fix: 100/100 three times. Final build: 100/100 three times.
- **DW-1:** the Contacto and Únete parts are fixed here, which completes it. The ledger entry is still open: this build does not edit it.

## Plan Change Log

## Review Triage Log

### 2026-12-31 — Review pass
- verdicts: 5 findings — high 0, medium 1, low 2, false 0, maybe-false 2
- findings:
  - `[maybe-false]` `[reject]` A repeated validation error may not be announced — the message is hidden and shown again in one task, with the same text. Only a real screen reader would settle whether it speaks. It would be low: the message is on screen, and the old page announced nothing.
  - `[maybe-false]` `[reject]` A second IBAN copy within two seconds may not be announced — same doubt, same way to settle it. It would be low: the first copy was announced and the clipboard already holds the IBAN.
  - `[medium]` `[patch]` The focused field shows only an orange line, about 2.6:1 on the card — confirmed: `outline: none` removed the green outline. Added a 2 px green line right under the orange one, as a shadow that moves nothing.
  - `[low]` `[reject]` The plan holds no record of the final check and the Lighthouse runs — about this plan file, not the code. The results are now in Implementation Notes and Auto Run Result.
  - `[low]` `[reject]` DW-1 is still open in `deferred-work.md` — the code is fixed. The ledger is outside this build; the entry is reported as ready to close.

## Design Notes

- **Order of colours:** Únete: tan, paper (intro), paper (membership), tan (sponsorship), paper (donation), tan (FAQ), green. Contacto: tan, paper, green. Ridges run 1, 2, 3... down the page as in Colaboradores.
- **Buttons:** all orange (`btn-secondary`) on both pages, as in the mockups.
- **Copy button:** the mockup omits it, but the story keeps it: a small square button beside the IBAN, at least 24 px, with a visible focus.
- **Form scripts stay separate.** They repeat, but merging them would touch validation and sending, which must not change.
- **Contacto column headings** are the small `h2` of the mockup (38 px web, 32 px mobile, short underline), left aligned.
- **"Campos requeridos" note** of Contacto moves inside the form card, right after the button, as in the mockup.
- **Legal `h2`** keep their present size: DESIGN.md asks for no other layout change there.
- **Lighthouse:** run it with `pnpm dlx` from outside the repo, on a local static server that compresses text as Vercel does. Take the median of three runs, and record all of them. If a score falls short, fix the cause on the home page; never adjust the measurement.

## Verification

**Commands:**
- `pnpm lint`, `pnpm check` and `pnpm test`, started together in one call, then `pnpm build` (it shares `.astro/` with `check`) -- expected: all pass
- A browser script outside the repo against `dist/client` on a static server -- expected: one passing check per matrix row except REQ-19, comparing text, links and metadata of all pages with `baseline-site`. Check pages in parallel contexts (about four) and keep the run near one minute
- Lighthouse as in Design Notes -- expected: Performance 86 or more, Accessibility 92 or more

**Manual checks:**
- Compare screenshots of both pages at 1360 and 390 px with their mockups, and look at both message styles.
- Look at the legal pages at 1360 and 390 px beside the baseline.
- Stop every server when finished.

## Auto Run Result

Status: awaiting-operator

**Summary:** Únete and Contacto have the approved design, the forms send exactly what they sent before and show their messages in the new style, and the legal pages keep their layout. The whole site was compared with the `dev` where the epic started. What is left needs the owner: the real test messages and the review of the preview.

**Owed by the owner:**
- Send one real message from the membership form on `/unete` of the deployed preview and confirm that the email arrives.
- Send one real message from the contact form on `/contacto` of the deployed preview and confirm that the email arrives.
- Review the whole site on the deployed preview before it goes to `main`.

**Files changed:**
- `src/pages/unete.astro`, `src/pages/contacto.astro` -- both pages in the new look; scripts only change how they scroll with reduced motion
- `src/components/BankDetails.astro` -- new card; each copy button works on its own
- `src/components/FormMessage.astro` -- success and error message shared by both forms
- `src/styles/global.css` -- form fields, secondary card, check list
- `src/pages/proyecto.astro` -- uses the shared check list
- `src/pages/legal/*.astro` -- underlined links, darker small notes
- `src/assets/icons/` -- copy and envelope added; the three social icons, no longer used, removed

**Review findings:** 1 patched (medium: contrast of the field focus), 0 deferred, 4 rejected (two unproven announcement gaps that would be low, one about this plan file, one about the deferred-work ledger; reasons in the triage log).

**Follow-up review recommendation:** false. Patched entries: high 0, medium 1, low 0.

**Verification, on the final build:**
- `pnpm lint`, `pnpm check`, `pnpm test` (47 tests) and `pnpm build` pass.
- The browser script passes its 36 checks: 26 pages with the same text, links and metadata as the epic baseline, five widths from 360 px, contrast, reduced motion, own assets, both copy buttons, and every form case. All requests to Web3Forms were intercepted; no real message was sent.
- Mobile Lighthouse on the home page: Performance 100, Accessibility 100 in three runs, measured on a local server.
- Únete and Contacto compared by eye with their mockups at 1360 px. At 390 px, Únete was looked at in this session and Contacto by the implementer.
- Legal pages: Cookies at 1360 px, Privacidad and Términos at 390 px looked at; the rest only by the script.

**Residual risks:**
- Tested only in headless Chromium: no Safari, real phone or screen reader.
- Local Lighthouse scores are better than a real network gives.
- Five collaborator logos still load from the companies' own sites, as before the epic.
