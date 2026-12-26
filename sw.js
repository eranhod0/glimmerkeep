// Keeps a copy of the whole game on the device, so solo games also work without a connection. Built by vite.config.js.
const FILES = ["./","assets/index-DKssPmo2.js","assets/dist-wyXGq0yB.js","assets/barlow-semi-condensed-latin-500-normal-Cu1fsg-P.woff2","assets/barlow-semi-condensed-latin-600-normal-_GFWJS2U.woff2","assets/barlow-semi-condensed-latin-700-normal-BpK2bxWS.woff2","assets/barlow-semi-condensed-latin-ext-500-normal-Ch6H8-jS.woff2","assets/barlow-semi-condensed-latin-ext-600-normal-D08uNMkg.woff2","assets/barlow-semi-condensed-latin-ext-700-normal-Jg73zJod.woff2","assets/grenze-gotisch-latin-ext-wght-normal-DB_Aj44l.woff2","assets/grenze-gotisch-latin-wght-normal-C7cMPfWU.woff2","assets/index-u2dPypnL.css","assets/sculpt.worker-DtrMhwrn.js","icon-180.png","icon-192.png","icon-512.png","icon-mask.png","manifest.webmanifest"], NAME = 'fangsworn-efcc24a37e8b', FACES = 'faces-5cd2aee344db', SKILLS = 'skills-1cfe8659413f'
// A static host may send Vary: Origin. Module and stylesheet requests carry a different
// Origin header from the install requests. Only the build's own fixed files are interchangeable.
const built = new Set(FILES.map(f => new URL(f, self.location.href).href))
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())))
// a tab that is still open may need a file of the version before this one, so that one copy stays
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => { const old = l.filter(n => n.startsWith('fangsworn-') && n !== NAME); return Promise.all([...old.slice(0, -1), ...l.filter(n => (n.startsWith('faces-') && n !== FACES) || (n.startsWith('skills-') && n !== SKILLS))].map(n => caches.delete(n))) }).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return
  // the page itself: always the newest when there is a connection, so friends play the same version. no-cache: ask the site, not the browser's own store
  if (q.mode === 'navigate') { e.respondWith(Promise.race([fetch(q, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 5000))]).catch(() => caches.open(NAME).then(c => c.match('./')).then(r => r ?? fetch(q)))); return }
  // portraits and pictures of skills are kept once somebody has looked at them
  const shelf = u.pathname.includes('/faces/') ? FACES : u.pathname.includes('/skills/') ? SKILLS : ''
  if (shelf) { e.respondWith(caches.open(shelf).then(c => c.match(q).then(r => r ?? fetch(q).then(n => { if (n.ok) e.waitUntil(c.put(q, n.clone())); return n })))); return }
  const options = built.has(q.url) ? { cacheName: NAME, ignoreVary: true } : undefined
  e.respondWith(caches.match(q, options).then(r => r ?? fetch(q)))
})
