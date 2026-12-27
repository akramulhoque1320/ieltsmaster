// Network first, cache fallback: always fresh when online, still works offline.
const CACHE = 'vocab20-v48';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'vocab_ex.js', 'syn_bn.js', 'listening.js', 'gre.js', 'basics.js', 'grammar.js', 'skills.js', 'exams.js', 'study.js', 'exam.js', 'chunks.js', 'reading.js', 'boss.js', 'units.js', 'sentences.js', 'voices.js', 'idioms.js', 'phrases.js', 'frames.js', 'account.js', 'play.js', 'manifest.json', 'icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || /\/(api|game)\.php|\/audio\//.test(e.request.url)) return;   // progress is never cached; sound files are left to the browser
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(e.request, same ? { cache: 'no-cache' } : undefined).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r;   // an error page is never kept
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
