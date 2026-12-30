---
title: 'Manage Legal Page Copy via Keystatic'
type: feature
ticket: 5
created: '2026-12-30'
status: dropped
---

# Manage Legal Page Copy via Keystatic

> No v6 build record exists for this story: it was dropped on 2026-09-04 before any work started. This minimal plan holds its status and original criteria.


## Story and Acceptance Criteria (v6 epics.md, Story 2.5)

> **Dropped (2026-09-04):** Client decided legal copy changes are rare and low-risk enough to keep as a developer task rather than CMS-managing them. Not built; kept here for record only.

As the client,
I want to edit the privacy policy, terms, and cookie policy text from Keystatic,
So that I can update legal copy (e.g. a changed "last updated" date or a wording fix) without a developer.

**Acceptance Criteria:**

**Given** three singletons - `legalPrivacidad`, `legalTerminos`, `legalCookies` - each with fields `lastUpdated` (text/date) and `body` (rich text/markdown holding the full document)
**When** I edit a singleton's `lastUpdated` or `body` and save
**Then** the corresponding page (`src/pages/legal/privacidad.astro`, `terminos.astro`, `cookies.astro`) renders the updated content
**And** `pnpm build` succeeds after any change
**And** (governance note, not a technical gate) because this is legally-reviewed content, the client onboarding material for this story should recommend changes get a second read before publishing, echoing the "4 eyes" review principle already noted in `docs/Project brief.md` section 5.9 - Keystatic does not enforce this, it's a process recommendation
