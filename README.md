# WebsitesByRayyan

A creative, single-page portfolio showcasing six sample websites, visual design capabilities, services and selected work.

> **Repository verification notice:** This README distinguishes approved requirements, verified repository facts, and unresolved owner-supplied content. The root documentation set is active and authoritative; `docs/` is preserved as a historical/reference snapshot and is not equally authoritative where copies differ. Target architecture and documentation do not prove that a feature is implemented or verified.

> **Repository facts checked 2 December 2026:** `package.json` declares Node.js `>=20.9.0`, Next.js `16.4.6`, React and React DOM `19.3.1`, Tailwind CSS `4.3.5`, GSAP `3.15.1`, and Lenis `1.3.29`. `package-lock.json` exists with `lockfileVersion: 3`. There is no `packageManager` field, so the exact npm version is not specified. Declared scripts are `dev`, `build`, `start`, `lint`, and `typecheck`; no test script is declared. `next.config.ts` does not enable `output: "export"`, and the hosting provider/deployment mode remain unselected. These are inspected declarations/configuration, not claims that commands were executed or deployment was verified.

## 1. Overview

WebsitesByRayyan is a single-page portfolio for a web designer/developer. It presents six sample websites to prospective clients and businesses.

The portfolio aims to:

- Showcase six distinct website concepts.
- Demonstrate visual design, interaction and development capabilities.
- Present approved services and technologies.
- Make direct contact straightforward.
- Deliver a polished, responsive experience across desktop and mobile devices.

Samples are demonstrations unless the owner explicitly confirms a real client engagement.

Sagewood Dental is record 01 and an existing sample/concept, not commissioned client work.

The target market for the website-design business is international.

## 2. Approved Technology Stack

The approved technology stack is:

- Next.js App Router
- React
- TypeScript with strict checking
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Lenis, optional and subject to compatibility with native scrolling and accessibility requirements

Preserve this stack. Do not replace it with Vite or another framework without an explicit owner-approved decision.

The current declared dependency versions and Node.js engine range are recorded in the repository facts notice above and in `SETUP.md`. `package-lock.json` is present; no exact npm version is pinned. These are manifest and lockfile facts, not evidence that setup or build commands have succeeded.

## 3. Approved Page Structure

The portfolio uses one route:

`/`

The approved section anchors are:

| Anchor | Section |
|---|---|
| `#top` | Hero |
| `#work` | `01 Sample work` |
| `#services` | `02 Services` (includes Stack) |
| `#about` | `03 About` |
| `#contact` | `04 Contact` |

The visual page order is:

1. Top bar
2. Hero, with marquee transition
3. Sample Work
4. Services and Stack
5. About
6. Contact
7. Footer

A separate mandatory, short, skippable startup intro appears before the main page experience.

Do not introduce additional routes, project detail pages, gallery routes, project hash routes or overlays without explicit owner approval.

## 4. Main Portfolio Experience

### Startup intro

- Cinematic, brief and skippable.
- Keyboard accessible.
- Includes a first-focusable skip link.
- Does not trap focus.
- Supports reduced-motion bypass.
- Does not prevent normal navigation.

### Navigation

- Top bar and full-screen index menu.
- Appropriate focus management while the menu is open.
- Escape dismissal.
- Focus returns to the menu trigger when closed.

### Hero

- Centered editorial composition.
- Oversized Satoshi typography.
- Circular key visual.
- Preserve the approved alignment, proportions and responsive behaviour.

### Marquee

- Pausable marquee transition.
- Accessible implementation.
- Static or simplified presentation for reduced-motion preferences.

### Sample Work

- Exactly six data-driven sample project cards.
- Full-size vertical sticky presentation.
- Native CSS sticky stacking.
- Six independent per-card preview transitions:
  - `clip`
  - `tilt`
  - `slide`
  - `curtain`
  - `morph`
  - `magnetic`
- Screenshot fallback.
- Optional approved video previews.
- Optional verified sandboxed iframe previews.
- One active iframe maximum.

The card stacking interaction is separate from each card's internal preview reveal transition.

### Services and Stack

- Five numbered service rows.
- Service names and descriptions populated only with owner-approved content.
- Stack chips containing only technologies and tools actually used or offered.

### About

- Approved biography and content only.
- Optional muted, looping, in-view video.
- Poster fallback.

### Contact

- Copy-email action.
- `mailto:` link.
- Approved social links only.
- No contact form or server-side submission.

### Footer

- Owner-approved footer content.
- Clock configured with `[CITY]` and `[IANA_TIME_ZONE]`.
- Uses the owner's configured timezone, not the visitor's local timezone.

## 5. Brand Direction

The approved visual identity is **Oxblood × Dusty Mauve**.

| Token | Hex |
|---|---|
| Black Cherry | `#12090D` |
| Oxblood | `#260F19` |
| Deep Wine | `#401827` |
| Muted Berry | `#76505F` |
| Dusty Mauve | `#AC899A` |
| Rose Mist | `#F0E7EB` |

### Typography

Satoshi from Fontshare is the approved typeface.

- Self-host authorized font assets.
- Retain the supplied font license.
- If font files are unavailable, use the documented temporary system fallback.
- Do not substitute another display font without approval.

### Logo and brand assets

Preserve the existing supplied circular logo and approved brand artwork.

Do not replace, redesign or modify approved brand assets without authorization.

## 6. Project Data

All projects are intended to be maintained in one typed array at:

`data/projects.ts`

This file exists in the current repository. The target architecture describes intended data contracts and paths; it does not prove that every target field or validation rule is implemented.

The project model fields are defined in `ARCHITECTURE.md`:

- `id`
- `title`
- `url`
- `previewImage`
- Optional `previewVideo`
- `type`
- `tags`
- `description`
- `transition`
- `allowsIframe`
- Optional `iframeOrigin`

### Project content requirements

- Exactly six project records.
- Record 01: Sagewood Dental, an existing sample/concept, not commissioned client work.
- Records 02–06 remain placeholders until owner-approved content is supplied.
- Do not invent project names, descriptions, URLs, clients, results or testimonials.

### Editing a project

1. Update its record in the single typed array.
2. Add or replace the corresponding local preview image under the approved public project-media directory.
3. Add an optional video and poster only if supplied and approved.
4. Set a real HTTPS project URL only after validating it.
5. Leave `allowsIframe: false` unless the exact HTTPS origin and embedding permission are independently verified and added to the explicit allowlist.
6. Keep the transition within the six approved values.
7. Run the relevant data validation and preview QA checks.

Do not duplicate project-card JSX to add or modify projects.

Adding a seventh record is outside the current MVP. Any proposal requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.

## 7. Project Preview and Iframe Policy

The project section's sticky stack is separate from the internal preview transition in each card.

CSS sticky is the baseline. Do not also pin the same cards with ScrollTrigger.

Iframe previews are disabled by default.

The approved preview contract requires:

- Verification of the exact HTTPS origin.
- An appropriate basis for embedding permission.
- Verification of the relevant embedding policy.
- An explicit origin allowlist.
- `allowsIframe: false` until verification is complete.
- A maximum of one active iframe globally.
- Lazy iframe creation.
- A four-second timeout with fallback.
- Screenshot or approved video fallback.
- No assumption that an iframe `load` event proves successful rendering.
- No bypassing CSP or X-Frame-Options restrictions.
- Never combine `allow-scripts` and `allow-same-origin` in any iframe sandbox, including external previews. There are no exceptions.

External sites may refuse embedding. In those cases, the approved fallback is expected.

These are product and security requirements, not claims that the existing implementation has already been verified against them. Follow `SECURITY.md` and `INTEGRATIONS.md`.

## 8. Services, About and Contact Content

- Services contains five numbered rows populated only with owner-approved service names and descriptions.
- Stack contains only technologies and tools actually used or offered.
- About copy contains only owner-approved facts.
- Contact is copy-email and `mailto:` only.
- No form backend is part of the approved MVP.
- Social profiles are omitted until exact approved HTTPS URLs exist.
- Footer clock uses owner-supplied `[CITY]` and IANA `[IANA_TIME_ZONE]`.

Do not fabricate the owner's identity, biography, credentials, client work, testimonials, contact details, social links or location.

## 9. Scrolling and Motion Behaviour

The approved work-section experience uses CSS `position: sticky` on each project presentation, with increasing stacking order.

It relies on native vertical scrolling so wheel, keyboard and touch scrolling remain available.

The stacking effect is independent of each card's preview transition.

Important implementation constraints:

- Native vertical scrolling remains authoritative.
- Do not trap touch scrolling.
- Do not force aggressive snap points.
- Avoid adding `overflow: hidden` or `overflow: auto` to ancestors of `.project-stack-item`, as this can change sticky positioning.
- Do not duplicate the CSS sticky stack with ScrollTrigger pinning.
- Respect reduced-motion preferences.
- Clean up GSAP and ScrollTrigger instances correctly.
- Use Lenis only if it remains compatible with native scrolling, sticky positioning, anchors, browser history and accessibility.

If sticky behaviour is unsafe at a particular viewport, follow the approved ordinary vertical-stack fallback.

## 10. Privacy and Security

The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts. The portfolio does not submit visitor forms or retain visitor-submitted information. Temporary interface state may exist in memory only and is not persisted.

Reconsideration is not approval. Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.

### External links and previews

- Project website and social profile URLs must use HTTPS; HTTP is not accepted.
- `mailto:` is permitted only for the portfolio's contact-email action.
- External links open in a new tab with `noopener noreferrer` where appropriate.
- Live previews use the approved restrictive sandbox.
- Never combine `allow-scripts` and `allow-same-origin` in any iframe sandbox, including external previews. There are no exceptions.
- Some websites may refuse to function in an iframe and should fall back to the screenshot.
- Never attempt to bypass external embedding restrictions.

### Third-party privacy distinction

The portfolio itself does not set first-party cookies or implement analytics, tracking, visitor accounts or persistent visitor-data storage.

However, external navigation and embedded third-party content can expose ordinary browser request metadata to those third parties. The absence of first-party visitor-data storage does not mean third-party websites receive no request information.

### Repository security

- Never add credentials, API keys or private tokens to the repository.
- Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.
- Follow `SECURITY.md` and `INTEGRATIONS.md`.

## 11. Intended Repository Structure

See `ARCHITECTURE.md` for the approved target tree.

The repository has been inspected. `ARCHITECTURE.md` describes the target structure; not every target path, component or feature exists in the current implementation.

Do not create duplicate or nested project directories merely to match the target architecture.

Preserve useful existing implementation files, assets and documentation unless an approved change explicitly requires modification.

## 12. Local Development and Scripts

**Declared scripts inspected; execution not performed during documentation reconciliation.**

For a clean dependency installation, use the existing npm lockfile:

```bash
npm ci
```

The manifest declares the development script:

```bash
npm run dev
```

`npm run dev` uses Next.js development mode. The default local address is normally:

`http://localhost:3000`

It also lists these validation commands:

```bash
npm run typecheck
npm run lint
npm run build
```

The `dev`, `build`, `start`, `lint`, and `typecheck` scripts are present in `package.json`. Their declarations do not establish that they run successfully; no application command was executed during this reconciliation. `npm ci` is the lockfile-respecting npm install command; no install was run.

`package-lock.json` identifies npm as the lockfile manager, but the repository does not pin an exact npm version. Do not assume a package-manager version. The Node engine range is `>=20.9.0`. No test script is declared.

Before running them, use a Node.js version satisfying `package.json` (`>=20.9.0`) and an npm version compatible with lockfile version 3. No exact npm version is declared. No test script is present. See `SETUP.md` for the verified declarations and remaining environment checks.

## 13. Existing Repository Configuration

The following paths were checked in the current repository. Existing values that require owner confirmation remain placeholders or implementation gaps; file presence does not establish that content is approved.

| Path | Current status | Responsibility or note |
|---|---|---|
| `data/site.ts` | Exists | Site identity and public configuration; owner-specific values require confirmation |
| `data/projects.ts` | Exists | Six records; current content does not yet match the approved Sagewood Dental/placeholder policy |
| `data/services.ts` | Exists | Service content requires owner confirmation |
| `data/stack.ts` | Missing | Target/reference path only; do not assume it exists |
| `data/navigation.ts` | Missing | Target/reference path only; do not assume it exists |
| `data/social-links.ts` | Missing | Target/reference path only; do not assume it exists |
| `data/site-config.ts` | Missing | Target/reference path only; do not assume it exists |
| `styles/fonts.css` | Exists | References local Satoshi font files |
| `public/fonts/` | Exists | The referenced Satoshi font files are absent |
| `public/fonts/README.md` | Exists | Font filename and asset instructions |
| `public/images/portrait-placeholder.svg` | Exists | Placeholder asset; not an approved owner portrait |
| `public/video/` | Missing | No video directory was found |
| Open Graph metadata/artwork | Present; points to placeholder artwork | Review the real domain, approved content and rendered output before release |

Before launch:

1. Edit site configuration only with owner-supplied information.
2. Keep record 01 identified as the Sagewood Dental sample/concept; complete records 02–06 only with supplied and approved content.
3. Add verified public project URLs.
4. Replace preview images and videos with supplied or approved assets.
5. Configure services to match those actually offered.
6. Add licensed Satoshi font files using the documented filenames.
7. Replace the portrait placeholder only if an approved portrait is supplied.
8. Replace sample Open Graph artwork with approved artwork.
9. Ensure the canonical domain is correct.
10. Check each external project URL and its iframe fallback behaviour.

## 14. Fonts and Media Assets

- Place authorized Satoshi font files in the architecture-approved local font directory and retain the provided license.
- Place approved circular logo and brand assets in the brand asset directory.
- Place each project screenshot under its project-specific media directory.
- Place optional project videos and posters under the approved project media directory.
- Place the About poster and optional muted video in the About media directory.
- Preserve source dimensions and aspect ratios.
- Document exported asset variants.
- Use intentional fallbacks when optional assets are unavailable.
- Broken required asset requests are a release blocker.

Do not invent or create replacement brand assets without approval.

## 15. Configuration Placeholders

Update these only with owner-supplied or explicitly approved values:

- `[PRODUCTION_DOMAIN]`
- `[CONTACT_EMAIL]`
- `[CITY]`
- `[IANA_TIME_ZONE]`
- `[APPROVED_BIO]`
- `[APPROVED_SERVICES]`
- `[APPROVED_STACK]`
- `[SOCIAL_URLS]`
- `[SEO_TITLE]`
- `[SEO_DESCRIPTION]`
- `[SOCIAL_SHARE_IMAGE]`
- `[HOSTING_PROVIDER]`

Do not invent values.

Unresolved placeholders must not ship publicly.

## 16. SEO and Metadata

The target design calls for SEO metadata, sitemap and robots metadata. Verify their implementation in the source and rendered output before treating them as implemented.

Before launch:

- Verify the canonical production domain.
- Use approved SEO title and description.
- Use approved social-sharing artwork.
- Verify sitemap and robots output.
- Do not publish fabricated owner information or unsupported claims.
- Only include structured data supported by confirmed owner information.

Do not claim SEO metadata, sitemap or robots functionality exists until verified in the repository and rendered output.

## 17. Deployment

The target deployment is a static build where supported.

The hosting provider is:

`[HOSTING_PROVIDER]`

Finalize the exact export, build and upload procedure only after selecting a host and verifying its current official deployment instructions.

Do not add server infrastructure just to host this static portfolio.

Verify static-export compatibility and the actual deployment configuration before release.

## 18. Validation and Quality Assurance

After each substantial implementation batch, run the following commands when they are confirmed to exist in the actual package scripts:

```bash
npm run typecheck
npm run lint
npm run build
```

Also verify:

- Responsive layouts, including the approved 320px mobile target.
- Keyboard navigation and visible focus.
- Touch interaction.
- Intro skip behaviour.
- Reduced-motion behaviour.
- Sticky project stacking.
- Individual preview transitions.
- Iframe fallback behaviour.
- External links.
- Required media assets.
- SEO metadata and generated files.
- Real-device behaviour when devices are available.

A successful build does not establish visual correctness.

Treat the following as separate verification activities:

- Build validation.
- Automated testing.
- Browser inspection.
- Responsive inspection.
- Visual QA.
- Real-device testing.

Never claim a test or visual inspection succeeded unless it was actually performed.

Report unavailable checks and their reasons.

See `TESTING.md` for the full QA strategy.

## 19. Copilot Workflow

Start with:

- `AGENTS.md`
- `.github/copilot-instructions.md`
- `COPILOT_DESIGN_BRIEF.md`, if present.

Before implementation, Copilot must inspect the relevant codebase and supplied design references.

It must read all skills explicitly required by `AGENTS.md`. It must not claim to have read a skill unless its instructions were actually accessible and inspected.

Implementation must proceed in small, reviewable batches and respect the plan-first approval gate.

Before substantial implementation, Copilot must explain:

1. Intended changes.
2. Files to be modified.
3. Relevant requirements.
4. Dependencies and risks.
5. Validation approach.

Do not ask Copilot to replace the project with a different framework or redesign approved work without authorization.

An audit, review, investigation or documentation request does not authorize implementation.

See `AGENTS.md` and `.github/copilot-instructions.md` for the complete coding-agent rules.

## 20. Project Documentation

The root documentation files listed below are the active, authoritative set. The `docs/` directory is retained as a historical/reference snapshot of the earlier documentation pack. Do not treat differing copies under `docs/` as equally current, silently synchronize them, or delete them. The root `.github/copilot-instructions.md` is the active Copilot instruction file.

The following documents form the project documentation set:

| Document | Purpose |
|---|---|
| `PRD.md` | Product requirements and acceptance criteria |
| `DESIGN.md` | Visual and interaction system |
| `ARCHITECTURE.md` | Technical boundaries and target structure |
| `DATA_BACKEND_DECISION.md` | Static data and no-backend decision |
| `API.md` | No custom API decision and browser-native operations |
| `AGENTS.md` | Repository-wide coding-agent instructions and source-of-truth hierarchy |
| `PLAN.md` | Implementation sequence |
| `SETUP.md` | Verified manifest/lockfile declarations and setup instructions; commands and deployment remain unverified |
| `FEATURES.md` | Feature implementation specification |
| `SECURITY.md` | Security boundaries and controls |
| `MCP.md` | Developer MCP decision |
| `INTEGRATIONS.md` | External links, previews and media integration contract |
| `TESTING.md` | Quality assurance strategy |
| `DEBUGGING.md` | Troubleshooting workflow |
| `.github/copilot-instructions.md` | Repository-specific Copilot instructions |
| `DOCUMENTATION_STATUS.md` | Documentation completion status and scaffold-verification limitations |

### Documentation source-of-truth hierarchy

Preserve this order:

1. Current explicit owner decisions.
2. `PRD.md`.
3. `DESIGN.md`.
4. `ARCHITECTURE.md`.
5. `FEATURES.md` and `PLAN.md`.
6. Supporting technical and operational documents.
7. Existing implementation details.

If documents conflict, stop and report the exact statements and affected files. Do not silently resolve conflicts or invent missing decisions.

---

**Project principle:** Preserve the approved design, architecture, scope and owner decisions. Verify the actual repository before making assumptions. Build only what has been approved, and report only what has genuinely been verified.# Website
