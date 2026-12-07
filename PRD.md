# WebsitesByRayyan — Product Requirements Document

**Document:** `PRD.md`  
**Version:** 1.0  
**Status:** Product baseline derived from the audited 15-prompt workflow  
**Product:** WebsitesByRayyan  
**Product type:** Static, single-page creative portfolio  
**Last prepared:** 1 December 2026

> This document defines product intent, user-facing behaviour, scope and release acceptance. It does not authorize a backend, new routes, new sections, fabricated content or a change to the approved visual identity.

---

## 1. Product overview

### 1.1 Summary

WebsitesByRayyan is a single-page portfolio for a web designer/developer. It presents six sample websites to prospective businesses and clients so they can assess the range, visual quality and craft of the work before making contact.

The six projects are portfolio samples/demonstrations unless the owner explicitly confirms a real client engagement. Record 01 is the existing **Sagewood Dental** sample/concept and must not be described as commissioned client work.

### 1.2 Purpose

The portfolio must:

- Make the service offering and creative standard immediately understandable.
- Present six distinct samples in a deliberate, cinematic sequence.
- Let visitors inspect each sample through a screenshot/video fallback and, only where verified, a live embedded preview.
- Explain the available services and the technologies/tools actually used.
- Introduce the owner using only approved facts.
- Provide direct, reliable contact through copy-email and `mailto:`.
- Remain fast, accessible and visually coherent on desktop, tablet and mobile.

### 1.3 Value proposition

**WebsitesByRayyan presents carefully designed, modern website experiences that help businesses communicate professionally online.**

The portfolio demonstrates this value through real sample work and the quality of its own presentation. It must not rely on invented testimonials, clients, results, statistics, awards, qualifications or experience claims.

### 1.4 Product principles

1. **Craft before decoration:** visual effects support the work and never obscure it.
2. **One coherent composition:** centered typography, disciplined spacing and consistent alignment replace scattered or arbitrary layouts.
3. **Honest presentation:** samples remain clearly identifiable as demonstrations unless their status is confirmed otherwise.
4. **Native scrolling first:** scroll enhancement may not override browser navigation, touch behaviour or sticky-card mechanics.
5. **Accessible by default:** keyboard, touch, screen-reader and reduced-motion paths receive equivalent access.
6. **Data-driven work:** all six project records live in one typed data array.
7. **Static by design:** the current MVP uses owner-authored typed source data and local assets; it includes no backend infrastructure or visitor-data storage.

---

## 2. Audience and visitor needs

### 2.1 Primary audience

Prospective businesses and clients evaluating website design and development services. Visitors may represent small businesses, independent professionals, service providers or other organisations. WebsitesByRayyan targets international markets; Pakistan is not a target market for this business. Do not infer more specific countries or geographic segments.

### 2.2 Visitor tasks

Visitors need to:

- Understand what WebsitesByRayyan offers within the opening viewport.
- Recognise the portfolio as a web design/development offering.
- Browse six representative sample websites.
- Understand each sample's type, purpose and visual direction.
- Inspect a preview without being forced to leave the portfolio.
- Open the actual sample website when a verified URL exists.
- Understand the available services and verified tool stack.
- Decide whether the work may suit their own business.
- Find a working contact path without filling out a form.

### 2.3 Likely objections and required evidence

| Visitor concern | Required portfolio response |
|---|---|
| “Can this person design for my type of business?” | Six clearly described samples across the approved sample set |
| “Are these real clients?” | Honest sample/demo labelling and no unsupported client claims |
| “Can I see the actual websites?” | Screenshot/video preview, verified iframe where permitted, and a safe direct link |
| “What can I ask them to build?” | Five service rows populated only with owner-approved services |
| “What tools do they use?” | Accurate, concise stack/tool presentation |
| “Who is behind the work?” | Owner-approved About content; no fabricated biography |
| “How do I make contact?” | Visible email, copy action and `mailto:` action |
| “Will it work on my phone?” | A genuinely composed mobile layout and natural touch scrolling |

The MVP does not need pricing, project quotations, lead capture, booking, guarantees or outcome metrics unless the owner separately supplies and approves them.

---

## 3. Core visitor journeys

### 3.1 First arrival → work → contact

1. Visitor opens `/`.
2. A short, skippable startup screen introduces the brand while the underlying page remains available.
3. The intro hands off to the hero; reduced-motion users bypass or receive a minimal static version.
4. The hero explains the offering and provides routes to `#work` and `#contact`.
5. Visitor sees the marquee as a decorative transition into Sample Work.
6. Visitor scrolls through the six stacked project cards.
7. Visitor activates one or more previews and may open a verified project URL in a new tab.
8. Visitor reviews Services (+ Stack) and About.
9. Visitor copies the email address or opens a new email through `mailto:`.

**Success condition:** all information and actions needed for this journey are available without a broken interaction, misleading claim or unnecessary route change.

### 3.2 Targeted navigation

1. Visitor opens the full-screen index menu from the top bar.
2. Focus moves into the menu; Tab remains within it while open.
3. Visitor chooses Sample Work, Services, About or Contact.
4. The menu closes, scroll lock is released and the selected section is brought into view.
5. Browser history/hash behaviour remains predictable for the approved section anchors only.

**Success condition:** the index is keyboard-operable, dismissible with Escape and does not create project-specific routes or hashes.

### 3.3 Sample evaluation

1. Visitor reaches `#work`.
2. Each of the six substantial cards rises into the stack as the visitor scrolls; the new card layers over the prior card.
3. On a fine pointer or keyboard focus, the card's own preview transition reveals its media state.
4. At most one iframe is active across the entire portfolio.
5. If iframe permission is absent or loading is not viable, the screenshot/video fallback remains visible without an alarming error treatment.
6. The explicit `Visit site ↗` action opens the actual approved URL in a new tab.

**Success condition:** the six-card sequence is understandable and the page remains natively scrollable.

### 3.4 Mobile evaluation

1. Visitor opens the site on a phone.
2. The hero uses an intentional mobile composition rather than a scaled-down desktop layout.
3. The visitor scrolls with native touch behaviour.
4. Project cards preserve the rising/stacking concept without clipping their content or requiring hover.
5. First tap can reveal/expand the preview; the separate Visit site action opens the external URL.
6. The email actions remain easy to use.

**Success condition:** no hover-only functionality, horizontal overflow, clipped controls or unnatural scroll hijacking.

---

## 4. Information architecture and page order

The startup screen precedes the page experience. The page itself has this exact order:

| Order | Area | Required anchor / label | Notes |
|---:|---|---|---|
| 1 | Top bar | Global header | Brand monogram, menu/index trigger |
| 2 | Hero | `#top` | Brand statement, CTAs, statement block, logo/key visual; marquee forms the hero's closing transition |
| 3 | Sample Work | `#work` / `01 Sample work` | Exactly six typed sample projects and stacked card sequence |
| 4 | Services (+ Stack) | `#services` / `02 Services` | Five numbered service rows and verified tool/stack chips |
| 5 | About | `#about` / `03 About` | Approved owner content and optional approved media |
| 6 | Contact | `#contact` / `04 Contact` | Large contact CTA, copy-email, `mailto:` and approved social links |
| 7 | Footer | Footer | Brand/role/tagline placeholders, copyright, configured owner-local clock, back-to-top |

Only the five page anchors `#top`, `#work`, `#services`, `#about` and `#contact` are allowed. No project hash routes, project detail routes, gallery routes or overlay routes may be created. The index menu overlay is navigation, not a project-detail overlay.

---

## 5. Functional requirements

### 5.1 Startup screen

The startup screen is mandatory, separate from the hero, short and skippable.

- Introduce the approved circular logo adaptation and wordmark/metadata.
- Use an elegant, restrained logo reveal and visual handoff into the hero.
- A progress indication, if shown, represents the intro's animation sequence only. It must not pretend to report network or asset-loading progress.
- Provide a visible `Skip Intro` action.
- The first focusable page control is one skip link labelled `Skip Intro` (or an equally clear accessible equivalent); activating it both bypasses the intro and moves to the main content. Do not add a separate earlier/later skip control that changes this priority. It must be above the intro visually when focused.
- The intro must not capture or trap focus, cover the focused skip link, or block access to the page content.
- Do not move keyboard focus automatically when the intro completes.
- Reduced-motion users bypass the animated intro or receive a minimal static reveal.
- If JavaScript or animation fails, the hero and all content remain available.
- Intro completion hands off visually to the hero without a layout jump.

**Acceptance:** first Tab focuses the skip link; skip bypasses the animation; the intro never traps focus; reduced-motion bypass works; intro failure does not hide the page.

### 5.2 Top bar and index menu

- Top bar contains the approved brand monogram/anchor and a clearly named menu trigger.
- The menu is a full-screen index overlay containing links to the five approved page anchors.
- Opening the menu moves focus into it and traps focus while open.
- Escape closes the menu and returns focus to the menu trigger.
- Selecting a section closes the menu, releases scroll lock and navigates to that section.
- Clicking the backdrop may close the menu; clicking inside the menu must not accidentally dismiss it.
- The menu must not create a project-detail overlay or project URL.
- Active section indication may be driven by IntersectionObserver; it must not be the only way to understand navigation.
- Support keyboard, pointer and touch.

### 5.3 Hero

- Anchor: `#top`.
- Use the approved editorial composition, oversized Satoshi Black typography and centered, deliberate alignment.
- Include an approved value proposition, discipline/service tags, a statement block and clear `Explore work` / `Contact` calls to action.
- Include the circular logo/key visual as the approved visual anchor; any parallax must be restrained.
- Avoid scattered text, accidental line breaks and excessive negative space.
- Desktop sections may use `min-height: 100svh` where appropriate, never a rigid fixed height that clips content.
- The hero must remain meaningful when animation is disabled.

**Mobile requirement:** explicitly solve the excess blank space in the supplied 380 × 825 reference screenshot. Compose the introduction, title, CTAs and circular logo/key visual within the mobile viewport as one intentional hierarchy. Do not simply scale desktop values down. Avoid both an oversized empty lower area and forced clipping.

### 5.4 Marquee

- A decorative, infinite text marquee closes the hero and transitions into Sample Work.
- It contains approved brand/service wording only and is not a carrier of essential information.
- Repeated copies are hidden from assistive technology; the meaningful text is exposed once.
- Provide a keyboard-accessible pause/resume control; also pause on hover/focus where appropriate.
- Respect `prefers-reduced-motion` with a static or non-moving arrangement.
- It must not create document-level horizontal overflow.

### 5.5 Sample Work and project cards

- Display exactly six records from one typed project data array.
- Number/ordering and project content are data-driven.
- Each card includes project identity, type, concise description, tags and a 16:10 browser-window preview area.
- A screenshot is the default fallback. An optional muted looping video may be used only when an approved preview video exists.
- A visible `Visit site ↗` anchor is separate from the card-surface activation region and opens only a valid HTTPS project URL in a new tab with safe link attributes.
- Cards must have a non-nested, semantic interaction structure. Do not nest anchors or buttons.
- Pointer activation on a non-interactive card surface may open the verified project site. Keyboard Enter/Space parity must be provided for that card-surface action. The separate Visit site anchor remains explicit.
- Interactive iframe content and explicit controls must not be intercepted by card-surface navigation.
- Focus may activate the preview but must not steal focus or automatically navigate away.
- No required information may be hover-only.

### 5.6 Scroll-stacked card sequence

The section-level stack is its own motion system, separate from each card's preview transition.

- Each substantial card rises from the bottom of the viewport and layers above the preceding card during ordinary vertical scrolling.
- Prefer CSS `position: sticky` with native vertical scrolling.
- Use one stack mechanism only. Do not pin the same card with both CSS sticky and ScrollTrigger.
- The six-card order follows the typed data array.
- Use deliberate stack top/header offset, z-index order and enough scroll runway for each card to be read.
- Do not use an ancestor overflow/transform rule that breaks sticky positioning.
- Do not trap scrolling, hijack the wheel, or prevent reaching the rest of the page.
- Cards must not permanently obscure one another or hide essential controls.
- Mobile preserves the rising/stacking concept with concise responsive card content and native touch scrolling. If a viewport cannot safely support overlap, it must degrade to an orderly vertical stack rather than clipping content.
- Reduced-motion mode preserves order and content while removing scroll-linked movement.

### 5.7 Per-card preview transitions

Each project has one editable `transition` value from this exact set: `clip`, `tilt`, `slide`, `curtain`, `morph`, `magnetic`.

- Assign one transition to each of the six initial records for demonstration.
- These transitions control only the internal preview reveal within the card.
- Activate on fine-pointer hover and keyboard focus; touch uses a first-tap preview reveal/expand state.
- Motion must be reversible, interruptible and cleaned up when the card is no longer active.
- The transition must never control section stacking or create a second scroll system.
- Reduced-motion mode uses a simple opacity/static reveal.

### 5.8 Live iframe previews

- Iframes are best-effort and disabled by default for all placeholder records.
- Only an explicitly verified external HTTPS URL/origin with confirmed embedding permission can enable an iframe.
- Use an explicit origin allowlist; `allowsIframe: true` cannot enable arbitrary origins.
- Create the iframe lazily on first eligible activation.
- At most one project iframe may be active globally.
- Show a skeleton while waiting; use a bounded four-second fallback timeout.
- An `iframe.onload` event indicates only that a navigation/load event occurred; it does not prove the page rendered successfully.
- If a preview is disallowed, times out or is not viable, keep the screenshot/video fallback without an alarming error. The direct link remains available when the URL is valid.
- Do not inspect a cross-origin iframe's DOM.
- Destroy or pause the previous iframe when another card becomes active or the current card is no longer hovered/focused.
- Keyboard focus takes priority over passive hover. When no keyboard-focused card is active, the most recently entered eligible pointer card may activate. The rule must be deterministic.
- On touch, do not auto-create an iframe on the first tap unless the user has explicitly entered the preview-reveal state and embedding is allowed. The Visit site link remains a separate second action.
- Never grant top-navigation, popups, downloads or forms without a documented requirement.
- Never combine `allow-scripts` and `allow-same-origin` in any iframe sandbox, including external previews. There are no exceptions.

### 5.9 Custom cursor

- Custom cursor treatment is decorative and only enabled on fine-pointer devices.
- It must not replace or hide the native cursor on touch/coarse-pointer devices.
- It must not be required to discover interactive controls.
- It must not cover text, interfere with clicks or produce excessive motion.
- Disable it for reduced-motion users or reduce it to a static indicator.

### 5.10 Services (+ Stack)

- Show five numbered service rows.
- Service names, copy and deliverables are owner-approved placeholders until supplied.
- A service may link to a relevant sample card by scrolling to that card and briefly outlining it; do not write a project hash into the URL.
- Include concise stack/tool chips for verified technologies only.
- Stack chips are informational, not unverified endorsements or proficiency claims.
- No price, turnaround promise or guarantee is implied.

### 5.11 About

- Use only owner-approved biography and working-approach copy.
- No invented owner name, age, location, years of experience, credentials, awards, client history or personal claims.
- A poster image is the safe media default.
- An optional approved muted, looping, `playsinline` video may play only while in view; pause when offscreen and use the poster if unavailable.
- No audio track may play; the product is explicitly audio-free.
- All essential About content remains available if video or motion fails.

### 5.12 Contact

- Provide a clear large CTA and owner-approved availability placeholder only if confirmed.
- MVP contact is limited to copy-email and `mailto:`.
- Copy action must provide accessible copied/failure feedback.
- `mailto:` opens the visitor's mail application; the website must not claim that an email was sent or delivered.
- Optional social links use approved HTTPS destinations only; missing placeholders render as inactive/omitted rather than fabricated links.
- No form, server submission, CRM, newsletter or contact backend.

### 5.13 Footer

- Include only approved name/role/tagline content, copyright, approved social/contact links and back-to-top.
- Footer clock uses both `[CITY]` and `[IANA_TIME_ZONE]`.
- Use `Intl.DateTimeFormat` with the configured IANA zone; update once per minute.
- Never substitute the visitor's device timezone for the owner's configured timezone.
- The clock is decorative/status information and must not announce every minute to screen readers.
- No unresolved placeholders may be visible at launch.

---

## 6. Project data and placeholder policy

### 6.1 Single typed source

All six projects are records in one typed array in the project data module. Card components must not contain separately hard-coded project content.

Required project fields:

| Field | Type | Requirement |
|---|---|---|
| `id` | string | Stable, unique identifier |
| `title` | string | Display title |
| `url` | string | Project URL; placeholder is invalid and disables navigation |
| `previewImage` | string | Local preview asset path |
| `previewVideo` | optional string | Optional local preview video path |
| `type` | string | Project/business type |
| `tags` | string array | Short descriptors |
| `description` | string | Concise, accurate summary |
| `transition` | union | One of the six approved transition names |
| `allowsIframe` | boolean | Defaults to `false` until verified |
| `iframeOrigin` | optional string | Exact verified HTTPS origin when enabled |

A global allowlist of verified iframe origins is required. The project URL's parsed origin must exactly match its approved iframe origin and the global allowlist.

### 6.2 Initial six-record content policy

- Record 01 is **Sagewood Dental**, an existing sample/concept, not a commissioned client project.
- Records 02–06 remain `[PROJECT TITLE]` / `[PROJECT TYPE]` placeholders until real project information is supplied.
- Use `[PROJECT URL]`, `[DESCRIPTION]`, `[TAGS]` and the agreed preview asset paths until supplied.
- All six `allowsIframe` values are `false` and no origin is approved initially.
- Assign the transition values in order: `clip`, `tilt`, `slide`, `curtain`, `morph`, `magnetic`.
- No project is represented as a real client engagement by default.

### 6.3 Placeholder integrity

- Do not make placeholders look like working URLs, real clients, testimonials or results.
- Project URL placeholders fail validation and produce no active external link or iframe.
- Missing required content is a launch blocker, not an invitation to invent it.
- Missing image/video media uses a deliberate fallback; broken-image icons are unacceptable.
- Do not include unapproved social destinations or personal details.
- Unresolved placeholders must be absent from the deployed public site.

---

## 7. Responsive requirements

### 7.1 Desktop

- Use a deliberate centered composition with oversized editorial type.
- Sections may have `min-height: 100svh` where appropriate, not fixed heights.
- Six cards follow the approved stacked scroll sequence.
- Sticky positioning must work without transformed/overflowing ancestors.
- Preview transitions activate on fine-pointer hover/focus.
- Custom cursor is optional and fine-pointer only.

### 7.2 Tablet

- Reflow grids and type rather than compressing desktop layouts.
- Keep the index menu, buttons and preview controls comfortably usable.
- Maintain the card sequence without clipping or horizontal overflow.
- Test portrait and landscape layouts.

### 7.3 Mobile

- Mobile is a first-class design target.
- Solve the known excess negative space in the 380 × 825 hero reference.
- Keep hero intro, headline, CTAs and circular logo/key visual deliberately composed in the initial viewport.
- Use adapted motion, not an indiscriminate removal of all motion.
- Use native touch scrolling; disable Lenis on coarse-pointer/touch contexts if it harms touch feel or sticky behaviour.
- Preserve the card-stack concept while ensuring concise card content, readable media and visible actions.
- First tap reveals/expands the preview; the separate Visit site action opens the external URL.
- Never require hover.
- No horizontal page scrolling or clipped essential content.

### 7.4 Required viewport matrix

| Class | Required viewport |
|---|---|
| Small mobile | 320 × 700 |
| Compact mobile | 360 × 800 |
| Standard mobile | 375 × 812 |
| Known reference | 380 × 825 |
| Large mobile | 390 × 844 |
| Large mobile | 430 × 932 |
| Tablet portrait | 768 × 1024 |
| Tablet portrait | 820 × 1180 |
| Compact desktop | 1280 × 800 |
| Desktop | 1366 × 768 |
| Desktop | 1440 × 900 |
| Large desktop | 1920 × 1080 |

---

## 8. Accessibility requirements

Target: **WCAG 2.2 Level AA**.

- Semantic landmarks and a logical heading hierarchy.
- Skip link first in focus order, visible on focus and never covered by intro artwork.
- Full keyboard parity for navigation, cards, preview activation, marquee pause and contact actions.
- Index menu has focus entry, focus containment while open, Escape dismissal and focus restoration.
- Visible focus indication with adequate contrast.
- Touch targets should be at least 44 × 44 CSS px where practical; never below WCAG's applicable minimum without a documented exception.
- No essential hover-only information.
- Informative media has meaningful alternative text; decorative details are hidden from assistive technology.
- Iframes have descriptive titles.
- Status feedback (clipboard, preview state) is announced politely without excessive announcements.
- Clock updates do not announce every minute.
- Marquee can be paused and has a reduced-motion alternative.
- Reduced-motion users retain all content and functionality.
- Contrast is measured for actual text/background pairs; palette membership alone does not prove contrast.

### Acceptance

- Keyboard-only visitor can complete all primary journeys.
- First Tab reaches the skip link.
- Index menu focus behaviour is correct.
- Every control has a meaningful accessible name.
- No critical WCAG issues remain.
- Contrast, focus visibility and reduced-motion behaviour are recorded in QA.

---

## 9. Performance and reliability

### Requirements

- The hero and core page content do not wait for iframe loads.
- Images/video have explicit dimensions or aspect ratios.
- Offscreen image/video/iframe media is lazy/deferred.
- Only one project iframe is active at a time.
- Pause/destroy offscreen or inactive media.
- Use self-hosted approved Satoshi assets; avoid unnecessary third-party fonts.
- Avoid unnecessary dependencies and duplicate scroll controllers.
- Animate transforms/opacity rather than layout properties where possible.
- Do not perform layout reads/writes on every raw scroll event.
- Essential content remains available when JavaScript motion fails.

### Core Web Vitals goals

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |

These are targets, not measured claims. Field Core Web Vitals cannot be claimed until field data exists. Before launch, use repeatable production-build lab tests and record the device/network profile.

### Lighthouse

90+ in each Lighthouse category is aspirational, not a release guarantee. Record Performance, Accessibility, Best Practices and SEO separately. Report test environment and third-party/iframe limitations. Never claim a score without a saved run.

---

## 10. SEO requirements

- Approved document title and meta description.
- One canonical origin configured centrally; replace `[PRODUCTION_DOMAIN]` before production.
- Open Graph and Twitter/social metadata with approved artwork.
- Semantic, crawlable page content; essential text is not locked inside animation or iframe content.
- `app/sitemap.ts` and `app/robots.ts` when using Next.js metadata conventions.
- Person JSON-LD only for facts explicitly confirmed by the owner. Do not invent name, job title, URL, sameAs profiles or credentials.
- No fabricated review, rating, service-result or organization claims.
- Validate canonical URL, sitemap, robots and structured data before release.

---

## 11. Browser and deployment requirements

Support current stable and previous two stable releases where practical for Chrome, Edge, Firefox and Safari. Test iOS Safari and Android Chrome. WebKit automation may supplement real Safari checks but must not be reported as a real Safari test.

The selected stack is fixed: Next.js App Router, React, TypeScript, Tailwind CSS, GSAP and GSAP ScrollTrigger; Lenis is optional and subject to compatibility with native scrolling and accessibility requirements. The existing scaffold declares its current package versions in `package.json` and records its dependency tree in `package-lock.json`; consult `README.md` and `SETUP.md` for the verified values. These repository facts are not upgrade recommendations and do not show that commands or builds have succeeded. Do not guess or change dependency versions without an approved reason.

The portfolio has no MVP backend. A static export/deployment path is preferred; the actual hosting provider and configuration remain `[HOSTING_PROVIDER]` until chosen.

---

## 12. Loading, empty, fallback and error states

| Condition | Required behaviour |
|---|---|
| Intro script/animation unavailable | Render the hero and all page content normally |
| Reduced motion enabled | Skip or simplify intro and motion |
| Menu open | Trap focus within menu; Escape closes; restore focus |
| Marquee motion | Pause control; static reduced-motion version |
| Project image missing | Display a designed local fallback with stable dimensions |
| Project video missing/fails | Use screenshot/poster fallback |
| URL missing/placeholder | Disable or omit Visit site action; never link to placeholder |
| Iframe not allowed | Keep screenshot/video fallback; no iframe request |
| Iframe loading | Skeleton plus direct-link option where URL is valid |
| Iframe no load by four seconds | Return to screenshot/video fallback; keep direct link |
| Iframe reports load | Treat as best-effort navigation only; do not claim successful rendering |
| External site blocks embedding | Do not attempt to bypass policy; retain fallback and direct link |
| Clipboard unavailable/rejected | Explain failure and leave visible email / `mailto:` path |
| Email placeholder unresolved | Do not render a broken copy or mailto action |
| Optional social URL missing | Omit/inactivate it; never invent destination |
| Clock timezone invalid | Omit clock gracefully and surface configuration error during development/QA |

A failure in one project preview must not affect any other project or the portfolio page.

---

## 13. Security and privacy

- Serve the deployed site over HTTPS.
- No user accounts, admin panel, private user data or secret-bearing frontend configuration.
- Use safe outbound-link attributes.
- Project website and social profile URLs must use HTTPS; HTTP is not accepted. Permit `mailto:` only for the portfolio contact-email action.
- Explicit iframe origin allowlist and minimum sandbox permissions.
- Do not attempt to bypass `X-Frame-Options` or CSP `frame-ancestors`.
- Portfolio CSP `frame-src` should allow only verified preview origins; with none verified, no third-party frame origin is enabled.
- The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts.
- The portfolio does not submit visitor forms or retain visitor-submitted information. Temporary interface state may exist in memory only and is not persisted. External links and any future approved previews may expose ordinary browser request metadata to their destinations; this is not portfolio analytics, tracking or visitor-data storage.
- Do not add forms, payments, CRM, CMS or API calls.

---

## 14. MVP scope and explicit exclusions

### Required MVP

- One `/` route and approved section anchors.
- Mandatory short, skippable startup screen.
- Top bar and accessible full-screen index menu.
- Hero and decorative pausable marquee.
- Exactly six typed sample projects.
- Screenshot/video preview fallback and optional verified iframe per project.
- CSS/native sticky card stack.
- Six independent per-card preview transitions.
- Fine-pointer custom cursor.
- Five service rows and verified stack/tool chips.
- About section with approved copy and optional poster/video.
- Contact with copy-email, `mailto:` and approved social links only.
- Footer with configured owner-local clock and back-to-top.
- SEO, responsive, accessibility, performance and release QA.

### Explicitly out of scope for the current MVP

- Project detail/case-study pages.
- Project hash routes or gallery routes.
- Project overlays/modals.
- Audio, sound effects or music.
- Theme toggle or dark/light-mode logic (the approved visual identity is fixed).
- Login, authentication, roles, sessions or admin panel.
- Database, ORM, migrations or CMS.
- Custom API endpoints, server actions or backend services.
- Contact forms or contact backend.
- Analytics, tracking or marketing pixels.
- Payments, e-commerce, CRM, newsletter or booking integrations.
- User-generated content or customer dashboards.

### Future proposals (not approvals)

Reconsideration is not approval. Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.

---

## 15. Production-ready definition and release acceptance

For this static portfolio, **production-ready** means the approved static site can be built, deployed to the selected host over HTTPS and used reliably by prospective clients on supported browsers and device sizes. It does not require a database, API, login or CMS.

### Required launch gates

- [ ] Production build succeeds using the committed lockfile.
- [ ] Approved production URL loads over HTTPS.
- [ ] The page order and five anchor IDs match this PRD.
- [ ] Exactly six project records render from the single typed array.
- [ ] All project data is accurate; no placeholder is visible publicly.
- [ ] All project URLs are valid HTTPS links or intentionally omitted.
- [ ] All iframe permissions are verified; unverified previews remain disabled.
- [ ] One-active-iframe policy is verified.
- [ ] Sticky card sequence works without double pinning or broken sticky ancestors.
- [ ] All six preview transition types work and have reduced-motion alternatives.
- [ ] Startup screen is present, short and skippable; skip link is first focusable control.
- [ ] Index menu focus trap, Escape and focus restoration work.
- [ ] Mobile hero is deliberately composed at 380 × 825 and other required widths.
- [ ] Touch users can reveal previews and use explicit Visit site links.
- [ ] Copy-email and `mailto:` use the approved address and work.
- [ ] Footer city and IANA timezone are approved and valid.
- [ ] No audio, theme toggle, backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts are present in the current MVP.
- [ ] SEO metadata, canonical, sitemap and robots are correct.
- [ ] No critical accessibility, security or functional defects remain.
- [ ] Actual browser/device and production-build QA evidence is recorded.

### Measurable QA checks (not business KPIs)

| Check | Pass condition |
|---|---|
| Project count | Exactly 6 |
| Project IDs | 6 unique IDs |
| Transition coverage | All six approved transition types represented once initially |
| Initial iframe loads | 0 |
| Concurrent active project iframes | Never more than 1 |
| Unverified iframe permissions | 0 enabled |
| Approved anchors | `#top`, `#work`, `#services`, `#about`, `#contact` only |
| Broken internal nav | 0 |
| Public placeholders | 0 |
| First keyboard stop | Skip link |
| Horizontal overflow | None at required viewports |
| Critical accessibility issues | 0 |
| Critical console/build errors | 0 |
| Copy-email / mailto | Both verified with approved address |
| Footer timezone | Approved IANA value; updates once per minute |

---

## 16. Assumptions and owner decisions

### Established by the project workflow

- Product is a single-page portfolio with six sample websites.
- Stack is Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, ScrollTrigger and Lenis.
- Oxblood × Dusty Mauve brand palette and Concept 02 editorial composition are approved.
- Motion direction follows Concept 01: elegant, restrained and cinematic.
- Startup screen is mandatory, short and skippable.
- Native scroll is authoritative; Lenis is an optional enhancement only where safe.
- Card stack and per-card preview transitions are separate systems.
- One live iframe maximum; unverified iframe previews remain disabled.
- No fabricated proof or personal details.
- The current MVP has no backend infrastructure and uses static typed content plus local assets.

### Owner-supplied values still required

| Value | Placeholder |
|---|---|
| Production domain | `[PRODUCTION_DOMAIN]` |
| Public email | `[CONTACT_EMAIL]` |
| Owner city | `[CITY]` |
| Owner IANA timezone | `[IANA_TIME_ZONE]` |
| Project 01 URL/content/media | `[PROJECT URL]`, `[DESCRIPTION]`, `[TAGS]`, `[PREVIEW IMAGE]` |
| Projects 02–06 | `[PROJECT TITLE]`, `[PROJECT URL]`, `[PROJECT TYPE]`, `[DESCRIPTION]`, `[TAGS]`, `[PREVIEW IMAGE]` |
| Five services | `[SERVICE_01]` … `[SERVICE_05]` |
| Tool/technology stack | `[APPROVED_STACK]` |
| Biography | `[APPROVED_BIO]` |
| Social URLs | `[SOCIAL_URLS]` |
| Logo and brand files | `[APPROVED_LOGO_ASSET]` |
| Satoshi font files/license | `[SATOSHI_FONT_ASSETS_AND_LICENSE]` |
| Hosting provider | `[HOSTING_PROVIDER]` |
| SEO title/description/share image | `[SEO_TITLE]`, `[SEO_DESCRIPTION]`, `[SOCIAL_SHARE_IMAGE]` |

Unresolved owner-supplied values remain placeholders and must not ship as public facts. Read package versions, scripts and setup instructions from the existing scaffold and lockfile rather than guessing; verify them again if those files change. Their declarations do not establish that commands, builds or deployment have succeeded.
