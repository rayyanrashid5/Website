# Copilot Instructions — WebsitesByRayyan

## 1. Source of Truth and Mandatory Reading

Before planning, editing, or implementing anything:

1. Read `AGENTS.md` in full. It is the repository-wide authority for coding-agent behaviour, the documentation hierarchy, mandatory skill-reading requirements, approved scope, architecture boundaries, accessibility requirements, and plan-first approval gate.
2. Read `README.md` and `DOCUMENTATION_STATUS.md`.
3. Read the relevant product and technical documents before editing:
   - `PRD.md`
   - `DESIGN.md`
   - `ARCHITECTURE.md`
   - `DATA_BACKEND_DECISION.md`
   - `API.md`
   - `FEATURES.md`
   - `PLAN.md`
   - `SETUP.md`
   - `SECURITY.md`
   - `INTEGRATIONS.md`
   - `TESTING.md`
   - `DEBUGGING.md`
   - `MCP.md`
4. Read the existing `COPILOT_DESIGN_BRIEF.md` if it exists.
5. Inspect relevant implementation files and existing project structure before making changes.

When working on the existing implementation, specifically inspect these files when present and relevant:

- `data/site.ts`
- `data/projects.ts`
- `app/globals.css`

Do not assume that documented target files, architecture, dependencies, scripts, or features already exist. Verify them against the actual repository.

### Documentation hierarchy

Preserve this source-of-truth order:

1. Current explicit owner decisions.
2. `PRD.md`.
3. `DESIGN.md`.
4. `ARCHITECTURE.md`.
5. `FEATURES.md` and `PLAN.md`.
6. Supporting technical and operational documents.
7. Existing implementation details.

If approved documents conflict, stop and report the exact conflicting statements and affected files. Do not silently choose one interpretation, invent a resolution, or change approved requirements.

The root documentation set is active and authoritative. `docs/` is preserved as a historical/reference snapshot of the earlier documentation pack; its differing copies are not equally current or independently authoritative. Do not silently synchronize, overwrite, move or delete historical copies. The root `.github/copilot-instructions.md` is the active Copilot instruction file.

### Mandatory skill reading

Before implementation, identify and read every skill explicitly required by `AGENTS.md` for the task. Also inspect additional relevant installed skills when required by the task.

Do not claim a skill was read unless its actual instructions were accessible and inspected. If a required skill is unavailable, report that limitation before proceeding.

## 2. Responsibilities

You are responsible for detailed visual design, motion choreography, responsive refinement, implementation quality, and visual QA.

Your work must preserve the approved WebsitesByRayyan product requirements, design direction, technical architecture, and scope boundaries.

Work in small, controlled batches.

Before any substantial implementation batch:

1. Explain the intended changes.
2. Identify the files you intend to modify.
3. Explain how the changes satisfy the approved requirements.
4. Identify relevant risks and dependencies.
5. Respect the plan-first approval gate in `AGENTS.md`.

Do not begin broad implementation without the required owner approval.

## 3. Approved Technology and Visual Identity

Preserve the approved stack:

- Next.js App Router
- React
- TypeScript with strict checking
- Tailwind CSS
- GSAP and ScrollTrigger
- Lenis, only where compatible with native scrolling, accessibility, and the approved architecture

Do not replace the approved stack or introduce alternative frameworks without explicit owner authorization.

Preserve the approved Oxblood × Dusty Mauve visual identity and existing supplied logo artwork.

Follow the approved design direction in `DESIGN.md`. Do not independently redesign approved compositions, typography, colour usage, layouts, or motion behaviour.

## 4. Non-Negotiable Product Requirements

### Responsive design

- Mobile is a first-class design target, including screens as narrow as 320px.
- Preserve the approved responsive compositions and section behaviour.
- Keep controls usable on touch devices.
- Never make a required action hover-only.
- Test the responsive viewport sizes specified in the approved design documentation.

### Intro and accessibility

- Keep the cinematic intro brief, skippable, keyboard accessible, and aware of `prefers-reduced-motion`.
- Preserve the mandatory first-focusable skip link.
- Do not trap users in the intro or prevent normal navigation.
- Respect keyboard navigation, visible focus, semantic structure, and accessible controls.

### Project presentations

- Preserve exactly six separate, full-size project presentations.
- Keep them in the approved vertical sticky stack.
- Do not convert the project presentations into a grid, carousel, horizontal slider, or another layout that changes the approved experience.
- Preserve the six-project data-driven architecture using one typed project data array.
- Keep all existing working links.
- Do not invent project details, URLs, client relationships, testimonials, results, or other project content.
- Record 01 is Sagewood Dental, an existing sample/concept, not commissioned client work.
- Keep records 02–06 as placeholders until approved content is supplied.

### Scrolling and motion

- Use native vertical scrolling as the authoritative scrolling behaviour.
- Do not trap touch scrolling or force aggressive snap points.
- Keep CSS-sticky card stacking separate from per-card preview reveal transitions.
- Do not introduce competing ScrollTrigger pinning that duplicates the approved CSS sticky stack.
- Preserve the independent preview transition assigned to each project card.
- Use `prefers-reduced-motion` and provide appropriate static or simplified alternatives.
- Clean up GSAP and ScrollTrigger instances and event listeners correctly.
- Use Lenis only if it does not compromise touch input, sticky positioning, anchors, browser history, or reduced-motion behaviour.

### Project previews and external integrations

- Project previews must remain optional and appropriately sandboxed.
- Keep all iframe previews disabled until the exact external origin, embedding permission, and relevant security policy have been verified.
- Preserve the explicit iframe allowlist and approval requirements.
- Handle CSP and X-Frame-Options restrictions gracefully.
- Never attempt to bypass a website's embedding restrictions.
- Do not assume that the absence of an embedding restriction constitutes owner permission.
- Preserve screenshot or other approved fallback behaviour.
- Follow `SECURITY.md` and `INTEGRATIONS.md`.

### Scope and privacy

The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage, or visitor accounts. The portfolio does not submit visitor forms or retain visitor-submitted information. Temporary interface state may exist in memory only and is not persisted. External links and any future approved previews may expose ordinary browser request metadata to their destinations; this is not portfolio analytics, tracking, or visitor-data storage.

Do not introduce:

- A database.
- A backend.
- Custom APIs.
- Authentication.
- A CMS.
- A contact form.
- Analytics.
- Tracking.
- Cookies.
- Persistent visitor-data storage.
- Audio playback.
- A theme toggle.
- Project detail pages.
- Project overlays.
- Unapproved routes or additional product features.

Reconsideration is not approval. Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.

Do not fabricate the owner's name, biography, credentials, client work, testimonials, project URLs, production domain, contact details, social links, location, or timezone.

Use clearly marked placeholders until the owner supplies or approves the relevant information.

## 5. Existing Repository and Implementation Preservation

Inspect the actual repository before editing.

- Do not assume the repository is empty.
- Do not replace working implementation details merely to match a theoretical architecture.
- Do not delete existing useful assets, documentation, working links, or owner-approved decisions.
- Do not create duplicate files or competing sources of truth.
- Do not overwrite conflicting files without identifying the conflict and following the approval requirements in `AGENTS.md`.
- Preserve the existing supplied logo artwork.
- Do not modify package manifests, lockfiles, dependencies, configuration, or application architecture unless the approved task explicitly authorizes it.

Documentation describes approved requirements and target architecture; it does not prove that a feature has already been implemented.

Verify existing package versions, Node requirements, package-manager versions, scripts, paths, and configuration before relying on them.

## 6. Implementation Workflow

For each approved implementation batch:

1. Inspect the relevant existing files and their dependencies.
2. Identify the precise scope of the change.
3. Explain the files to be modified before substantial work.
4. Implement only the approved requirements.
5. Preserve unrelated working behaviour.
6. Validate the changes using commands verified against the actual package scripts.
7. Report modified files, implementation details, test results, and unresolved issues.

Prefer focused, maintainable changes over unnecessary rewrites.

Do not silently expand the scope of a task.

### Scope and approval

An owner request to investigate, audit, review, plan, or document something does not authorize implementation.

Only implement the changes explicitly requested and permitted by the applicable approval requirements in `AGENTS.md`.

If a focused request exposes a larger architectural issue, do not expand the task automatically. Report the issue and request authorization before undertaking the broader work.

If a requested change requires an unapproved architectural decision, missing owner content, external permission, or another unresolved dependency, stop and report what is needed.

## 7. Validation and Visual QA

After each substantial implementation batch, run the following commands when they are confirmed to exist in the repository's actual package scripts:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run build`

Do not assume these scripts exist. Inspect `package.json` first and report unavailable scripts rather than inventing replacements.

Also:

- Check the responsive viewport sizes listed in `COPILOT_DESIGN_BRIEF.md` when that file exists, and follow the approved responsive matrix in `DESIGN.md` and `TESTING.md`.
- Verify keyboard and touch interaction.
- Verify reduced-motion behaviour.
- Check sticky scrolling and individual preview transitions.
- Verify iframe fallback behaviour where applicable.
- Inspect actual rendered pages before claiming visual QA.
- Test on real devices when available and relevant.

### Validation evidence rules

Treat build validation, automated testing, browser inspection, responsive inspection, and visual QA as separate verification activities.

A successful build does not establish that the website looks correct or behaves correctly.

Report the evidence for each activity separately. If browser access, a running development server, screenshots, or a physical device are unavailable, explicitly mark the corresponding checks as unverified.

Report any tests that could not be run and explain why.

Never claim that a build, test, browser check, responsive check, or visual inspection succeeded unless it was actually performed.

## 8. Final Reporting

At the end of every substantial implementation batch, report:

1. **Changes made:** Exact files modified and what changed.
2. **Requirements addressed:** Which approved requirements were satisfied.
3. **Validation:** Actual commands executed and their results.
4. **Visual QA:** What was actually inspected, including viewports and interaction states where applicable.
5. **Unverified items:** Tests, behaviours, or requirements that could not be verified.
6. **Outstanding issues:** Conflicts, blockers, missing content, or owner decisions still required.

Be precise, transparent, and evidence-based. Never claim completion beyond what the repository and executed verification support.