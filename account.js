// ---------- login with name + username, same progress on every device ----------
// API is api.php on our own hosting. GitHub Pages cannot run it, so there (and on this computer) the site works without login.
// Each person is one record, { d: progress as text, t: time }, at an address made from username + a random code.
// The code is made at the first login. The server hands it to a device that gives the right name with the username.
// The address cannot be listed or worked out without the code, so a portal opens only with name + username.
// taken/<hash of username> only says that a username is in use
const DB = /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname) ? window.TEST_API || '' : 'api.php';
const WHO = 'vocab20-user', GUEST = 'vocab20-state';
const who = () => { try { return JSON.parse(localStorage.getItem(WHO)); } catch (e) { return null; } };
let ME = DB ? who() : null;
const storeKey = () => ME ? `${GUEST}:${ME.u}` : GUEST;
const baseKey = () => `${storeKey()}:base`;
const cleanUser = s => s.trim().toLowerCase(), cleanName = s => s.trim().toLowerCase().replace(/\s+/g, ' ');
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vocab20:' + s)))].map(x => x.toString(16).padStart(2, '0')).join('');

// slow on purpose (PBKDF2), so trying many PINs takes far too long
async function secretId(u, name, pin) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(`${pin}\n${cleanName(name)}`), 'PBKDF2', false, ['deriveBits']);
  return [...new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode('ieltsmaster:' + u), iterations: 600000 }, k, 256))].map(x => x.toString(16).padStart(2, '0')).join('');
}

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

// X-Tag names the version that was read; a save is refused (412) when somebody saved in between
const at = (id, kind = 'u') => `${AT}${DB}?${kind}=${id}`;
async function fetchRow(id, kind) { const r = await fetch(at(id, kind), { cache: 'no-store' }); if (!r.ok || !r.headers.get('X-Tag')) throw new Error('server ' + r.status); return { row: await r.json(), tag: r.headers.get('X-Tag') }; }
// base64, so a firewall on the hosting never mistakes somebody's essay for an attack
const b64 = t => { let o = ''; new TextEncoder().encode(t).forEach(x => o += String.fromCharCode(x)); return btoa(o); };
const putRow = (id, row, tag, kind) => fetch(at(id, kind), { method: 'POST', body: b64(JSON.stringify(row)), headers: { 'X-If-Tag': tag, 'Content-Type': 'text/plain' } });
const readKey = k => JSON.parse(localStorage.getItem(k) || 'null');

let syncing = null, again = false, soon = null, syncState = '';
const setSync = s => { syncState = s; const e = document.getElementById('sync'); if (e) e.textContent = s; };
async function syncOnce() {
  const me = ME, key = storeKey(), bkey = baseKey();
  for (let n = 0; n < 4; n++) {
    const { row, tag } = await fetchRow(me.id);
    if (ME !== me) return;
    const theirs = row ? JSON.parse(row.d) : {}, before = localStorage.getItem(key), merged = mergeStates(readKey(bkey) || { ppd: 4, l: { ppd: 4 }, g: { ppd: 4 } }, JSON.parse(before || '{}'), theirs), text = JSON.stringify(merged);
    // from here "changed here" means only what the server does not have yet
    localStorage.setItem(key, text); localStorage.setItem(bkey, JSON.stringify(theirs));
    if (before !== text) refresh();
    if (row && JSON.stringify(theirs) === text) return;
    const r = await putRow(me.id, { d: text, t: Date.now() }, tag);
    if (r.ok) { localStorage.setItem(bkey, text); return; }
    if (r.status !== 412) throw new Error('server ' + r.status);   // 412: another device saved in between, take it again
  }
  throw new Error('busy');
}
// one account finished Listening Day 1 before logins existed: put it back there, once
const DAY1 = 'bdc51850398ae1509669e338ed5b674a248b93e2ba6b9b6634ba246fe96b5f06';
async function restoreDay1() {
  if (!ME || ROOT.day1 || await sha(ME.u) !== DAY1 || !ME) return;
  load(); if (ROOT.day1) return;
  const l = ROOT.l, n = l.ppd;
  LISTEN.slice(0, PART * n).forEach(w => { l.known[w.id] = 1; delete l.weak[w.id]; });
  for (let i = 0; i < n; i++) { l.gp[i] = Math.max(l.gp[i] || 0, 93); if (i % 2) l.pr[i - 1] = Math.max(l.pr[i - 1] || 0, 93); }
  l.dn[`${n}-1`] = 1; ROOT.day1 = 1; save(); refresh(true);
}
// portals from the time of the own PIN: tell the server which name belongs to them, so they open without it too
async function keepName() {
  const me = ME; if (!me || me.k) return;
  try { await ask('keep', await sha(me.u), { u: me.u, n: me.n, id: me.id }); if (ME === me) { me.k = 1; localStorage.setItem(WHO, JSON.stringify(me)); } } catch (e) {}
}
function sync() {
  if (!ME) return Promise.resolve();
  if (syncing) { again = true; return syncing; }
  clearTimeout(soon); soon = null; setSync('Save হচ্ছে…');
  return syncing = syncOnce().then(() => { setSync('✓ সব device এ save আছে'); keepName(); return restoreDay1(); }).catch(() => setSync('⚠️ Internet নেই, পরে save হবে'))
    .finally(() => { syncing = null; if (again) { again = false; syncSoon(); } });
}
const syncSoon = () => { if (ME && !soon) soon = setTimeout(() => { soon = null; sync(); }, 2500); };

const newCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000);
const ask = async (kind, uid, o) => { const r = await fetch(at(uid, kind), { method: 'POST', body: b64(JSON.stringify(o)), headers: { 'Content-Type': 'text/plain' } }); if (!r.ok) throw new Error('server ' + r.status); return r.json(); };
// '' = in, 'name' = this username belongs to another name, 'wrong' = that code does not fit
async function login(name, user, code, take) {
  const u = cleanUser(user), n = name.trim().replace(/\s+/g, ' '), uid = await sha(u); let id;
  if (!code && (await fetchRow(uid, 'taken')).row) { const x = await ask('open', uid, { u, n }); if (!x) return 'name'; if (x.id) id = x.id; else code = x.c; }
  if (id) { /* found by name */ } else if (code) {
    id = await secretId(u, '', code);
    if (!(await fetchRow(id)).row) { id = await secretId(u, name, code); if (!(await fetchRow(id)).row) return 'wrong'; }   // second try: portals from before had name + own PIN
  } else {
    code = newCode(); id = await secretId(u, '', code);
    const c = await putRow(uid, { u, n, c: code }, 'none', 'taken'); if (c.status === 412) return 'name'; if (!c.ok) throw new Error('server ' + c.status);
    const p = await putRow(id, { d: '{}', t: Date.now() }, 'none'); if (!p.ok) throw new Error('server ' + p.status);
  }
  const me = { u, n, id, c: code };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});   // ask the browser not to clear it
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
  if (!confirm(`Logout করবে? আবার ঢুকতে একই নাম (${ME.n}) ও username (${ME.u}) দিও।`)) return;
  await sync();
  if (!syncState.startsWith('✓') && !confirm('কিছু progress এখনো online এ save হয়নি। এই device এ থেকে যাবে, পরে login করলে save হবে। Logout করবে?')) return;
  await pushLeave();
  localStorage.removeItem(WHO); ME = null; load(); location.hash = '#/'; route();
}
const hasGuest = () => { const g = readKey(GUEST); return !!g && Object.keys(flat({ ...g, log: 0, last: 0, ppd: 0 })).some(p => /\n/.test(p) && !/ppd$/.test(p)); };
function loginView() {
  $app.innerHTML = `<div class="login card"><h1 class="bn">তোমার portal এ ঢোকো</h1>
    <form id="lf"><input id="ln" type="text" aria-label="নাম" placeholder="নাম" autocomplete="name" maxlength="40" required>
      <input id="lu" type="text" aria-label="Username" placeholder="Username" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required>
      <div id="lc" hidden><input id="lp" type="text" aria-label="PIN" placeholder="আগে PIN দিয়ে থাকলে সেটা" autocomplete="off" autocapitalize="none" maxlength="40"></div>
      ${hasGuest() ? '<label class="chk bn"><input type="checkbox" id="lt" checked> এই device এর আগের পড়া আমার</label>' : ''}
      <button class="pri bn" id="lb">ঢোকো →</button><p id="lm" class="bn" role="alert"></p></form><p class="bn" style="margin:14px 0 0"><a href="#/play">🎮 Game এর key আছে? এখানে ঢোকো →</a></p></div>`;
  const el = x => document.getElementById(x);
  el('lu').oninput = () => { el('lc').hidden = true; el('lp').value = ''; el('lm').textContent = ''; };
  el('lf').onsubmit = async e => {
    e.preventDefault(); const n = el('ln').value, u = el('lu').value, code = el('lp').value.trim(), msg = t => { if (el('lm')) el('lm').textContent = t; };
    if (!cleanName(n)) return msg('নাম লেখো।');
    if (!/^[a-z0-9_.-]{4,24}$/.test(cleanUser(u))) return msg('Username এ কমপক্ষে ৪টা English অক্ষর বা সংখ্যা দাও, ফাঁকা জায়গা ছাড়া।');
    el('lb').disabled = true; msg('একটু অপেক্ষা করো…');
    try {
      const r = await login(n, u, code, el('lt') && el('lt').checked);
      if (!r) return route();
      el('lc').hidden = false;
      msg(r === 'name' ? 'এই username অন্য নামে আছে। তোমার হলে আগের নামটাই লেখো, নাহলে অন্য username নাও।' : 'PIN মিলছে না।');
    } catch (x) { msg(/429/.test(x.message) ? 'অনেকবার চেষ্টা হয়েছে। কাল আবার চেষ্টা করো।' : 'Server এ যাওয়া যাচ্ছে না। Internet দেখে আবার চেষ্টা করো।'); }
    if (el('lb')) el('lb').disabled = false;
  };
}
const accountLine = () => ME ? `<p class="bn acct">👤 <b>${esc(ME.n)}</b> <a class="gpts" href="#/play" title="Vocab Game এর মোট point">⭐ ${pts(gamePts())}</a> <span class="mut" id="sync">${esc(syncState)}</span> <button id="out">Logout</button></p>
  <details class="bn code"><summary>📱 অন্য ফোন বা PC তে ঢুকতে</summary>একই নাম <b>${esc(ME.n)}</b> আর username <b>${esc(ME.u)}</b> দাও।</details>` : '';
if (DB) {
  addEventListener('online', sync);
  setInterval(() => { if (!document.hidden) sync(); }, 30000);   // two devices open at once stay the same
  document.addEventListener('visibilitychange', sync);      // leaving: send; coming back: take
  addEventListener('storage', e => { if (e.key === WHO && (who() || {}).id !== (ME || {}).id) location.reload(); });
}
