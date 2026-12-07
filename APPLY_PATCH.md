# Apply the WebsitesByRayyan lint fixes

Copy the folders/files in this patch into the root of your existing project and choose **Replace** when prompted.

This patch deliberately does not include `package-lock.json`, so your locally generated lockfile from `npm install` is preserved. `package.json` pins the root PostCSS development dependency to `8.5.34`, matching the fixed version you installed. After copying, run `npm.cmd install` once to keep the lockfile synchronized.

Then run:
```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

Files changed:
- `components/contact-section.tsx`
- `components/portrait-media.tsx`
- `components/project-card.tsx`
- `components/smooth-scroll-provider.tsx`
- `components/startup-screen.tsx`
- `package.json`

The changes address the six ESLint errors in the output supplied by the project owner. They avoid disabling lint rules: state initialization was removed from effects, the Lenis instance is exposed through `useSyncExternalStore`, the startup overlay now hides its DOM element after completion rather than setting React state inside an effect, and the ref is no longer assigned during render.
