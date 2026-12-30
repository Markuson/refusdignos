# RefugiosLibresDignos

This project predates my personal defaults and keeps its own way of working. Where this file and `~/.claude/CLAUDE.md` differ, this file wins. Don't migrate the project to those defaults (stack, naming, language) unless I ask.

## What stays the same as my defaults
- Talk to me in Spanish.
- Commits, PRs, comments, branches and release notes carry no sign of AI involvement.
- pnpm only.

## Stack
Astro + Tailwind CSS, Keystatic as CMS, Cloudinary for images, Web3Forms for forms, deployed on Vercel. Keep it.

## Git
- Branch from `dev` and open the PR against `dev`. `main` is production: it only receives `dev`, plus the content Keystatic saves straight to it.
- Don't protect `main` with required PRs: it would block saving from Keystatic.
- Branch names: `feat/...`, `fix/...`, `chore/...`, `docs/...`, or `story-<epic>-<story>-<slug>` for BMad stories.
- Commits: `feat:`, `fix:`, `chore:`, `docs:` (`feat`, not `feature`), in English.
- PR titles and descriptions can be in Spanish or English. Don't rewrite existing ones.
- Commit, push and open PRs only after I say yes. I do the merging.

## Checks
- Before every commit, all of these must pass: `pnpm lint`, `pnpm check` (types), `pnpm test` and `pnpm build`.
- `pnpm build` needs `PUBLIC_CLOUDINARY_CLOUD_NAME` (see `.env.example`).
- For visible changes, also look at the page in the browser.
- Tests use Vitest and live next to the code as `*.test.ts`. Keep them small: logic and content integrity. No E2E suite here.

## Language
- Code, comments and technical docs: English. Existing documents keep their language.
- Site content, Keystatic labels and client guides: Spanish.

## Content
- Content lives in `src/content/` and is edited through Keystatic, so a schema change goes in both `keystatic.config.ts` and `src/content/config.ts`.
- Never invent data about refuges, sponsors or collaborators: ask me for what is missing.
- The repo is public: no secrets or private notes in committed files.

## Planning
BMad v7: configuration in `_bmad/`, planning documents and stories in `_bmad-output/`.
