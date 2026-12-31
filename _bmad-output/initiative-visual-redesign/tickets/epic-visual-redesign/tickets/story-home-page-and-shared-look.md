---
id: 1
type: story
title: "Home page and shared look"
parent: epic-visual-redesign
covers: [REQ-01, REQ-02, REQ-03, REQ-04, REQ-05, REQ-06]
invariants: [INV-1, INV-2, INV-3, INV-4]
context: [_bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md]
after: []
refined: true
hitl: false
risk: medium
---

# Home page and shared look

## Description

The home page gets the approved design, and the pieces every page shares change with it.

- **Shared:** type, colours, mountain dividers, contour lines, header with mobile menu, footer and buttons.
- **Home:** hero note over the photo, taped photo, refuge carousel, collaborators and closing call to action.
- **Other pages:** they pick up the shared look at once and stay usable until their own story.

## Requirements

- **REQ-01 — Shared look:** Every public page shall use the type, colours, header, footer and buttons of DESIGN.md.
- **REQ-02 — Active link:** The header shall circle the link of the current section in the web layout.
- **REQ-02 — Mobile menu:** WHEN a visitor opens the mobile menu, the header shall list the six links with the current one in the active colour.
- **REQ-03 — Button stripes:** WHEN a button receives hover or keyboard focus, the button shall unfold its line into three stripes without moving the content around it.
- **REQ-04 — Stripes without hover:** WHERE the device has no hover, the button shall show its three stripes at all times.
- **REQ-05 — Home:** The home page shall match its web and mobile mockups.
- **REQ-06 — Carousel after navigation:** WHEN a visitor returns to the home page through a site link, the carousel shall respond to its arrows, dots, keyboard and swipe.

## Invariants & Boundaries

- Binding invariants: `INV-1` (structure and copy stay), `INV-2` (accessible), `INV-3` (no sideways scroll), `INV-4` (own assets)
- Must not change: the carousel still advances by itself every five seconds and pauses under the pointer; the skip link and page transitions still work.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-01 | Open every public page | New type, header, footer and buttons; no overlapping or cut content | Browser at 1360 and 390 px |
| REQ-02 | Open a refuge detail page | "Refugios" is circled on web and highlighted in the mobile menu | Browser at 1360 and 390 px |
| REQ-03 | Hover a button, then reach it with Tab | Three stripes unfold; nothing around it moves | Browser |
| REQ-04 | Emulate a touch device | Three stripes visible at rest | Browser emulation |
| REQ-05 | Home at 1360 and 390 px | Matches the mockups | Side-by-side comparison |
| REQ-06 | Home, then Proyecto, then Inicio | Arrows, dots, keys and swipe move the carousel one slide each | Browser |
| INV-1 | Text and metadata of each page before and after | No differences | Comparison of the two builds |
| INV-2 | Reduced motion on | No stripe, card or entry animation | Browser emulation |
| INV-3 | 360 px wide | No sideways scroll on any page | Browser |

Verify: In the built site, the home page matches its mockups at 1360 and 390 px, and every other page opens with the new header and no broken layout.

## References

- parent — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/epic-visual-redesign.md
- design — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/home-web.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/home-mobile.html
- mockup — _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/mockups/menu-mobile.html

## Notes

- Assumption: the carousel stops working after returning to the home page. This comes from reading the code, not from a test; reproduce it first.
