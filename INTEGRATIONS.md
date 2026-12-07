# WebsitesByRayyan — External Integrations Guide

**Document:** `INTEGRATIONS.md`  
**Version:** 1.0  
**Scope:** Actual MVP browser interactions and optional external project previews

---

## 1. Integration inventory

The MVP has no custom API, backend, CRM, newsletter, payment, analytics or tracking integration.

| Integration | Purpose | Data exchanged | Credentials | Status |
|---|---|---|---|---|
| Project website links (up to six) | Open sample websites | Normal browser navigation; destination receives normal request metadata | None | URLs are placeholders until supplied |
| Sandboxed project iframes | Best-effort live preview | Browser loads external page in iframe | None | Disabled until each origin/embedding permission is verified |
| Clipboard API | Copy public contact email | Public email written to clipboard after explicit action | None | Browser-native |
| `mailto:` | Open visitor's mail application | Public email address passed to OS/browser handler | None | Requires approved email |
| Social profile links | Open approved public profiles | Normal browser navigation | None | Placeholders until supplied |
| Self-hosted Satoshi | Brand typography | Local font files served from same origin | None | Asset/license must be supplied |
| Local images/videos | Project and About preview media | Same-origin static asset requests | None | Assets must be supplied |
| Analytics/tracking | Not in MVP | None | None | Explicitly absent |

---

## 2. Project website destinations

The project data source contains six editable URLs. Record 01 is Sagewood Dental, an existing sample/concept, not commissioned client work. Records 02–06 remain placeholders until their content is supplied and approved.

| ID | Project | URL | Ordinary outbound link | Iframe allowed |
|---|---|---|---|---|
| `sagewood-dental` | Sagewood Dental sample | `[PROJECT URL]` | Disabled until URL verified | No |
| `sample-02` | `[PROJECT TITLE]` | `[PROJECT URL]` | Disabled until URL verified | No |
| `sample-03` | `[PROJECT TITLE]` | `[PROJECT URL]` | Disabled until URL verified | No |
| `sample-04` | `[PROJECT TITLE]` | `[PROJECT URL]` | Disabled until URL verified | No |
| `sample-05` | `[PROJECT TITLE]` | `[PROJECT URL]` | Disabled until URL verified | No |
| `sample-06` | `[PROJECT TITLE]` | `[PROJECT URL]` | Disabled until URL verified | No |

### Outbound link policy

- Project website and social profile URLs must use HTTPS; HTTP is not accepted.
- Use exact valid URL parsing.
- Reject placeholders and unsafe schemes.
- Open in a new tab using `target="_blank"` and `rel="noopener noreferrer"`.
- A valid outbound link does not imply iframe permission.

---

## 3. Iframe origin allowlist

The allowlist must be an explicit, owner-reviewed list of exact origins, for example a future entry shaped like `https://approved.example` after the actual domain is supplied and verified. This example is illustrative only and is not an approved destination.

Initial allowlist: **empty**.

For each project, record:

- Actual HTTPS project URL.
- Exact parsed origin.
- Whether the site owner permits embedding or the site's published response headers permit it.
- Test date and browser used.
- Approved sandbox permissions.
- `allowsIframe: true` only after all checks pass.

Do not use wildcards or substring matching. `iframeOrigin` must match both the parsed project URL origin and a central allowlist entry.

### Known limitations

- `X-Frame-Options` may block embedding.
- CSP `frame-ancestors` may block embedding.
- These policies belong to the external site and cannot be bypassed from the portfolio.
- Browser `iframe.onload` does not prove successful rendering.
- Cross-origin iframe internals cannot be inspected.
- Some websites may render differently inside an iframe, reject cookies/storage, or require navigation that a restrictive sandbox disallows.

If embed permission is absent or the preview fails/times out, use the local screenshot/video fallback and retain the direct external link.

---

## 4. Iframe operation and fallback

- Lazy-create an iframe only on eligible preview activation.
- Keep at most one active iframe globally.
- Use a four-second bounded timeout.
- Display a skeleton during loading.
- On timeout or disallowed embed, remove/deactivate the iframe and show screenshot/video.
- A load event is a best-effort signal only; do not show a success claim.
- Deactivate the previous iframe when a new card wins activation.
- Use the minimum sandbox policy, `referrerpolicy="no-referrer"` and `loading="lazy"`.
- Do not grant popups, top navigation, downloads or forms without a separately approved need.
- Never combine `allow-scripts` and `allow-same-origin` in any iframe sandbox, including external previews. There are no exceptions; if a destination requires both permissions, keep its preview disabled and use the screenshot fallback.

---

## 5. Email and clipboard

- `[CONTACT_EMAIL]` is the single public contact value.
- `mailto:` opens the visitor's mail app; it does not send a message from the portfolio.
- Copy-email calls the Clipboard API only after a direct visitor action.
- On failure, keep the email text selectable and the mailto link usable.
- Do not read clipboard contents or transmit the email to a backend.

---

## 6. Social links

Use `[SOCIAL_URL]` placeholders until the owner provides exact destinations. Only valid HTTPS profile URLs are active. Missing values are omitted or shown as non-interactive placeholders in development; never link to a guessed profile.

---

## 7. Typography and media assets

- Obtain Satoshi from an authorized Fontshare source.
- Self-host font files and retain the supplied license/usage information.
- Do not add unnecessary third-party font requests.
- Prefer local project screenshots, About poster and video assets.
- Use explicit dimensions/aspect ratios and lazy loading.
- About video is optional, muted, playsinline, and only active in view; poster remains fallback.
- No audio or sound effect integration exists.

---

## 8. Analytics and tracking

Analytics and tracking are explicitly absent from the MVP. The portfolio itself does not set first-party cookies or implement analytics, tracking or persistent visitor-data storage. Do not add third-party cookies, pixels, analytics SDKs, session recording or marketing scripts to the portfolio.

Reconsideration is not approval. Any future proposal to add analytics, tracking or another capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation. Third-party destinations may receive ordinary browser request metadata; the portfolio cannot prevent those destinations from applying their own policies.

---

## 9. Per-integration test and removal summary

| Integration | Test | Failure behaviour | Removal |
|---|---|---|---|
| Project link | Validate URL and open destination | Disable invalid/placeholder link | Remove URL from project record |
| Iframe | Verify exact origin, headers and supported render in browser | Screenshot/video fallback | Set `allowsIframe: false`; remove origin from allowlist |
| Clipboard | Test success and denied/unsupported path | Visible email + mailto | Remove copy control; retain mailto |
| Mailto | Verify correct recipient string | Keep visible email | Remove action if address not approved |
| Social link | Validate approved HTTPS URL | Omit inactive placeholder | Remove social record |
| Font | Check local network request and license | Documented system fallback | Remove font-face/preload and asset |
| Local media | Verify path/dimensions/playback | Static placeholder/poster | Remove media reference from project data |

---

## 10. Future integration criteria

No additional integration should be introduced unless it materially satisfies an approved need that the current static implementation cannot. Any proposal to add a capability excluded from the current MVP requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation. A separately approved integration must also have a purpose, owner, data-flow statement, permission review, cost/maintenance assessment, failure path, test and removal procedure. Do not add payments, CRM, newsletter, analytics, form backend, CMS or external APIs to the current MVP.
