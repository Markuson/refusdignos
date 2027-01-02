### DW-1: Small orange and lime text on the inner pages is below AA contrast.
origin: spec-deferred 91dee73a0bba
location: src/pages/contacto.astro:77, src/pages/unete.astro:179, src/pages/refugios/index.astro:68
source_spec: `tickets/epic-visual-redesign/tickets/story-home-page-and-shared-look-result.md`
severity: medium
reason: `text-sunrise-orange` on the Contacto email link, the form asterisks and the Únete privacy link, and `text-lime-green` on the refuge card location. All of it was there before this change and sits in cards and forms that stories 1.2 and 1.4 rebuild. DESIGN.md gives the replacements: `#994426` for small terracotta text and `#4A6A17` for card locations.
status: done 2026-12-31
resolution: stories 1.2 and 1.4 replaced both colours with the ones in DESIGN.md.

## Deferred from: code review (2027-01-01) of spec-refuge-map-result.md

- **A rejected logo address does not block the save.** In `src/components/admin/logo-field.tsx:202`, an address without `http(s)://` or a leading `/` shows a red message, but the form keeps the previous logo and `validate` accepts it. Keystatic saves the other changes with the old logo.
