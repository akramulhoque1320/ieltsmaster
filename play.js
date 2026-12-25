// ---------- the vocab game: one host makes a key, everybody with the key plays the same questions together ----------
const GAME_AT = 'vocab20-game';              // the game this device is in: { k, t, done }
const seat = () => { try { return JSON.parse(localStorage.getItem(GAME_AT)) || {}; } catch (e) { return {}; } };
const sit = x => localStorage.setItem(GAME_AT, JSON.stringify(x));
const keyText = k => `${k.slice(0, 3)}-${k.slice(3)}`;
async function gameCall(act, k, body) {      // act '' reads the game
  const r = await fetch(`game.php?${act ? `do=${act}&` : ''}k=${k || ''}`, { method: act ? 'POST' : 'GET', cache: 'no-store', signal: AbortSignal.timeout ? AbortSignal.timeout(6000) : undefined,   // a stuck request must not freeze the game
    headers: { 'X-Token': k && seat().k === k ? seat().t : '', ...(act ? { 'Content-Type': 'text/plain' } : {}) }, body: act ? b64(JSON.stringify(body || {})) : undefined });
  if (!r.ok) throw Object.assign(new Error('game ' + r.status), { code: r.status });
  return r.json();
}

// ---------- the stage: a lit crowd with raised hands behind the game pages ----------
const HANDS = [   // drawn upwards from the wrist at 0,0
  '<rect x="-17" y="-40" width="34" height="42" rx="13"/><path d="M-12-34v-25M-4-36v-33M5-36v-31M13-34v-23M15-14l15-17"/>',
  '<rect x="-18" y="-36" width="36" height="38" rx="14"/><path d="M-9-32v-36"/>',
  '<rect x="-18" y="-36" width="36" height="38" rx="14"/><path d="M-12-30v-34M12-30v-30"/>',
  '<rect x="-19" y="-36" width="38" height="38" rx="15"/>',
  '<rect x="-17" y="-36" width="34" height="38" rx="13"/><path d="M-7-32l-9-34M6-32l8-34"/>'];
function crowd() {
  const W = 1600, layer = (n, y, color, size, gap) => { let o = '';
    for (let x = -40, i = n; x < W + 80; x += gap, i++) {
      const h = (i * 53 % 90) + 70, turn = (i * 37 % 24) - 12, r = gap * (.52 + (i * 29 % 20) / 100);
      o += `<circle cx="${x}" cy="${y + r * .55}" r="${r}"/>`;
      if (i % 5 !== n % 5) o += `<g transform="translate(${x + gap * .4} ${y + 20}) rotate(${turn}) scale(${size})"><g class="hand" style="--d:${-(i * 41 % 30) / 10}s;--t:${2.2 + (i * 17 % 14) / 10}s"><path class="arm" d="M0 60V${-h}"/><g transform="translate(0 ${-h})">${HANDS[(i * 3 + n) % 5]}</g></g></g>`;
    } return `<g fill="${color}" stroke="${color}">${o}<rect stroke="none" x="0" y="${y + gap * .3}" width="${W}" height="500"/></g>`; };
  return `<div class="beams"></div><svg viewBox="0 0 ${W} 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${layer(1, 235, '#4a8391', .8, 118)}${layer(2, 315, '#356b7a', 1, 150)}${layer(3, 400, '#275967', 1.2, 190)}</svg>`;
}
function stage(on) {
  document.body.classList.toggle('gaming', on); document.body.classList.remove('cheer');
  let x = document.getElementById('gbg'); if (!on) return x && x.remove();
  if (!x) { x = document.createElement('div'); x.id = 'gbg'; x.innerHTML = crowd(); document.body.prepend(x); }
}

// ---------- questions ----------
const GAME_DAY = 60, GAME_SIZES = { short: ['Short', 10, 10], day: ['পুরো Day', 30, 30], full: ['Full', 60, 60] };   // synonym questions, Bangla questions
const gameDays = c => Math.ceil(COURSES[c].words.length / GAME_DAY);
function bnOptions(w) {                      // Bangla meanings of words that share nothing with this one, about as long
  const m = meanings(), own = m[w.id], near = related(w), len = o => Math.abs(o.bn.length - w.bn.length);
  const ok = WORDS.filter(o => o.bn !== w.bn && !near.has(norm(o.word)) && ![...m[o.id]].some(t => own.has(t))).sort((a, b) => len(a) - len(b));
  return [...new Set(shuffle(ok.slice(0, 40)).map(o => o.bn))].slice(0, 3);
}
function gameQs(c, d, size) {
  useCourse(c);
  const ws = shuffle(WORDS.slice((d - 1) * GAME_DAY, d * GAME_DAY)), [, a, b] = GAME_SIZES[size], half = Math.min(a, size === 'full' ? ws.length : Math.ceil(ws.length / 2));
  const syn = ws.slice(0, half), bn = size === 'full' ? shuffle(ws) : ws.slice(half, half + b);
  const ask = (w, k) => { const right = k === 'syn' ? w.syn[Math.random() * w.syn.length | 0] : w.bn, o = k === 'syn' ? makeQuestion(w, 'syn') : null, opts = o ? o.opts : shuffle([right, ...bnOptions(w)]); return { w: w.word, k, id: w.id, o: opts, a: opts.indexOf(o ? o.answer : right) }; };
  return [...syn.map(w => ask(w, 'syn')), ...bn.map(w => ask(w, 'bn'))];
}
const setupHTML = info => `<div class="gset"><label class="bn">কোন word?<select id="gc"><option value="v">IELTS Vocab</option><option value="g" ${info && info.c === 'g' ? 'selected' : ''}>GRE Vocab</option></select></label>
  <label class="bn">কোন Day?<select id="gd"></select></label></div>
  <div class="gsize" role="radiogroup" aria-label="কয়টা প্রশ্ন">${Object.entries(GAME_SIZES).map(([k, [n, a, b]]) => `<button type="button" role="radio" data-size="${k}" aria-checked="${k === 'day'}"><b class="bn">${n}</b><small class="bn">${a + b}টা প্রশ্ন</small></button>`).join('')}</div>`;
function setupWire(info) {                   // returns what was chosen
  const el = x => document.getElementById(x), days = () => { el('gd').innerHTML = Array.from({ length: gameDays(el('gc').value) }, (_, i) => `<option value="${i + 1}">Day ${i + 1}</option>`).join(''); };
  let size = 'day'; days(); if (info) el('gd').value = info.d; el('gc').onchange = days;
  $app.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { size = b.dataset.size; $app.querySelectorAll('[data-size]').forEach(x => x.setAttribute('aria-checked', x === b)); });
  return () => { const c = el('gc').value, d = +el('gd').value; return { info: { c, d }, qs: gameQs(c, d, size) }; };
}
const GAME_ERR = e => ({ 404: 'এই key তে কোনো game নেই। Host এর কাছ থেকে key আবার দেখে নাও।', 409: 'এই game এ আর জায়গা নেই।', 429: 'অনেকবার চেষ্টা হয়েছে। কাল আবার চেষ্টা করো।' })[e.code] || 'Server এ যাওয়া গেল না। Internet দেখে আবার চেষ্টা করো।';

// ---------- first page: give the key, or make a game ----------
function playView(key) {
  const from = /^([vg])(\d{0,2})$/.exec(key || ''), want = from && { c: from[1], d: Math.min(+from[2] || 1, gameDays(from[1])) }; if (from) key = '';   // came from a course page
  key = (key || '').replace(/\D/g, '').slice(0, 6);
  if (key.length === 6 && location.hash !== `#/play/${key}`) return location.replace(`#/play/${key}`);
  if (key && seat().k === key) return gameRoom(key);
  if (!DB) { $app.innerHTML = '<a href="#/">← Home</a><h1>🎮 Vocab Game</h1><div class="card bn">Game টা শুধু ielts.wonderkdc.com এ চলে।</div>'; return; }
  const name = ME ? ME.n : seat().n || '', old = seat();
  $app.innerHTML = `<a href="#/">← Home</a><section class="ghero"><h1>🎮 Vocab Game</h1><p class="bn">একই প্রশ্ন, একই সময়ে, সবাই একসাথে। প্রতি প্রশ্নে ১০ সেকেন্ড।</p></section>
    ${old.k && !old.done ? `<a class="card row road" href="#/play/${old.k}"><span>↩️</span><div><b class="bn">আগের game এ ফেরো</b><div class="mut">${keyText(old.k)}</div></div><span class="ar">→</span></a>` : ''}
    <label class="bn gname" for="gn">তোমার নাম<input id="gn" type="text" maxlength="24" autocomplete="nickname" value="${esc(name.slice(0, 24))}"></label>
    <div class="gtwo"><form class="card" id="gj"><h2 class="bn">🔑 Key দিয়ে ঢোকো</h2><input class="gkey" id="gk" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="000-000" aria-label="Game key" value="${key ? key.length > 3 ? keyText(key) : key : ''}"><button class="pri bn">Join করো →</button></form>
    <form class="card" id="gm"><h2 class="bn">👑 নতুন game বানাও</h2>${setupHTML(want)}<button class="pri bn">Key বানাও →</button></form></div>
    <p class="bn" id="ge" role="alert"></p>`;
  const el = x => document.getElementById(x), chosen = setupWire(want), say = t => { el('ge').textContent = t; };
  const enter = async (form, act, k, body) => {
    const n = el('gn').value.trim(); if (!n) { say('আগে তোমার নাম লেখো।'); return el('gn').focus(); }
    const b = form.querySelector('button.pri'); b.disabled = true; say('');
    try { const x = await gameCall(act, k, { n, ...(body && body()) }); sit({ ...x, n }); if (b.isConnected) location.hash = `#/play/${x.k}`; if (location.hash === `#/play/${x.k}` && b.isConnected) gameRoom(x.k); }
    catch (e) { if (b.isConnected) { b.disabled = false; say(GAME_ERR(e)); } }
  };
  el('gk').oninput = e => { const v = e.target.value.replace(/\D/g, '').slice(0, 6); e.target.value = v.length > 3 ? keyText(v) : v; };
  el('gj').onsubmit = e => { e.preventDefault(); const k = el('gk').value.replace(/\D/g, ''); if (k.length !== 6) { say('Key তে ৬টা সংখ্যা থাকে।'); return el('gk').focus(); } enter(e.target, 'join', k); };
  el('gm').onsubmit = e => { e.preventDefault(); enter(e.target, 'new', '', chosen); };
}

// ---------- the room ----------
let ROOM = 0;                                // number of the open room: an older loop stops by itself
function gameRoom(k) {
  const run = ++ROOM, el = x => document.getElementById(x), here = () => run === ROOM && location.hash === `#/play/${k}`;
  let g = null, phase = '', wait = null, fails = 0, until = 0, busy = false, mine = null;
  $app.innerHTML = '<p class="bn mut">Game খুলছে…</p>';
  const next = ms => { clearTimeout(wait); if (here()) wait = setTimeout(poll, ms); };
  const take = x => { if (g && x.at < g.at) return next(300); g = x;   // an answer that was overtaken by a newer one
    until = performance.now() + (x.left || 0); fails = 0; draw(); next(g.st === 'end' ? 3000 : g.st === 'lobby' ? 1500 : Math.max(120, Math.min(1000, (g.left || 0) + 60))); };
  async function poll() {
    if (!here() || busy) return; busy = true;
    try { const x = await gameCall('', k); busy = false; if (here()) take(x); }
    catch (e) { busy = false; if (!here()) return; if (e.code === 404 || e.code === 403) { sit({ n: seat().n }); return playView(k); } fails++; const n = el('gnet'); if (n && fails > 1) n.textContent = '⚠️ Internet দেখো, আবার চেষ্টা হচ্ছে…'; next(1500); }
  }
  const act = async (a, body, btn) => { if (btn) btn.disabled = true; try { const x = await gameCall(a, k, body); if (here()) take(x); return true; } catch (e) { if (btn && here()) { btn.disabled = false; const n = el('gnet'); if (n) n.textContent = GAME_ERR(e); } return false; } };
  const onBack = () => { if (!here()) return document.removeEventListener('visibilitychange', onBack); if (!document.hidden) next(0); }; document.addEventListener('visibilitychange', onBack);
  const what = () => `${g.info.c === 'g' ? 'GRE' : 'IELTS'} Vocab · Day ${g.info.d}`;
  const medal = n => ['🥇', '🥈', '🥉'][n] || n + 1;
  const board = (ps, top = 5) => { const at = ps.findIndex(p => p.me), show = ps.slice(0, top); if (at >= top) show.push(ps[at]); return `<ol class="gboard">${show.map(p => { const n = ps.indexOf(p); return `<li class="${p.me ? 'me' : ''} ${p.on ? '' : 'off'}"><span class="gm">${medal(n)}</span><b>${esc(p.n)}</b>${p.me ? '<small class="bn">তুমি</small>' : ''}<span class="gs">${p.s}</span></li>`; }).join('')}</ol>`; };
  const top = () => `<div class="gtop"><span>${g.i + 1}/${g.n}</span><span class="bn">${g.q && g.q.k === 'bn' ? 'Round ২ · English → বাংলা' : 'Round ১ · Synonym'}</span><span>⭐ ${(g.ps.find(p => p.me) || {}).s || 0}</span></div>`;
  function tick() {                          // the clock between two answers of the server
    const s = Math.max(0, until - performance.now()), n = el('gsec'); if (!n) return;
    n.textContent = Math.ceil(s / 1000); const bar = el('gbar'); if (bar) { bar.style.width = `${s / 100}%`; bar.parentNode.classList.toggle('hot', s < 3500); }
    if (g.st === 'q' && s <= 0) $app.querySelectorAll('.gopts button').forEach(b => b.disabled = true);
  }
  function draw() {
    const now = `${g.r}:${g.st}:${g.i}`, first = now !== phase; phase = now;
    const net = el('gnet'); if (net) net.textContent = '';
    if (first) { const s = seat(); if (s.done && s.done !== g.r) sit({ ...s, done: '' });   // the host started again
      clearInterval(TIMER); if (g.st === 'q') mine = g.pick; paint(); tick(); if (g.st === 'q' || g.st === 'wait') TIMER = setInterval(tick, 100); }
    if (g.st === 'lobby') { const on = g.ps.filter(p => p.on); const list = on.sort((a, b) => b.h - a.h).map(p => `<span class="gp ${p.me ? 'me' : ''}">${p.h ? '👑 ' : ''}${esc(p.n)}</span>`).join(''); if (el('gps').dataset.x !== list) { el('gps').dataset.x = list; el('gps').innerHTML = list; } el('gct').textContent = `${bnNum(on.length)} জন ঢুকেছে`; }
    if (g.st === 'q') { const on = g.ps.filter(p => p.on || p.in); el('gin').textContent = `${bnNum(on.filter(p => p.in).length)}/${bnNum(on.length)} জন উত্তর দিয়েছে`; }
  }
  function paint() {
    document.body.classList.toggle('cheer', g.st === 'end' || (g.st === 'show' && g.pick === g.q.a));   // the crowd jumps
    if (g.st === 'lobby') {
      const short = location.pathname.replace(/[^/]*$/, 'vocab'), link = `${location.origin}${short}/${k}`;
      $app.innerHTML = `<a href="#/play">← Vocab Game</a><section class="ghero"><p class="bn">এই key সবাইকে দাও</p><div class="gbig">${keyText(k)}</div><p><b>${esc(location.host + short)}</b></p><p class="bn">${what()} · ${g.n}টা প্রশ্ন · প্রতিটা ১০ সেকেন্ড</p></section>
        <div class="btns" style="justify-content:center"><button class="bn" id="gcopy">🔗 Link copy করো</button>${g.host ? '<button class="pri bn" id="gstart">▶ Game শুরু করো</button>' : ''}</div>
        <p class="bn mut" id="gnet" role="alert" style="text-align:center">${g.host ? '' : 'Host শুরু করলেই game চালু হবে।'}</p><h2 class="bn" id="gct"></h2><div class="gps" id="gps"></div>`;
      el('gcopy').onclick = async () => { try { await navigator.clipboard.writeText(link); el('gcopy').textContent = '✓ Copy হয়েছে'; } catch (e) { prompt('Link', link); } };
      if (g.host) el('gstart').onclick = e => act('start', {}, e.currentTarget);
    } else if (g.st === 'wait') $app.innerHTML = `<div class="gwait"><p class="bn">তৈরি হও!</p><div class="gcount" id="gsec"></div></div><p id="gnet" class="bn"></p>`;
    else if (g.st === 'q' || g.st === 'show') {
      const q = g.q, show = g.st === 'show', ok = show && g.pick === q.a, w = show && COURSES[g.info.c].words[q.id];
      $app.innerHTML = `<div class="gplay ${show ? 'over' : ''}">${top()}${show ? '' : '<div class="gclock"><div class="bar"><i id="gbar"></i></div><b id="gsec"></b></div>'}
        <div class="gask"><div class="gw">${esc(q.w)}</div><p class="bn">${q.k === 'bn' ? 'এর বাংলা অর্থ কোনটি?' : 'এর synonym কোনটি?'}</p></div>
        <div class="gopts">${q.o.map((o, n) => `<button data-a="${n}" class="${q.k === 'bn' ? 'bn ' : ''}${show ? n === q.a ? 'right' : n === g.pick ? 'wrong' : 'dim' : n === mine ? 'picked' : ''}" ${show || mine !== null ? 'disabled' : ''}><i>${'ABCD'[n]}</i><span>${esc(o)}</span></button>`).join('')}</div>
        ${show ? `<div class="gres ${ok ? 'good' : 'badr'} bn" role="status"><b>${ok ? `✓ সঠিক! +${g.got}${g.row && g.row % 3 === 0 ? ' 🔥' : ''}` : g.pick === null ? '⏰ সময় শেষ' : '✗ ভুল'}</b>${w ? `<span>${esc(w.word)}: ${esc(w.bn)}</span>` : ''}</div>${board(g.ps)}` : '<p class="bn mut" id="gin" style="text-align:center"></p>'}<p id="gnet" class="bn" role="alert"></p></div>`;
      if (!show) $app.querySelectorAll('.gopts button').forEach(b => b.onclick = async () => {
        if (mine !== null) return; const i = g.i, r = g.r; mine = +b.dataset.a; b.classList.add('picked'); $app.querySelectorAll('.gopts button').forEach(x => x.disabled = true);
        if (!await act('ans', { i, a: mine }) && !await act('ans', { i, a: mine }) && here() && g.st === 'q' && g.i === i && g.r === r) { mine = null; b.classList.remove('picked'); $app.querySelectorAll('.gopts button').forEach(x => x.disabled = false); el('gnet').textContent = 'উত্তর যায়নি, আবার চাপো।'; }
      });
    } else {
      const s = seat(), words = g.bad.map(id => COURSES[g.info.c].words[id]).filter(Boolean), at = g.ps.findIndex(p => p.me), p3 = [1, 0, 2].filter(n => g.ps[n]), saved = ME || !DB;
      if (s.done !== g.r) { sit({ ...s, done: g.r }); if (saved) { useCourse(g.info.c); words.forEach(w => setWeak(w.id)); } }
      $app.innerHTML = `<a href="#/play">← Vocab Game</a><section class="ghero"><h1 class="bn">🏆 ফলাফল</h1><p class="bn">${what()}</p><div class="podium">${p3.map(n => `<div class="p${n + 1}"><span class="pm">${medal(n)}</span><b>${esc(g.ps[n].n)}</b><small>${g.ps[n].s}</small><i>${['1st', '2nd', '3rd'][n]}</i></div>`).join('')}</div></section>
        <div class="card bn" style="text-align:center">তুমি <b>${bnNum(at + 1)} নম্বরে</b> · ${g.ps[at].ok}/${g.n} সঠিক · ⭐ ${g.ps[at].s}</div>
        ${g.ps.length > 3 ? `<h2 class="bn">সবার score</h2>${board(g.ps, 99)}` : ''}
        ${g.host ? `<details class="fold" open><summary class="bn">🔁 একই key তে আবার খেলো</summary>${setupHTML(g.info)}<button class="pri bn" id="gagain" style="margin-top:12px">নতুন game →</button></details>` : '<p class="bn mut" style="text-align:center">Host আবার শুরু করলে এই page এই নতুন game আসবে।</p>'}<p id="gnet" class="bn" role="alert"></p>
        ${words.length ? `<h2 class="bn">যেগুলো ভুল হয়েছে (${words.length})</h2>${saved ? '<p class="bn mut">Weak words এ যোগ হয়েছে।</p>' : ''}<div class="list">${words.map(w => `<div class="row"><div><div class="w">${esc(w.word)}</div><div>${esc(w.syn.join(', '))}</div><div class="mut bn">${esc(w.bn)}</div></div></div>`).join('')}</div>` : '<div class="card bn" style="text-align:center">🎉 একটাও ভুল নেই!</div>'}`;
      if (g.host) { const chosen = setupWire(g.info); el('gagain').onclick = e => act('again', chosen(), e.currentTarget); }
      window.scrollTo(0, 0);
    }
  }
  poll();
}
