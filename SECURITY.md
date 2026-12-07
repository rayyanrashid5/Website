# WebsitesByRayyan — Security Decision and Checklist

**Document:** `SECURITY.md`  
**Version:** 1.0  
**Decision:** **NO USER AUTHENTICATION REQUIRED FOR MVP**

---

## 1. Authentication decision

> **NO USER AUTHENTICATION REQUIRED FOR MVP.**

The public portfolio has no login, roles, admin panel, user accounts, private user data or protected workflow. Adding authentication would create unnecessary attack surface and maintenance without serving an approved requirement.

Do not implement sessions, JWT, OAuth, roles, user management or admin routes.

---

## 2. Threat surface

The relevant MVP surfaces are:

- Public static content and local media.
- Outbound project/social links.
- Third-party iframe previews.
- Clipboard access for the public email address.
- Build dependencies and deployment headers.

There is no visitor-submission endpoint, payment path, database or authenticated surface.

---

## 3. External link safety

- Project website and social profile URLs must use HTTPS; HTTP is not accepted.
- Validate URLs with the standard URL parser.
- Reject placeholder strings, malformed URLs and unsafe protocols including `javascript:` and `data:`.
- External links opened in a new tab use `target="_blank"` and `rel="noopener noreferrer"`.
- Do not use untrusted user-controlled destinations; project URLs are owner-maintained static data.
- Keep outbound link permission separate from iframe permission.

---

## 4. Iframe security

### 4.1 Allowlist

- Maintain an explicit, reviewed list of external HTTPS origins.
- Start with an empty list.
- A project may enable an iframe only when `allowsIframe` is true, `iframeOrigin` matches the parsed project URL origin exactly, and the origin appears in the allowlist.
- Do not automatically allow all six project domains or wildcard subdomains.

### 4.2 Sandbox

Use the minimum sandbox permissions necessary for verified preview behaviour. Never combine `allow-scripts` and `allow-same-origin` in any iframe sandbox, including previews of external websites. There are no exceptions. Do not weaken this rule to make an external site function; keep that preview disabled and use the screenshot fallback.

Do not add the following without a documented, approved requirement:

- `allow-top-navigation` or `allow-top-navigation-by-user-activation`;
- `allow-popups` or `allow-popups-to-escape-sandbox`;
- `allow-forms`;
- `allow-downloads`.

Use `referrerpolicy="no-referrer"`, lazy iframe creation and a single active iframe policy. Remove/deactivate the previous frame before creating another.

### 4.3 Embedding limitations

The external site controls whether it may be embedded. `X-Frame-Options` and CSP `frame-ancestors` can block embedding. The portfolio cannot legitimately bypass these policies. `iframe.onload` does not prove the application rendered successfully; cross-origin DOM inspection is prohibited.

On a blocked or unresponsive preview, keep the local screenshot/video fallback and the valid direct link. Do not proxy the external website through the portfolio server.

### 4.4 CSP

Configure deployment Content Security Policy where supported by the selected host. At minimum:

- `default-src` should be restrictive and aligned with the static asset strategy.
- `script-src` should be limited to the app/build requirements; avoid unsafe inline allowances unless a documented Next.js deployment requirement is handled safely.
- `style-src` should match the self-hosted asset strategy.
- `img-src` and `media-src` should use self-hosted assets and only approved required sources.
- `frame-src` should contain only verified iframe origins; while the allowlist is empty, do not permit arbitrary origins.
- `frame-ancestors` should restrict who can embed the portfolio itself, normally to `'self'` or a stricter policy as supported by the host.
- `connect-src` should remain minimal; the MVP has no custom API.

`frame-src` governs frames the portfolio loads. `frame-ancestors` governs who may embed the portfolio. They are not interchangeable.

---

## 5. URL validation

- Project and social links: HTTPS only; HTTP is not accepted.
- Contact link: `mailto:` only, with the owner-approved address.
- Reject `javascript:`, `data:`, `file:`, malformed URLs and credentials in URL userinfo.
- Parse and normalize origins before allowlist comparison.
- Do not use substring checks such as `includes("example.com")`; compare exact origins.
- Placeholder URLs never become anchors or iframe sources.

---

## 6. Clipboard security and privacy

- Clipboard use is limited to copying the public contact email after explicit user activation.
- Use secure-context Clipboard API where supported.
- Handle denied/unsupported access with a visible selectable email fallback.
- Do not read the clipboard.
- Do not transmit clipboard data to a server.
- Announce copy success only after promise resolution.

---

## 7. Secrets, dependencies and privacy

- No private secrets are required for MVP.
- Never place private tokens, credentials or secret environment values in client code.
- Do not add analytics, tracking pixels, cookies or third-party marketing scripts.
- Keep dependencies limited to the approved stack and necessary direct requirements.
- Pin compatible stable package versions and commit the lockfile.
- Review package source, maintenance and security advisories when scaffold dependencies are selected.
- Do not install a third-party font service at runtime; self-host authorized Satoshi files.
- The current MVP is static and uses owner-authored typed source data and local assets. It includes no backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts.
- The portfolio does not submit visitor forms or retain visitor-submitted information. Temporary interface state may exist in memory only and is not persisted. External links and any future approved previews may expose ordinary browser request metadata to their destinations; this is not portfolio analytics, tracking or visitor-data storage.

---

## 8. Release security checklist

- [ ] Production is HTTPS-only.
- [ ] No login/authentication or admin surface exists.
- [ ] No secret is present in source or client bundle.
- [ ] External links use safe `target`/`rel` attributes.
- [ ] URL validation rejects placeholder and unsafe schemes.
- [ ] Iframe allowlist is explicit and starts empty.
- [ ] All unverified iframe previews remain disabled.
- [ ] No iframe on any origin uses the `allow-scripts` and `allow-same-origin` combination.
- [ ] Sandbox contains no unapproved popup/navigation/download/form permissions.
- [ ] CSP is reviewed for the selected static host.
- [ ] No attempt is made to bypass third-party anti-embedding policy.
- [ ] Clipboard is only used after a user action and has a fallback.
- [ ] No backend infrastructure, database, custom API, authentication, CMS, contact form, analytics, tracking, first-party cookies, persistent visitor-data storage or visitor accounts are present in the current MVP.
- [ ] Any future proposal for an excluded capability requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation.
- [ ] Dependencies and lockfile are reviewed.
- [ ] Production QA records any external-preview limitations.
