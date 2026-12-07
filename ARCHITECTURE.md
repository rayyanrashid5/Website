# WebsitesByRayyan — Technical Architecture

**Document:** `ARCHITECTURE.md`  
**Version:** 1.0  
**Status:** Target architecture for the existing application scaffold; target components, paths and behaviours are not thereby verified as implemented  
**Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, ScrollTrigger, Lenis

---

## 1. Architectural goals and constraints

Build a responsive, motion-rich but primarily static single-page portfolio. Keep the architecture small, data-driven and easy to maintain.

### Fixed decisions

- Next.js App Router is the framework. Do not revert to Vite.
- React and TypeScript are used; TypeScript strict mode is required.
- Tailwind CSS provides the utility layer and design tokens.
- GSAP and ScrollTrigger handle selected client-side reveals and interactions.
- Lenis may enhance scrolling only when it does not compromise native scroll, sticky stacking, touch behaviour, anchors or reduced motion.
- Project content lives in one typed array.
- The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts. Temporary interface state may exist in memory only and is not persisted. Any future proposal for an excluded capability requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.
- One route: `/`. Main section anchors only: `#top`, `#work`, `#services`, `#about`, `#contact`.
- Project stack and per-card preview transitions are separate systems.
- At most one live project iframe is active globally.

### Verified current repository baseline

The application scaffold already exists. These are current manifest and lockfile declarations inspected on 2 December 2026:

| Item | Current repository declaration |
|---|---|
| Node.js | `>=20.9.0` |
| Next.js | `16.4.6` |
| React / React DOM | `19.3.1` / `19.3.1` |
| Tailwind CSS | `4.3.5` |
| GSAP / Lenis | `3.15.1` / `1.3.29` |
| Lockfile | `package-lock.json`, `lockfileVersion: 3` |
| Package manager field | No `packageManager` field; exact npm version is not pinned |
| Declared scripts | `dev`, `build`, `start`, `lint`, `typecheck` |
| Test script | None declared |

These are repository facts, not an upgrade recommendation or proof that dependencies are installed, scripts pass, or the application is production-ready. Recheck them if the manifest or lockfile changes.

### Static delivery decision

Prefer Next.js static export for the MVP because all approved content is static and no server feature is required. The current Next.js App Router static-export guide describes `output: 'export'` as generating static HTML/CSS/JS output (normally in `out/`) that can be served by a static web server. Static export excludes features requiring a runtime server, including request-dependent route handlers, cookies, rewrites/redirects/headers, Proxy, Server Actions and the default Next Image optimization loader. None is required by this MVP. The current `next.config.ts` does not enable `output: 'export'`; static export is a target preference, not configured or verified deployment behaviour. The deployment host is not yet selected; confirm its static-file and fallback behaviour when it is chosen. If Next Image is used, use a compatible local/unoptimized strategy rather than assuming a server image optimizer exists. See the official references at the end of this document.

Keep the approved stack compatible when making an owner-approved dependency change. The existing versions above are the current repository baseline, not a recommendation to upgrade or a new technology decision.

---

## 2. Route, layout and metadata strategy

### Routes

- `app/page.tsx`: the only portfolio page (`/`).
- No dynamic project routes, case-study pages, project hash routes, gallery routes or detail overlays.
- Internal section targets are the exact IDs: `top`, `work`, `services`, `about`, `contact`.

### Root layout

`app/layout.tsx` owns:

- `<html>` and `<body>` shell.
- Global metadata defaults and `metadataBase` from one site configuration source.
- Satoshi font-face declarations or local font registration.
- Global styles and top-level accessibility structure.
- Any client providers required for Lenis/GSAP only if the provider is genuinely global and does not turn the entire page into a Client Component.

### Page composition

`app/page.tsx` remains a Server Component. It composes server-rendered page sections and passes static typed data into only the interactive client components that need it.

### Next metadata files

- `app/sitemap.ts`: generate the single approved canonical route when the real domain is configured.
- `app/robots.ts`: publish the intended crawl policy for production. Do not accidentally block the production site or expose staging.
- `metadataBase` and canonical origin come from a single `siteConfig` value. Replace `[PRODUCTION_DOMAIN]` with a valid absolute production origin before build/deploy; do not construct a URL from the placeholder.

### Structured data

- A basic WebSite record may be used when its URL is real and approved.
- Person JSON-LD is included only after the owner confirms the exact person name, role, URL and any `sameAs` profiles.
- No invented credentials, awards, service claims or review data.

---

## 3. Server and Client Component boundaries

### Server Components by default

Keep static content and layout in Server Components:

- Page shell and section wrappers.
- Static project data loading/validation at build time.
- Static text, service rows and stack labels.
- About copy and non-interactive media markup.
- Footer static copy.

### Client Components only where necessary

Use `'use client'` for components that need browser APIs, local interaction state or animation:

- StartupIntro (animation, skip state, reduced-motion detection).
- IndexMenu (open state, focus trap, Escape, scroll lock and focus restore).
- Hero animation/key visual parallax.
- Marquee pause control and motion.
- ProjectCard interaction state.
- Global one-active-iframe controller / ProjectPreview.
- GSAP/ScrollTrigger section reveals.
- Optional Lenis controller.
- CustomCursor.
- About video in-view lifecycle.
- CopyEmail and footer clock.

Do not put the whole page into one large Client Component. Keep props serializable across the Server/Client boundary. Do not pass functions from Server Components into Client Components unless supported by the selected Next.js boundary pattern; prefer client-local callbacks.

---

## 4. Recommended directory structure

The scaffold may adjust filenames to match idiomatic conventions, but responsibilities and boundaries must remain equivalent.

```text
/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── shell/
│   │   ├── SkipLink.tsx
│   │   ├── StartupIntro.tsx
│   │   ├── TopBar.tsx
│   │   ├── IndexMenu.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Marquee.tsx
│   │   ├── ProjectStack.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── AboutSection.tsx
│   │   └── ContactSection.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx
│   │   ├── BrowserFrame.tsx
│   │   ├── ProjectPreview.tsx
│   │   ├── PreviewFallback.tsx
│   │   └── PreviewTransition.tsx
│   ├── motion/
│   │   ├── MotionProvider.tsx
│   │   ├── SectionReveal.tsx
│   │   └── CustomCursor.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── SectionLabel.tsx
│       ├── Tag.tsx
│       └── StackChip.tsx
├── data/
│   ├── projects.ts
│   ├── services.ts
│   ├── stack.ts
│   ├── navigation.ts
│   ├── social-links.ts
│   └── site-config.ts
├── hooks/
│   ├── useReducedMotion.ts
│   ├── useFinePointer.ts
│   ├── useActiveSection.ts
│   └── useProjectPreviewManager.ts
├── lib/
│   ├── project-validation.ts
│   ├── url-validation.ts
│   ├── iframe-policy.ts
│   ├── timezone.ts
│   ├── seo.ts
│   └── motion.ts
├── types/
│   ├── project.ts
│   ├── content.ts
│   └── site.ts
├── public/
│   ├── fonts/satoshi/
│   ├── images/
│   │   ├── brand/
│   │   ├── projects/
│   │   └── placeholders/
│   └── video/
│       ├── projects/
│       └── about/
├── .github/
│   └── copilot-instructions.md
├── AGENTS.md
├── PRD.md
├── DESIGN.md
├── ARCHITECTURE.md
├── DATA_BACKEND_DECISION.md
├── API.md
├── PLAN.md
├── FEATURES.md
├── SETUP.md
├── SECURITY.md
├── INTEGRATIONS.md
├── TESTING.md
└── DEBUGGING.md
```

`README.md` and `SETUP.md` record repository facts checked against the existing scaffold, manifest, lockfile and scripts. Recheck those facts when the corresponding files change. The tree above is the approved target shape, not evidence that every target path already exists.

---

## 5. Typed data models

The following is the target data contract; it does not claim that every type, field or validator is present in the current source.

### 5.1 Project

```ts
export type ProjectTransition =
  | 'clip'
  | 'tilt'
  | 'slide'
  | 'curtain'
  | 'morph'
  | 'magnetic';

export interface Project {
  id: string;
  title: string;
  url: string;
  previewImage: string;
  previewVideo?: string;
  type: string;
  tags: string[];
  description: string;
  transition: ProjectTransition;
  allowsIframe: boolean;
  iframeOrigin?: string;
}
```

The project type must not be expanded with client, testimonial, results or business-metric fields. The MVP remains exactly six records. Adding a seventh is out of scope unless the owner explicitly approves it, documents the scope change, updates product and technical requirements, and completes appropriate privacy and security review before design or implementation. The existing data-driven component design need not require duplicated card markup.

### 5.2 Initial six records

All preview paths below are expected local asset references; the files must be supplied before launch. The URL values are explicit placeholders and must fail URL validation. `allowsIframe` is deliberately false for every record.

| ID | Title | URL | Preview image | Type | Transition | Iframe |
|---|---|---|---|---|---|---|
| `sagewood-dental` | `Sagewood Dental` | `[PROJECT URL]` | `/images/projects/sagewood-dental/preview.webp` | `[PROJECT TYPE]` | `clip` | `false` |
| `sample-02` | `[PROJECT TITLE]` | `[PROJECT URL]` | `/images/projects/project-02/preview.webp` | `[PROJECT TYPE]` | `tilt` | `false` |
| `sample-03` | `[PROJECT TITLE]` | `[PROJECT URL]` | `/images/projects/project-03/preview.webp` | `[PROJECT TYPE]` | `slide` | `false` |
| `sample-04` | `[PROJECT TITLE]` | `[PROJECT URL]` | `/images/projects/project-04/preview.webp` | `[PROJECT TYPE]` | `curtain` | `false` |
| `sample-05` | `[PROJECT TITLE]` | `[PROJECT URL]` | `/images/projects/project-05/preview.webp` | `[PROJECT TYPE]` | `morph` | `false` |
| `sample-06` | `[PROJECT TITLE]` | `[PROJECT URL]` | `/images/projects/project-06/preview.webp` | `[PROJECT TYPE]` | `magnetic` | `false` |

Each record also includes `tags: ['[TAGS]']` and `description: '[DESCRIPTION]'` until owner-supplied content replaces them. Do not imply Sagewood Dental was commissioned or is a client engagement.

### 5.3 Services, stack and site configuration

Use similarly typed static data modules:

- `Service`: stable `id`, `number`, `title`, `description`, optional `relatedProjectId`.
- `StackItem`: stable `id`, `name`, optional category and approved local logo path. Do not add unsupported proficiency claims.
- `NavigationItem`: `id`, `label`, `href`; `href` is limited to the five approved section anchors.
- `SocialLink`: `id`, `label`, `url`; only valid approved HTTPS destinations are active.
- `SiteConfig`: brand name, approved owner display name/role/tagline, contact email, `[CITY]`, `[IANA_TIME_ZONE]`, production origin, metadata values and social profiles.

Static public values belong in typed source files. Do not use environment variables for values that are not secrets unless a host/build constraint requires them. No private value is required for the MVP.

---

## 6. Data validation and URL policy

Validate project data at build time and in development:

- Exactly six initial records.
- Unique non-empty `id` values.
- Required strings are non-empty and do not remain placeholders in production.
- `transition` must match the six-value union.
- `previewImage` and `previewVideo` must be local paths under approved public asset directories; reject path traversal and remote unapproved media.
- A placeholder `url` is invalid and disables outbound navigation.
- Real project URLs must parse and use HTTPS; HTTP is not accepted.
- `allowsIframe` is false unless `url` is a valid HTTPS URL, `iframeOrigin` is an exact origin, and that origin is present in an explicit reviewed allowlist.
- Parsed `new URL(url).origin` must exactly equal `iframeOrigin` and the allowlisted origin.
- Reject `javascript:`, `data:`, malformed, credential-bearing or unexpected protocols.
- Social links use HTTPS only.
- `mailto:` is allowed only for the portfolio contact-email action.

The global iframe allowlist starts empty. Never infer embed permission from the fact that a website URL works in a normal browser tab.

---

## 7. Component contracts

| Component | Responsibility | Boundary |
|---|---|---|
| `SkipLink` | First keyboard focusable control; jumps to main content | Small client-free component where possible |
| `StartupIntro` | Short intro, skip, reduced-motion bypass, hero handoff | Client; GSAP or CSS animation |
| `TopBar` | Brand anchor and menu trigger | Mixed/static shell |
| `IndexMenu` | Full-screen index, focus trap, Escape, focus restore, scroll lock | Client |
| `Hero` | Hero copy, CTAs, graphic composition | Static content + client motion island |
| `Marquee` | Infinite decorative strip with pause control | Client for animation/control |
| `ProjectStack` | Sequence of six cards and sticky-stage layout | Server markup + small client interactions |
| `ProjectCard` | Card semantics, transition selection, activation | Client |
| `BrowserFrame` | Browser chrome, local screenshot/video fallback | Mostly static; media lifecycle client where required |
| `ProjectPreview` | Lazy iframe lifecycle and state | Client |
| `PreviewTransition` | Reversible per-card reveal only | Client/GSAP or CSS |
| `CustomCursor` | Fine-pointer visual feedback | Client; disabled on touch/reduced motion |
| `ServicesSection` | Five service rows, related sample navigation, stack | Static data + small client scroll action |
| `AboutSection` | Approved copy, poster and optional video | Static + client media observer |
| `ContactSection` | Copy-email and mailto | Small client copy action; mailto native |
| `Footer` | Timezone clock, links and back-to-top | Small client clock/action |

No component should contain hard-coded project-specific content that belongs in `data/projects.ts`.

---

## 8. Motion architecture

### 8.1 GSAP/ScrollTrigger lifecycle

- GSAP code runs only in Client Components after mount.
- Register ScrollTrigger in a client-only module/entry point.
- Scope animations to the component root using `gsap.context()` or equivalent context management.
- Revert/kill timelines, ScrollTriggers and listeners on unmount.
- React Strict Mode may mount/unmount components more than once in development; cleanup must prevent duplicate animations.
- Do not read browser-only APIs during server render.
- Avoid initial state differences that cause hydration mismatch.
- Use transforms and opacity; avoid layout-affecting animation on every scroll frame.
- Use `ScrollTrigger.refresh()` after fonts/media/layout changes that materially affect geometry, not on every render.
- Respect `prefers-reduced-motion` before creating non-essential timelines.

### 8.2 Section reveals

Use ScrollTrigger for selective reveal/parallax effects only where they add value. Use one timeline per component/scope and clean it up. If a simple CSS transition is sufficient, prefer CSS.

### 8.3 Card stack: native sticky only

The baseline stack uses CSS `position: sticky`, not ScrollTrigger pinning.

- A stack wrapper contains six ordered project stages.
- Each stage provides enough scroll runway for its card to be read.
- The card itself sticks at a consistent offset below the top bar.
- The offset is a design token and accounts for the header height/safe area.
- `z-index` increases with project order so each new card layers above the prior card.
- Each stage ends naturally and the final card releases into Services.
- The wrapper and its ancestors must not apply overflow clipping or transforms that disable sticky positioning.
- The card height is content-driven with a max that keeps the preview and actions visible; no fixed height may clip content.
- On mobile, media and copy are compacted while preserving readability. If content exceeds the safe sticky region, use natural flow for that card/viewport rather than clipping it.
- Reduced-motion mode may remove transforms/animated offsets while retaining the ordered sticky or natural stacked sequence.

Do not apply `ScrollTrigger.pin` to any card already controlled by CSS sticky. If a future architecture change replaces sticky, remove sticky and document one single replacement mechanism before coding.

### 8.4 Per-card transitions: separate

The `transition` property controls only the preview layer inside a card. It is never responsible for the section-level stack. All six transitions must be reversible, interruptible and cleaned up.

---

## 9. Lenis integration and native scroll authority

Native browser scroll remains authoritative.

- Use one Lenis instance at most.
- If enabled, integrate its RAF into the GSAP ticker and connect Lenis scroll updates to ScrollTrigger updates; do not create a second independent animation loop.
- No wheel/touch hijacking, scroll locking outside the menu, or custom scroll container that undermines anchors/history.
- Disable Lenis for reduced-motion users.
- Disable Lenis on coarse-pointer/touch devices by default unless real-device testing proves it preserves touch-native feel and sticky stacking.
- If Lenis conflicts with `position: sticky`, anchor navigation, browser back/forward, scroll restoration or touch behaviour, remove/disable Lenis in that context and use native scrolling.
- Do not use Lenis and another smooth-scroll controller together.

---

## 10. Iframe lifecycle and state machine

### 10.1 State model

`inactive → loading → active` or `inactive → loading → fallback`; any active/loading state may move to `deactivated` when another card wins or the pointer/focus leaves. `deactivated` destroys/removes the iframe or otherwise pauses it safely, then returns to `inactive`.

- `inactive`: screenshot/video fallback is visible; no iframe element.
- `loading`: iframe created lazily; skeleton visible; four-second timeout started.
- `active`: a load event occurred within the timeout; show the iframe as a best-effort preview while retaining the direct link/fallback escape path.
- `fallback`: timeout/disallow/known failure; screenshot/video remains visible; no cross-origin inspection.
- `deactivated`: previous instance removed or paused; global active reference cleared.

A load event is not proof that an external site rendered correctly. Browser security policy may block a frame while the parent cannot inspect the cross-origin result.

### 10.2 Single active instance and priority

A single shared preview manager owns activation across all six cards.

1. A card with keyboard focus has priority over passive pointer hover.
2. When focus moves to another card, the new focused card wins.
3. When no card is keyboard-focused, the most recently entered eligible fine-pointer card wins.
4. When both are absent, deactivate the current iframe.
5. Touch activation is explicit first-tap state; touch must not rely on hover.

On activation of a new card, deactivate the prior iframe before creating the next one. Do not leave hidden iframes or videos playing.

### 10.3 Security policy

- Only verified external HTTPS origins are eligible.
- `allowsIframe` must be true and `iframeOrigin` must match both the parsed project URL origin and a central allowlist.
- Start with an empty allowlist and all six projects disabled.
- Use the minimum sandbox permissions. Never combine `allow-scripts` and `allow-same-origin` in any iframe sandbox, including external previews. There are no exceptions; if a destination requires both permissions, keep its preview disabled and use the screenshot fallback.
- Do not add `allow-top-navigation`, popups, downloads or forms.
- Set `referrerPolicy="no-referrer"`.
- Use lazy creation rather than six eager iframe tags.
- Never inspect `contentDocument`, `contentWindow.document` or other cross-origin internals.
- Respect `X-Frame-Options` and CSP `frame-ancestors`; no bypass or proxy workaround.

### 10.4 Timeout/fallback

- Four-second bounded timeout from iframe creation.
- If no navigation/load event is observed before timeout, remove/deactivate the frame and show screenshot/video fallback.
- Even if `onload` fires, do not claim the site rendered correctly.
- A valid Visit site link remains available independently.
- Iframe failure does not affect other cards or page operation.

---

## 11. Media and asset strategy

- Self-host project screenshots, posters, About poster and video assets under `public/`.
- Prefer local assets over third-party image/video hosting.
- Store project media under `public/images/projects/<project-id>/` and `public/video/projects/<project-id>/`.
- Use explicit `width`/`height` or `aspect-ratio` to prevent CLS.
- Project preview ratio is 16:10.
- Lazy-load offscreen screenshots/video posters when appropriate.
- Video must be muted, playsinline and only active when in view; pause on exit.
- Always retain a static poster/screenshot fallback.
- Do not assume the preview assets are present; missing files are caught in QA and the UI still shows a designed fallback.

---

## 12. Font strategy

- Self-host authorized Satoshi font files in `public/fonts/satoshi/`.
- Retain the license/readme supplied with the download.
- Use Black for large headlines, Medium for labels/navigation and Regular for body.
- `font-display: swap`.
- Preload only the actual above-the-fold Black font file.
- If assets are unavailable, use a documented system sans-serif fallback; do not silently pick a replacement display font.

---

## 13. SEO and metadata architecture

- `siteConfig` owns production origin, title, description, social image and owner-confirmed facts.
- One `metadataBase`/canonical origin source; do not repeat domain literals throughout components.
- The production origin placeholder must fail deployment validation until replaced.
- `app/sitemap.ts` contains only the canonical `/` route.
- `app/robots.ts` reflects production policy; avoid indexing an unapproved preview/staging deployment.
- Open Graph and Twitter metadata use supplied artwork.
- Person JSON-LD is omitted until owner identity/role/profile facts are confirmed.
- No review or results schema.

---

## 14. Error boundaries and configuration

- Use Next.js error/not-found conventions only where relevant; a single static page should not need elaborate error architecture.
- Local media failure falls back to static placeholders.
- Preview failure remains contained within the relevant card.
- Clipboard failure is communicated without blocking mailto.
- Invalid timezone configuration suppresses the clock and produces a development/QA warning; do not crash the page.
- No private runtime configuration is needed for MVP. Public content belongs in typed source data.

---

## 15. Security, accessibility and performance boundaries

- HTTPS production delivery.
- Safe external links with `target="_blank"` and `rel="noopener noreferrer"`.
- URL protocol/origin validation.
- Explicit iframe origin allowlist and minimum sandbox.
- No backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts are part of the current MVP.
- Any future proposal for an excluded capability requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.
- Keyboard access, visible focus, semantic elements, labels and WCAG 2.2 AA target.
- Skip link first focusable; startup intro does not trap focus.
- Index menu alone may use a focus trap while open.
- Respect reduced motion; keep content usable without animation.
- Only one smooth-scroll driver and one active iframe.
- Defer external media and lazy-load assets.

---

## 16. Component map

```text
App Router Page (Server Component)
├── SkipLink
├── StartupIntro (Client)
├── TopBar
│   └── IndexMenu (Client)
├── Hero
│   ├── HeroMotion (Client, GSAP)
│   └── Marquee (Client, pause control)
├── ProjectStack (native CSS sticky)
│   └── ProjectCard × 6 (Client interaction islands)
│       ├── BrowserFrame
│       ├── PreviewFallback
│       ├── ProjectPreview (global manager, one iframe)
│       └── PreviewTransition (one of six)
├── ServicesSection
│   ├── ServiceRow × 5
│   └── StackChip list
├── AboutSection
│   └── AboutMedia (poster + optional in-view video)
├── ContactSection
│   ├── CopyEmail (Client)
│   └── approved social links
└── Footer
    ├── FooterClock (Client, configured IANA timezone)
    └── BackToTop
```

---

## 17. Official implementation references

Checked against current official documentation on 1 December 2026. Recheck these references when changing framework/library versions or when relevant behaviour may have changed:

- [Next.js App Router — Static Exports](https://nextjs.org/docs/app/guides/static-exports): static output configuration, output directory and server-only feature limitations.
- [Next.js — Metadata and Open Graph Images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images): Metadata API and server-component boundary.
- [Next.js — `sitemap.ts`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap): generated sitemap convention.
- [Next.js — `robots.ts`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots): robots metadata convention.
- [GSAP — ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/): plugin registration, refresh behaviour and pinning.
- [Lenis — official repository README](https://github.com/darkroomengineering/lenis/blob/main/README.md): Lenis RAF and GSAP ticker integration example.

These references support the technical conventions only; they do not establish that the current package declarations have been installed, that target components are implemented, or that any build or deployment has succeeded. Current package declarations are listed in the repository-baseline table above.

---

## 18. Architecture acceptance checklist

- [ ] One route only; anchors are exactly the five approved IDs.
- [ ] `page.tsx` remains predominantly server-rendered.
- [ ] Client boundaries are limited to interactive/animated features.
- [ ] All six projects come from one typed array.
- [ ] Project URLs and local media paths are validated.
- [ ] All iframe permissions default false and allowlist starts empty.
- [ ] One active iframe manager enforces deterministic priority.
- [ ] CSS sticky is the only project-stack pinning system.
- [ ] Preview transition timelines remain separate from stack behaviour.
- [ ] GSAP contexts/listeners are cleaned up under React Strict Mode.
- [ ] Lenis has one ticker integration and is disabled where it harms native scroll.
- [ ] No database/API/auth/server action is introduced.
- [ ] SEO metadata and sitemap/robots use a single approved domain source.
- [ ] Static deployment limitations are documented after host selection.
