# WebsitesByRayyan — Implementation Plan

**Document:** `PLAN.md`  
**Version:** 1.0  
**Planning basis:** `PRD.md`, `DESIGN.md`, `ARCHITECTURE.md` and approved supporting decisions  
**Estimate key:** High / Medium / Low relative effort; no calendar dates are assumed.

---

## 1. Execution rules

- Complete design discovery and document alignment before implementation.
- Preserve the approved Next.js App Router stack and the Oxblood × Dusty Mauve identity.
- Inspect the actual scaffold, package manifest, lockfile and skills before coding.
- Copilot presents a file-by-file implementation plan and waits for approval before broad changes.
- Build and verify small phases in dependency order.
- Use one project data array; never manually duplicate six card implementations.
- Keep section-level sticky stacking independent from per-card transitions.
- Keep unverified iframes disabled and the origin allowlist empty.
- The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts. Temporary interface state may exist in memory only and is not persisted. External links and any future approved previews may expose ordinary browser request metadata to their destinations; this is not portfolio analytics, tracking or visitor-data storage.
- Reconsideration is not approval. Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.

## 2. Phase plan

### Phase 0 — Repository and document audit

**Priority:** High  
**Dependencies:** None

Tasks:
- [x] Inventory and reconcile the existing root and `docs/` documentation under the approved hierarchy; preserve historical copies and avoid duplicates or overwrites. The completed reconciliation and targeted documentation corrections are recorded in `DOCUMENTATION_STATUS.md`.
- Inspect whether a scaffold already exists; do not replace it blindly.
- Confirm actual stack matches Next.js App Router, React, TypeScript, Tailwind, GSAP, ScrollTrigger and optional Lenis.
- Read the exact Frontend AI/Frontend Design and `motionsites-web-builder` skill instructions. If either is unavailable under the exact name, stop and report before substituting.
- Check all document conflicts and resolve through owner decision.

Deliverables:
- Repository inventory.
- Confirmed package manager/lockfile/scripts.
- Skill-read record.
- File-by-file implementation plan.

Acceptance:
- No implementation begins with unresolved stack/source-of-truth conflict.

### Phase 1 — Foundation, tokens and fonts

**Priority:** High  
**Dependencies:** Phase 0

Tasks:
- Establish Next App Router root layout and single page route.
- Enable strict TypeScript and Tailwind tokens.
- Add six palette tokens, typography roles, spacing and breakpoint conventions.
- Add authorized Satoshi files and license; if absent, use documented system fallback.
- Add approved logo assets and local asset directories.
- Add site configuration placeholders and basic metadata source.

Deliverables:
- Working app foundation.
- Consistent design tokens.
- Font/brand asset wiring or documented fallback.

Acceptance:
- Production build compiles.
- No invented font asset or license.
- Main route renders without animation dependencies.

### Phase 2 — Accessibility shell, skip link and startup screen

**Priority:** High  
**Dependencies:** Phase 1

Tasks:
- Implement skip link as first focusable page control.
- Implement mandatory, short startup intro with logo/wordmark, sequence indicator, Skip Intro and handoff into hero.
- Ensure intro never traps focus or covers focused skip link.
- Implement reduced-motion bypass and script/animation failure fallback.

Deliverables:
- Accessible startup sequence and skip path.

Acceptance:
- First Tab hits skip link.
- Skip works immediately.
- No focus theft on intro completion.
- Hero remains available if motion fails.

### Phase 3 — Global shell, top bar and index menu

**Priority:** High  
**Dependencies:** Phase 2

Tasks:
- Build top bar/monogram anchor.
- Build full-screen index overlay with the approved five anchors.
- Add focus entry/containment, Escape close, focus restore and scroll lock.
- Add active-section indication where useful.

Deliverables:
- Functional header and navigation.

Acceptance:
- Keyboard and touch paths work.
- No project route/hash is created.

### Phase 4 — Hero, logo/key visual, marquee and cursor

**Priority:** High  
**Dependencies:** Phase 3

Tasks:
- Compose centered editorial hero with approved copy placeholders, tags, statement and CTAs.
- Integrate logo/key visual and restrained fine-pointer parallax.
- Compose mobile hero specifically for 380 × 825 and required small widths.
- Add infinite marquee with accessible pause/resume and reduced-motion static state.
- Add optional custom cursor for fine pointers only.

Deliverables:
- Complete hero-to-work opening experience.

Acceptance:
- No unintended blank-space imbalance or clipped content at 380 × 825.
- No horizontal overflow.
- Marquee can be paused and reduced-motion is static.

### Phase 5 — Project data and static browser-frame previews

**Priority:** High  
**Dependencies:** Phase 1 and Phase 4

Tasks:
- Define exact typed project model.
- Add six placeholder records and assign transitions in order.
- Implement data validation for required fields, local assets, URL protocols, origins and placeholders.
- Implement browser frame, screenshot fallback, optional poster/video and Visit site link.
- Keep all iframe flags false.

Deliverables:
- Six data-driven project cards with reliable static previews.

Acceptance:
- Exactly six records render.
- One data edit changes the card content.
- Invalid/placeholder URLs cannot navigate.
- Missing media uses a fallback.

### Phase 6 — Native sticky scroll-card sequence

**Priority:** High  
**Dependencies:** Phase 5

Tasks:
- Implement the six-stage stack with CSS sticky and native scroll.
- Define header offset, card geometry, stacking z-index and scroll runway.
- Verify ancestor overflow/transform constraints.
- Ensure final card releases into Services.
- Implement mobile native-scroll version and reduced-motion alternative.

Deliverables:
- Six cards that rise and layer in order.

Acceptance:
- Card 2 layers over card 1, card 3 over card 2, continuing through card 6.
- No double pinning, clipped content or scroll trapping.

### Phase 7 — Six card preview transitions and iframe lifecycle

**Priority:** High  
**Dependencies:** Phases 5–6

Tasks:
- Implement `clip`, `tilt`, `slide`, `curtain`, `morph` and `magnetic` as independent internal preview transitions.
- Add hover/focus/touch activation parity.
- Build global one-active-iframe manager with deterministic focus/hover priority.
- Add iframe allowlist validation, sandbox, `referrerpolicy="no-referrer"`, lazy creation, skeleton and four-second timeout.
- Preserve fallback and direct link; keep iframe permission disabled until each real origin is verified.

Deliverables:
- Six independent preview transitions and robust preview lifecycle.

Acceptance:
- All transitions reverse cleanly and have reduced-motion states.
- No more than one iframe active.
- Timeout/blocked preview falls back without affecting the page.

### Phase 8 — Services and Stack

**Priority:** Medium  
**Dependencies:** Phase 5

Tasks:
- Implement five numbered service rows.
- Add only owner-approved service content.
- Add sample links that scroll to the related card and apply a temporary outline pulse without changing URL hash.
- Add verified technology/tool chips.

Deliverables:
- Services and stack section.

Acceptance:
- Missing service/tool content does not become fictional public copy.
- Related-project navigation targets the correct card.

### Phase 9 — About and Contact

**Priority:** Medium  
**Dependencies:** Phase 1 and Phase 8

Tasks:
- Implement approved About content and poster.
- Add optional muted, looping, playsinline video that plays only in view and pauses offscreen.
- Implement large contact CTA, copy-email state, `mailto:` and approved social links.
- Add `[AVAILABILITY_STATUS]` only if owner-approved.

Deliverables:
- About and contact experiences.

Acceptance:
- No invented biography details.
- Clipboard success/failure feedback is accessible.
- No form/backend exists.

### Phase 10 — Footer and owner-local clock

**Priority:** Medium  
**Dependencies:** Phase 1 and Phase 9

Tasks:
- Add approved name/role/tagline placeholders, copyright and back-to-top.
- Configure `[CITY]` and `[IANA_TIME_ZONE]`.
- Use `Intl.DateTimeFormat` and update once per minute.

Deliverables:
- Complete footer.

Acceptance:
- Clock shows configured owner timezone, not visitor locale.
- Invalid timezone fails gracefully and is caught in QA.

### Phase 11 — SEO and static delivery

**Priority:** Medium  
**Dependencies:** Phase 1 and approved domain/metadata

Tasks:
- Add metadata, canonical configuration, Open Graph/Twitter metadata.
- Add sitemap and robots conventions.
- Add Person JSON-LD only with confirmed owner facts.
- Configure static export if compatible with selected host.
- Verify static asset and media handling.

Deliverables:
- Crawlable and deployable static site.

Acceptance:
- No placeholder domain in public output.
- Canonical, sitemap, robots and sharing metadata point to approved values.

### Phase 12 — Responsive refinement and motion/accessibility audit

**Priority:** High  
**Dependencies:** Phases 2–11

Tasks:
- Review the entire viewport matrix.
- Refine hero, stack, menu, preview and footer across breakpoints.
- Verify keyboard-only journeys, focus visibility, screen-reader labels and contrast.
- Verify reduced-motion version of every animated feature.
- Confirm sticky cards remain usable on real touch devices.

Deliverables:
- Responsive and accessible release candidate.

Acceptance:
- No horizontal overflow or critical accessibility issue.
- Mobile hero and card stack pass visual QA.

### Phase 13 — Performance, browser QA and release

**Priority:** High  
**Dependencies:** Phase 12

Tasks:
- Run production build and laboratory performance checks.
- Test supported browsers and devices.
- Test actual preview origins only when supplied and approved.
- Run security and SEO checklists.
- Capture and inspect screenshots at required viewports.
- Finalize README/SETUP against actual package scripts/tree.
- Deploy to the approved host and verify HTTPS/production URL.

Deliverables:
- Release evidence, deployment notes and final docs.

Acceptance:
- All PRD launch gates pass; Lighthouse goals are recorded as targets/results, not assumptions.

---

## 3. Priority/effort summary

| Phase | Priority | Relative effort |
|---|---|---|
| 0 Repository/document audit | High | Low–Medium |
| 1 Foundation/tokens/fonts | High | Medium |
| 2 Intro/skip | High | Medium |
| 3 Shell/menu | High | Medium |
| 4 Hero/marquee/cursor | High | High |
| 5 Data/static previews | High | Medium |
| 6 Sticky stack | High | High |
| 7 Transitions/iframe lifecycle | High | High |
| 8 Services/stack | Medium | Low–Medium |
| 9 About/contact | Medium | Medium |
| 10 Footer clock | Medium | Low |
| 11 SEO/static delivery | Medium | Low–Medium |
| 12 Responsive/accessibility | High | High |
| 13 Performance/QA/release | High | High |

## 4. Global completion criteria

The implementation is complete only when the Definition of Done and release gates in `PRD.md` pass, all six project records are data-driven, the mobile hero and stacked sequence are visually checked, iframe fallback rules are verified, and the actual test/build evidence is reported. A planned task or a successful compile alone is not proof of production readiness.
