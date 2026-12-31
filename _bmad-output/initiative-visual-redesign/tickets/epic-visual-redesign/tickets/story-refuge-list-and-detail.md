---
id: 2
type: story
title: "Refuge list and detail"
parent: epic-visual-redesign
covers: [REQ-07, REQ-08, REQ-09, REQ-10, REQ-11]
invariants: [INV-1, INV-2, INV-3]
context: [_bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md]
after: [1]
refined: true
hitl: false
risk: low
---

# Refuge list and detail

## Description

The refuge pages get the approved design.

- **List:** cards whose photo ends in a mountain ridge, with line icons for location, altitude and capacity.
- **Detail:** data header, taped gallery, description, dedication and closing call to action.
- **Enlarged photo:** white frame on dark green with square controls.

## Requirements

- **REQ-07 — Refuge list:** The refuge list shall show every refuge in the card of DESIGN.md.
- **REQ-08 — Refuge detail:** The refuge detail shall show its data, gallery, description and dedication as in the mockup.
- **REQ-09 — Missing data:** IF a refuge has no capacity or no dedication, THEN the site shall omit that element without leaving an empty gap.
- **REQ-10 — Altitude format:** The site shall show every altitude as a number, a space and `m`, whatever form the content file uses.
- **REQ-11 — Enlarged photo:** WHEN a visitor opens a gallery photo, the viewer shall offer next, previous, close, Escape and arrow keys.

## Invariants & Boundaries

- Binding invariants: `INV-1` (structure and copy stay), `INV-2` (accessible), `INV-3` (no sideways scroll)
- Must not change: content files keep their altitude text as it is; the transition between a card and its detail page still works.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-07 | Open the list | 17 cards, each with photo, title, location and altitude | Browser at 1360 and 390 px |
| REQ-08 | La Estiva (3 photos) and Hortalán (8 photos) | Matches the mockup with both photo counts | Browser at 1360 and 390 px |
| REQ-09 | Fuenfría: no capacity, no dedication | Neither appears; no empty gap | Browser |
| REQ-10 | `1265m`, `1320`, `1640 m` | `1265 m`, `1320 m`, `1640 m` | Unit test |
| REQ-10 | Text that is not a plain number | Shown unchanged | Unit test |
| REQ-11 | Open a photo and use each control and key | Moves, stops at both ends and closes | Browser |
| REQ-11 | Close the viewer | Focus returns to the photo that opened it | Browser with keyboard |
| INV-3 | 360 px wide | No sideways scroll | Browser |

Verify: In the built site, the 17 refuges show in the list, and a refuge without capacity or dedication shows no empty gap.

## References

- parent — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/epic-visual-redesign.md
- design — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/refuge-list-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/refuge-list-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/cards-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/cards-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/refuge-detail-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/refuge-detail-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/enlarged-photo-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/enlarged-photo-mobile.html
