# WebsitesByRayyan

> **Scaffold-dependent document:** this README describes the approved product and intended repository workflow. The actual scaffold has not been supplied with this document pack, so package versions, scripts, exact directory names and commands are deliberately not asserted. Finalize the relevant sections after inspecting the real `package.json`, lockfile and repository tree.

## Overview

WebsitesByRayyan is a single-page portfolio for a web designer/developer. It presents six sample websites to prospective clients and businesses. Samples are demonstrations unless the owner explicitly confirms a real client engagement. Sagewood Dental may be included as an existing sample, but is not to be described as commissioned client work without confirmation.

The goal is to demonstrate visual quality and range, explain approved services and tools, and make direct contact straightforward.

## Approved stack

- Next.js App Router
- React
- TypeScript (strict mode)
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Lenis (optional; native scroll remains authoritative)

Use compatible stable package versions selected during scaffold creation, pin them in `package.json` and commit the lockfile. Do not change this stack to Vite or another framework without an approved decision.

## Page structure

The portfolio is one route (`/`) with these approved section anchors:

- `#top` — Hero
- `#work` — `01 Sample work`
- `#services` — `02 Services` (includes Stack)
- `#about` — `03 About`
- `#contact` — `04 Contact`

The visual page order is Top bar, Hero (with marquee transition), Sample Work, Services (+ Stack), About, Contact, Footer. A separate mandatory, short, skippable startup intro appears before the page experience.

## Main experience

- Startup intro with first-focusable skip link, no focus trap and reduced-motion bypass.
- Top bar and full-screen index menu with focus management and Escape dismissal.
- Centered editorial hero with oversized Satoshi typography and circular key visual.
- Pausable marquee.
- Six data-driven sample project cards.
- Native CSS sticky vertical card stacking.
- Six independent per-card preview transitions: `clip`, `tilt`, `slide`, `curtain`, `morph`, `magnetic`.
- Screenshot/video fallback and optional verified sandboxed iframe preview; one active iframe maximum.
- Five numbered services and approved stack/tool chips.
- About section with approved copy and optional muted in-view video/poster.
- Contact copy-email and `mailto:` only, plus approved social links.
- Footer clock configured with `[CITY]` and `[IANA_TIME_ZONE]`.

## Brand direction

Oxblood × Dusty Mauve palette:

| Token | Hex |
|---|---|
| Black Cherry | `#12090D` |
| Oxblood | `#260F19` |
| Deep Wine | `#401827` |
| Muted Berry | `#76505F` |
| Dusty Mauve | `#AC899A` |
| Rose Mist | `#F0E7EB` |

Satoshi from Fontshare is the approved typeface. Self-host authorized assets and retain the license. If the font files are not supplied, use the documented temporary system fallback; do not substitute a different display font without approval.

## Project data

All projects are maintained in one typed array in `data/projects.ts` (target location; confirm against actual scaffold). Model fields are defined in `ARCHITECTURE.md`:

`id`, `title`, `url`, `previewImage`, optional `previewVideo`, `type`, `tags`, `description`, `transition`, `allowsIframe`, optional `iframeOrigin`.

To edit a project:

1. Update its record in the single typed array.
2. Add/replace the corresponding local preview image under the approved public project-media directory.
3. Add an optional video and poster only if supplied and approved.
4. Set a real HTTPS project URL only after validating it.
5. Leave `allowsIframe: false` unless the exact HTTPS origin and embedding permission are independently verified and added to the explicit allowlist.
6. Keep the transition within the six approved values.
7. Run the data validation and preview QA checks.

To add a seventh record in a future approved scope change, add one typed data entry, media files and validation/tests. Do not duplicate card JSX.

## Preview transitions and iframe policy

The project section's sticky stack is separate from the internal preview transition in each card. CSS sticky is the baseline; do not also pin the same cards with ScrollTrigger.

Iframe previews are off by default. External `X-Frame-Options` and CSP `frame-ancestors` restrictions cannot be bypassed. A browser iframe load event does not prove successful rendering. The page must preserve screenshot/video fallback, use a four-second timeout and allow only one active iframe globally.

## Services, About and contact content

- Services contains five numbered rows populated only with owner-approved service names/descriptions.
- Stack contains only technologies/tools actually used or offered.
- About copy contains only owner-approved facts.
- Contact is copy-email and `mailto:` only; no form backend is part of MVP.
- Social profiles are omitted until exact approved HTTPS URLs exist.
- Footer clock uses owner `[CITY]` and IANA `[IANA_TIME_ZONE]`, not the visitor's local timezone.

## Intended repository structure

See `ARCHITECTURE.md` for the target tree. The actual repository tree must be checked after scaffolding; this README does not assert that the target paths have already been created.

## Local development and scripts

**Not finalized:** no actual `package.json` or lockfile was supplied with this document pack. Do not assume a Node version, package manager, install command or package script.

After scaffold creation, replace this section with verified instructions based on:

- `package.json` `engines` and scripts;
- the committed lockfile and package-manager version;
- actual lint/typecheck/test scripts;
- the actual directory tree.

Only list commands that are present and verified in the repository. `SETUP.md` is the companion setup document and has the same scaffold-verification requirement.

## Fonts and media assets

- Place authorized Satoshi font files in the architecture-approved local font directory; retain the provided license.
- Place the approved circular logo/brand assets in the brand asset directory.
- Place each project screenshot under its project-specific media directory.
- Place optional project videos/posters under the project video/media directory.
- Place the About poster and optional muted video in the About media directory.
- Preserve source dimensions/aspect ratios and document exported variants.
- Missing assets must use intentional fallbacks; broken asset requests are a release blocker.

## Configuration placeholders

Update these only with owner-supplied values:

- `[PRODUCTION_DOMAIN]`
- `[CONTACT_EMAIL]`
- `[CITY]`
- `[IANA_TIME_ZONE]`
- `[APPROVED_BIO]`
- `[APPROVED_SERVICES]`
- `[APPROVED_STACK]`
- `[SOCIAL_URLS]`
- `[SEO_TITLE]`, `[SEO_DESCRIPTION]`, `[SOCIAL_SHARE_IMAGE]`

Do not invent values. Unresolved placeholders must not ship publicly.

## Deployment

Target deployment is a static build where supported. Hosting provider is `[HOSTING_PROVIDER]`. Finalize the exact export/build/upload procedure only after selecting a host and verifying its current official deployment instructions. Do not add server infrastructure just to host this static portfolio.

## Project documents

- `PRD.md` — product and acceptance source of truth.
- `DESIGN.md` — visual/interaction system.
- `ARCHITECTURE.md` — technical boundaries and structure.
- `API.md` — no custom API decision and browser-native operations.
- `AGENTS.md` — coding-agent instructions.
- `PLAN.md` — implementation sequence.
- `SETUP.md` — scaffold-specific setup (pending actual manifest verification).
- `FEATURES.md` — feature implementation specification.
- `SECURITY.md` — authentication/security decision.
- `MCP.md` — developer MCP decision.
- `INTEGRATIONS.md` — external links/preview/media integration contract.
- `TESTING.md` — QA strategy.
- `DEBUGGING.md` — troubleshooting workflow.
