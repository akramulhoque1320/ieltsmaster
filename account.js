// ---------- login with name + username, same progress on every device ----------
// DB is the address of a Firebase Realtime Database (free plan). While it is empty the site works without login.
// Each person is one record under a hash of the username: { n: hash of the name, d: progress as text, t: time }
const DB = window.TEST_DB || '';
const WHO = 'vocab20-user', GUEST = 'vocab20-state';
const who = () => { try { return JSON.parse(localStorage.getItem(WHO)); } catch (e) { return null; } };
let ME = DB ? who() : null;
const storeKey = () => ME ? `${GUEST}:${ME.u}` : GUEST;
const baseKey = () => `${storeKey()}:base`;
const cleanUser = s => s.trim().toLowerCase(), cleanName = s => s.trim().toLowerCase().replace(/\s+/g, ' ');
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vocab20:' + s)))].map(x => x.toString(16).padStart(2, '0')).join('');

// progress as a flat list path -> value, so two devices can be compared entry by entry
const flat = (o, pre = '', out = {}) => { for (const k in o) { const v = o[k], p = pre ? `${pre}\n${k}` : k; if (v && typeof v === 'object') flat(v, p, out); else out[p] = v; } return out; };
const deep = f => { const o = {}; for (const p in f) { const ks = p.split('\n'); let t = o; ks.slice(0, -1).forEach(k => t = t[k] = t[k] || {}); t[ks[ks.length - 1]] = f[p]; } return o; };
// what changed here since the last sync goes on top of what the server has
function mergeStates(base, mine, theirs) {
  const b = flat(base), m = flat(mine), out = flat(theirs), t = { ...out };
  for (const p of new Set([...Object.keys(b), ...Object.keys(m)])) {
    if (m[p] === b[p]) continue;
    if (!(p in m)) delete out[p];
    else if (/^log\n/.test(p)) out[p] = (t[p] || 0) + m[p] - (b[p] || 0);
    else if (/(^|\n)(gp|pr)\n/.test(p)) out[p] = Math.max(t[p] || 0, m[p]);
    else out[p] = m[p];
  }
  // a word is known or weak, never both: the newest change here wins, otherwise known
  for (const p in out) if (/(^|\n)known\n/.test(p)) { const w = p.replace(/known\n/, 'weak\n'); if (w in out) delete out[m[w] !== b[w] && m[p] === b[p] ? p : w]; }
  return deep(out);
}

const url = id => `${DB}/u/${id}.json`;
async function fetchRow(id) { const r = await fetch(url(id), { headers: { 'X-Firebase-ETag': 'true' }, cache: 'no-store' }); if (!r.ok) throw new Error('server ' + r.status); return { row: await r.json(), tag: r.headers.get('ETag') }; }
const putRow = (id, row, tag) => fetch(url(id), { method: 'PUT', body: JSON.stringify(row), headers: tag ? { 'if-match': tag } : {} });
const readKey = k => JSON.parse(localStorage.getItem(k) || 'null');

let syncing = null, again = false, soon = null, syncState = '';
const setSync = s => { syncState = s; const e = document.getElementById('sync'); if (e) e.textContent = s; };
async function syncOnce() {
  const me = ME, key = storeKey(), bkey = baseKey();
  for (let n = 0; n < 4; n++) {
    const { row, tag } = await fetchRow(me.id);
    if (ME !== me) return;
    if (row && row.n !== me.h) throw new Error('name');
    const theirs = row ? JSON.parse(row.d) : {}, before = localStorage.getItem(key), merged = mergeStates(readKey(bkey) || { ppd: 4, l: { ppd: 4 }, g: { ppd: 4 } }, JSON.parse(before || '{}'), theirs), text = JSON.stringify(merged);
    // from here "changed here" means only what the server does not have yet
    localStorage.setItem(key, text); localStorage.setItem(bkey, JSON.stringify(theirs));
    if (before !== text) refresh();
    if (row && JSON.stringify(theirs) === text) return;
    const r = await putRow(me.id, { n: me.h, d: text, t: Date.now() }, tag);
    if (r.ok) { localStorage.setItem(bkey, text); return; }
    if (r.status !== 412) throw new Error('server ' + r.status);   // 412: another device saved in between, take it again
  }
  throw new Error('busy');
}
function sync() {
  if (!ME) return Promise.resolve();
  if (syncing) { again = true; return syncing; }
  clearTimeout(soon); soon = null; setSync('Save হচ্ছে…');
  return syncing = syncOnce().then(() => setSync('✓ সব device এ save আছে')).catch(() => setSync('⚠️ Internet নেই, পরে save হবে'))
    .finally(() => { syncing = null; if (again) { again = false; syncSoon(); } });
}
const syncSoon = () => { if (ME && !soon) soon = setTimeout(() => { soon = null; sync(); }, 2500); };

async function login(name, user, take) {
  const u = cleanUser(user), me = { u, n: name.trim().replace(/\s+/g, ' '), id: await sha(u), h: await sha(`${u}:${cleanName(name)}`) };
  const { row, tag } = await fetchRow(me.id);
  if (row && row.n !== me.h) return 'এই username আগে থেকেই আছে, কিন্তু নাম মিলছে না। তোমার হলে ঠিক সেই নামটাই লেখো, নাহলে অন্য username নাও।';
  if (!row) { const r = await putRow(me.id, { n: me.h, d: '{}', t: Date.now() }, tag); if (r.status === 412) return login(name, user, take); if (!r.ok) throw new Error('server ' + r.status); }
  const guest = localStorage.getItem(GUEST);
  localStorage.setItem(WHO, JSON.stringify(me)); ME = me;
  if (take && guest) {                 // progress made here before the login moves into this account
    const mine = readKey(storeKey());
    localStorage.setItem(storeKey(), JSON.stringify(mine ? mergeStates({ ppd: 4, l: { ppd: 4 }, g: { ppd: 4 } }, JSON.parse(guest), mine) : JSON.parse(guest)));
    localStorage.setItem(GUEST + ':old', guest); localStorage.removeItem(GUEST);
  }
  load(); await sync(); return '';
}
async function logout() {
  await sync();
  if (!syncState.startsWith('✓') && !confirm('কিছু progress এখনো online এ save হয়নি। এই device এ থেকে যাবে, পরে login করলে save হবে। Logout করবে?')) return;
  localStorage.removeItem(WHO); ME = null; load(); location.hash = '#/'; route();
}
const hasGuest = () => { const g = readKey(GUEST); return !!g && Object.keys(flat({ ...g, log: 0, last: 0, ppd: 0 })).some(p => /\n/.test(p) && !/ppd$/.test(p)); };
function loginView() {
  $app.innerHTML = `<div class="login card"><div style="font-size:40px">🎓</div><h1 class="bn">তোমার portal এ ঢোকো</h1>
    <p class="mut bn">প্রথমবার হলে নতুন portal খুলে যাবে। অন্য ফোন বা কম্পিউটারে একই নাম ও username দিলে একই progress পাবে।</p>
    <form id="lf"><label class="bn">নাম<input id="ln" type="text" autocomplete="name" maxlength="40" required></label>
      <label class="bn">Username<input id="lu" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required placeholder="যেমন: rahim71"></label>
      ${hasGuest() ? '<label class="chk bn"><input type="checkbox" id="lt" checked> এই device এ আগে যা পড়া হয়েছে তা আমার, সেটাও নাও</label>' : ''}
      <button class="pri bn" id="lb">ঢোকো →</button><p id="lm" class="bn" role="alert"></p></form>
    <p class="mut bn" style="font-size:13px">Password নেই, তাই যে তোমার নাম ও username জানে সে ঢুকতে পারবে। Username টা একটু আলাদা রাখো।</p></div>`;
  const el = x => document.getElementById(x);
  el('lf').onsubmit = async e => {
    e.preventDefault(); const n = el('ln').value, u = el('lu').value, msg = t => { el('lm').textContent = t; };
    if (!cleanName(n)) return msg('নাম লেখো।');
    if (!/^[a-z0-9_.-]{4,24}$/.test(cleanUser(u))) return msg('Username এ কমপক্ষে ৪টা English অক্ষর বা সংখ্যা দাও, ফাঁকা জায়গা ছাড়া।');
    el('lb').disabled = true; msg('একটু অপেক্ষা করো…');
    try { const bad = await login(n, u, el('lt') && el('lt').checked); if (!bad) return route(); msg(bad); } catch (x) { msg('Server এ যাওয়া যাচ্ছে না। Internet দেখে আবার চেষ্টা করো।'); }
    if (el('lb')) el('lb').disabled = false;
  };
}
const accountLine = () => ME ? `<p class="bn acct">👤 <b>${esc(ME.n)}</b> <span class="mut" id="sync">${esc(syncState)}</span> <button id="out">Logout</button></p>` : '';
if (DB) {
  addEventListener('online', sync);
  document.addEventListener('visibilitychange', sync);      // leaving: send; coming back: take
  addEventListener('storage', e => { if (e.key === WHO) location.reload(); });
}
