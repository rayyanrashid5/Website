# WebsitesByRayyan — Developer MCP Tool Decision

**Document:** `MCP.md`  
**Version:** 1.0  
**Decision:** **NO MCP SERVER IS REQUIRED TO RUN THE PORTFOLIO**

---

## 1. Scope distinction

MCP (Model Context Protocol) is a possible development-tooling integration. It is not a runtime feature of the public portfolio and must never be bundled into the deployed website.

The website's approved stack remains Next.js App Router, React, TypeScript, Tailwind CSS, GSAP, ScrollTrigger and Lenis. No MCP package or server is part of that stack.

---

## 2. Current decision

> **NO MCP SERVER IS REQUIRED TO RUN THE PORTFOLIO.**

No concrete development workflow has been established that requires an additional MCP server beyond the coding skills and local development/browser tools available to the contributor. Do not install, configure or connect an MCP server for this MVP.

This is a decision not to add tooling, not a claim that specific external MCP servers have been evaluated or verified.

---

## 3. Potential future use cases

Only reconsider an MCP server if an actual workflow gap appears, for example:

| Possible use case | Candidate capability | Decision now |
|---|---|---|
| Browser interaction and screenshot capture | Browser automation tool | Not selected; use the available local browser/testing workflow first |
| Framework/API reference lookup | Documentation search tool | Not selected; local skill and official documentation workflow first |
| Design asset access | Design platform connector | Not selected; no connected design workspace specified |
| Repository operation | Source-control connector | Not selected; use Git/local tooling already available |

No server names, package names, endpoint URLs or setup parameters are prescribed because no candidate has been selected or verified against its official documentation.

---

## 4. Selection criteria if reconsidered

Before selecting any MCP server:

1. Define the precise task it enables that current local tools cannot handle.
2. Verify the server's official documentation and maintained source.
3. Confirm exact package/server name, supported transport and installation procedure from official documentation.
4. Review permissions and data exchanged.
5. Prefer read-only, narrowly scoped permissions.
6. Confirm no credentials are committed to the repository.
7. Obtain owner approval before install/configuration.
8. Test connection, failure handling and removal procedure.
9. Document whether it is local developer tooling only; never bundle it into the site.

---

## 5. Credential and permission safety

- Never paste private credentials into repository files or browser bundles.
- Use the minimum filesystem/repository/network permissions.
- Avoid servers that can run arbitrary commands or read unrelated user data unless that permission is essential and explicitly approved.
- Do not connect a server to production data when local sample assets are sufficient.
- Remove unused server configuration and revoke credentials when no longer required.

---

## 6. Verification and troubleshooting

No MCP connection is configured in the MVP, so no connection test is required. If a future server is approved, its setup document must provide a verifiable health/connection check, exact expected response, diagnostic path, permission review and removal steps. Do not claim a server is connected until a real verification succeeds.
