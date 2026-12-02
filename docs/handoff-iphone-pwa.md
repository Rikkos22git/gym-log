# Handoff: make Gym Log work on the iPhone without the Mac

Written 2026-12-01 at the end of the build + iOS-redesign session. Read this, `CLAUDE.md`, `PRODUCT.md` and `DESIGN.md` first.

## Workspace

- Folder: `~/Documents/Random project/gym-tracker`
- Branch: `main` at `65dc092` (iOS redesign merged, fast-forward). Branch `apple-redesign` points at the same commit and can be deleted once the owner agrees.
- No git remote. Nothing has ever been pushed or published.
- Commit identity is repo-local: the owner's nickname with a placeholder email.

## Objective

The app currently only runs while the Mac serves it (`npm run dev` / `npm run preview` on the LAN). Make it a **Home Screen web app**: hosted on static HTTPS, cached for offline use, installable via Safari → Share → Add to Home Screen, so it opens full-screen and works at the gym with no Mac and no signal.

## Decisions already made by the owner

| Decision | Answer |
|---|---|
| Approach | Home Screen web app (PWA). Not a native/Capacitor app. |
| Host | **GitHub Pages** (the owner chose it knowing the repo must be public on a free account). |
| Redesign | Committed and merged to `main` (done). |
| Session | Fresh session with this handoff (this file). |

## Decisions still open: ask before acting

1. **Commit author name.** A public repo shows the local account name on every commit. Offer to rewrite the author to a nickname before the first push (local-only history, nothing pushed yet, so a rewrite is safe, but it rewrites history, so get explicit OK). The email is already a placeholder.
2. **Creating the GitHub repo and pushing.** Needs explicit authorization for: repo name, **public** visibility, adding the remote and the push. The owner signs in to `gh` themselves (`! gh auth login`); never sign in for them.
3. **Service worker approach.** Recommended: hand-write a small service worker (no new dependency). The alternative, `vite-plugin-pwa`, is a new dependency and needs the owner's OK per `CLAUDE.md`.
4. **Deploy method.** Recommended: a GitHub Actions workflow (`actions/deploy-pages`) that builds on push to `main`. The alternative is a `gh-pages` branch. Either needs Pages enabled in repo settings (an account change, so ask).
5. **Update behaviour.** When a new version is deployed, the cached app should update. Default: a new service worker activates on the next launch, with no UI. A visible "update available" notice would be a new feature, so ask first.

## Technical notes for the work

- **Base path.** Pages serves a project site at `https://<user>.github.io/<repo>/`. Routing is hash-based (`#/today`), so `base: './'` in `vite.config.ts` should work. Verify that asset URLs and the manifest's `start_url` and `scope` resolve under the sub-path.
- **Manifest.** Add `manifest.webmanifest`: name "Gym Log", `display: standalone`, theme and background colors from DESIGN.md (#f2f2f7 light; iOS uses the meta theme-color tags already in `index.html`).
- **iOS icon.** iOS ignores SVG for Home Screen icons. It needs a **180×180 PNG** `apple-touch-icon` (plus 192/512 PNGs for the manifest). `public/icon.svg` is the source: an orange #ff9500 rounded square with a black check. Rasterize it without adding a dependency, using a built-in macOS tool or a one-off canvas render in the Playwright browser. Check the result visually.
- **Standalone meta.** `apple-mobile-web-app-capable` (or `mobile-web-app-capable`), `apple-mobile-web-app-status-bar-style`. Safe areas are already handled (`viewport-fit=cover`, `env(safe-area-inset-*)`).
- **Offline.** Precache `index.html`, the JS and CSS bundles (hashed names come from the Vite manifest or a build step), the icon and the lazy Progress/Recharts chunk, so graphs work offline too. Then test with network off.
- **Storage.** Data is in `localStorage` (`gym-tracker:v1`, only touched by `src/lib/storage.ts`). Home Screen apps are exempt from Safari's 7-day eviction. Optionally call `navigator.storage.persist()`. **Do not change the saved data format.**
- **Moving the owner's data.** Data is per address. Before switching, export a backup at the old address (Settings → Export backup), then import it in the Home Screen app. Note: a Home Screen app has its own storage, separate from the same URL in a Safari tab, so the import must happen *inside* the installed app.

## Verified at handoff

- `npm run build` passes (tsc + vite). Main chunk 265 kB; the Progress chunk (Recharts) 413 kB is lazy-loaded.
- Workout-name typing bug fixed and verified with real keystrokes. Placeholders read "e.g. …" and are never saved. Number fields keep their first fast digit.
- iOS redesign checked at 375px and 1440px in light and dark. Every tap target is at least 44px. Reduce Motion works.
- Impeccable doctor reports nothing; the design hook is enabled (`.impeccable/config.json`).
- No tests or linter exist in the project (none were requested; adding them would need new dependencies).

## Not verified yet

- Anything on a **real iPhone**: keyboard, date picker, swipe feel, standalone mode, offline launch, Home Screen icon.
- The hosted build under a sub-path.

## Done when

- The app loads from the GitHub Pages URL on the iPhone, is added to the Home Screen, opens full-screen with the right icon, and works with Airplane Mode on (log a workout, save, view History and Progress).
- The owner's data has been moved over via Export/Import, if they have any.
- `npm run build` still passes; no new dependency was added without the owner's OK.
- The owner has been told the public URL, how to update the app (push to `main`), and the known gaps.

## Boundaries (unchanged from the original brief)

Only edit inside this folder. No features beyond PRODUCT.md (no accounts, sync, social, AI, notifications). Ask before adding dependencies, deleting files, or changing the saved data format. No remote, push or deploy without explicit OK.

## Status (2026-12-01, PWA session)

Done and pushed. Public repo `Rikkos22git/gym-log`, live at **https://rikkos22git.github.io/gym-log/**.

- History rewritten before the first push: author/committer are `Rikkos22git` with the GitHub noreply email; the owner's account name was scrubbed from this doc in every commit.
- Hand-written service worker (`scripts/sw.js` → `dist/sw.js` via `scripts/build-sw.mjs`, no new dependency). It precaches all of `dist/`, serves cache-first, and a new deploy takes over on the next cold launch, with no UI.
- Manifest, 180/192/512 PNG icons (full-bleed orange, iOS rounds the corners), standalone meta tags with status bar `default`, `base: './'`.
- GitHub Actions deploy on push to `main`. The first run succeeded. All URLs return 200 on Pages.
- Verified in Chromium, both locally under `/gym-log/` and on the live URL: SW controls the page, an offline reload works, the lazy Progress chunk loads offline, and logging + saving a workout offline shows it in History and Progress.
- Local branches `apple-redesign` and `pwa` are merged and not pushed. Delete them once the owner agrees.

### Still to do on the iPhone (owner)

1. In the **old** address (Mac dev server), Settings → Export backup, if there is data worth keeping.
2. Safari → https://rikkos22git.github.io/gym-log/ → Share → Add to Home Screen.
3. Open the Home Screen app **once while online** so it caches itself, then Settings → Import the backup *inside the installed app*.
4. Airplane Mode on: open the app, log and save a workout, check History and Progress.

Not verified yet: real iPhone behavior (standalone launch, icon, keyboard, date picker, swipes, offline launch, and the update taking over after a deploy).

## Update (2026-12-02): Plate Blue redesign

Visual-only redesign (no data or feature changes): Plate Blue colors, floating capsule tab bar, icon rows, chips. See DESIGN.md. App icon and status-bar colors are now blue / `#f3f5f8` / `#0c0f14`. The new design reaches the phone through the service worker on the next cold launch; the **Home Screen icon only changes if the app is removed and re-added** (export a backup first, since removing it deletes its data).
