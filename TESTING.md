# WebsitesByRayyan — Testing and Quality Assurance Plan

**Document:** `TESTING.md`  
**Version:** 1.0  
**Status:** Test strategy; no tests are claimed as executed by this document

---

## 1. QA objectives

Verify that WebsitesByRayyan is a complete, responsive, accessible and reliable single-page portfolio. Prioritize:

1. Mobile hero composition, especially 380 × 825.
2. Six-card native sticky stack and natural scrolling.
3. Six independent preview transitions.
4. One-active-iframe policy and fallback behaviour.
5. Startup intro/skip-link accessibility.
6. Full keyboard, touch and reduced-motion parity.
7. No fabricated content or unresolved public placeholders.

A planned test is not a passed test. Record only checks actually run and evidence actually captured.

## 2. Browser/device matrix

| Browser | Required coverage | Notes |
|---|---|---|
| Chrome | Current stable and previous two stable where practical | Desktop plus Android Chrome |
| Firefox | Current stable and previous two stable where practical | Desktop |
| Safari | Current stable and previous two stable where practical | Real macOS/iOS Safari where available |
| WebKit | Automated browser coverage where available | Do not call WebKit automation a real Safari test |
| Edge | Current stable and previous two stable where practical | Desktop |
| iOS Safari | Current supported iOS version/device available | Touch, safe area and dynamic viewport behaviour |
| Android Chrome | Current supported Android version/device available | Touch, overscroll and browser chrome behaviour |

Record browser version, operating system, device and whether the check is real-browser or automation-based.

## 3. Required viewport matrix

Capture screenshots at these exact viewport sizes:

| ID | Viewport | Primary focus |
|---|---:|---|
| V01 | 320 × 700 | Smallest mobile; text wrapping and horizontal overflow |
| V02 | 360 × 800 | Compact mobile hero/card layout |
| V03 | 375 × 812 | Common mobile layout |
| V04 | 380 × 825 | Known hero composition reference and intro handoff |
| V05 | 390 × 844 | Common modern phone |
| V06 | 430 × 932 | Large phone |
| V07 | 768 × 1024 | Tablet portrait |
| V08 | 820 × 1180 | Large tablet portrait |
| V09 | 1280 × 800 | Compact desktop/laptop |
| V10 | 1366 × 768 | Common desktop/laptop |
| V11 | 1440 × 900 | Primary desktop review |
| V12 | 1920 × 1080 | Large desktop composition |

At every viewport check page width, safe areas, text clipping, menu, project media, card actions and footer layout. Also inspect intermediate widths when breakpoints cause a visible composition change.

## 4. Test setup and evidence protocol

- Run the production build, not only the development server, for release/performance checks.
- Record the exact commit/build identifier and test date.
- Record browser/version, OS/device, viewport and network/CPU profile.
- Save screenshots with stable names, for example `V04-380x825-hero.png` and `V11-1440x900-work.png`.
- Capture the full page and separate section screenshots where sticky overlap needs visual review.
- Keep screenshots from reduced-motion and normal-motion modes.
- Do not record an external iframe as passed solely because its `load` event fired.
- Separate automated results from manual visual review and assistive-technology checks.

### Production performance profile

Use the same documented profile for comparable release runs:

- Test the production build served from the selected deployment host or a production-equivalent static server, never only the development server.
- Mobile lab baseline: current stable Chrome, 390 × 844 viewport, Lighthouse Mobile preset with its default emulated mobile CPU and network throttling. Record the Lighthouse version and the effective CPU/network values shown by that version.
- Desktop lab baseline: current stable Chrome, 1440 × 900 viewport, Lighthouse Desktop preset with its default desktop profile. Record the machine and effective settings.
- Run at least three comparable captures and report each result or the median; do not report only the best run.
- Repeat critical checks on a real mobile device/network when available and identify those results separately from lab emulation.

If a custom throttle is used, record it explicitly (network latency/downlink and CPU slowdown). No score is guaranteed. Lighthouse 90+ is a target, not proof of usability or an unmeasured claim.

## 5. Functional testing

### 5.1 Startup intro and skip link

- [ ] On a fresh load, the first Tab stop is the single skip link labelled `Skip Intro` (or an equally clear accessible equivalent); it bypasses the intro and moves to main content.
- [ ] Skip link is visibly above the intro layer when focused.
- [ ] The intro never captures/traps focus.
- [ ] Skip Intro immediately cancels/ends the intro and reveals the hero.
- [ ] The automatic intro is short and does not wait for remote iframe/media resources.
- [ ] Intro completion does not move keyboard focus.
- [ ] Reduced-motion preference bypasses or simplifies the intro.
- [ ] If animation/JS fails, hero and main content remain available.
- [ ] Intro does not restart unexpectedly on ordinary anchor navigation.

### 5.2 Top bar and menu

- [ ] Top bar monogram returns to `#top`.
- [ ] Menu trigger has an accessible name and visible focus.
- [ ] Opening menu moves focus inside.
- [ ] Tab and Shift+Tab remain inside while open.
- [ ] Escape closes the menu.
- [ ] Focus returns to the trigger after close.
- [ ] Scroll lock is released after close.
- [ ] Section selection navigates to the correct approved anchor.
- [ ] No project-specific hash or route appears.
- [ ] Backdrop click behaviour is predictable and cannot accidentally swallow menu clicks.

### 5.3 Hero and marquee

- [ ] Hero copy is accurate and owner-approved.
- [ ] Hero CTA targets `#work` and `#contact` correctly.
- [ ] Main headline is readable and not clipped.
- [ ] At 380 × 825, the intro, headline, CTAs and circular visual compose intentionally without excessive blank space.
- [ ] Marquee runs in normal mode.
- [ ] Pause/resume control works with mouse, keyboard and touch.
- [ ] Repeated marquee copies are not announced repeatedly by screen readers.
- [ ] Reduced-motion mode shows a static/non-moving marquee.

### 5.4 Footer and contact

- [ ] Footer clock uses configured `[IANA_TIME_ZONE]`, not browser local timezone.
- [ ] Clock updates once per minute.
- [ ] Invalid timezone configuration fails gracefully and is caught during QA.
- [ ] Clock updates are not announced each minute by screen readers.
- [ ] Back-to-top navigates to `#top`.
- [ ] Copy-email copies exactly the approved email after user activation.
- [ ] Copy success appears only after the browser promise resolves.
- [ ] Clipboard failure displays fallback feedback and leaves email selectable.
- [ ] `mailto:` uses the correct approved recipient.
- [ ] No contact form/backend is present.
- [ ] Social links use only owner-approved HTTPS URLs.

## 6. Project card and preview testing

### 6.1 Data integrity

- [ ] Exactly six project records render.
- [ ] All six records come from one typed array.
- [ ] IDs are unique and order is stable.
- [ ] Required content fields are populated before production.
- [ ] Sample/demo status is clear.
- [ ] Record 01 is Sagewood Dental, an existing sample/concept, and is not described as commissioned client work.
- [ ] No placeholders or fabricated claims are public.
- [ ] All local image/video paths resolve or intentionally fall back.
- [ ] No placeholder URL becomes a clickable link.

### 6.2 Six transitions

Test each type independently:

| Project | Transition | Test |
|---:|---|---|
| 01 | `clip` | Reveal, reverse, interrupt, keyboard focus, reduced motion |
| 02 | `tilt` | Angle stays restrained, returns to flat, no layout shift |
| 03 | `slide` | Entry/exit direction, no clipping, interruptible |
| 04 | `curtain` | Curtain opens/closes, no hidden focusable content |
| 05 | `morph` | Shape changes stay bounded, no frame jump or layout shift |
| 06 | `magnetic` | Fine-pointer only, clamped movement, no touch dependency |

For every transition:

- [ ] Hover activates on a fine pointer.
- [ ] Keyboard focus activates equivalent preview state.
- [ ] Focus is never stolen.
- [ ] Leaving/focus moving reverses or deactivates cleanly.
- [ ] Rapid pointer movement does not leave stuck transforms/timelines.
- [ ] Touch has an explicit first-tap reveal state.
- [ ] Reduced motion produces static/simple reveal.

### 6.3 Card semantics and external navigation

- [ ] No nested anchors/buttons.
- [ ] Card-surface click does not capture clicks inside iframe or explicit controls.
- [ ] Enter/Space parity works where the surface is presented as actionable.
- [ ] Visit site link is a separate explicit anchor.
- [ ] External links use safe target/rel attributes.
- [ ] Missing/invalid URL disables outbound navigation without breaking the card.

### 6.4 Scroll stack

- [ ] Card 1 reaches the approved sticky offset.
- [ ] Card 2 rises over card 1.
- [ ] Card 3 rises over card 2.
- [ ] Sequence continues in order through card 6.
- [ ] Z-index layering matches the order.
- [ ] Each card receives enough scroll runway to inspect its content.
- [ ] No ancestor overflow/transform breaks sticky positioning.
- [ ] No ScrollTrigger double-pins CSS-sticky cards.
- [ ] Scroll can move forward and backward naturally.
- [ ] The last card releases cleanly into Services.
- [ ] Touch scrolling is native and not trapped.
- [ ] No essential content is permanently covered.
- [ ] Reduced-motion mode preserves order and readability.

## 7. Iframe lifecycle tests

Use only test origins supplied and explicitly approved by the owner.

- [ ] All unverified origins remain disabled.
- [ ] Exact origin comparison is enforced (no substring/wildcard match).
- [ ] Valid allowed activation creates iframe only on first eligible activation.
- [ ] No iframe is loaded on initial page load.
- [ ] Skeleton appears while loading.
- [ ] Four-second timeout triggers screenshot/video fallback.
- [ ] `onload` is not treated as proof of successful render.
- [ ] At most one iframe is active across all cards.
- [ ] Keyboard-focused card takes priority over passive hover.
- [ ] When another card wins, previous iframe is removed/paused before next activation.
- [ ] Leaving hover/focus deactivates the frame.
- [ ] Blocked `X-Frame-Options`/CSP preview retains screenshot/video and direct link.
- [ ] No cross-origin DOM inspection occurs.
- [ ] Sandbox has no unapproved popups/top navigation/downloads/forms.
- [ ] `referrerpolicy="no-referrer"` is set.
- [ ] Same-origin `allow-scripts allow-same-origin` combination is never used.

## 8. Touch testing

On real iOS Safari and Android Chrome where available:

- [ ] First tap reveals/expands preview without requiring hover.
- [ ] Explicit Visit site action opens the external destination separately.
- [ ] No accidental navigation occurs when trying to scroll.
- [ ] Scroll stacking does not hijack touch movement.
- [ ] Lenis is disabled if it compromises native scroll/sticky behaviour.
- [ ] Buttons and links are comfortably tappable.
- [ ] Safe areas and dynamic viewport units behave correctly.
- [ ] No custom cursor appears or replaces native interaction.

## 9. Accessibility testing

- [ ] Keyboard-only full-page journey works.
- [ ] Skip link first focusable and visible.
- [ ] Menu focus trap, Escape and restoration work.
- [ ] All controls have accessible names.
- [ ] Heading hierarchy and landmarks are logical.
- [ ] Meaningful images have alt text; decorative artwork is hidden.
- [ ] Iframes have descriptive titles.
- [ ] Clipboard/preview status uses a polite live region without over-announcing.
- [ ] Footer clock is not announced every minute.
- [ ] Focus indicators are visible on every background.
- [ ] Every actual text/token pair passes the applicable WCAG contrast requirement.
- [ ] Non-text focus/boundary indicators have sufficient contrast.
- [ ] Touch targets are at least 44 × 44 CSS px where practical.
- [ ] Reduced-motion setting is tested across all animations.
- [ ] Marquee pause control is keyboard accessible.
- [ ] No flashing or rapid repeated movement.

Automated axe checks may supplement manual testing if axe or an equivalent tool is actually installed. An automated pass does not replace keyboard/screen-reader/manual visual review.

## 10. SEO and security tests

- [ ] Document title and meta description are approved.
- [ ] Canonical points to the production domain, not a placeholder/staging URL.
- [ ] Open Graph/Twitter image path resolves.
- [ ] Sitemap contains only approved canonical route(s).
- [ ] Robots policy is appropriate for production.
- [ ] Person JSON-LD is absent unless all facts are confirmed.
- [ ] No review/results structured data is fabricated.
- [ ] External URL validation rejects unsafe protocols.
- [ ] Iframe origins are exact and allowlisted.
- [ ] Outbound links use `noopener noreferrer`.
- [ ] No secrets, analytics, tracking or unapproved third-party scripts appear in the client bundle.
- [ ] HTTPS and deployed security headers are verified on the chosen host.

## 11. Performance tests

Run on a production build. Record the browser version, build, host, viewport, CPU/network throttling, Lighthouse version and each run's results.

Check:

- Image/video dimensions and aspect ratios prevent CLS.
- Images load lazily where appropriate.
- Videos pause when offscreen.
- Iframes are not eager-loaded and only one is active.
- No large project/third-party media delays hero content.
- No unnecessary font requests; only primary Satoshi Black is preloaded.
- GSAP timelines do not cause long tasks or continuous offscreen animation.
- No second RAF loop or duplicate Lenis controller.
- Layout shifts during font/media load are controlled.
- Core Web Vitals are measured where possible; lab metrics are not misrepresented as field data.

Record Lighthouse Performance, Accessibility, Best Practices and SEO separately. 90+ is aspirational, not guaranteed. Report actual third-party iframe limitations.

## 12. Automated test tooling policy

Do not assume Playwright, axe, Vitest, Jest or another test tool is installed. Inspect `package.json` and lockfile first.

- If an approved browser automation tool is installed, automate anchor navigation, skip/menu state, card data, iframe policy and responsive assertions.
- If Playwright is not installed, do not claim Playwright coverage. Propose it only if the owner approves the dependency and it materially improves repeatable testing.
- If an axe integration is installed, use it as a supplement; otherwise perform manual accessibility checks and document the absence of automated scanning.
- Run only commands that actually exist in package scripts.

## 13. Screenshot review checklist

For all 12 viewports, inspect:

- Startup intro and skip link visibility.
- Hero line breaks, centered composition, CTAs and circular visual.
- Marquee position and controls.
- Top bar/menu overlay.
- Work section title and all six card states.
- Sticky overlap order and card release.
- Services rows and Stack chips.
- About text/media fallback.
- Contact email and controls.
- Footer/timezone and back-to-top.
- Any horizontal overflow, clipping, layout shifts or overlap.

The 380 × 825 mobile hero and the six-card sequence are mandatory high-priority screenshot reviews.

## 14. Release acceptance and known limitations

Release requires all PRD launch gates to pass. External websites are not required to allow iframe embedding; the screenshot/video fallback and direct link must still work. A `load` event alone is not a passing render test. Any unavailable device/browser must be recorded as untested, not passed.

Use a release record with columns: test ID, date, build/commit, browser/device, viewport, steps, expected result, actual result, evidence path, status, defect reference.
