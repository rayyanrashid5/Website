# WebsitesByRayyan — Development Setup

**Document:** `SETUP.md`  
**Version:** 1.0  
**Status:** Repository-specific facts verified 2 December 2026; command execution and deployment mode remain unverified

> The repository contains an application scaffold, manifest and lockfile. The facts below record declarations inspected in those files; they do not claim that scripts were executed, that a production build passed, or that deployment is configured.

---

## 1. Verified repository prerequisites

These current declarations were inspected. Recheck them if the manifest or lockfile changes:

| Item | Source of truth | Current status |
|---|---|---|
| Node.js version | `package.json` `engines` | `>=20.9.0` |
| Package manager | Lockfile | npm lockfile (`package-lock.json`, `lockfileVersion: 3`) |
| Package manager version | `packageManager` field or tooling file | Not specified; do not claim an npm version |
| Next.js / React | `package.json` | Next.js `16.4.6`; React and React DOM `19.3.1` |
| Tailwind CSS | `package.json` | `4.3.5` |
| GSAP / Lenis | `package.json` | GSAP `3.15.1`; Lenis `1.3.29` |
| Declared scripts | `package.json` `scripts` | `dev`, `build`, `start`, `lint`, `typecheck`; declarations inspected, not executed here |
| Tests | `package.json` `scripts` | No test script declared |
| Static export | `next.config.ts` | `output: "export"` is not configured |
| Hosting/deployment mode | Owner/hosting configuration | Not selected |

Do not upgrade or replace the approved stack as part of routine setup.

## 2. VS Code

Recommended editor: Visual Studio Code.

Use TypeScript/JavaScript language support and the repository's configured lint/format extensions if present. Copilot must read `AGENTS.md` and `.github/copilot-instructions.md` before modifying files. Do not add editor extensions as hard dependencies of the website.

## 3. Install procedure

Use npm with the existing `package-lock.json`; do not create a second lockfile. The exact npm version is not specified in `package.json`.

For a clean, lockfile-respecting install, use `npm ci` with a Node.js version satisfying the repository engine (`>=20.9.0`) and an npm version compatible with lockfile version 3. The exact npm version is not pinned.

No install command was executed during the documentation reconciliation.

Never run multiple package managers against the same repository or commit multiple lockfiles.

## 4. Environment variables

No private environment variables or service secrets are required for the approved MVP. `.env.example` contains `NEXT_PUBLIC_SITE_URL=https://example.com`; this is a placeholder, not a production domain. Use only an owner-approved canonical URL for production. The site otherwise uses public static configuration values in typed source files.

No private API keys, database credentials or service secrets are expected.

## 5. Font assets

1. Obtain Satoshi from an authorized Fontshare source.
2. Retain the supplied license/usage file and observe its terms.
3. The current `styles/fonts.css` references `/fonts/Satoshi-Variable.woff2` and `/fonts/Satoshi-Black.woff2`, which map to `public/fonts/`. Both font files are currently absent. `ARCHITECTURE.md` describes `public/fonts/satoshi/` as a target layout; do not claim either path contains font assets until they are supplied and the implementation path is reconciled.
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

The declared development script is:

```bash
npm run dev
```

Expected behaviour: open the local URL reported by the development server; do not assume a port if the default is already occupied. Use the server's reported port.

## 8. Production build and preview

The declared build and start scripts are:

```bash
npm run build
npm run start
```

These script declarations were inspected but not executed. The repository does not enable static export, and the hosting/deployment mode remains unselected.

If the project uses static export, confirm the generated output directory and test it using a static server or the selected host's preview mechanism. Do not assume an SSR start command is meaningful for a static export.

## 9. Lint, typecheck and tests

The following scripts are declared in `package.json`; they were not run during documentation reconciliation:

| Check | Verified command |
|---|---|
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Unit/component tests | Not configured; no test script is declared |
| End-to-end tests | Not configured; no test script is declared |
| Production build | `npm run build` |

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
