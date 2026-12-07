# WebsitesByRayyan — Data and Backend Decision

**Document:** `DATA_BACKEND_DECISION.md`  
**Version:** 1.0  
**Decision:** **NO DATABASE / NO BACKEND REQUIRED FOR MVP**

---

## 1. Decision summary

WebsitesByRayyan is a static, single-page portfolio with six sample project records, five service rows, a technology stack, site metadata and direct contact links. The owner edits content in source files and deploys a static build.

The MVP does not receive, store, process or expose private user data. It has no login, administration interface, contact submission, user-generated content or dynamic business workflow.

Therefore:

> **NO DATABASE / NO BACKEND REQUIRED FOR MVP.**

Use typed TypeScript data modules and static local assets. Do not install an ORM, create migrations, provision a database or create an API layer.

The current MVP also excludes analytics, tracking, first-party cookies, persistent visitor-data storage and visitor accounts. Temporary interface state may exist in memory only and is not persisted. External links and any future approved previews may expose ordinary browser request metadata to their destinations; this is not portfolio analytics, tracking or visitor-data storage.

---

## 2. Data inventory and storage decision

| Data | Examples | MVP storage | Public/private |
|---|---|---|---|
| Projects | Six titles, types, tags, descriptions, URLs, transitions, iframe flags | One typed array in `data/projects.ts` | Public |
| Project screenshots | Six preview images | Local `public/images/projects/` assets | Public |
| Project videos | Optional preview videos/posters | Local `public/video/` and `public/images/` assets | Public |
| Services | Five numbered service rows | Typed array in `data/services.ts` | Public |
| Tool stack | Verified technology/tool chips | Typed data in `data/stack.ts` | Public |
| Navigation | Five anchor links | Typed/static config in `data/navigation.ts` | Public |
| Social links | Approved profile URLs | Typed config in `data/social-links.ts` | Public |
| Contact email | Owner-approved email | `siteConfig` source value | Public by design |
| Owner city/timezone | `[CITY]`, `[IANA_TIME_ZONE]` | `siteConfig` source value | Public display configuration |
| SEO content | Title, description, canonical origin, share image | `siteConfig`/Next metadata | Public |
| Logo and fonts | Approved brand files, licensed Satoshi assets | Local `public/` assets | Public |
| Runtime preview state | Which card is hovered/focused, active iframe, timeout | Client component state only | Ephemeral; not persisted |
| Clipboard status | Copied/failure feedback | Client component state only | Ephemeral; not persisted |

No visitor data is stored.

---

## 3. Project data contract

The exact project model is defined in `ARCHITECTURE.md` and implemented once in `data/projects.ts`.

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

### Validation rules

- Six initial records; stable unique `id` values.
- All required text fields present before production.
- `transition` must be one of the six exact values.
- `previewImage`/`previewVideo` must be local public paths in approved directories; reject traversal and unapproved external paths.
- Placeholder URLs are not valid destinations and must disable direct navigation.
- Real project URLs use HTTPS by default and parse with the standard URL parser.
- Reject `javascript:`, `data:`, `file:`, malformed and credential-bearing URLs.
- `allowsIframe` remains false until the project URL, exact origin and embedding permission have been verified.
- When enabled, the parsed project URL origin must match `iframeOrigin` exactly and `iframeOrigin` must be a member of the reviewed global origin allowlist.
- The global origin allowlist starts empty.
- No automatic origin approval based only on project URL ownership or reachability.

---

## 4. Recommended static source layout

- `data/projects.ts`: the only project array.
- `data/services.ts`: five service records.
- `data/stack.ts`: verified stack/tool entries.
- `data/navigation.ts`: approved section links.
- `data/social-links.ts`: optional approved social destinations.
- `data/site-config.ts`: contact email, production origin, city, timezone, owner-approved display content and SEO values.
- `public/images/`: brand, project screenshots and placeholders.
- `public/video/`: optional preview/About media.

The six cards must not duplicate content in component files. The MVP remains exactly six records. Adding a seventh project is outside the current scope and requires explicit owner approval, a documented scope change, updated product and technical requirements, and appropriate privacy and security review before design or implementation. Any approved data change also requires matching local media, content review and applicable QA.

---

## 5. Environment variables and secrets

No environment variables are required for the approved MVP by default. All required values are public display data, not secrets.

- Never place private credentials in client-side code.
- Do not create `.env` requirements without a concrete, approved server-only need.
- If hosting later requires a build-time public origin, prefer the central configuration source or a clearly documented public build variable; do not call it a secret.
- No API keys, database credentials or service tokens are expected.

---

## 6. Backend capability assessment

| Capability | Needed now? | Reason |
|---|---|---|
| Database | No | All content is static and owner-edited in source |
| ORM/migrations | No | No persistent records or relational workflows |
| CMS | No | Six records and a handful of static content sections are manageable in TypeScript |
| API routes | No | No custom server data is required |
| Server actions | No | No server mutation or form submission exists |
| Authentication | No | No private admin or user account area |
| Contact backend | No | Copy-email and `mailto:` are the approved contact paths |
| Analytics | No | Explicitly out of scope unless separately approved |
| File upload | No | Assets are committed as local project files |

---

## 7. Future triggers for reconsideration

A database, CMS or backend may be considered only if a real need emerges, such as:

- The owner needs to edit projects/services from a protected interface without code deployments.
- A contact form must store/process submissions.
- A protected admin workflow is approved.
- Multiple contributors need structured content editing and review.
- A future feature requires persistent user-specific data.

Reconsideration is not approval. Any proposal to add a capability excluded from the current MVP requires all of the following before design or implementation:

1. Explicit owner approval.
2. A documented scope change.
3. Updated product and technical requirements.
4. Appropriate privacy and security review.

These gates apply to every future trigger above; identifying a need does not authorize automatic infrastructure addition.

---

## 8. Content-safety and release rules

- Never present placeholders as real data.
- Never fabricate client identity, reviews, outcomes, statistics or credentials.
- Validate all outbound URLs and iframe origins.
- Keep all unverified iframe flags false.
- Confirm local asset paths exist before production.
- Keep contact email and timezone values owner-approved.
- Remove unresolved placeholders from public output.

---

## 9. Decision record

**Accepted MVP architecture:** static typed content + local assets + browser-native interactions.  
**Rejected for MVP:** database, ORM, CMS, API, backend, contact backend, analytics, authentication.  
**Revisit condition:** an identified need that cannot be satisfied reliably by static content and browser-native behaviour may justify a proposal, but not implementation. The proposal must pass all four gates listed above.
