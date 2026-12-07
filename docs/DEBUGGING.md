# WebsitesByRayyan — Debugging and Troubleshooting Guide

**Document:** `DEBUGGING.md`  
**Version:** 1.0  
**Scope:** Next.js hydration, GSAP/ScrollTrigger, Lenis, sticky stack, iframe, media, responsive and browser-native behaviour

---

## 1. Required debugging workflow

For every defect:

1. **Reproduce:** record exact route, viewport, browser/version, input method, motion preference and steps.
2. **Capture evidence:** console output, network request, DOM/computed styles and screenshot/video where relevant.
3. **Isolate:** determine whether the cause is layout, state, animation, media, browser policy or data.
4. **Identify root cause:** do not jump directly to a visual workaround.
5. **Smallest safe fix:** change the narrowest component/configuration that owns the problem.
6. **Regression test:** test the original case and adjacent cases, especially mobile and reduced motion.
7. **Document:** record cause, file changed, fix and regression test.

Do not hide errors with broad `try/catch`, arbitrary timeouts, random offsets or blanket animation disabling. Do not add dependencies before understanding the root cause.

---

## 2. Symptom/diagnosis guide

| Symptom | Likely cause | Diagnosis | Safe correction |
|---|---|---|---|
| Hydration mismatch | Browser API or time-dependent value used during server render | Compare server HTML with first client render; inspect date/time, `window`, matchMedia and random values | Keep initial output deterministic; read browser state inside client effect; render timezone clock after mount with a stable placeholder |
| `window`/`document` undefined | Browser API accessed in Server Component/module evaluation | Trace import and render boundary | Move browser-only logic into Client Component and post-mount effect |
| Startup screen hides page | Intro is implemented as blocking route/loading gate | Disable JS/motion and inspect page DOM; test skip-link focus | Keep content rendered underneath; intro is visual only; ensure skip is first focusable and above overlay |
| Skip link not visible | Stacking context/z-index or focus styles hidden under intro | Tab on first load; inspect computed z-index/position and focus outline | Move skip link to a top-level layer with correct z-index; avoid transformed ancestor that traps stacking context |
| Intro traps focus | Dialog/focus trap logic incorrectly applied to startup | Tab/Shift+Tab through opening sequence | Remove focus trap from intro; only index menu uses a focus trap |
| Intro focus jumps | Completion handler calls focus or remounts focused element | Record activeElement before/after completion | Do not move focus on completion; keep skip and main content stable |
| GSAP animation runs twice | React Strict Mode mount/cleanup not handled | Reproduce in dev; inspect duplicate tweens/ScrollTriggers | Scope with `gsap.context()`; revert/kill on cleanup; avoid global timelines per render |
| GSAP does not run in production | Client boundary or plugin registration wrong | Inspect build output and browser console | Register plugin in client-only path; ensure component is mounted and refs are valid |
| ScrollTrigger positions wrong after load | Font/image/video dimensions change layout after measurement | Compare geometry before/after media/font load | Supply dimensions/aspect ratio; refresh after true layout stabilization; avoid repeated refresh loops |
| ScrollTrigger refresh loop | Refresh tied to layout-changing state/refresh callback | Inspect call stack and repeated refresh events | Remove recursive refresh; use one debounced, owned refresh after material layout change |
| Sticky stack does not stick | Ancestor `overflow`, `transform`, containment or wrong stage geometry | Walk ancestor chain in DevTools; inspect computed overflow/transform/contain; inspect scroll container | Remove conflicting ancestor rule or move sticky element; retain one native scroll container |
| Cards overlap in wrong order | z-index/order or stacking context incorrect | Inspect computed z-index and transform-created stacking contexts | Set deterministic z-index by project index and avoid unnecessary transformed ancestors |
| Card content clipped | Fixed height, overflow hidden or sticky region too short | Inspect bounding boxes and scrollable overflow | Replace rigid heights with content-driven sizing; adjust card layout/runway; preserve natural flow when needed |
| Card sequence double-pins/jumps | CSS sticky and ScrollTrigger pin both applied | Inspect ScrollTrigger instances and sticky styles | Use CSS sticky only for the project stack; remove ScrollTrigger pin; do not combine mechanisms |
| Card sequence hijacks scroll | Wheel/touch handlers or custom scroll container | Disable Lenis/listeners and retest | Restore native vertical scroll; remove wheel interception/scroll snapping that blocks movement |
| Lenis/GSAP jitter | Multiple RAF loops or wrong ticker integration | Count active RAF/ticker callbacks and Lenis instances | Use one Lenis instance integrated through one GSAP ticker; remove duplicate RAF loop |
| Lenis breaks touch/sticky | Smooth-scroll enhancement conflicts with native browser behaviour | Test with Lenis disabled on the same device | Disable Lenis for coarse pointer/touch/reduced motion; native scroll is fallback and authority |
| Anchor lands under header | Missing scroll offset or sticky header geometry | Navigate via menu and inspect target position | Set `scroll-margin-top` based on measured header offset; do not invent large global offsets |
| Browser back/forward odd | Custom scroll handler or Lenis fights native history/restoration | Test anchor then Back/Forward with Lenis off | Let browser history remain authoritative; avoid manually rewriting hashes or scroll state |
| Iframe blocked | External `X-Frame-Options` or CSP `frame-ancestors` | Check browser console/network response headers | Keep local screenshot/video fallback; do not bypass policy or proxy the site |
| Iframe blank despite onload | Load event fired but app did not render/useful content unavailable | Observe visible frame; do not inspect cross-origin DOM | Treat as best-effort, retain fallback/direct link and allow user to open site directly |
| Iframe timeout not firing | Timer lifecycle not scoped to active preview | Switch cards quickly and inspect pending timers | Tie timeout to iframe activation ID; clear on load/deactivation/unmount; ignore stale timer callbacks |
| More than one iframe active | Preview manager not globally shared or deactivation race | Inspect DOM for iframe count and manager state | Enforce one global active ID; deactivate/remove old before create new; test rapid focus/hover movement |
| Keyboard focus loses preview | Hover handler overrides focused card | Focus one card while pointer remains on another | Keyboard focus wins over passive hover; on blur recalculate eligible pointer activation |
| Visit site click triggers card surface | Event bubbling or nested interactive structure | Inspect DOM nesting and event propagation | Keep Visit site as sibling control; stop propagation at explicit control if required; do not nest anchors/buttons |
| Custom cursor appears on touch | Pointer capability query too broad | Inspect pointer/hover media queries on device | Gate on fine pointer/hover capability; hide on coarse pointer and reduced motion |
| Mobile hero has excessive blank space | Desktop composition scaled without mobile reflow; fixed positioning | Inspect 380 × 825 screenshot and element bounding boxes | Compose mobile grouping/spacing deliberately; integrate key visual with title/CTA; remove arbitrary fixed spacer |
| Mobile hero clips headline | Fixed height or overly aggressive font size | Test 320/360/380 widths and dynamic viewport | Use fluid typography and content-driven min-height; intentional line breaks; preserve readability |
| Horizontal overflow | Oversized text, absolute decorative artwork, marquee track or fixed width | Use document scroll width; inspect overflow elements | Clamp decorative layers to viewport; size type fluidly; clip only local decorative wrapper, not page content |
| Dynamic viewport jump | `100vh` affected by mobile browser bars | Compare `vh`, `svh`, `dvh` and safe area on real device | Use `100svh` where stable minimum viewport is intended; allow content growth; test browser chrome transitions |
| Font flashes or wrong weight | Missing/incorrect Satoshi file/weight mapping | Inspect network, computed font and font-face declarations | Verify authorized local file path/weight; keep `font-display: swap`; don't invent/substitute font |
| Image layout shift | No intrinsic dimensions/aspect ratio | Record CLS and inspect image before load | Provide width/height or aspect ratio and fixed media frame geometry |
| Video continues offscreen | Observer cleanup or pause state missing | Scroll video out of view and inspect playback state | Pause on exit; disconnect observer on unmount; keep poster fallback |
| Reduced motion still animates | Preference checked too late or only in some components | Emulate reduced motion and inspect each timeline | Gate creation and update on preference; use static states for intro, marquee, stack, transitions, parallax and cursor |
| Clipboard fails silently | insecure context/permission denial or rejected promise | Inspect promise rejection and test deployed HTTPS | Catch specific rejection; show accessible failure; retain selectable email and mailto |
| Mailto wrong/missing | Placeholder or wrong site config source | Inspect rendered `href` | Use one approved email config; do not expose placeholder; test generated URI |
| Clock shows visitor timezone | Formatter lacks configured IANA zone | Compare devices in different time zones | Pass `[IANA_TIME_ZONE]` explicitly to `Intl.DateTimeFormat`; update once a minute |
| SEO canonical points to preview URL | Duplicated domain literals or placeholder base | Inspect page source/metadata and sitemap | Use one central site origin config; fail release until production domain is approved |
| Person JSON-LD contains invented facts | Unconfirmed fields filled to satisfy schema | Inspect rendered structured data | Omit Person schema until owner confirms facts; remove unsupported sameAs/credentials |

---

## 3. Next.js server/client and hydration checks

- Keep `app/page.tsx` a Server Component unless a concrete browser interaction requires otherwise.
- Browser APIs (`window`, `document`, `navigator`, `matchMedia`, Clipboard, IntersectionObserver) are client-only.
- Avoid reading time/locale values during server render when they may differ on client.
- Keep initial client markup deterministic.
- Pass serializable data across Server/Client boundaries.
- Do not make the whole page a Client Component to solve one interactive control.
- Inspect the first hydration warning before changing rendering strategy.

---

## 4. GSAP and ScrollTrigger checks

- Register plugins in client-only code.
- Scope timelines to a component root.
- Use `gsap.context()` or an equivalent owner-managed context.
- Revert all animations and kill owned ScrollTriggers on unmount.
- Ensure event listeners and observers are removed.
- Test React Strict Mode mount/unmount.
- Trigger refresh only after material layout changes, not every render.
- Do not use ScrollTrigger pin on cards managed by CSS sticky.
- Avoid animating width/height/top/left on scroll when transform/opacity can achieve the effect.

---

## 5. Lenis/scroll checks

- Only one scroll controller is allowed.
- If Lenis is enabled, use one GSAP ticker integration and no second RAF.
- Verify anchor navigation, browser history, scroll restoration and sticky behaviour with Lenis on and off.
- Default to native scroll on touch/coarse pointer and reduced motion.
- If any regression appears, disable Lenis for that context rather than adding another scroll workaround.

---

## 6. Iframe diagnosis boundaries

Allowed diagnosis:

- Inspect parent-page console messages and network response status/headers.
- Verify the exact configured source URL and origin allowlist.
- Verify the external site's documented/published frame policy.
- Observe parent iframe load event timing only as a limited signal.

Not allowed:

- Read the cross-origin frame DOM.
- Attempt to bypass `X-Frame-Options` or `frame-ancestors`.
- Proxy the external page to evade policy.
- Add broad sandbox permissions as a workaround.

When uncertain, keep the screenshot/video fallback and direct link.

---

## 7. Debug log template

For each resolved issue, record:

| Field | Value |
|---|---|
| Issue ID | `[ISSUE_ID]` |
| Date/build | `[DATE_AND_BUILD]` |
| Browser/device/viewport | `[ENVIRONMENT]` |
| Reproduction steps | `[REPRO_STEPS]` |
| Expected vs actual | `[EXPECTED_AND_ACTUAL]` |
| Root cause | `[VERIFIED_ROOT_CAUSE]` |
| Files changed | `[FILES_CHANGED]` |
| Fix | `[MINIMAL_FIX]` |
| Regression test | `[TEST_EXECUTED]` |
| Evidence | `[SCREENSHOT/LOG_PATH]` |
| Result | `[PASS/FAIL/UNTESTED]` |

Do not fill the root cause or pass state with speculation. If it is not established, write `Unknown — further isolation required`.
