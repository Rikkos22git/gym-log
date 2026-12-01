// Service worker template. `npm run build` (scripts/build-sw.mjs) fills in
// VERSION and FILES and writes it to dist/sw.js. Not used by `npm run dev`.
//
// Cache-first: the whole app is precached on install, so it opens instantly
// and works with no signal. A new deploy changes VERSION, the browser installs
// the new worker in the background, and it takes over on the next launch.
const VERSION = '__VERSION__'
const FILES = __FILES__
const CACHE = `gym-log-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('gym-log-') && k !== CACHE).map((k) => caches.delete(k))),
    ),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  // Every page load is the single-page app (routing is in the #hash).
  const key = req.mode === 'navigate' ? './' : req
  event.respondWith(
    caches.open(CACHE).then((cache) => cache.match(key, { ignoreSearch: true })).then((hit) => hit || fetch(req)),
  )
})
