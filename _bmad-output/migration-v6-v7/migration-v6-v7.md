---
type: migration
title: Migración de BMad v6.11 a v7.3 - refusdignos
status: done
created: 2026-12-30
---

# Migración v6 → v7

Copia de seguridad: `.v6-v7-migration-backup-20261230-2141/` (ignorada por git; `_bmad/` de v6, `_bmad-output/` y `docs/`).
Rama: `chore/bmad-v7`, creada desde `origin/dev` (`feb5c3a`).

## Preguntas y respuestas

| Pregunta | Propuesta | Respuesta |
|---|---|---|
| ¿La planificación es `_bmad-output/planning-artifacts` y la implementación `_bmad-output/implementation-artifacts`, y no hay nada en otro sitio? | Sí, más los documentos de producto en `docs/` | Aceptada; plan aprobado por el usuario el 2026-12-30 |
| ¿Otros repositorios, o historial git propio para la planificación? | No: todo en este repo | Aceptada; plan aprobado por el usuario el 2026-12-30 |
| ¿Mover `prd.md`, `Project brief.md` y `ui-architecture.md` de `docs/` a la iniciativa? | No: describen todo el producto y los enlazan README, roadmap y otros documentos. La iniciativa los cita como `sources`/`companions` | Aceptada; plan aprobado por el usuario el 2026-12-30 |
| Historia 2.5 (descartada el 2026-09-04) | Entrada con plan mínimo en estado `dropped`, con el motivo | Aceptada; plan aprobado por el usuario el 2026-12-30 |

No hay historias en curso, en revisión ni sin empezar, así que no se pliega ningún registro.

## Qué va a dónde

Raíz: `_bmad-output/`. `I` = `initiative-refusdignos`.

| v6 | v7 |
|---|---|
| `planning-artifacts/` | `I/` (renombrada) |
| `planning-artifacts/sprint-change-proposal-2026-08-31.md` | `I/sprint-change-proposal-2026-08-31/sprint-change-proposal-2026-08-31.md` |
| `planning-artifacts/epics.md` | `I/archive-v6/epics.md`, sin cambios |
| `implementation-artifacts/sprint-status.yaml` | `I/archive-v6/`, sin cambios |
| `implementation-artifacts/epic-1-context.md`, `epic-2-context.md` | `I/archive-v6/`, sin cambios |
| `implementation-artifacts/deferred-work.md` (16 pendientes) | `I/deferred-work.md`, para revisar a mano |
| `implementation-artifacts/spec-*.md` (8) | planes, ver tabla siguiente |

Se crean `I/initiative-refusdignos.md`, `I/tickets/tickets.toml`, un archivo y un `tickets.toml` por épica, `backlog/.gitkeep` y `archive/.gitkeep`.

## Historias

Épica 1 → `I/tickets/epic-keystatic-cms-for-refugios/`. Épica 2 → `I/tickets/epic-keystatic-cms-for-colaboradores-and-site-copy/`.

| v6 | Entrada v7 | Plan (`tickets/`) | Estado |
|---|---|---|---|
| 1.1 | épica 1, id 1 | `story-protected-keystatic-admin-access-plan.md` | done |
| 1.2 | épica 1, id 2 | `story-manage-refugio-text-content-via-keystatic-plan.md` | done |
| 1.3 | épica 1, id 3 | `story-migrate-refugio-images-to-cloudinary-and-enable-upload-via-keystatic-plan.md` | done |
| 1.4 | épica 1, id 4, después de 1, 2 y 3 | `story-client-onboarding-guide-for-adding-refugios-plan.md` | done |
| 2.1 | épica 2, id 1 | `story-manage-colaboradores-via-keystatic-plan.md` | done |
| 2.2 | épica 2, id 2 | `story-manage-global-settings-homepage-and-contact-page-copy-via-keystatic-plan.md` | done |
| 2.3 | épica 2, id 3 | `story-manage-proyecto-page-copy-via-keystatic-plan.md` | done |
| 2.4 | épica 2, id 4, después de 2 | `story-manage-unete-page-copy-via-keystatic-plan.md` | done |
| 2.5 | épica 2, id 5 | `story-manage-legal-page-copy-via-keystatic-plan.md` (mínimo, nuevo) | dropped |

- Los planes conservan todo el historial e incorporan los criterios de `epics.md`.
- `baseline_commit` pasa a `baseline_revision`: los 8 commits existen.
- Épicas 1 y 2: `done`, coherente con sus historias. La épica 2 va después de la 1 porque usa su instalación de Keystatic.
- No hay retrospectivas ni `action_items`.

## Requisitos

R1-R6 son FR1-FR6 y R7-R11 son NFR1-NFR5 de `epics.md`. La épica 1 cubre R1-R4 y R7-R11; la épica 2, R5 y R6. La parte legal de R6 quedó descartada con la historia 2.5 y se anotará.

### "Done when" propuesto

Iniciativa:
- El cliente publica un refugio nuevo sin ayuda de un desarrollador.
- El cliente edita colaboradores y los textos de inicio, contacto, proyecto y únete desde `/keystatic`.
- Solo las cuentas con permiso de escritura en el repo pueden guardar cambios.
- No se añade backend, base de datos ni coste de hosting.

Épica 1:
- Crear, editar y borrar refugios en `/keystatic` actualiza `src/content/refugios/` y se publica por Vercel sin pasos manuales.
- Las imágenes de refugios están en Cloudinary y el contenido guarda solo su `public_id`.
- Las rutas públicas igualan o mejoran sus puntuaciones Lighthouse anteriores.
- El cliente tiene una guía en español para añadir refugios.

Épica 2:
- El cliente crea, edita y borra colaboradores desde `/keystatic`.
- Los datos de contacto, banco y redes salen solo de `globalSettings`.
- Los textos de inicio, contacto, proyecto y únete se editan en Keystatic.
- `pnpm build` termina bien tras cualquier cambio.

## Se queda en su sitio

- `docs/`: documentación viva de todo el producto (ver preguntas).
- `migration-v6-v7/`: este registro.

## Rutas y configuración

- Ningún código, test, script ni CI lee las rutas que se mueven.
- Se recalculan los enlaces relativos de los 8 planes a código y `docs/`. Los archivados no se tocan.
- `active_initiative = "initiative-refusdignos"` en `_bmad/custom/config.user.toml` (personal, no se commitea).
- `output_folder` ya apunta a `_bmad-output` en `_bmad/custom/config.toml`.

## Verificación

Comprobado el 2026-12-30:

- [x] Todos los archivos de v6 están en la iniciativa o en su `archive-v6/`; los archivados son idénticos a la copia. `docs/` se queda en su sitio (ver arriba).
- [x] La propuesta de cambio está en su carpeta. Hay una sola versión de cada documento. `backlog/` y `archive/` existen.
- [x] `tickets.py status` termina en 0: 9 historias (8 `done`, 1 `dropped`), igual que `sprint-status.yaml`.
- [x] Una entrada y un plan por historia; ningún archivo de historia suelto.
- [x] Los criterios de las 9 historias coinciden literalmente con `epics.md`.
- [x] El historial de los 8 registros está completo; solo cambian rutas y frontmatter.
- [x] Épicas en `done`, como en v6. La iniciativa queda en `in-progress` para que la cierre el usuario.
- [x] Los 8 `baseline_revision` existen en git. No había retrospectivas.
- [x] R1-R11 tienen épica e historia.
- [x] No hay carpetas de specs previas a v7 (no aplica).
- [x] Todos los enlaces relativos y rutas vivas llegan a un archivo. En `deferred-work.md` se actualizaron las rutas `source_spec`.
- [x] Ningún código, script ni CI lee las rutas movidas.
- [x] `active_initiative` y `output_folder` resuelven bien. Ningún otro módulo tiene rutas afectadas.
- [x] Todo en un solo repo; ningún commit incluye las copias de seguridad.
- [x] La copia `.v6-v7-migration-backup-20261230-2141/` contiene los originales. `bmad setup` creó otra de `_bmad/` en `.v6-v7-migration-backup-20261230-2145/`.
