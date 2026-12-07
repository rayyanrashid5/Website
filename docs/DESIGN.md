# WebsitesByRayyan — Visual Design and UX System

**Document:** `DESIGN.md`  
**Version:** 1.0  
**Status:** Design baseline derived from the approved project context  
**Authority:** Product scope is governed by `PRD.md`.

---

## 1. Art direction

### 1.1 Brand mood

The portfolio uses **Oxblood × Dusty Mauve** with the editorial composition of Concept 02 and the motion personality of Concept 01.

The desired mood is:

- Cinematic, confident and composed.
- Editorial rather than template-like.
- Dark, warm and atmospheric without relying on gold or neon accents.
- Bold in typography and quiet in supporting detail.
- Deliberate in alignment, rhythm and whitespace.
- Premium through restraint and craft, not through random floating objects or excessive decoration.

The approved logo adaptation retains the original circular emblem and distinctive lettering. Use warm ivory lettering, dusty-mauve/berry halftone fields, and Rose Mist globe, star and cursor details. Do not redraw the mark into a different brand, distort its proportions or introduce champagne gold.

### 1.2 Core design principles

1. **One central composition:** headings, project cards and primary CTAs align intentionally.
2. **Typography is the primary graphic:** oversized type carries identity and hierarchy.
3. **The project work is the proof:** decorative treatments never overpower the six samples.
4. **Motion has a purpose:** every animation reveals, connects or gives feedback.
5. **One motion layer at a time:** the card stack and each card's preview transition remain separate.
6. **Responsive by composition:** mobile is redesigned around its viewport, not merely scaled.
7. **Contrast before atmosphere:** no essential text may depend on a low-contrast mauve shade.

---

## 2. Colour system

Only these six brand colour tokens are approved. Do not introduce additional brand colours without a documented owner decision.

| Token | Hex | Role |
|---|---|---|
| Black Cherry | `#12090D` | Primary page canvas, deepest backgrounds |
| Oxblood | `#260F19` | Secondary canvas, major section surfaces |
| Deep Wine | `#401827` | Card surfaces, elevated panels, preview frames |
| Muted Berry | `#76505F` | Decorative berry fields, halftone and non-essential marks; may be muted text on Rose Mist only after pair verification |
| Dusty Mauve | `#AC899A` | Accent, orbital lines, borders, focus rings and accent type on dark surfaces |
| Rose Mist | `#F0E7EB` | Primary text, logo lettering, high-contrast light surface |

### 2.1 Colour roles

- **Page canvas:** Black Cherry.
- **Secondary canvas:** Oxblood.
- **Elevated/card surface:** Deep Wine, with Black Cherry browser-window interiors where needed.
- **Primary text:** Rose Mist.
- **Muted text on dark backgrounds:** Dusty Mauve, used only where the measured pair passes AA.
- **Accent:** Dusty Mauve.
- **Decorative-only token on dark backgrounds:** Muted Berry. Do not use Muted Berry as small text on Black Cherry, Oxblood or Deep Wine.
- **Borders:** Dusty Mauve at controlled opacity or a darker surface boundary; ensure functional boundaries remain perceivable.
- **Focus state:** visible Dusty Mauve outline against dark surfaces with a clear offset. Do not rely on glow alone.
- **Light text surface:** Rose Mist; on it, Muted Berry may be used as text only when the specific pair passes the recorded contrast check.

### 2.2 WCAG contrast reference

Contrast ratios below are calculated from the approved hex values using the WCAG relative-luminance formula. They are guidance for these exact pairs; opacity, overlays, gradients and images change the final result and must be measured separately.

| Foreground | Background | Contrast | Use |
|---|---|---:|---|
| Rose Mist | Black Cherry | 16.19:1 | Primary text; pass AA/AAA |
| Rose Mist | Oxblood | 14.88:1 | Primary text; pass AA/AAA |
| Rose Mist | Deep Wine | 12.58:1 | Primary text; pass AA/AAA |
| Rose Mist | Muted Berry | 5.62:1 | Body text; pass AA |
| Dusty Mauve | Black Cherry | 6.35:1 | Accent/small text; pass AA |
| Dusty Mauve | Oxblood | 5.84:1 | Accent/small text; pass AA |
| Dusty Mauve | Deep Wine | 4.93:1 | Accent/small text; pass AA |
| Muted Berry | Black Cherry | 2.88:1 | Fail for normal text; decorative only |
| Muted Berry | Oxblood | 2.65:1 | Fail for normal text; decorative only |
| Muted Berry | Deep Wine | 2.24:1 | Fail for normal text; decorative only |
| Dusty Mauve | Rose Mist | 2.55:1 | Fail for normal text; do not use |
| Muted Berry | Dusty Mauve | 2.21:1 | Fail for text; decorative only |

For normal text use at least 4.5:1; for large text use at least 3:1. Non-text component boundaries and focus indicators must meet the applicable non-text contrast requirement. Recheck rendered combinations after transparency, blur, grain or overlays are applied.

---

## 3. Typography

### 3.1 Typeface

**Satoshi** from Fontshare is the approved type family.

- Black: hero headlines, major section titles and oversized numerals.
- Medium: navigation, buttons, labels and emphasis.
- Regular: paragraphs, descriptions and supporting copy.
- Use self-hosted font files obtained from an authorized source.
- Retain the applicable license with the font assets and observe its terms.
- Do not assume font files are present.
- Until authorized files are added, use a documented system sans-serif fallback. Do not silently substitute another display font.
- Use `font-display: swap`.
- Preload only the Satoshi Black asset actually used above the fold.

Expected asset location: `public/fonts/satoshi/`. The exact filenames and license file must match the supplied authorized download; do not fabricate license text.

### 3.2 Type scale

The following are starting design tokens, not rigid pixel-perfect limits. Apply fluid scaling with `clamp()` where supported and test real line wrapping.

| Role | Desktop range | Mobile range | Weight | Guidance |
|---|---:|---:|---|---|
| Hero display | 88–160 px | 44–72 px | Black | Tight line-height, controlled tracking, deliberate line breaks |
| Section display | 64–104 px | 40–64 px | Black | Prominent numbered section label and title |
| Project title | 36–64 px | 28–42 px | Black | One strong hierarchy per card |
| Subheading | 24–32 px | 20–26 px | Medium/Black | Short, readable |
| Body lead | 18–20 px | 17–19 px | Regular | Supporting narrative |
| Body | 16–18 px | 16–17 px | Regular | Comfortable reading line length |
| Label/metadata | 12–14 px | 12–14 px | Medium | Avoid low-contrast berry on dark background |
| Micro-label | 11–12 px | 11–12 px | Medium | Use sparingly; never for essential instructions |

### 3.3 Typography rules

- Oversized headings should feel intentionally centered and balanced.
- Use negative tracking only on large display type; avoid cramped body copy.
- Paragraph line length should remain readable (roughly 45–75 characters where practical).
- Do not insert arbitrary manual line breaks to force a desktop layout that collapses on mobile.
- Avoid orphaned one-word lines when a small responsive adjustment can fix them.
- Project metadata is visually secondary but must remain legible.

---

## 4. Layout, spacing and grid

### 4.1 Layout tokens

- Primary container: `min(92vw, 1440px)` as a starting maximum-width rule.
- Large-screen side gutters: 4–6vw.
- Tablet gutters: 4–5vw.
- Mobile gutters: 20–24px at common phone widths, reducing carefully for 320px screens.
- Use a 12-column desktop grid where it improves composition; collapse to 6 columns on tablet and a single primary column on mobile.
- Use a consistent spacing scale based on 4px units: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section rhythm should alternate between generous display moments and tighter supporting content.
- Use `min-height: 100svh` for major viewport-led sections where appropriate, never fixed heights that clip content.

### 4.2 Alignment

- Hero and key section statements are centered where specified by the approved concept.
- Project card title, metadata and media align to a consistent internal grid.
- CTA pairs share baseline, size and spacing.
- All six cards use the same layout grammar even though their transition effects differ.
- Do not scatter text across unrelated positions or use one-off alignment changes without a clear compositional reason.

### 4.3 Viewport behaviour

- Prefer `svh`/dynamic viewport-aware sizing for mobile browser chrome changes.
- Safe-area insets must be respected on devices with notches/home indicators.
- Sticky headers and card stacks use measured design offsets, not guessed fixed overlays.
- Avoid any ancestor `overflow` or transform that disables sticky behaviour.

---

## 5. Graphic language and logo

Approved motifs:

- Original circular emblem and distinctive lettering.
- Warm ivory lettering on the dark background.
- Dusty Mauve/Muted Berry halftone dots and fields.
- Rose Mist globe, star and cursor details.
- Orbital lines, thin expanding accents and restrained highlight points.
- Browser-window geometry for sample previews.

Rules:

- Preserve emblem proportions and clear space.
- Do not introduce champagne gold.
- Use halftone as a controlled field, not a noisy background behind body text.
- Decorative stars and cursor details must not look like functional controls unless they are interactive.
- Logo adaptation should remain legible at favicon/monogram scale; remove detail rather than distort the mark.
- The approved logo source asset remains `[APPROVED_LOGO_ASSET]` until supplied.

---

## 6. Component and state inventory

| Component | Purpose | Important states |
|---|---|---|
| Skip link | First keyboard route into the page | Hidden visually, visible on focus, activated |
| Startup intro | Short brand reveal | Playing, skipped, completed, reduced-motion bypass, failure fallback |
| Top bar | Persistent brand/navigation access | Default, menu open, scrolled/active section |
| Index menu | Full-screen section index | Closed, opening, open/focus-contained, closing |
| Hero | Brand/value statement | Initial, reveal, settled, reduced-motion |
| Marquee | Decorative section transition | Running, paused, focus/hover paused, static reduced-motion |
| Button/link | Navigation/action | Rest, hover, focus-visible, active, disabled |
| Section label | Numbered editorial hierarchy | Static |
| Project stack | Six card scroll layers | Before entry, sticky, overlaid, released, reduced-motion |
| Project card | Project content and preview | Rest, pointer hover, keyboard focus, touch preview, leaving |
| Browser frame | Visual presentation of a website | Screenshot, video poster, iframe loading, iframe active, fallback |
| Iframe preview | Best-effort external embed | Inactive, loading, loaded-event, timeout fallback, destroyed |
| Transition layer | Per-card reveal | Entering, active, reversing, static reduced-motion |
| Custom cursor | Fine-pointer decorative feedback | Hidden, idle, link/card hover, reduced-motion disabled |
| Service row | Five service entries | Rest, hover/focus, related project pulse |
| Stack chip | Technology label | Static, optional linked reference only if approved |
| About media | Poster/optional video | Poster, in-view playing, paused offscreen, error fallback |
| Contact block | Email/social contact | Rest, copied, copy-failed, missing-email fallback |
| Footer clock | Owner-local time | Valid time, invalid config omitted/error logged |
| Back-to-top | Return to `#top` | Rest, hover/focus, active |

---

## 7. Startup composition and handoff

- The startup screen is separate from the page hero.
- Use the approved circular emblem and wordmark with a restrained, deliberate reveal.
- Show a simple sequence indicator only if it is clearly an animation-progress motif, not fake resource loading.
- Keep the intro brief: design target 1.4–2.0 seconds; hard cap approximately 2.2 seconds for automatic playback. Skip is always immediate.
- Do not wait for project images or external iframe content.
- The first focusable control is the skip link, labelled `Skip Intro` (or an equally clear accessible equivalent); it both bypasses the intro and moves to main content. It sits above the intro layer visually when focused.
- The intro itself is not a dialog and never traps focus.
- Handoff should visually resolve the logo into/alongside the hero composition, without a blank intermediate screen.
- Reduced motion bypasses animation and exposes the hero immediately.

---

## 8. Top bar and index menu

### Top bar

- Minimal, aligned to the primary container.
- Monogram/brand anchor on one side and index/menu trigger on the other.
- Remains legible over the opening canvas and later sections.
- Do not add unnecessary nav links outside the full-screen index.

### Full-screen index menu

- Uses the same dark palette and typography.
- Lists `01 Sample work`, `02 Services`, `03 About`, `04 Contact` with matching anchors.
- Uses oversized but controlled link typography.
- Focus is contained while open; Escape closes; focus returns to trigger.
- Scroll is locked while open and restored on close.
- Reduced motion uses a fast opacity/static transition.

---

## 9. Hero and mobile composition

### Desktop

- Dominant centered Satoshi Black headline.
- One concise value-proposition statement.
- Approved discipline tags and clear CTAs.
- Circular logo/key visual is composed with the type, not placed as a random floating decoration.
- Subtle parallax on fine pointers only; essential text never moves enough to impair reading.
- Marquee transitions into Sample Work.

### Mobile (especially 380 × 825)

The known reference has too much negative space. The mobile composition must use the available viewport more intentionally:

- Place the intro/eyebrow close enough to the main headline to form one unit.
- Size the headline for 2–4 deliberate lines without clipping.
- Keep primary CTA visible or immediately reachable without a long decorative scroll.
- Place the circular logo/key visual as an integrated counterweight to the title and CTAs, not as a detached element surrounded by empty space.
- Use safe-area-aware vertical padding.
- Avoid a large unused lower half of the screen.
- Avoid squeezing the title into tiny text to fit a fixed-height hero.
- Allow the hero to grow naturally when content needs more height.

---

## 10. Sample cards and previews

### 10.1 Card composition

Each card uses a consistent hierarchy:

1. Project number and type.
2. Project title and concise description.
3. Tags/metadata.
4. 16:10 browser-window preview.
5. Separate `Visit site ↗` action when URL is valid.

Use deliberate card surfaces in Deep Wine/Black Cherry, with Rose Mist primary text and Dusty Mauve accent. Muted Berry may be decorative on dark surfaces but must not carry essential small text there.

### 10.2 Section-level stacking

- Each card rises from viewport bottom and layers above the previous card.
- Native CSS sticky is the baseline.
- Use a stepped z-index order that follows project order.
- Establish a deliberate top offset below the header.
- Provide enough stage/runway for content to be read.
- Do not combine CSS sticky and ScrollTrigger pinning for the same card.
- The last card releases cleanly into Services.

### 10.3 Internal transitions

Transition assignment for the initial six records:

| Record | Transition | Behaviour |
|---:|---|---|
| 01 | `clip` | Preview reveals through a clean geometric clip/mask |
| 02 | `tilt` | Very restrained perspective/rotation settles into a flat preview |
| 03 | `slide` | Preview layer enters from a controlled direction |
| 04 | `curtain` | A split/curtain mask opens to reveal the preview |
| 05 | `morph` | Browser-frame/preview shape transitions smoothly within defined bounds |
| 06 | `magnetic` | Fine-pointer movement gently attracts/reveals the preview; never required for use |

Each transition must have a reversible state, an interruptible exit and a reduced-motion static alternative. Keyboard focus activates the same content without focus theft. Touch uses a first-tap reveal/expand state.

### 10.4 Preview fallback design

- Screenshot is always the base fallback.
- Optional video uses a poster and muted/playsinline playback only when approved.
- Iframe skeleton is simple and does not mimic fake progress percentages.
- At timeout or failed permission, return to screenshot/video without a red error banner.
- Keep a direct external link visible when the URL is valid.
- Never style a placeholder preview to imply a real live destination.

---

## 11. Services, Stack, About, Contact and Footer

### Services (+ Stack)

- Five numbered rows, uniform spacing and strong typographic hierarchy.
- Each row contains owner-approved service name and concise explanation.
- Sample links scroll to a relevant project card and briefly outline it; no project hash is written.
- Stack appears as compact chips below/alongside the service rows.
- Only verified tools/technologies are shown.

### About

- Centered statement or editorial split selected to maintain the established visual system.
- Biography remains owner-approved.
- Poster image is default. Optional muted looping video plays only in view and pauses offscreen.
- No autoplay audio.

### Contact

- Strong, oversized contact statement.
- Copy-email and `mailto:` are distinct controls.
- Social links appear only with approved HTTPS URLs.
- Copy feedback uses a clear visible and accessible state.
- No contact form or backend.

### Footer

- Brand/role/tagline, copyright, approved social links, configured owner clock and back-to-top.
- Clock uses `[CITY]` / `[IANA_TIME_ZONE]`.
- Avoid noisy visual detail and screen-reader announcements every minute.

---

## 12. Motion system

Motion personality: slow, elegant, cinematic and deliberate. Champagne gold is prohibited; all accents remain within the six-token palette.

### Motion tokens

| Token | Duration | Easing / use |
|---|---:|---|
| `motion-instant` | 100–140 ms | Immediate feedback, focus/pressed states |
| `motion-fast` | 180–240 ms | Button/link states, small UI feedback |
| `motion-medium` | 320–480 ms | Card reveal, menu state, simple transitions |
| `motion-slow` | 600–900 ms | Section reveal, typography masks |
| `motion-cinematic` | 1000–1600 ms | Logo/hero reveal, carefully staged sequence |
| `motion-intro` | 1400–2000 ms | Startup sequence; auto duration capped near 2200 ms |

Preferred easing is a restrained ease-out for entry and a matching ease-in/out for reversible movement. Avoid elastic/bouncy overshoot and exaggerated spring motion. Exact cubic-bezier values may be tuned during visual implementation but must remain consistent.

### Separate timelines

1. **Intro timeline:** logo reveal, supporting details, hero handoff. Independent of scrolling.
2. **Section reveal timeline:** small mask/opacity/transform reveals for content. No essential information is delayed.
3. **Card-stack system:** native CSS sticky/native scrolling. Not part of the internal preview timeline.
4. **Card-preview timeline:** one of the six transition values; activates on hover/focus/tap.
5. **Media lifecycle:** iframe/video creation, pause and destroy. Media state is not a decorative timeline.

### Reduced motion

- Skip animated intro or show a minimal static brand state.
- Replace long mask/parallax/tilt/magnetic/stack motion with static or short opacity changes.
- Keep all six cards and all project content in the same order.
- Disable custom cursor movement.
- Stop marquee motion and show its text in a static arrangement.
- Preserve focus and interaction states.

### Mobile motion

Do not disable all motion on mobile. Adapt the choreography: shorter distances, fewer simultaneous elements, no hover dependency, native touch scroll, and no pointer parallax on coarse-pointer devices. Disable Lenis where it harms touch or sticky behaviour.

---

## 13. Responsive rules

Use the required viewport matrix in `PRD.md` and `TESTING.md`. At a minimum:

- Desktop: full centered editorial composition, large display type, six-card sticky stack.
- Tablet: reduced type scale, responsive card content, index menu still full-screen and easy to operate.
- Mobile: deliberate hero layout, one-column project cards, concise content, first-tap preview and no horizontal overflow.
- Do not force fixed heights; use `min-height` and content-driven growth.
- Use `100svh` where viewport height is a deliberate composition constraint.
- Respect device safe areas.

---

## 14. Component/state inventory

This inventory is the design-level counterpart to the architecture component map.

| Component | Visual state(s) | Responsive variation |
|---|---|---|
| StartupIntro | opening, skip, completed, reduced-motion | shorter/static on mobile/reduced motion |
| SkipLink | idle, focus-visible, activated | same semantics at all sizes |
| TopBar | default, active section, menu open | compact mobile spacing |
| IndexMenu | opening, open, closing | full viewport, scrollable list if needed |
| Hero | reveal, settled, reduced motion | re-composed at 380 × 825 and smaller |
| Marquee | running, paused, static | slower or static as needed |
| ProjectStack | before, sticky, layered, release | natural touch scrolling and card sizing |
| ProjectCard | rest, hover, focus, touch reveal | first tap replaces hover |
| PreviewFrame | screenshot, video, skeleton, iframe, fallback | 16:10 media retained where possible |
| ProjectTransition | six transition-specific states | shorter distance and static fallback |
| CustomCursor | idle, pointer target, hidden | fine pointer only |
| ServiceRow | rest, focus, related-project pulse | stacked rows |
| StackChip | static, focus if link | wraps naturally |
| AboutMedia | poster, in-view video, offscreen paused, fallback | poster remains fully usable |
| ContactActions | idle, copied, failed | full-width/large touch controls |
| FooterClock | valid, unavailable | wraps without overflow |

---

## 15. Design acceptance checklist

- [ ] All six approved colour tokens are used by role; no gold or unapproved accent is introduced.
- [ ] Actual foreground/background contrast pairs meet WCAG AA where required.
- [ ] Satoshi assets are licensed, self-hosted and loaded with `font-display: swap`, or the temporary fallback is documented.
- [ ] Hero typography and key visual form one centered, intentional composition.
- [ ] 380 × 825 mobile hero no longer contains excessive unintended blank space.
- [ ] All six cards share one content hierarchy.
- [ ] Section-level sticky stack and card-level preview transitions are visibly distinct.
- [ ] Each transition is reversible and has a reduced-motion alternative.
- [ ] Marquee can be paused and is static under reduced motion.
- [ ] Index menu focus, close and restore states are designed.
- [ ] Custom cursor is fine-pointer only and not essential.
- [ ] Missing media and iframe fallback states are designed.
- [ ] No design state implies an unverified project, client or result.
