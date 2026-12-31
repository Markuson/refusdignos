---
type: epic
title: "The website looks like the mountain refuges it talks about"
parent: initiative-visual-redesign
covers: ["CAP-1"]
invariants: ["INV-1", "INV-2", "INV-3", "INV-4"]
sources: ["_bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md"]
companions: ["_bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md"]
refined: true
status: done
risk: medium
---

# The website looks like the mountain refuges it talks about

## Description

The public site keeps its structure and copy and changes its look: mountain ridges between sections, contour lines, taped photos, a single light typeface, and buttons and cards with sunset stripes. The current look feels generic to the owner. The approved design is in [DESIGN.md](DESIGN.md).

## Outcome

Visitors see a site with its own mountain character, with every section, text and function they had before.

## Invariants

- **INV-1 — Structure and copy stay:** The site shall keep the sections, section order, copy, URLs and SEO metadata it has on `dev` at the start of this epic.
- **INV-2 — Accessible:** The site shall meet WCAG AA contrast, show a visible keyboard focus and respect the reduced-motion setting on every page.
- **INV-3 — No sideways scroll:** The site shall fit the viewport width from 360 px upwards.
- **INV-4 — Own assets:** The site shall serve its fonts, textures and decorative shapes from its own domain.

## Requirements

- **REQ-01 — Shared look:** The site shall use the type, colours, section dividers, header, footer and buttons of DESIGN.md on every public page.
- **REQ-02 — Header:** The header shall mark the current section as DESIGN.md describes, in the web layout and in the mobile menu.
- **REQ-03 — Button stripes:** WHEN a button receives hover or keyboard focus, the button shall unfold its line into three stripes without moving the content around it.
- **REQ-04 — Stripes without hover:** WHERE the device has no hover, the button shall show its three stripes at all times.
- **REQ-05 — Home:** The home page shall match its web and mobile mockups.
- **REQ-06 — Carousel after navigation:** WHEN a visitor returns to the home page through a site link, the carousel shall respond to its arrows, dots, keyboard and swipe.
- **REQ-07 — Refuge list:** The refuge list shall show every refuge in the card of DESIGN.md.
- **REQ-08 — Refuge detail:** The refuge detail shall show its data, gallery, description and dedication as in the mockup.
- **REQ-09 — Missing data:** IF a refuge has no capacity or no dedication, THEN the site shall omit that element without leaving an empty gap.
- **REQ-10 — Altitude format:** The site shall show every altitude as a number, a space and `m`, whatever form the content file uses.
- **REQ-11 — Enlarged photo:** WHEN a visitor opens a gallery photo, the viewer shall offer next, previous, close, Escape and arrow keys.
- **REQ-12 — Proyecto and Colaboradores:** The Proyecto and Colaboradores pages shall match their mockups.
- **REQ-13 — Logos:** The Colaboradores page shall show every sponsor and collaborator logo legibly on the card background.
- **REQ-14 — Value icons:** The admin panel shall offer the icon of each value as a closed list of line icons.
- **REQ-15 — Unknown icon:** IF a stored value icon is not in the list, THEN the Proyecto page shall show a default icon from the list.
- **REQ-16 — Únete and Contacto:** The Únete and Contacto pages shall match their mockups.
- **REQ-17 — Forms:** WHEN a visitor submits the membership or contact form, the page shall show the same success or error message as before in the new style.
- **REQ-18 — Legal pages:** The legal pages shall use the shared look with their current layout.
- **REQ-19 — Speed and accessibility scores:** The home page shall score at least 86 in Performance and 92 in Accessibility in a mobile Lighthouse run.

## Story Coverage Matrix

| Story | Slice | Requirements Covered | Binding Invariants |
| --- | --- | --- | --- |
| **1** | Home page and the shared look | REQ-01 to REQ-06 | INV-1, INV-2, INV-3, INV-4 |
| **2** | Refuge list, detail and enlarged photo | REQ-07 to REQ-11 | INV-1, INV-2, INV-3 |
| **3** | Proyecto and Colaboradores, with icons in the admin panel | REQ-12 to REQ-15 | INV-1, INV-2, INV-3 |
| **4** | Únete, Contacto, legal pages and final check | REQ-16 to REQ-19 | INV-1, INV-2, INV-3, INV-4 |

## Done when

- Every public page matches its mockup at 1360 px and 390 px.
- A comparison with the starting `dev` shows the same sections, copy, URLs and metadata on every page (INV-1).
- Both forms deliver a test message.
- The home page reaches the scores of REQ-19.
- The owner has reviewed the whole site on a preview before it goes to `main`.

## Boundaries

- Non-goal: new sections, new copy or content corrections.
- Non-goal: a layout for the legal pages.
- Non-goal: changes to the admin panel beyond the value icons.
- Touch point: refuge images — read from Cloudinary as today; owner: epic-keystatic-cms-for-refugios.

## References

- design — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
- mockups — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/
- score baseline — docs/LIGHTHOUSE_RESULTS.md, section Summary Scores

## Notes

- Checking pages: `astro preview` does not work with the Vercel adapter. Use `astro dev`, or `pnpm build` and a static server on the built files. Take screenshots with a headless Chromium run from outside the project: add no dependency for it.
- Only the owner can do: send the test messages of both forms and review the deployed preview. A build records these as owner actions and does not wait for them.
- Decision: 2026-12-31, the structure of the site is agreed with the client and does not change.
- Decision: 2026-12-31, this work has its own initiative: the previous one is about the client managing content.
- Decision: 2026-12-31, the client approved the mockups and the owner approved the four stories.
- Decision: 2026-12-31, the four stories are built unattended with `bmad-loop`, one after another on one branch from `dev`, with one pull request against `dev` at the end.
- Decision: 2026-12-31, the loop pauses after story 1 so the owner sees the shared look before the other pages build on it.
- Decision: 2026-12-31, story 1 goes first because the others use its shared look. Stories 2 and 3 do not depend on each other. Story 4 closes the epic: its final check needs every page done.
- Assumption: the redesign reaches `main` in one go after story 4, so visitors never see a half-changed site. Changes the client saves in `main` meanwhile are brought into `dev` first.
- Assumption: the header stays fixed while scrolling, with a solid background instead of the glass effect.
- Parked: content to correct with the client: Proyecto says 15 refuges and there are 17; La Estiva reads "entre 2.070 metros"; the alt text and SEO of Cabimonteros place it in the Pyrenees, and it is in La Rioja; its main photo is an unfinished interior.
- Decision: 2026-12-31, the owner closed the epic with the real form messages still to be sent. That check is on the owner's release checklist and comes before `main`.
