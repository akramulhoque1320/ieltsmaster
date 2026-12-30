// Network first, cache fallback: always fresh when online, still works offline.
const CACHE = 'vocab20-v52';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'vocab_ex.js', 'syn_bn.js', 'listening.js', 'gre.js', 'basics.js', 'grammar.js', 'skills.js', 'exams.js', 'study.js', 'exam.js', 'chunks.js', 'reading.js', 'guide.js', 'routine.js', 'boss.js', 'units.js', 'sentences.js', 'voices.js', 'idioms.js', 'phrases.js', 'forms.js', 'frames.js', 'account.js', 'play.js', 'manifest.json', 'icon.svg', 'icon-192.png', 'badge.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || /\/(api|game|push)\.php|\/audio\//.test(e.request.url)) return;   // progress is never cached; sound files are left to the browser
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(e.request, same ? { cache: 'no-cache' } : undefined).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r;   // an error page is never kept
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
// the routine: an empty push says "now", the words were left here by the page
self.addEventListener('push', e => e.waitUntil((async () => {
  let x = null; const n = new Date(), m = n.getHours() * 60 + n.getMinutes();
  try { const r = await (await caches.open('routine')).match(new URL('routine.json', self.registration.scope).pathname), late = i => m - (+i.t.slice(0, 2) * 60 + +i.t.slice(3));
    if (r) x = (await r.json()).filter(i => i.w === n.getDay() && late(i) >= 0 && late(i) < 40).sort((a, b) => late(a) - late(b))[0]; } catch (err) {}
  x = x || { title: '⏰ IELTS Routine', body: 'Routine টা একবার দেখে নাও।', url: '#/routine' };
  return self.registration.showNotification(x.title, { body: x.body, icon: 'icon-192.png', badge: 'badge.png', tag: 'routine', renotify: true, data: x.url });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); const url = new URL(self.registration.scope + (e.notification.data || ''));
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(async cs => { const c = cs.find(c => !/\/(quiz|play)\//.test(c.url + '/')); if (c) { try { await c.focus(); return await c.navigate(url.href); } catch (err) {} } return self.clients.openWindow(url.href); })); });
