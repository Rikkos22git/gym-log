# Gym Log

Personal workout tracker: Vite + React + TypeScript + Recharts, data in localStorage. No backend.

## Commands
- `npm run dev` — dev server on the LAN (`--host`), open the printed Network URL on the iPhone
- `npm run build` — typecheck (`tsc -b`) + production build + `scripts/build-sw.mjs` (writes `dist/sw.js`); must pass with no errors
- `npm run preview` — serve the production build on the LAN

## Invariants
- Only `src/lib/storage.ts` touches localStorage (key `gym-tracker:v1`, `version: 1`). **Ask the owner before changing the saved data format** once workouts exist; add a migration in `parseData` when you do.
- Weights are stored in kg; convert only for display/input (`src/lib/units.ts`).
- Sessions reference exercises by id, so renaming an exercise keeps its history.
- No new dependencies without asking. No features beyond PRODUCT.md (no accounts, sync, social, AI, notifications).
- Offline: `dist/sw.js` precaches every file in `dist/` (template `scripts/sw.js`, cache-first, new version takes over on the next launch). Keep `base: './'` and relative URLs: the app is served from a sub-path.
- Deploy: pushing to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`).
- Motion goes through `src/lib/spring.ts` and must respect `prefers-reduced-motion`.

## Docs
- PRODUCT.md — product truth; DESIGN.md — visual system; `.impeccable/surfaces/` — direction contract.
- `docs/handoff-iphone-pwa.md` — Home Screen web app on GitHub Pages: live, iPhone check pending (see its Status section).
