# WebsitesByRayyan — Development Setup

**Document:** `SETUP.md`  
**Version:** 1.0  
**Status:** Scaffold-dependent; finalize only after inspecting the real repository

> The actual scaffold, `package.json`, lockfile, scripts and Node requirements were not included with the supplied workflow document. To avoid inventing versions or commands, this file defines the exact inspection procedure and placeholders that must be replaced once the scaffold exists. Do not treat the command placeholders as executable commands.

---

## 1. Prerequisites to verify

Before installing anything, inspect the real repository and record:

| Item | Source of truth | Current status |
|---|---|---|
| Node.js version | `package.json` `engines`, `.nvmrc` or `.node-version` if present | `[VERIFY FROM REPOSITORY]` |
| Package manager | Lockfile (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock` or equivalent) | `[VERIFY FROM REPOSITORY]` |
| Package manager version | `packageManager` field or repository tooling file | `[VERIFY FROM REPOSITORY]` |
| Next.js/React/Tailwind versions | `package.json` plus lockfile | `[VERIFY FROM REPOSITORY]` |
| GSAP/ScrollTrigger/Lenis versions | `package.json` plus lockfile | `[VERIFY FROM REPOSITORY]` |
| Development script | `package.json` scripts | `[VERIFY FROM REPOSITORY]` |
| Build/start scripts | `package.json` scripts | `[VERIFY FROM REPOSITORY]` |
| Lint/typecheck/test scripts | `package.json` scripts | `[VERIFY FROM REPOSITORY]` |

Do not upgrade or replace the approved stack as part of routine setup.

## 2. VS Code

Recommended editor: Visual Studio Code.

Use TypeScript/JavaScript language support and the repository's configured lint/format extensions if present. Copilot must read `AGENTS.md` and `.github/copilot-instructions.md` before modifying files. Do not add editor extensions as hard dependencies of the website.

## 3. Install procedure (select only the repository's actual package manager)

Use the manager indicated by the committed lockfile; do not create a second lockfile.

- If `package-lock.json` exists and npm is the declared manager, use the lockfile-respecting clean install command appropriate to the repository's npm version.
- If `pnpm-lock.yaml` exists and pnpm is declared, use the frozen-lockfile installation mode supported by the declared pnpm version.
- If `yarn.lock` exists, inspect the Yarn version and use the matching immutable/frozen installation mode.
- If another manager is present, follow its documented lockfile-preserving installation method.

**Verified install command:** `[FILL ONLY AFTER LOCKFILE AND PACKAGE MANAGER INSPECTION]`

Never run multiple package managers against the same repository or commit multiple lockfiles.

## 4. Environment variables

No environment variables are required for the approved MVP by default. The site uses public static configuration values in typed source files. Do not create an `.env` file unless an actual, approved build/deployment requirement justifies one.

No private API keys or service secrets are expected. The MVP does not collect or retain visitor information.

## 5. Font assets

1. Obtain Satoshi from an authorized Fontshare source.
2. Retain the supplied license/usage file and observe its terms.
3. Place the exact authorized font files in `public/fonts/satoshi/` (target location; verify actual scaffold convention).
4. Map Black, Medium and Regular to their documented weights.
5. Use `font-display: swap`.
6. Preload only the Black weight actually used above the fold.
7. If font files are not available, retain the documented system sans-serif fallback. Do not silently select a different display font.

Do not rename font files or fabricate license notices without checking the original download.

## 6. Brand and media asset placement

Expected asset responsibilities (verify actual scaffold folders):

- Approved logo/monogram: `public/images/brand/`.
- Six project screenshots: `public/images/projects/<project-id>/`.
- Optional project videos/posters: `public/video/projects/<project-id>/` and matching poster image directory.
- About poster: `public/images/` or `public/images/about/`.
- Optional About muted video: `public/video/about/`.
- Shared fallback: `public/images/placeholders/`.

Every referenced file must exist at build/release time. Specify intrinsic dimensions/aspect ratio to prevent layout shift. Use a static fallback if any media is missing.

## 7. Local development

The command must be taken from the actual `package.json` scripts. Do not assume a script name.

**Verified development command:** `[FILL FROM package.json]`

Expected behaviour: open the local URL reported by the development server; do not assume a port if the default is already occupied. Use the server's reported port.

## 8. Production build and preview

**Verified build command:** `[FILL FROM package.json]`  
**Verified production start/preview command:** `[FILL FROM package.json AND DEPLOYMENT MODE]`

If the project uses static export, confirm the generated output directory and test it using a static server or the selected host's preview mechanism. Do not assume an SSR start command is meaningful for a static export.

## 9. Lint, typecheck and tests

Fill these only after inspecting `package.json`:

| Check | Verified command |
|---|---|
| Lint | `[FILL FROM package.json OR MARK NOT CONFIGURED]` |
| Typecheck | `[FILL FROM package.json OR MARK NOT CONFIGURED]` |
| Unit/component tests | `[FILL FROM package.json OR MARK NOT CONFIGURED]` |
| End-to-end tests | `[FILL FROM package.json OR MARK NOT CONFIGURED]` |
| Production build | `[FILL FROM package.json]` |

Do not claim a check exists or passed until the exact command is present and executed. If a category is not configured, record it as not configured rather than inventing a script.

## 10. Verification checklist

- [ ] First Tab focuses the skip link.
- [ ] Skip Intro immediately bypasses the intro.
- [ ] Reduced-motion preference bypasses/simplifies intro and motion.
- [ ] Index menu traps focus only while open, closes with Escape and restores focus.
- [ ] Menu links navigate to the five approved section anchors.
- [ ] Marquee can be paused and is static under reduced motion.
- [ ] Exactly six project records render from one array.
- [ ] Card 2 layers over card 1, and the sequence continues through card 6.
- [ ] The stack remains native-scroll and no card is double-pinned.
- [ ] Each of six preview transitions is tested.
- [ ] There is never more than one active iframe.
- [ ] Iframes remain disabled for unverified URLs/origins.
- [ ] Iframe timeout/blocked embed uses screenshot/video fallback.
- [ ] Touch first-tap preview behaviour works; Visit site remains separate.
- [ ] Copy-email succeeds or gives a visible fallback; mailto uses the approved email.
- [ ] Footer time uses approved `[CITY]` / `[IANA_TIME_ZONE]`.
- [ ] Viewport screenshots cover the matrix in `TESTING.md`.

## 11. Common setup/implementation issues

| Symptom | Likely cause | First check |
|---|---|---|
| Hydration mismatch | Browser-only state/API accessed during server render | Move access into a client effect; render deterministic initial markup |
| GSAP animation duplicates | Missing `gsap.context()` cleanup / Strict Mode behaviour | Check mount/unmount cleanup and timeline ownership |
| ScrollTrigger positions wrong | Fonts/media changed layout after measurement | Refresh after actual layout stabilizes; avoid refresh loops |
| Sticky cards do not stick | Ancestor overflow/transform/containment or wrong geometry | Inspect ancestor computed styles and stage structure |
| Lenis and sticky conflict | Competing scroll handling or touch setting | Disable Lenis in context and retest native scroll |
| Iframe blank/blocked | `X-Frame-Options`/CSP or external site behaviour | Keep fallback; do not attempt bypass |
| Iframe appears loaded but blank | `onload` is not proof of rendered app | Treat as best-effort and keep screenshot/direct link |
| Font flashes or layout shifts | Wrong font path/weight/preload | Inspect network request, font-face and preload choice |
| Missing project image | Wrong local path or file not added | Verify exact path/case and use fallback |
| Port already in use | Another local process | Use the development server's reported alternate port |

## 12. Finalization checklist for this document

After the real scaffold exists:

- [ ] Replace all scaffold-dependent placeholders with observed values.
- [ ] Confirm Node and package-manager versions from repository metadata.
- [ ] Confirm the single committed lockfile.
- [ ] Copy commands from existing `package.json` scripts and execute them.
- [ ] Confirm actual directories/asset paths.
- [ ] Test static export/deployment mode.
- [ ] Remove this status warning only after all facts are verified.
