# Visual redesign: style guide

This file is the contract. Where it is silent, follow the mockups in [mockups/](mockups/).

- Each screen has a `-web` (1360 px) and a `-mobile` (390 px) version. The `.webp` is the screenshot to compare with. The `.html` holds the exact measures, shapes and CSS.
- The `.html` files show no photos and load Jost from Google. The site does neither: it keeps its own photos and hosts the font.
- Screens: `home`, `menu-mobile`, `refuge-list`, `cards`, `refuge-detail`, `enlarged-photo`, `proyecto`, `colaboradores`, `unete`, `contacto`.
- Text, bank details and sponsors in the mockups are samples. The site keeps its own content.

## Colour

| Use | Value |
| --- | --- |
| Text, green sections, primary button | `#284C3E` |
| Page background (paper) | `#F9F8F4` |
| Cards, photo frames | `#FFFEFA` |
| Tan sections, footer, tape | `#D8C28E` |
| Secondary card (instructions, email) | `#EFE5C9` |
| Orange button, underline below h2 | `#E78A33` |
| Terracotta: stripe 1, active nav circle, icons, large figures | `#C16544` |
| Ochre: stripe 2 | `#D49645` |
| Yellow: stripe 3 | `#ECE364` |
| Terracotta for small text | `#994426` |
| Location text on cards | `#4A6A17` |
| Text on orange | `#14261D` |

`#C16544` and `#E78A33` never carry small text. On tan, terracotta figures and icons use `#994426`: `#C16544` lacks contrast there.

## Type

Jost only, self-hosted, weights 300, 400, 500, 600. No handwritten or second family.

| Element | Web | Mobile |
| --- | --- | --- |
| h1 | 82 px, 300 | 44 px, 400 |
| h2 | 60 px, 300 | 38 px, 400 |
| Card title | 27 px, 400 | 27 px, 400 |
| Body | 19 px, 400 | 18 px, 400 |
| Button | 17 px, 600, uppercase, letter-spacing .07em | same |

h1 and h2 letter-spacing -.025em, line-height 1.08. Each has a hand-drawn curved underline: orange below h2, terracotta below h1.

## Surfaces

- Sections alternate paper, tan and green. The divider is a mountain ridge in the colour of the section below: 90 px high on web, 64 px on mobile. No straight dividers.
- Two neighbouring sections on the same colour have no divider.
- Contour lines appear on tan and green sections only, never on paper, cards or the hero note. Use `mockups/contour.webp` on tan and `mockups/contour-light.webp` on green, about 50 KB each.
- Corners are square everywhere: buttons, cards, inputs, arrows, social links.
- Inner page headers are tan. The closing call to action is green. The footer is tan.

## Header

- Logo left, six links right, three-stripe line below. Solid paper background, fixed while scrolling, no glass effect.
- The active link is circled with an irregular terracotta outline. No other active style on web.
- Mobile: hamburger button. The open menu lists the links with thin rules; the active one is `#994426`.

## Buttons

- Rectangle with stripes below it, separated by a 3 px gap. The button always reserves the height of the three stripes, so nothing moves.
- With hover available: at rest one thin terracotta line; on hover or keyboard focus it unfolds into the three stripes (.25 s) and the button lifts 3 px.
- Without hover, or on the mobile layout: the three stripes are always visible.
- Colours: green with paper text, orange with dark text. On green sections the green button becomes paper-coloured with green text.

## Cards

- Paper-white, square, soft shadow. Linked cards lift 5 px on hover or keyboard focus and show the three stripes along the bottom edge.
- Refuge card: 4:3 photo whose lower edge is a mountain ridge (tan behind, card colour in front) that varies between cards; then title, location, altitude and capacity between thin rules, and the description cut at three lines.
- Collaborator and sponsor card: logo above a thin rule, then name, type and description, centred.
- Icons are thin line drawings in terracotta. No emoji.
- Text cards (benefits, bank details, FAQ, values) use the same paper without hover.

## Photos

- Home and Proyecto photos: white frame, slight tilt, two pieces of tape.
- Refuge gallery: two columns (one on mobile), 16:9, white frame, slight alternate tilt, one piece of tape.
- Enlarged photo: dark green backdrop, white frame, square arrows and close button, counter.
- Home hero: photo without a dark veil; the text sits on a torn paper note held with tape.
- Home carousel: white frame, square arrows, caption below the photo.

## Forms

- Inputs have a bottom line only; focus thickens it in orange. Labels stay visible above the field.
- The two membership steps are numbered with the same irregular circle as the active link.

## Not mocked up

- Legal pages: header, footer, type and paper background from this guide, with no other layout change.
- Form success and error messages: square, paper background, border in lime `#648D21` (success) or terracotta (error), dark text.
