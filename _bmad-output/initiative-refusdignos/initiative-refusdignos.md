---
type: initiative
title: "RefugiosLibresDignos: el cliente gestiona el contenido de la web"
sources: ["docs/prd.md", "docs/Project brief.md", "_bmad-output/initiative-refusdignos/sprint-change-proposal-2026-08-31/sprint-change-proposal-2026-08-31.md"]
companions: ["docs/ui-architecture.md"]
status: in-progress
risk: low
---

# RefugiosLibresDignos: el cliente gestiona el contenido de la web

## Description

Iteración II de RefugiosLibresDignos: el cliente gestiona refugios, colaboradores y textos de la web desde un panel Keystatic, con las imágenes en Cloudinary. La Iteración I (MVP) ya estaba en producción y no se desglosó en tickets.

## Outcome

El cliente mantiene la web al día sin depender de un desarrollador ni añadir costes de hosting.

## Requirements

- R1 (FR1): The client can create, edit, and delete refugio entries through a web admin interface without developer involvement.
- R2 (FR2): The admin interface lets the client upload refugio images directly from the browser to Cloudinary via its upload API - images are never committed to the git repository; only the returned Cloudinary `public_id` is stored in the content file.
- R3 (FR3): Admin access is restricted to a specific, maintainable list of authorized accounts.
- R4 (FR4): Content changes made in the admin interface go live through the existing Vercel build/deploy pipeline, with no manual deploy step for the client.
- R5 (FR5): The client can manage colaborador/sponsor entries through the same admin interface.
- R6 (FR6): The client can edit static page copy (proyecto, únete, contacto, legal) through the same admin interface.
- R7 (NFR1): Content/components structured so CMS integration requires no major refactoring.
- R8 (NFR2): No new backend, database, or hosting cost introduced by the CMS.
- R9 (NFR3): No migration of existing content - CMS reads/writes the same markdown files already in the repo.
- R10 (NFR4): Existing Lighthouse/accessibility standards for the public site must not regress from adding the admin route.
- R11 (NFR5): Images served via CDN with responsive transforms (Cloudinary), not raw git-committed binaries.

## Constraints

- Images are never committed to git: content stores only the Cloudinary `public_id`.
- Storage is `github` mode in production and `local` mode in development.
- Access to save is bounded by GitHub's repo-collaborator permission; self-hosted Keystatic has no allowlist field.

## Done when

- El cliente publica un refugio nuevo sin ayuda de un desarrollador.
- El cliente edita colaboradores y los textos de inicio, contacto, proyecto y únete desde `/keystatic`.
- Solo las cuentas con permiso de escritura en el repo pueden guardar cambios.
- No se añade backend, base de datos ni coste de hosting.

## Boundaries

- Non-goal: gestionar los textos legales desde el CMS (historia 2.5, descartada).
- Non-goal: volver a desglosar los requisitos del MVP ya publicado.

## References

- prd — docs/prd.md
- brief — docs/Project brief.md
- architecture — docs/ui-architecture.md
- design — docs/front-end-spec.md (solo la web pública)
- change proposal — _bmad-output/initiative-refusdignos/sprint-change-proposal-2026-08-31/sprint-change-proposal-2026-08-31.md
- deferred work — _bmad-output/initiative-refusdignos/deferred-work.md
- v6 epics — _bmad-output/initiative-refusdignos/archive-v6/epics.md

## Notes

- Decision: 2026-09-04, los textos legales de R6 siguen siendo tarea de desarrollo.
