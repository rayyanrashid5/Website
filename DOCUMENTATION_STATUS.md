# Documentation Reconciliation Status

**Reconciled:** 2 December 2026  
**Status:** Controlled root-documentation reconciliation and the authorized targeted consistency corrections completed; implementation work was not authorized or performed.

## Authority and provenance

The root documentation is the active, authoritative set. Root `AGENTS.md` and `.github/copilot-instructions.md` preserve the approved source-of-truth hierarchy and direct agents to treat `docs/` as a historical/reference snapshot. All files under `docs/`, including `docs/.github/copilot-instructions.md`, were left unchanged. Their differing content was not synchronized, moved or deleted.

The earlier documentation-pack status recorded `WebsitesByRayyan_15_Prompt_Workflow_AUDITED.md` as its workflow source. This records that prior provenance claim; it was not independently revalidated during this reconciliation.

The approved hierarchy remains:

1. Current explicit owner decisions.
2. `PRD.md`.
3. `DESIGN.md`.
4. `ARCHITECTURE.md`.
5. `FEATURES.md` and `PLAN.md`.
6. Supporting technical and operational documents.
7. Existing implementation details.

## Active root documentation

All 15 requested root documents are present:

`PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATA_BACKEND_DECISION.md`, `API.md`, `AGENTS.md`, `README.md`, `PLAN.md`, `SETUP.md`, `FEATURES.md`, `SECURITY.md`, `MCP.md`, `INTEGRATIONS.md`, `TESTING.md`, and `DEBUGGING.md`.

The root `.github/copilot-instructions.md` is present and active. `DOCUMENTATION_STATUS.md` is the integration and verification record.

### Root files updated in this reconciliation

- `AGENTS.md`
- `PRD.md`
- `ARCHITECTURE.md`
- `DATA_BACKEND_DECISION.md`
- `API.md`
- `PLAN.md`
- `SETUP.md`
- `FEATURES.md`
- `SECURITY.md`
- `TESTING.md`
- `INTEGRATIONS.md`
- `README.md`
- `.github/copilot-instructions.md`
- `DOCUMENTATION_STATUS.md`

### Root documents reviewed and left unchanged

- `DESIGN.md`
- `MCP.md`
- `DEBUGGING.md`

## Repository facts verified

The following facts were checked in the current repository:

- `package.json` declares Node.js `>=20.9.0`.
- Declared versions: Next.js `16.4.6`, React and React DOM `19.3.1`, Tailwind CSS `4.3.5`, GSAP `3.15.1`, and Lenis `1.3.29`.
- `package-lock.json` exists with `lockfileVersion: 3`; no `packageManager` field specifies an exact npm version.
- Declared scripts are `dev`, `build`, `start`, `lint`, and `typecheck`; no test script is declared.
- `next.config.ts` does not configure `output: "export"`. Static export remains a target preference in `ARCHITECTURE.md`, not verified deployment behaviour.
- Hosting/deployment mode remains unselected.
- `data/site.ts`, `data/projects.ts`, `data/services.ts`, `styles/fonts.css`, `public/fonts/README.md`, and `public/images/portrait-placeholder.svg` exist.
- `data/stack.ts`, `data/navigation.ts`, `data/social-links.ts`, `data/site-config.ts`, and `public/video/` are absent.
- `styles/fonts.css` references Satoshi font files that are not present in `public/fonts/`.

Manifest declarations and file presence are not evidence that setup commands, lint, typecheck, tests, builds, deployment or visual QA succeeded.

## Approved scope and content safeguards

The current MVP remains static, using typed source data and local assets. It excludes backend infrastructure, databases, custom APIs, authentication, CMS, contact forms, analytics, tracking, first-party cookies, persistent visitor-data storage and visitor accounts. Temporary interface state may exist in memory only. Any future proposal for an excluded capability requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.

There are exactly six approved project records. The approved content policy identifies record 01 as Sagewood Dental, an existing sample/concept and not automatically commissioned client work; records 02–06 remain placeholders until owner-supplied project information is available. The current `data/projects.ts` contains six records, but record 01 is still titled `[Restaurant / Hospitality Website]`; records 02–06 contain placeholder titles/descriptions and unapproved project types/tags. All six current `allowsIframe` flags are `false`. A preview must not be enabled merely because a URL or screenshot exists; exact HTTPS origin, embedding permission and technical/security requirements must be verified first.

### Unconfirmed public content

Do not present the following as verified owner information until confirmed:

- Owner role/professional title, hero copy, personal claims, biography and experience.
- Tools, technologies and capability claims.
- Project descriptions and categories where not owner-approved.
- Client relationships, testimonials, metrics and outcomes.
- Project URLs, social URLs and contact details that have not been supplied.
- `EST. 2026` and `Asia/Karachi`.

The current source still contains these claims or placeholders, including the role and hero copy in `data/site.ts` and service/tool claims in `data/services.ts`. Keep placeholders inactive or clearly identified; do not convert them into factual claims.

### Metadata and indexing

- `NEXT_PUBLIC_SITE_URL` currently defaults to `https://example.com`; `SITE.siteUrl` supplies the canonical metadata base and the canonical path is `/`. This is a placeholder, not an approved production domain.
- Open Graph and Twitter metadata point to `/images/og-cover.svg`. That file exists but contains `[YOUR NAME]` and unconfirmed portfolio claims, so it remains placeholder sharing artwork.
- Person structured data is present and uses the unconfirmed `SITE.name` and `SITE.role`.
- `app/layout.tsx` currently sets `robots` to `{ index: true, follow: true }`; `app/robots.ts` allows `/`. Production indexing is not approved until the real domain, metadata and public content have been reviewed. Do not treat the current setting as production SEO readiness.

## Implementation discrepancies documented, not fixed

The following repository observations remain implementation issues or unverified inputs; they do not change the approved requirements:

- The project type lacks `iframeOrigin`, the implementation has no exact-origin allowlist enforcement, and `lib/utils.ts` accepts HTTP as well as HTTPS despite the approved HTTPS-only project/social URL policy. `data/site.ts` also accepts an HTTP canonical origin. No project URL or preview origin has been approved.
- `components/project-card.tsx` conditionally creates the active iframe, uses lazy loading, a four-second timeout and screenshot fallback. Its current sandbox includes `allow-forms` and `allow-popups`; these permissions require removal or separate approved justification before any preview is enabled. The iframe `load` event is not proof of successful rendering. No CSP, X-Frame-Options or other embedding restriction may be bypassed.
- `components/sample-work-section.tsx` tracks one `activeProjectId`, consistent with the one-active-preview requirement; this behaviour has not been runtime-tested.
- The iframe security policy now prohibits combining `allow-scripts` and `allow-same-origin` for every origin. All six current preview flags remain false.
- Satoshi WOFF2 assets and a downloaded font license/usage file are absent. `public/fonts/README.md` documents the requirement to retain the supplied license. `styles/fonts.css` references `/fonts/Satoshi-Variable.woff2` and `/fonts/Satoshi-Black.woff2`, corresponding to `public/fonts/`; `ARCHITECTURE.md` describes `public/fonts/satoshi/` as a target path, so the path discrepancy remains unresolved. The documented `"Arial", sans-serif` fallback remains in place; do not silently substitute another display font.
- `app/layout.tsx` contains placeholder canonical, Open Graph/Twitter and Person metadata, and the current robots setting permits indexing as described above.
- Lenis is disabled for `prefers-reduced-motion`, but touch/coarse-pointer compatibility and real-device behaviour have not been verified. Responsive/mobile visual QA, including the 320px-wide target, remains outstanding.
- Deployment host, production domain and production metadata/indexing policy remain unselected.

No application code was changed to address these discrepancies.

## Historical-copy comparison

The root and `docs/` copies are intentionally not synchronized. Three corresponding document pairs remain byte-for-byte identical: `DESIGN.md`, `MCP.md`, and `DEBUGGING.md`. Twelve corresponding pairs differ: `PRD.md`, `ARCHITECTURE.md`, `API.md`, `AGENTS.md`, `README.md`, `PLAN.md`, `SETUP.md`, `SECURITY.md`, `INTEGRATIONS.md`, `FEATURES.md`, `TESTING.md`, and `DOCUMENTATION_STATUS.md`. `DATA_BACKEND_DECISION.md` has no corresponding `docs/` copy. The root and `docs/.github/copilot-instructions.md` differ. These historical copies remain untouched and are not current authority.

No duplicate, renamed or suffixed documentation files were created.

## Validation boundaries

- Root document paths and relevant repository facts were inspected.
- SHA-256 baselines were captured before the reconciliation and targeted corrections; the authorized root documents were re-read afterward, and protected application, configuration, dependency and historical documentation files were checked for changes.
- No application setup, install, lint, typecheck, test, build, deployment or browser/visual-QA command was run.
- This workspace is not a Git repository. `git status` and a normal repository diff were therefore unavailable, and pre-existing uncommitted changes could not be enumerated. The reconciliation used focused root-document edits and file-hash checks to verify scope.
- No production-readiness or successful-test claim is made.
