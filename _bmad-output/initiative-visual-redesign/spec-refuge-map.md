---
title: "Interactive map of the refuges"
source: "Owner request, 2026-12-31: topographic map on /refugios, editable by the client in Keystatic"
references:
  - _bmad-output/initiative-visual-redesign/tickets/epic-visual-redesign/DESIGN.md
  - _bmad-output/initiative-visual-redesign/mockups-refuge-map/refuge-map.html
---

# Interactive map of the refuges

## Intent & Invariants

Visitors see on a topographic map where the refuges are and open the page of each one from there. The client decides which refuges appear, by filling in or clearing a position in Keystatic.

- **INV-1:** The refuge list shall show every refuge, with or without a position.
- **INV-2:** The site shall show only positions stored in the refuge files. It shall never guess one.
- **INV-3:** The map shall be usable by keyboard, and its text and controls shall have AA contrast.
- **INV-4:** `/refugios` shall not scroll sideways at 360 px or wider.
- **INV-5:** No other public page shall download the map code or tiles.

**Approved decisions**

- Leaflet is the only new runtime dependency: it provides panning, zoom, tiles and keyboard support. Grouping is our own code, without a plugin.
- Tiles come from OpenTopoMap, a volunteer service without an uptime guarantee. The IGN map (CC-BY 4.0) is the fallback if it stops being suitable.
- The look follows DESIGN.md and the mockup. The mockup's dark bottom bar, its IGN option and its "posición aproximada" text are not part of the product.

**Out of scope:** a map on refuge pages or the home page, routes, filters, user location, picking the position by clicking on a map in Keystatic.

**Must not change:** refuge URLs, the card-to-detail transition, the other content of the refuge files, `ogImage` and `fechaPublicacion` in Keystatic.

## Requirements

### Position in Keystatic

- **REQ-01:** The refuge form shall offer, after "Capacidad", a group "Posición en el mapa" with two optional number fields, "Latitud" and "Longitud".
- **REQ-02:** IF a latitude is outside -90 to 90 or a longitude is outside -180 to 180, THEN Keystatic shall reject the save with a message.
- **REQ-03:** The group shall explain in Spanish that empty fields keep the refuge off the map, how to copy both numbers from Google Maps, and that the minus sign matters.
- **REQ-04:** WHEN an editor saves a refuge without touching its position, Keystatic shall keep the stored position.
- **REQ-05:** `docs/GUIA_CLIENTE_KEYSTATIC.md` shall describe both fields.

### Which refuges appear

| Stored position | Map | List | Build |
| --- | --- | --- | --- |
| Latitude and longitude | Yes | Yes | Passes |
| None, or an empty group | No | Yes | Passes |
| Only one of the two | No | Yes | Passes |
| Latitude or longitude of `0`, with the other filled in | Yes | Yes | Passes |
| Out of range, edited by hand in the file | - | - | Fails and names the file |

- **REQ-06:** WHEN a refuge has both numbers, the map shall show it at that position.
- **REQ-07:** IF a refuge lacks one or both numbers, THEN the site shall build and shall show that refuge only in the list.
- **REQ-08:** IF no refuge has a position, THEN `/refugios` shall show neither the map nor an empty gap.
- **REQ-09:** The content shall start with the 13 positions of the table below. `coll-de-vent`, `hortalan`, `masico-dios` and `mallata-de-gabardito` shall start without one.

Positions from OpenStreetMap, pending review by the team:

| Refuge | Latitude | Longitude |
| --- | --- | --- |
| bonicaparra | 42.31266 | -2.96249 |
| cabimonteros | 42.25805 | -2.22536 |
| es-plans | 42.65876 | 0.36963 |
| fuenfria | 42.3451 | -0.61256 |
| la-estiva | 42.6836 | 0.10671 |
| la-faja | 42.65764 | -0.17923 |
| la-larri | 42.68643 | 0.08474 |
| la-peguera | 42.56572 | 0.21966 |
| lavasar | 42.55593 | 0.31469 |
| montinier | 42.61815 | 0.19032 |
| plana-del-turbon | 42.41529 | 0.48905 |
| santa-isabel | 42.53662 | 0.25261 |
| santa-marina | 42.34276 | -0.64753 |

### Map

- **REQ-10:** `/refugios` shall show the map in the tan header, below the title and intro and above the list, framed as in the mockup.
- **REQ-11:** WHEN the page opens, the map shall frame every refuge that has a position.
- **REQ-12:** Each refuge shall have a pin with the project logo and its name as accessible name.
- **REQ-13:** WHILE pins would overlap at the current zoom, the map shall replace them with one logo pin that shows their number.
- **REQ-14:** WHEN a visitor activates a group, the map shall zoom in on its refuges.
- **REQ-15:** At its maximum zoom, the map shall let the visitor open every refuge, including two at the same position.
- **REQ-16:** WHEN a visitor activates a pin, the map shall open a card with photo, name, location, altitude and capacity, and a link "Ver refugio" to its page.
- **REQ-17:** IF altitude or capacity is unknown, THEN the card shall omit it, with the same rules as the list.
- **REQ-18:** WHEN a visitor closes the card with its button or Escape, focus shall return to its pin.
- **REQ-19:** The map shall offer zoom buttons and a button that frames all refuges again.
- **REQ-20:** WHEN a visitor turns the wheel over the map without Ctrl or Cmd, or drags one finger over it, the page shall scroll and the map shall stay still.
- **REQ-21:** WHEN a visitor uses Ctrl or Cmd with the wheel, or two fingers, the map shall zoom; two fingers shall also move it.
- **REQ-22:** The map shall always show the credit "Datos: © OpenStreetMap, SRTM | Mapa: © OpenTopoMap (CC-BY-SA)", with links to both projects.
- **REQ-23:** IF the tiles do not load, THEN the pins, their cards and the list shall still work.
- **REQ-24:** IF JavaScript is unavailable, THEN the page shall show the list without an empty map frame.
- **REQ-25:** WHEN a visitor leaves `/refugios` and returns through the site's page transitions, the map shall work again without duplicates or errors.
- **REQ-26:** WHILE the visitor prefers reduced motion, the map shall move without animation.
- **REQ-27:** The privacy page shall say that the map loads images from OpenTopoMap, which receives the visitor's IP address. The owner approves the wording.

## Verification

Automated tests use Vitest next to the code, as in `src/lib/refugio.test.ts` and `src/content/colaboradores.test.ts`.

| Covers | Check | Method |
| --- | --- | --- |
| REQ-06, REQ-07, INV-2 | Every row of the position table, including `0`, an empty group and one number | Unit test |
| REQ-08 | Every position removed temporarily: no frame and no gap | Build and browser |
| REQ-09 | The 13 files hold the listed values; the 4 others have none | Content test for ranges; review of the diff |
| REQ-13, REQ-15 | Far, near and identical positions group as expected | Unit test |
| REQ-01, REQ-02, REQ-03 | Fill in, clear, and enter 91 and 181 in `/keystatic` | Local Keystatic |
| REQ-04 | Edit another field of a refuge and save: the position does not change | Local Keystatic and `git diff` |
| REQ-05, REQ-27 | Guide and privacy text match the product | Reading |
| REQ-10, REQ-11, REQ-12, REQ-16, REQ-17, REQ-19, REQ-22 | Compare with the mockup; open Es Plans (with capacity) and Fuenfría (without) | Browser at 1360 and 390 px |
| REQ-14, REQ-18, INV-3 | Reach a group, a pin, its link and the close button with the keyboard | Browser with keyboard |
| REQ-20, REQ-21 | Wheel with and without Ctrl; one and two fingers | Browser and a real phone |
| REQ-23, REQ-24 | Block `opentopomap.org`; turn JavaScript off | Browser |
| REQ-25 | List, detail, back, and again; no console errors | Browser |
| REQ-26 | Emulate reduced motion and open a group | Browser |
| INV-1 | 17 cards in the list | Browser |
| INV-4 | 360 px wide | Browser |
| INV-5 | Network panel on the home page and one refuge page | Browser on the built site |

Before the commit: `pnpm lint`, `pnpm check`, `pnpm test` and `pnpm build` pass.

## Delivery

- Branch `feat/refuge-map`, created from `dev` with the visual redesign (PR #16) already in it. PR against `dev`.
