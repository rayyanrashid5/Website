# WebsitesByRayyan — API Specification and No-API Decision

**Document:** `API.md`  
**Version:** 1.0  
**Decision:** **NO CUSTOM API REQUIRED FOR MVP**

---

## 1. Decision

> **NO CUSTOM API REQUIRED FOR MVP.**

The portfolio is a static Next.js single-page site. Project content is compiled from typed local data; contact actions use browser-native clipboard and `mailto:` behaviour; external previews are direct links or best-effort sandboxed iframes.

Do not create API routes, server actions, API keys, auth, webhooks or backend services for the current scope.

---

## 2. Browser-native interfaces

These are browser capabilities, not custom backend APIs.

### 2.1 Clipboard write

Purpose: copy the approved public contact email.

- Use the browser Clipboard API where available in a secure context and where permission/runtime policy permits it.
- Provide a fallback that lets the visitor select/copy the visible email address if programmatic copy fails.
- Report `Copied` only after the copy promise resolves successfully.
- On rejection/unavailability, show a concise failure message and preserve the visible email plus `mailto:` action.
- Announce status politely to assistive technology.
- Do not transmit the address or visitor data to a server.

### 2.2 `mailto:`

Purpose: open the visitor's configured mail application.

- Use only the owner-approved `[CONTACT_EMAIL]`.
- Do not claim that the message has been sent or delivered.
- Do not add a mail server, tracking parameter or unapproved prefilled personal data.
- If the email placeholder is unresolved, do not render a broken action.

### 2.3 External project and social links

- Project and social URLs use HTTPS only by default.
- Parse URLs using the standard URL parser; reject malformed or unexpected protocols.
- Open new tabs with `target="_blank"` and `rel="noopener noreferrer"`.
- Placeholder URLs are invalid and must not render as working destinations.
- Outbound-link permission is separate from iframe permission. A site may be linked even when it cannot be embedded.

### 2.4 Iframe navigation

- Iframes are best-effort external previews, not an API.
- A preview may be created only when `allowsIframe` is true and the exact origin is explicitly allowlisted.
- The `iframeOrigin` must equal the parsed URL origin and an owner-reviewed origin allowlist entry.
- Use HTTPS only, a restrictive sandbox, `referrerPolicy="no-referrer"` and lazy creation.
- Only one active iframe globally.
- Four-second bounded fallback; preserve screenshot/video preview and direct link.
- `onload` is not proof of successful rendering.
- Do not inspect the cross-origin DOM.
- Do not attempt to bypass `X-Frame-Options` or CSP `frame-ancestors`.

---

## 3. URL validation contract

A candidate project URL is acceptable only when all checks pass:

1. It is a non-placeholder string.
2. Standard URL parsing succeeds.
3. Protocol is `https:`.
4. Credentials/userinfo are absent.
5. Hostname is present and normalized.
6. It does not contain a malformed path or control character.
7. Its destination has been reviewed as the intended sample website.

Iframe enablement additionally requires:

1. `allowsIframe === true`.
2. `iframeOrigin` is present and itself a valid HTTPS origin with no path/query/fragment.
3. Parsed `new URL(url).origin === iframeOrigin`.
4. `iframeOrigin` appears in the central approved iframe-origin allowlist.
5. Embedding permission has been independently verified for the external site.

Reject `javascript:`, `data:`, `file:`, `blob:` and any unapproved scheme for project navigation. `mailto:` is reserved for the contact email action only.

---

## 4. Error and fallback behaviour

| Browser operation | Failure | Required response |
|---|---|---|
| Clipboard API | Permission denied, unsupported or rejected | Show copy failure; retain selectable email and mailto |
| `mailto:` | No mail handler configured | Browser/platform handles it; keep email visible; do not claim delivery |
| Project URL | Missing/placeholder/invalid | Omit/disable Visit site; no navigation |
| External navigation | Destination unavailable | Browser displays destination failure; portfolio remains unaffected |
| Iframe creation | Not allowlisted or invalid URL | Do not create frame; show static fallback |
| Iframe loading | No load signal within 4 seconds | Remove/deactivate iframe; show screenshot/video and direct link |
| Iframe load event | Event fires but content may be blocked/unrendered | Treat only as best-effort; keep fallback/direct link available |

---

## 5. Future interfaces (not MVP)

No contact form, CMS, API, or other excluded backend interface is approved for the MVP. Any future proposal requires explicit owner approval, a documented scope change, updated product and technical requirements, and privacy/security review. Only after those gates may a separate specification define routes, payloads, retention, validation, abuse controls, failure states, and operational ownership.

---

## 6. Security constraints

- No secrets in browser code.
- No invented endpoints or credentials.
- No arbitrary `postMessage` protocol between parent and external iframe.
- No cross-origin DOM inspection.
- Do not relax iframe sandbox permissions for convenience.
- Outbound links use safe target/rel attributes.
- The deployment CSP `frame-src` allowlist is empty until verified iframe origins are approved.
- No custom API or backend is added as part of MVP implementation.
