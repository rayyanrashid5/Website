# WebsitesByRayyan — AI Coding Agent Instructions

**Applies to:** GitHub Copilot and other repository coding agents  
**Authority:** Approved owner decisions, then `PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `FEATURES.md`/`PLAN.md`, then implementation notes

---

## 1. Project purpose

Build and maintain WebsitesByRayyan: a single-page, static-first portfolio showcasing six sample websites. The site must be visually polished, responsive, accessible, motion-led and honest about sample/demo status.

The six samples are not automatically client engagements. Sagewood Dental is record 01 and an existing sample/concept; do not describe it as commissioned client work.

## 2. Approved stack — do not change

- Next.js App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Lenis (optional enhancement only where it preserves native scroll)

Do not revert to Vite or introduce another framework. Choose compatible stable package versions only when scaffold/package information is available; pin versions and commit the lockfile. Do not invent versions, scripts or dependencies in documents.

## 3. Approved brand and design

- Palette: Black Cherry `#12090D`, Oxblood `#260F19`, Deep Wine `#401827`, Muted Berry `#76505F`, Dusty Mauve `#AC899A`, Rose Mist `#F0E7EB`.
- Approved typography: Satoshi from Fontshare, self-hosted from an authorized source with its license retained. If files are absent, use a documented system fallback; do not silently substitute a different display font.
- Approved logo: original circular emblem and distinctive lettering; warm ivory lettering, mauve/berry halftone dots, Rose Mist globe/stars/cursor details.
- Approved art direction: Concept 02 editorial homepage composition.
- Approved motion personality: Concept 01 elegant, restrained, cinematic and deliberate.
- No champagne gold, alternate theme, random floating-card pattern or arbitrary redesign.

Read `DESIGN.md` for the full design tokens and component states.

## 4. Source-of-truth precedence

Use this precedence:

1. Explicit, current owner decisions.
2. `PRD.md` — product scope and user-facing requirements.
3. `DESIGN.md` — visual and interaction system.
4. `ARCHITECTURE.md` — technical boundaries and component structure.
5. `FEATURES.md` and `PLAN.md` — implementation specification and sequence.
6. `DATA_BACKEND_DECISION.md`, `API.md`, `SECURITY.md`, `INTEGRATIONS.md`, `TESTING.md`, `DEBUGGING.md`, `README.md`, `SETUP.md` — supporting decisions and operations.
7. Existing implementation details.

If two approved documents conflict, stop and report the exact conflicting statements and affected files. Do not silently pick one or edit both to match a guess. Update the source-of-truth documents only after an explicit owner decision.

`FEATURES.md` is not a second PRD and cannot add product features that PRD/Design/Architecture have not approved.

### Active root documentation and historical copies

The root documentation set is the active, authoritative set. The root `.github/copilot-instructions.md` is the active Copilot instruction file. The `docs/` directory is retained as a historical/reference snapshot of the earlier documentation pack. Its files are not equally current or independently authoritative when they differ from root documents. Do not silently synchronize, overwrite, move or delete those historical copies. Preserve their original material until a separate cleanup decision is approved.

## 5. Mandatory skill-reading step

Before design or implementation work:

1. Read the exact installed **Frontend AI / Frontend Design** skill instructions in full.
2. Read the exact installed **`motionsites-web-builder`** skill instructions in full.
3. Record the skill names and any relevant recommendations in the implementation plan.
4. If either skill is unavailable under the exact expected name, report that fact and ask before substituting another skill.
5. Apply product/design decisions in this repository over generic skill recommendations. Skills are references, not permission to change the approved brand, stack or scope.

Do not claim a skill was read unless its actual local instructions were opened.

## 6. Plan-first approval gate

Before broad implementation changes:

1. Read this file and `.github/copilot-instructions.md` if present.
2. Read `PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `PLAN.md`, `FEATURES.md`, `SECURITY.md`, `INTEGRATIONS.md` and `TESTING.md`.
3. Read the exact installed skills listed above.
4. Inspect the supplied scaffold, directory tree, `package.json`, lockfile and current scripts.
5. Present a concise file-by-file implementation plan with work order, risks, commands and validation evidence.
6. Wait for explicit approval before broad changes or architecture/dependency replacement.

Make focused, low-risk fixes when specifically requested, but still inspect first and report the exact changes. Never replace a working scaffold as a shortcut.

## 7. Architecture boundaries

- One route: `/`.
- Approved anchors only: `#top`, `#work`, `#services`, `#about`, `#contact`.
- No project detail pages, project hash routes, gallery routes or project overlays.
- The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts.
- The portfolio does not submit visitor forms or retain visitor-submitted information. Temporary interface state may exist in memory only and is not persisted. External links and any future approved previews may expose ordinary browser request metadata to their destinations; this is not portfolio analytics, tracking or visitor-data storage.
- Reconsideration is not approval. Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.
- The project list is one typed array in `data/projects.ts`.
- Static content belongs in typed data modules; components render the data.
- Keep Server Components as the default. Use Client Components only for browser APIs, interaction state and motion.
- Do not put the entire page in one giant Client Component.
- Do not introduce dependency duplication or unnecessary abstractions.
- Keep public content separate from true secrets; no private secrets are needed for MVP.

## 8. Project data rules

The project model is defined in `ARCHITECTURE.md`. Required fields are:

`id`, `title`, `url`, `previewImage`, optional `previewVideo`, `type`, `tags[]`, `description`, `transition`, `allowsIframe`, optional `iframeOrigin`.

- Exactly six records in MVP.
- Record 01 is Sagewood Dental, an existing sample/concept, not commissioned client work. Records 02–06 remain placeholders until their content is supplied and approved.
- Six transition values appear once across initial records: `clip`, `tilt`, `slide`, `curtain`, `morph`, `magnetic`.
- All `allowsIframe` values remain false until actual HTTPS URL and embed permission are verified.
- Maintain an explicit exact-origin allowlist; never wildcard.
- A project URL must parse, use HTTPS and not be a placeholder before it becomes a link.
- Project media must resolve to local assets or deliberately render a fallback.
- Never invent project titles, content, tags, client identity, testimonials or results.

## 9. Required behaviours

### Startup and navigation

- Startup screen is mandatory, short and skippable. Do not remove it.
- One skip link labelled `Skip Intro` (or an equally clear accessible equivalent) is the first focusable page control; it bypasses the intro and moves to main content. It must never be visually covered by intro artwork.
- Intro is not a modal, does not trap focus and does not steal focus on completion.
- Reduced-motion users bypass or receive a minimal static intro.
- Full-screen index menu may trap focus while open, supports Escape, restores focus and releases scroll lock.
- Marquee has a pause control and reduced-motion static mode.

### Scroll and motion

- Native browser scrolling remains authoritative.
- CSS `position: sticky` is the baseline for six-card stacking.
- Do not also pin the same cards with ScrollTrigger.
- Card-level preview transitions are separate from the section-level stack.
- Use one scroll controller at most. Lenis must be disabled where it harms native touch, sticky positioning, anchors, browser history or reduced-motion preferences.
- GSAP/ScrollTrigger must be client-only, scoped, cleaned up and Strict Mode-safe.
- All six preview transitions must be reversible and keyboard/touch accessible.

### Iframes

- At most one active project iframe globally.
- Lazy-create on eligible activation; destroy/pause the previous one.
- Four-second fallback timeout.
- `onload` is not proof of successful rendering.
- Never inspect cross-origin DOM or bypass external `X-Frame-Options`/CSP `frame-ancestors`.
- Use minimum sandbox permissions and `referrerpolicy="no-referrer"`.
- Never use `allow-scripts allow-same-origin` for the portfolio's own origin.
- Screenshot/video fallback and explicit Visit site link remain available.

### Responsive and accessibility

- Mobile is first-class; explicitly inspect 380 × 825 hero composition.
- Touch uses native scrolling and first-tap preview behaviour; hover must not be required.
- Use semantic HTML, meaningful labels, visible focus and WCAG 2.2 AA target.
- Respect reduced motion in every feature.
- No audio anywhere.
- Do not introduce a theme toggle or dark/light logic.

## 10. Content integrity

Never invent:

- Clients or client relationships.
- Testimonials, logos, reviews or quotes.
- Revenue, conversion improvements, traffic or performance results.
- Statistics, awards, qualifications or years of experience.
- Biography facts, availability or personal details.
- Social URLs, project URLs, email addresses or preview permissions.

Use the exact bracketed placeholders in docs and disable unverified links in runtime. Unresolved placeholders must not appear on the public production site.

## 11. File ownership and implementation practice

- Inspect a file and its imports before editing.
- Preserve existing working behaviour and current component conventions.
- Make small, focused changes; avoid broad rewrites.
- Keep project content in data modules, design tokens in the design system and motion mechanics in scoped components/hooks.
- Do not change the approved architecture or stack without documenting a concrete reason and requesting approval.
- Do not install new dependencies without explaining necessity and compatibility.
- Avoid giant components, duplicated state managers and unscoped global animations.
- Update relevant docs when an approved decision or implementation contract changes.

## 12. Motion implementation safety

- Read reduced-motion preference before creating non-essential motion.
- Register GSAP plugins in client-only code.
- Scope GSAP timelines with `gsap.context()` or an equivalent cleanup-safe method.
- Kill/revert timelines, ScrollTriggers and event listeners on unmount.
- Handle React Strict Mode duplicate mount/cleanup.
- Use a single Lenis instance integrated through one ticker if enabled.
- Do not add `requestAnimationFrame` loops alongside GSAP/Lenis for the same task.
- Do not animate layout geometry on every scroll event.
- Refresh ScrollTrigger only after real layout changes (fonts/media/resize) and avoid refresh loops.
- Disable Lenis on touch/coarse-pointer or reduced-motion contexts by default unless testing proves it safe.

## 13. Required QA for the six projects

- Verify all six transition types individually.
- Verify keyboard focus triggers the preview without moving focus.
- Verify first tap reveals preview on touch and the explicit Visit site link opens the URL.
- Verify card-surface activation does not intercept iframe or child controls.
- Verify only one iframe can exist/operate at a time.
- Verify hover/focus priority is deterministic.
- Verify loading skeleton, four-second fallback and disabled/unverified state.
- Verify blocked embedding leaves screenshot/video fallback.
- Verify card 2 layers over card 1, then card 3 over card 2, continuing through card 6.
- Verify sticky sequence does not clip, double-pin or trap scroll.

## 14. Screenshot QA

Capture and inspect the viewport matrix in `TESTING.md`. At minimum review:

- 380 × 825 mobile hero and initial intro handoff.
- 320/360/375/390/430 mobile layouts.
- 768 and 820 tablet portrait.
- 1280, 1366, 1440 and 1920 desktop widths.

Review the full hero, project stack, Services, About, Contact and Footer. Report actual screenshots; do not claim visual QA without image evidence.

## 15. Completion report

After implementation or a fix, report:

- Files changed and why.
- Commands actually run and their exact result.
- Browser/device/viewport actually tested.
- Screenshots captured (or what could not be captured).
- Accessibility checks performed.
- Known external iframe limitations.
- Any remaining placeholder or blocker.

Never claim tests passed if they were not run. Never promise later/background work; complete the requested work in the active task or report the blocker.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
