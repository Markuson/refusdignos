---
id: 3
type: story
title: "Proyecto and Colaboradores"
parent: epic-visual-redesign
covers: [REQ-12, REQ-13, REQ-14, REQ-15]
invariants: [INV-1, INV-2, INV-3]
context: [_bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md]
after: [1]
refined: true
hitl: false
risk: low
---

# Proyecto and Colaboradores

## Description

Two pages get the approved design, and one admin field changes.

- **Proyecto:** taped team photos, value cards with line icons, two-column checklist and large figures.
- **Colaboradores:** sponsor and collaborator cards with the logo on top.
- **Admin panel:** the icon of a value is chosen from a list instead of typed as an emoji.

## Requirements

- **REQ-12 — Pages:** The Proyecto and Colaboradores pages shall match their mockups.
- **REQ-13 — Logos:** The Colaboradores page shall show every sponsor and collaborator logo legibly on the card background.
- **REQ-14 — Value icons:** The admin panel shall offer the icon of each value as a closed list of line icons.
- **REQ-15 — Unknown icon:** IF a stored value icon is not in the list, THEN the Proyecto page shall show a default icon from the list.

## Invariants & Boundaries

- Binding invariants: `INV-1` (structure and copy stay), `INV-2` (accessible), `INV-3` (no sideways scroll)
- Must not change: the client still adds, removes and reorders values, checklist items and figures.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-12 | Both pages at 1360 and 390 px | Match the mockups | Side-by-side comparison |
| REQ-13 | The 4 sponsors and 9 collaborators, white logos included | Every logo is legible | Browser |
| REQ-14 | Change an icon in the local admin panel and save | Proyecto shows the new icon | Admin panel and browser |
| REQ-15 | A value that still stores an emoji | The default icon appears and the build passes | Unit test |
| REQ-12 | Four values instead of three | The grid stays aligned | Browser |
| INV-3 | 360 px wide | No sideways scroll | Browser |

Verify: Changing a value icon in the admin panel changes it on Proyecto, and every logo on Colaboradores is legible.

## References

- parent — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/epic-visual-redesign.md
- design — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/proyecto-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/proyecto-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/colaboradores-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/colaboradores-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/cards-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/cards-mobile.html

## Notes

- Assumption: the list offers mountain, people, recycling, heart, tools, house and leaf. The three current values take mountain, people and recycling, as in the mockup.
