---
type: epic
title: "Keystatic CMS for Colaboradores and Site Copy"
parent: initiative-refusdignos
covers: ["R5", "R6"]
sources: ["_bmad-output/initiative-refusdignos/archive-v6/epics.md"]
after: ["epic-keystatic-cms-for-refugios"]
status: done
risk: low
---

# Keystatic CMS for Colaboradores and Site Copy

## Description

Client can independently manage sponsor/collaborator entries and edit static page copy (proyecto, únete, contacto) through the same admin panel.

## Outcome

El cliente mantiene colaboradores y textos de la web por su cuenta.

## Requirements

- R1 (parent R5): The client can manage colaborador/sponsor entries through the same admin interface.
- R2 (parent R6): The client can edit static page copy (proyecto, únete, contacto, legal) through the same admin interface.

## Constraints

- Images are never committed to git: content stores only the Cloudinary `public_id`.
- Storage is `github` mode in production and `local` mode in development.
- Access to save is bounded by GitHub's repo-collaborator permission; self-hosted Keystatic has no allowlist field.
- Los logos de colaboradores admiten una URL externa o una subida a Cloudinary.
- Los formularios, su validación y Web3Forms siguen en código.

## Done when

- El cliente crea, edita y borra colaboradores desde `/keystatic`.
- Los datos de contacto, banco y redes salen solo de `globalSettings`.
- Los textos de inicio, contacto, proyecto y únete se editan en Keystatic.
- `pnpm build` termina bien tras cualquier cambio.

## Boundaries

- Non-goal: textos legales; siguen en código.

## References

- parent — _bmad-output/initiative-refusdignos/initiative-refusdignos.md, section Requirements
- v6 epic — _bmad-output/initiative-refusdignos/archive-v6/epics.md, section Epic 2
- v6 context — _bmad-output/initiative-refusdignos/archive-v6/epic-2-context.md

## Notes

- Waits on epic-keystatic-cms-for-refugios because: usa su instalación de Keystatic, el acceso con la GitHub App y el campo de Cloudinary.
- Decision: 2026-09-04, la historia 5 (textos legales) queda descartada: el cliente prefiere que esos cambios sigan siendo tarea de desarrollo.
