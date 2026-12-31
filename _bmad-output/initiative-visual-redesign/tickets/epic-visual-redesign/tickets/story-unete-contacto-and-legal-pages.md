---
id: 4
type: story
title: "Únete, Contacto and legal pages"
parent: epic-visual-redesign
covers: [REQ-16, REQ-17, REQ-18, REQ-19]
invariants: [INV-1, INV-2, INV-3, INV-4]
context: [_bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md]
after: [1, 2, 3]
refined: true
hitl: false
risk: medium
---

# Únete, Contacto and legal pages

## Description

The last pages get the approved design, and the whole site is checked before release.

- **Únete:** membership steps with form and bank details, sponsorship, donation and FAQ.
- **Contacto:** social links, email and message form.
- **Legal pages:** shared look with their current layout.
- **Final check:** scores, and a comparison of every page with the starting `dev`.

## Requirements

- **REQ-16 — Pages:** The Únete and Contacto pages shall match their mockups.
- **REQ-17 — Forms:** WHEN a visitor submits the membership or contact form, the page shall show the same success or error message as before in the new style.
- **REQ-18 — Legal pages:** The legal pages shall use the shared look with their current layout.
- **REQ-19 — Scores:** The home page shall score at least 86 in Performance and 92 in Accessibility in a mobile Lighthouse run.

## Invariants & Boundaries

- Binding invariants: `INV-1` (structure and copy stay), `INV-2` (accessible), `INV-3` (no sideways scroll), `INV-4` (own assets)
- Must not change: form fields, validation, spam protection and recipient; bank details still come from the global settings; the copy-IBAN button still works.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-16 | Both pages at 1360 and 390 px | Match the mockups, with the real bank details | Side-by-side comparison |
| REQ-17 | Submit each form with the Web3Forms response simulated as success | Success message on screen; same fields and recipient key sent as before | Browser with the request intercepted |
| REQ-17 | Invalid phone number, then no connection | The matching error message appears | Browser |
| REQ-18 | The three legal pages | New type, header and footer; same layout and text | Browser at 1360 and 390 px |
| REQ-19 | Mobile Lighthouse on the built home page, served locally | Performance 86 or more, Accessibility 92 or more | Lighthouse |
| INV-1 | All pages against the `dev` where the epic started | Same sections, copy, URLs and metadata | Comparison of the two builds |
| INV-4 | Requests of each public page | No font, texture or shape from another domain | Browser network panel |

Verify: Both forms submit and show their messages in the new style, and the home page reaches the agreed Lighthouse scores.

## References

- parent — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/epic-visual-redesign.md
- design — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/unete-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/unete-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/contacto-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/contacto-mobile.html

## Notes

- Owner action after the build: send one real message from each form on the deployed preview and confirm both emails arrive.
- Do not send real messages from an unattended build: they reach the client.
