---
type: epic
title: "Keystatic CMS for Refugios"
parent: initiative-refusdignos
covers: ["R1", "R2", "R3", "R4", "R7", "R8", "R9", "R10", "R11"]
sources: ["_bmad-output/initiative-refusdignos/archive-v6/epics.md"]
status: done
risk: low
---

# Keystatic CMS for Refugios

## Description

Client can independently create, edit, and delete refugio listings, including uploading images to Cloudinary, through a protected admin panel (`/keystatic`), with changes going live automatically via the existing Vercel pipeline.

## Outcome

El cliente publica y mantiene los refugios por su cuenta.

## Requirements

- R1 (parent R1): The client can create, edit, and delete refugio entries through a web admin interface without developer involvement.
- R2 (parent R2): The admin interface lets the client upload refugio images directly from the browser to Cloudinary via its upload API - images are never committed to the git repository; only the returned Cloudinary `public_id` is stored in the content file.
- R3 (parent R3): Admin access is restricted to a specific, maintainable list of authorized accounts.
- R4 (parent R4): Content changes made in the admin interface go live through the existing Vercel build/deploy pipeline, with no manual deploy step for the client.
- R5 (parent R7): Content/components structured so CMS integration requires no major refactoring.
- R6 (parent R8): No new backend, database, or hosting cost introduced by the CMS.
- R7 (parent R9): No migration of existing content - CMS reads/writes the same markdown files already in the repo.
- R8 (parent R10): Existing Lighthouse/accessibility standards for the public site must not regress from adding the admin route.
- R9 (parent R11): Images served via CDN with responsive transforms (Cloudinary), not raw git-committed binaries.

## Constraints

- Images are never committed to git: content stores only the Cloudinary `public_id`.
- Storage is `github` mode in production and `local` mode in development.
- Access to save is bounded by GitHub's repo-collaborator permission; self-hosted Keystatic has no allowlist field.

## Done when

- Crear, editar y borrar refugios en `/keystatic` actualiza `src/content/refugios/` y se publica por Vercel sin pasos manuales.
- Las imágenes de refugios están en Cloudinary y el contenido guarda solo su `public_id`.
- Las rutas públicas igualan o mejoran sus puntuaciones Lighthouse anteriores.
- El cliente tiene una guía en español para añadir refugios.

## Boundaries

- Non-goal: colaboradores y textos de las páginas (épica 2).

## References

- parent — _bmad-output/initiative-refusdignos/initiative-refusdignos.md, section Requirements
- v6 epic — _bmad-output/initiative-refusdignos/archive-v6/epics.md, section Epic 1
- v6 context — _bmad-output/initiative-refusdignos/archive-v6/epic-1-context.md
