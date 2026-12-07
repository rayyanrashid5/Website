# WebsitesByRayyan — Feature Implementation Guide

**Document:** `FEATURES.md`  
**Version:** 1.0  
**Role:** Implementation specification subordinate to `PRD.md`, `DESIGN.md` and `ARCHITECTURE.md`.

> This guide does not authorize new product scope. If a statement conflicts with an approved source document, stop and report the conflict.

---

## 1. Implementation order and component paths

Use the directory responsibilities in `ARCHITECTURE.md`. The paths below are target paths, not evidence that a scaffold already contains them.

| Order | Feature | Target component/data paths | Dependencies |
|---:|---|---|---|
| 1 | Tokens, fonts, shell | `app/layout.tsx`, `app/globals.css`, `data/site-config.ts` | Scaffold |
| 2 | Skip link/startup intro | `components/shell/SkipLink.tsx`, `StartupIntro.tsx` | Tokens/logo |
| 3 | Top bar/index menu | `components/shell/TopBar.tsx`, `IndexMenu.tsx` | Anchors, focus utilities |
| 4 | Hero/marquee/cursor | `components/sections/Hero.tsx`, `Marquee.tsx`, `components/motion/CustomCursor.tsx` | Brand assets |
| 5 | Project data/browser frame | `data/projects.ts`, `components/projects/BrowserFrame.tsx` | Project media |
| 6 | Sticky card stack | `components/sections/ProjectStack.tsx` | Card markup |
| 7 | Six transitions/iframe manager | `components/projects/ProjectCard.tsx`, `ProjectPreview.tsx`, `PreviewTransition.tsx`, `hooks/useProjectPreviewManager.ts` | URL validation |
| 8 | Services/Stack | `components/sections/ServicesSection.tsx`, `data/services.ts`, `data/stack.ts` | Project IDs |
| 9 | About | `components/sections/AboutSection.tsx` | Approved copy/media |
| 10 | Contact/footer clock | `components/sections/ContactSection.tsx`, `components/shell/Footer.tsx` | Email/timezone |
| 11 | SEO/static metadata | `app/sitemap.ts`, `app/robots.ts`, `lib/seo.ts` | Real production domain |
| 12 | Responsive/accessibility/performance | all relevant components | Feature completion |

---

## 2. Startup sequence

**Component:** `StartupIntro`  
**Related:** `SkipLink`, `Hero`

### Behaviour

- Present the approved circular emblem/wordmark.
- Reveal the logo with a slow, elegant mask/opacity/scale sequence.
- Add restrained orbital/halftone/star/cursor details only where the approved assets support them.
- Optional progress indicator represents the sequence, not resource loading.
- Expose `Skip Intro` visibly and to keyboard/screen-reader users.
- Hand off into the hero composition.
- Keep intro duration short (design target 1.4–2.0 seconds; cap near 2.2 seconds).
- Skip must cancel/finish the timeline and reveal the hero immediately.

### Accessibility contract

- The first focusable page control is one skip link labelled `Skip Intro` (or an equally clear accessible equivalent); it bypasses the intro and moves to main content.
- Intro is not a dialog and never captures/traps focus.
- The skip link sits above the intro layer when focused.
- Do not auto-focus the hero or move focus when the intro ends.
- Reduced-motion users bypass or receive a static logo/hero handoff.
- Content is already available in the document; intro does not block loading/navigation.

### States

`playing`, `skipped`, `completed`, `reduced-motion`, `animation-failed`.

### Acceptance

First Tab reaches skip; skip is immediate; no focus trap; no intro overlay hides skip; animation cleanup occurs on unmount/skip; main content remains available if JS motion fails.

---

## 3. Top bar, skip link and full-screen index menu

**Components:** `SkipLink`, `TopBar`, `IndexMenu`

- Top bar uses approved brand monogram/anchor and a menu trigger.
- The menu opens as a full-screen index overlay.
- Include only `#top`, `#work`, `#services`, `#about`, `#contact` links.
- Numbered entries: `01 Sample work`, `02 Services`, `03 About`, `04 Contact`.
- The hero/`#top` item may appear as Home/Top without adding a numbered section label.
- On open: save trigger, set open state, lock background scroll, move focus into menu.
- While open: trap Tab/Shift+Tab within the menu; support Escape; backdrop dismissal may be supported.
- On close: restore scroll state and return focus to the trigger.
- Selecting a menu link closes menu and navigates to the anchor.
- Respect reduced motion; use a quick static/opacity handoff.
- Active section indication may use IntersectionObserver; don't let it replace descriptive link labels.

**Acceptance:** keyboard, pointer and touch all work; Escape closes; focus restores; no body scroll lock remains after close; URLs contain only approved section hashes.

---

## 4. Hero, logo/key visual, marquee and cursor

### Hero

**Component:** `Hero`

Include:

- Layered Satoshi Black typography and restrained line/mask reveal.
- Owner-approved value proposition and supporting statement.
- Discipline/service tags only when verified.
- Primary `Explore work` and secondary `Contact` CTAs.
- A statement block supporting the main message.
- Circular logo/key visual composed with the headline.
- Subtle logo/key visual parallax on fine pointers only.

No unsupported claim or invented copy. Hero stays meaningful without motion.

**Mobile:** deliberately compose intro, headline, CTAs and circular visual in the 380 × 825 viewport. Reduce excess unused blank space while preserving breathing room; avoid fixed-height clipping.

### Marquee

**Component:** `Marquee`

- Infinite decorative line with approved brand/service text.
- Pause/resume button with accessible label/state.
- Pause on hover/focus where appropriate.
- Repeated visual copies hidden from screen readers.
- Reduced-motion view is static.

### Custom cursor

**Component:** `CustomCursor`

- Fine-pointer only.
- Decorative feedback for links/cards, no essential indication.
- Hidden on touch/coarse pointer and reduced motion.
- Do not hide or replace native cursor when focus/keyboard is active.
- Keep pointer-follow work scoped and throttled; do not trigger layout writes.

---

## 5. Sample Work data and browser frame

**Components:** `ProjectStack`, `ProjectCard`, `BrowserFrame`, `PreviewFallback`  
**Data:** `data/projects.ts`

### Six-record model

Use the exact `Project` contract in `ARCHITECTURE.md`: `id`, `title`, `url`, `previewImage`, optional `previewVideo`, `type`, `tags[]`, `description`, `transition`, `allowsIframe`, optional `iframeOrigin`.

Exactly six records in MVP. One array controls card order and content. Record 01 is Sagewood Dental, an existing sample/concept, not commissioned client work. Records 02–06 remain placeholders until their content is supplied and approved.

### Browser frame

- 16:10 preview area.
- Browser/window chrome must be decorative and must not imply the URL is a working destination when it is a placeholder.
- Screenshot is base fallback.
- Optional muted video uses a poster and does not start until eligible/in view.
- Explicit dimensions/aspect ratio prevent CLS.
- Missing media displays a deliberate placeholder.
- Visit site anchor is separate from card surface and preview.

---

## 6. Vertical scroll stacking

**Component:** `ProjectStack` + project stage wrappers.

The section-level stack is a distinct interaction from hover/focus preview transitions.

- Each new full/near-full project card rises from the viewport bottom and layers over the prior card.
- Prefer CSS `position: sticky` with native vertical scrolling.
- Use a consistent sticky top/header offset.
- Each stage provides scroll runway for its card; increasing z-index follows order.
- The last card releases into Services.
- Do not apply ScrollTrigger pin to the same cards.
- Keep all ancestors compatible with sticky (no unintended overflow clipping or transform containing block).
- Do not trap wheel/touch input or prevent ordinary scroll.
- Keep card content accessible and readable at every stage.
- Mobile uses responsive concise card layout and natural touch scrolling. If content cannot safely fit the sticky region, allow natural flow instead of clipping/covering.
- Reduced motion preserves content/order while eliminating scroll-linked translation/scale.

### Acceptance

- Card 2 visibly layers above card 1.
- Card 3 layers above card 2 and sequence continues through 6.
- Scrolling can move both directions normally.
- No double pinning, sticky clipping or inaccessible hidden card controls.

---

## 7. Six internal preview transitions

These effects are assigned through each project's `transition` property and affect only the preview reveal inside its own card.

| Transition | Activation and animation | Reverse/cleanup | Reduced-motion alternative |
|---|---|---|---|
| `clip` | Mask/clip opens to reveal screenshot/video/iframe | Reverse mask on exit; kill timeline on unmount | Static preview or short opacity fade |
| `tilt` | Small perspective/rotation settles to flat on hover/focus | Return to neutral transform; no persistent tilt | Static flat preview |
| `slide` | Preview layer slides a controlled distance into view | Reversible translation; interrupt previous tween | Static preview |
| `curtain` | Two panels/one curtain reveal preview | Close/reopen without DOM overlap or hidden focus | Static preview |
| `morph` | Frame/preview mask changes between bounded shapes | Restore original dimensions/radius; no layout jump | Static frame |
| `magnetic` | Fine-pointer movement subtly attracts the preview/indicator | Return to neutral when pointer leaves; clamp distance | No magnetic movement; focus state still reveals preview |

Rules:

- Reversible and interruptible.
- Keyboard focus activates the same preview state without focus theft.
- Touch uses first-tap preview reveal/expand.
- Do not use hover as the only way to reveal content.
- Do not combine these timelines with sticky stacking.
- No transition may create an iframe unless the global iframe manager allows it.
- Clean up GSAP timelines and event listeners.

---

## 8. Accessible card semantics and activation

Each card should use a semantic `article` or equivalent group with a clear accessible name. Do not nest interactive elements.

Recommended interaction regions:

- A non-interactive card-surface activation region is keyboard-focusable and exposes a link-like/action label. Pointer activation on this region may open the project URL when valid.
- Enter/Space on the focused surface performs the same action when an actual destination exists. If no URL exists, it must not appear falsely actionable; preview activation remains a separate control/state.
- The explicit `Visit site ↗` anchor is a sibling control, not nested within the surface activation region.
- Iframe and preview controls are not descendants of an anchor or button.
- Clicks inside an iframe/explicit control must not bubble into card navigation.
- Focus activates preview state but never moves focus to the iframe automatically.
- When an iframe becomes active, it must not steal focus. Visitor may tab into it deliberately if desired.
- Pointer and keyboard activation share the same card state model.

---

## 9. Live iframe lifecycle

**Component:** `ProjectPreview`; shared state in `useProjectPreviewManager`.

### Eligibility

Only activate when:

- `allowsIframe` is true;
- `url` is valid HTTPS;
- `iframeOrigin` exactly matches parsed URL origin;
- origin appears in the explicit allowlist;
- embedding permission has been checked.

All six initial records remain disabled.

### Activation

- Fine-pointer hover or keyboard focus creates the iframe on first eligible activation.
- Touch first tap reveals the preview state; the user can use the distinct Visit site action for navigation.
- Global manager enforces one active iframe.
- Keyboard-focused card has priority over passive hover. Without a focused card, most-recent eligible hover wins.
- On new activation, deactivate/destroy previous iframe first.
- Show skeleton while loading.
- Start a four-second timeout.
- A load event within time can move to best-effort active display, but does not prove render success.
- If timeout/disallowed/failure, remove iframe and show screenshot/video fallback.
- Keep direct link available where URL is valid.

### Deactivation

- When the active card is neither hovered nor focused, deactivate it.
- When another card wins priority, remove/pause previous frame before creating new.
- Pause/destroy preview video when offscreen or card inactive.
- Never leave hidden iframes/videos running.

### Sandbox and security

- `referrerpolicy="no-referrer"`.
- `loading="lazy"` where applicable, though lazy creation is primary.
- Minimum sandbox permissions; verified external origin may require `allow-scripts allow-same-origin` as documented.
- Never use that permission pair for the portfolio's own origin.
- No popups, top navigation, downloads or forms without a documented approval.
- Never inspect cross-origin iframe DOM.
- Never bypass `X-Frame-Options` or CSP `frame-ancestors`.

---

## 10. Services and Stack

**Components:** `ServicesSection`, `ServiceRow`, `StackChip`  
**Data:** `data/services.ts`, `data/stack.ts`

- Exactly five numbered service rows.
- Use `[SERVICE_01]`…`[SERVICE_05]` until owner supplies content.
- Every service may include a related project ID.
- Clicking a related-sample link scrolls to that card and applies a temporary outline pulse; it does not change URL hash or route.
- Include tool/technology chips only for verified tools.
- Do not add price, timeline, maintenance promise or warranty by implication.

---

## 11. About media and content

**Component:** `AboutSection` with optional `AboutMedia`.

- Use `[APPROVED_BIO]` until owner copy exists.
- Never invent biography, experience, qualifications or personal details.
- Poster is default media.
- Optional approved video must be muted, looping and `playsinline`.
- Start only when in view; pause when offscreen.
- Use IntersectionObserver or equivalent; clean up observers/listeners.
- If video fails or reduced motion is requested, show poster.
- No audio playback.

---

## 12. Contact interactions

**Component:** `ContactSection` and `CopyEmail`.

- Large CTA and optional owner-confirmed availability placeholder.
- Email address is `[CONTACT_EMAIL]` until supplied.
- Copy button calls Clipboard API after user activation.
- Announce success only after resolved copy; otherwise show failure and preserve selectable email.
- `mailto:` is the reliable secondary action.
- Social links use exact approved HTTPS URLs only.
- No form, server submission, API or CRM.

---

## 13. Footer

**Component:** `Footer` and `FooterClock`.

- Owner display name/role/tagline are placeholders until approved.
- Copyright text must use an approved format; do not infer a legal entity.
- Clock uses `[CITY]` and `[IANA_TIME_ZONE]` through `Intl.DateTimeFormat`.
- Update once per minute.
- Do not use visitor timezone.
- Avoid announcing every minute to screen readers.
- Back-to-top points to `#top`.
- No unresolved placeholder is displayed on production site.

---

## 14. SEO and metadata

- Single canonical route `/`.
- `metadataBase` and canonical URL from one site configuration source.
- Replace `[PRODUCTION_DOMAIN]` before production.
- Open Graph/Twitter metadata requires approved share artwork.
- `app/sitemap.ts` and `app/robots.ts` follow Next conventions.
- Person JSON-LD only from owner-confirmed facts.
- No invented sameAs URLs, credentials, testimonials or structured review data.

---

## 15. Responsive and reduced-motion implementation

- Test all viewport sizes in `TESTING.md`.
- Mobile hero is deliberately composed; 380 × 825 is a priority screenshot.
- Touch scrolling remains native.
- Touch first-tap preview behaviour replaces hover.
- Lenis disabled on coarse pointer/touch and reduced motion by default unless verified safe.
- Sticky stack must not clip long content.
- Reduced motion must be implemented for intro, marquee, section reveals, parallax, stack and all six transitions.
- No audio, no theme toggle, no project overlays/detail pages.

---

## 16. Feature acceptance matrix

| Feature | Acceptance condition |
|---|---|
| Intro | Short, skippable, first focusable skip, no trap, reduced-motion bypass |
| Menu | Five anchors only, focus trap while open, Escape, focus restore |
| Hero | Approved centered composition, no unsupported claims, mobile 380 × 825 passes |
| Marquee | Pausable, accessible, reduced-motion static |
| Data | Exactly six records in one typed array |
| Sticky stack | Cards 2–6 layer in order; native scroll; no double pin |
| Transitions | Six types work independently, reversible, focus/touch parity |
| Iframe | Disabled until verified; one active max; four-second fallback; no cross-origin DOM access |
| Card actions | No nested interactive elements; explicit Visit site link separate |
| Services | Five numbered rows; related links scroll/pulse without project hash |
| Stack | Only verified tools |
| About | Approved facts; poster fallback; optional muted in-view video only |
| Contact | Copy-email + mailto + approved social links; no form backend |
| Footer | Correct city/timezone; one-minute update; back-to-top |
| SEO | Canonical, OG/Twitter, sitemap/robots, Person JSON-LD only if confirmed |
| Responsive | Required viewport matrix passes, no horizontal overflow |
| Accessibility | Keyboard parity, focus visibility, WCAG AA target, reduced motion |
