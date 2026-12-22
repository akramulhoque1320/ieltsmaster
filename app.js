// ---------- state ----------
const KEY = 'vocab20-state';
const S = Object.assign({ known: {}, weak: {}, gp: {}, dn: {}, ppd: 4 }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const setKnown = (id, v) => { if (v) { S.known[id] = 1; delete S.weak[id]; } else delete S.known[id]; save(); };
const setWeak = id => { S.weak[id] = 1; delete S.known[id]; save(); };

// ---------- plan ----------
const PART = 15;                       // words per part, always 15
const PASS_DAY = 90;                   // day test: % needed
const PART_MISS = 1;                   // part test: at most 1 mistake (29/30)
const partNeed = nq => nq - PART_MISS;
const SEC_PER_Q = 40;                  // day test: 40 s per question
const PART_TWIST = 10;                 // part test = 15 tick + 15 write + 10 twisted = 40 marks
const partQ = n => n * 2 + Math.min(PART_TWIST, n);
const PART_MIN = 20;                   // part test time in minutes
let TIMER = null;
let perDay, NEW_DAYS, TOTAL_DAYS, REVISION;
function setPlan() {
  perDay = PART * S.ppd;               // 3 parts = 45 words, 4 parts = 60 words
  NEW_DAYS = Math.ceil(VOCAB.length / perDay);
  const a = Math.ceil(NEW_DAYS / 3);
  REVISION = { [NEW_DAYS + 1]: [1, a], [NEW_DAYS + 2]: [a + 1, 2 * a], [NEW_DAYS + 3]: [2 * a + 1, NEW_DAYS] };
  TOTAL_DAYS = NEW_DAYS + 3;
  const b = document.querySelector('.brand'); if (b) b.textContent = `📚 ${TOTAL_DAYS} Days Synonyms`;
}
setPlan();
const dayWords = d => {
  if (REVISION[d]) { const [a, b] = REVISION[d]; return VOCAB.slice((a - 1) * perDay, b * perDay); }
  return VOCAB.slice((d - 1) * perDay, d * perDay);
};
const dayParts = d => { const ws = dayWords(d), out = []; for (let i = 0; i < ws.length; i += PART) out.push(ws.slice(i, i + PART)); return out; };
const gid = ws => ws[0].id / PART;     // global part number, stable whatever the day size
const passed = ws => S.gp[gid(ws)];
const isDone = d => !!S.dn[`${S.ppd}-${d}`];
const dayOpen = d => d === 1 || isDone(d - 1);
const partOpen = (d, n) => n === 1 || !!passed(dayParts(d)[n - 2]);

// ---------- helpers ----------
const $app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (n, d) => d ? Math.round(n / d * 100) : 0;
const knownIn = ws => ws.filter(w => S.known[w.id]).length;
const speak = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; speechSynthesis.speak(u); } catch (e) {} };
window.speak = speak;

function getSet(key) {
  if (key === 'all') return { title: 'All words', words: VOCAB };
  if (key === 'weak') return { title: 'Weak words', words: VOCAB.filter(w => S.weak[w.id]) };
  const m = key.match(/^d(\d+)(?:p(\d+))?$/);
  const d = +m[1], p = m[2] ? +m[2] : 0;
  if (p) return { title: `Day ${d} · Part ${p}`, words: dayParts(d)[p - 1] || [], day: d, part: p };
  return { title: `Day ${d} Test`, words: dayWords(d), day: d };
}

const synLine = w => w.syn.map(x => `<span class="sy">${esc(x)}<small class="sb"> : ${esc(synBn(x))}</small></span>`).join('<span class="eq"> = </span>');
function rowHTML(w) {
  return `<div class="row ${S.known[w.id] ? 'known' : ''}" data-id="${w.id}">
    <input type="checkbox" ${S.known[w.id] ? 'checked' : ''} title="Mark as learned">
    <span class="sl">${w.id + 1}.</span>
    <div><div class="w">${esc(w.word)}</div>
      ${w.syn.length ? `<div class="syn">= ${synLine(w)}</div>` : ''}
      <div class="bn">${esc(w.bn)}</div></div>
    <button class="spk" onclick="speak(${esc(JSON.stringify(w.word))})">🔊</button>
  </div>`;
}
function bindRows(root) {
  root.querySelectorAll('.row input').forEach(cb => cb.onchange = () => {
    const row = cb.closest('.row'); setKnown(+row.dataset.id, cb.checked); row.classList.toggle('known', cb.checked);
  });
}

// ---------- views ----------
function home() {
  const k = Object.keys(S.known).length;
  let doneN = 0; for (let d = 1; d <= TOTAL_DAYS; d++) if (isDone(d)) doneN++;
  let next = 1; while (isDone(next) && next < TOTAL_DAYS) next++;
  let days = '';
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const ws = dayWords(d), rev = REVISION[d], parts = dayParts(d);
    const open = dayOpen(d);
    days += `<a class="day ${isDone(d) ? 'done' : ''} ${rev ? 'rev' : ''} ${open ? '' : 'lock'}" ${open ? `href="#/day/${d}"` : ''}>
      <div class="n">Day ${d} ${isDone(d) ? '✅' : open ? '' : '🔒'}</div>
      <div class="s">${rev ? `Revision: Day ${rev[0]}–${rev[1]}` : `#${ws[0].id + 1}–${ws[ws.length - 1].id + 1} · ${parts.length} part`}</div>
      <div class="s">${rev ? '' : `${parts.filter(passed).length}/${parts.length} part passed`}</div>
      <div class="bar"><i style="width:${pct(knownIn(ws), ws.length)}%"></i></div></a>`;
  }
  $app.innerHTML = `
    <h1>Cambridge Reading Synonyms in ${TOTAL_DAYS} Days</h1>
    <p class="mut bn">মোট ${VOCAB.length}টি synonym। প্রতিটা part এ ${PART}টা word। প্রতিদিন ${S.ppd}টা part (${perDay}টা word), দিন ১–${NEW_DAYS} নতুন word, শেষ ৩ দিন রিভিশন।</p>
    <div class="card bn"><b>প্রতিদিন কয়টা part?</b>
      <div class="btns">
        <button data-ppd="3" class="${S.ppd === 3 ? 'pri' : ''}">৩ part (৪৫ word) → ${Math.ceil(VOCAB.length / 45) + 3} দিন</button>
        <button data-ppd="4" class="${S.ppd === 4 ? 'pri' : ''}">৪ part (৬০ word) → ${Math.ceil(VOCAB.length / 60) + 3} দিন</button>
      </div>
      <span class="mut" style="font-size:13px">বদলালেও আপনার pass করা part গুলো হারাবে না।</span></div>
    <div class="stats">
      <div class="card stat"><b>${k}/${VOCAB.length}</b><span class="mut">Learned</span></div>
      <div class="card stat"><b>${doneN}/${TOTAL_DAYS}</b><span class="mut">Days done</span></div>
      <div class="card stat"><b>${Object.keys(S.weak).length}</b><span class="mut">Weak words</span></div>
    </div>
    <div class="bar"><i style="width:${pct(k, VOCAB.length)}%"></i></div>
    <div class="btns"><a class="btn pri" href="#/day/${next}">▶ Continue: Day ${next}</a></div>

    <h2>কিভাবে পড়বে</h2>
    <div class="card bn"><ol class="tips">
      <li><b>Part 1 (১৫টা word):</b> list পড়ো, 🔊 শোনো, মুখস্থ করো। তারপর 🃏 Flashcards।</li>
      <li><b>Part Test (৪০ প্রশ্ন, ৪০ মার্ক, ${PART_MIN} মিনিট):</b> Section A: ১৫টা টিক → Section B: ১৫টা synonym লেখা → Section C: ১০টা ঘুরিয়ে-পেঁচিয়ে synonym প্রশ্ন। তিন রকম প্রশ্ন আসবে:
        <br>✅ <b>টিক:</b> word দেখে সঠিক synonym এ টিক দাও
        <br>✍️ <b>লেখো:</b> word দেখে একটা synonym নিজে লেখো
        <br>🇧🇩 <b>বাংলা → English:</b> বাংলা অর্থ দেখে English word লেখো</li>
      <li><b>সময়:</b> প্রতিটা part test ${PART_MIN} মিনিট (৪০ প্রশ্ন)।</li>
      <li><b>৩৯/৪০ নিয়ম:</b> সর্বোচ্চ ১টা ভুল চলবে। ৪০ এর মধ্যে ৩৯ না পেলে পরের part খুলবে না। ভুলগুলো পড়ে আবার পুরো ৪০ মার্কের exam।</li>
      <li><b>সব part শেষ → Day Test:</b> পুরো দিনের সব word এর উপর exam। <b>${PASS_DAY}%+</b> পেলে পরের Day খুলবে।</li>
      <li><b>রিভিশন:</b> প্রতিদিন আগের দিনের Day Test আবার দাও, আর Weak list এর flashcards করো।</li>
    </ol></div>

    <h2>${TOTAL_DAYS}-day roadmap</h2>
    <div class="days">${days}</div>`;
  $app.querySelectorAll('[data-ppd]').forEach(b => b.onclick = () => { S.ppd = +b.dataset.ppd; save(); setPlan(); home(); });
}

function dayView(d) {
  if (!dayOpen(d)) { $app.innerHTML = `<a href="#/">← Plan</a><div class="card bn" style="margin-top:12px">🔒 Day ${d} বন্ধ। আগে Day ${d - 1} এর Day Test এ ${PASS_DAY}%+ পাও।<div class="btns"><a class="btn pri" href="#/day/${d - 1}">Day ${d - 1} এ যাও</a></div></div>`; return; }
  const parts = dayParts(d), rev = REVISION[d];
  const allPassed = parts.every(passed);
  const nDayQ = rev ? 40 : dayWords(d).length;
  const cards = parts.map((pw, i) => {
    const n = i + 1, open = partOpen(d, n), sc = passed(pw);
    return `<a class="pcard ${sc ? 'pass' : ''} ${open ? '' : 'lock'}" ${open ? `href="#/part/${d}/${n}"` : ''}>
      <div class="pn">Part ${n}</div>
      <div class="pi">${sc ? '✅' : open ? '📖' : '🔒'}</div>
      <div class="ps">#${pw[0].id + 1}–${pw[pw.length - 1].id + 1} · ${pw.length} words</div>
      <div class="ps">${sc ? `Passed ${sc}%` : open ? 'Open করো' : `আগের part এ ${partNeed(partQ(PART))}/${partQ(PART)} লাগবে`}</div></a>`;
  }).join('');
  $app.innerHTML = `
    <a href="#/">← Plan</a>
    <h1>Day ${d} ${rev ? '<span class="pill">Revision</span>' : ''} ${isDone(d) ? '✅' : ''}</h1>
    <p class="mut bn">${dayWords(d).length}টি word, ${parts.length}টি part। প্রতিটা part এ ${PART}টা word, test ${partQ(PART)}টা প্রশ্ন (${PART_MIN} মিনিট), পাস ${partNeed(partQ(PART))}/${partQ(PART)}।</p>
    <div class="pgrid">${cards}
      <a class="pcard final ${allPassed ? '' : 'lock'} ${isDone(d) ? 'pass' : ''}" ${allPassed ? `href="#/quiz/d${d}"` : ''}>
        <div class="pn">🏁 Day ${d} Test</div><div class="pi">${isDone(d) ? '✅' : allPassed ? '📝' : '🔒'}</div>
        <div class="ps">সব ${nDayQ}টা word · ${Math.round(nDayQ * SEC_PER_Q / 60)} মিনিট</div>
        <div class="ps">${isDone(d) ? 'Done!' : allPassed ? `${PASS_DAY}%+ পেলে Day ${d + 1} খুলবে` : `সব part pass করলে খুলবে (${parts.filter(passed).length}/${parts.length})`}</div></a>
    </div>
    <div class="btns">${d > 1 ? `<a class="btn" href="#/day/${d - 1}">← Day ${d - 1}</a>` : ''}${d < TOTAL_DAYS && isDone(d) ? `<a class="btn ok" href="#/day/${d + 1}">Day ${d + 1} →</a>` : ''}</div>`;
}

function partView(d, n, showAll) {
  const parts = dayParts(d);
  if (!dayOpen(d) || !parts[n - 1] || !partOpen(d, n)) { location.hash = `#/day/${d}`; return; }
  const ws = parts[n - 1], sc = passed(ws), mins = PART_MIN, nq = partQ(ws.length);
  const head = `<a href="#/day/${d}">← Day ${d}</a>
    <h1>Day ${d} · Part ${n} ${sc ? `<span class="pill">Passed ${sc}%</span>` : ''}</h1>`;
  const startCard = `<div class="card bn" style="margin-top:14px;text-align:center">
      <b>${ws.length}টা word শেষ?</b><br><span class="mut">Test এ ${nq}টা প্রশ্ন (${nq} মার্ক), সময় ${mins} মিনিট, পাস করতে কমপক্ষে <b>${partNeed(nq)}/${nq}</b>।</span>
      <div class="btns" style="justify-content:center"><a class="btn pri" href="#/quiz/d${d}p${n}">📝 Test শুরু করো</a></div></div>`;
  if (showAll) {
    $app.innerHTML = `${head}<div class="btns"><button id="one">👆 একটা একটা করে দেখো</button></div>
      <div class="list">${ws.map(rowHTML).join('')}</div>${startCard}`;
    bindRows($app); document.getElementById('one').onclick = () => partView(d, n); return;
  }
  let i = 0;
  const draw = () => {
    if (i >= ws.length) {
      $app.innerHTML = `${head}<div class="card bn" style="text-align:center;padding:30px 16px"><div style="font-size:40px">🎉</div>
        <b>Part ${n} এর ${ws.length}টা word দেখা শেষ!</b><p class="mut">আরেকবার দেখতে চাইলে শুরু থেকে দেখো, নাহলে test দাও।</p>
        <div class="btns" style="justify-content:center"><button id="again">↺ শুরু থেকে</button><button id="all">📋 সব একসাথে</button><a class="btn pri" href="#/quiz/d${d}p${n}">📝 Test শুরু করো (${mins} মিনিট)</a></div></div>`;
      document.getElementById('again').onclick = () => { i = 0; draw(); };
      document.getElementById('all').onclick = () => partView(d, n, true);
      return;
    }
    const w = ws[i];
    $app.innerHTML = `${head}
      <p class="mut qhead"><span>Word ${i + 1}/${ws.length} · #${w.id + 1}</span><button id="all" style="padding:4px 10px;font-size:13px">📋 সব একসাথে</button></p>
      <div class="bar"><i style="width:${pct(i + 1, ws.length)}%"></i></div>
      <div class="card wordcard" id="wc">
        <div class="wsl">#${w.id + 1}</div>
        <div class="big">${esc(w.word)}</div>
        ${w.syn.length ? `<div class="wsyn">${w.syn.map(x => `<span>${esc(x)}<small> : ${esc(synBn(x))}</small></span>`).join('')}</div>` : ''}
        <div class="wbn bn">${esc(w.bn)}</div>
        <p class="mut" style="font-size:12px;margin:14px 0 0">কার্ডে tap করলে পরের word</p>
      </div>
      <div class="btns navbtns">
        <button id="prev" ${i === 0 ? 'disabled' : ''}>← আগের</button>
        <button id="spk">🔊</button>
        <button class="pri" id="next">${i === ws.length - 1 ? 'শেষ ✓' : 'পরের →'}</button>
      </div>`;
    const next = () => { i++; try { speechSynthesis.cancel(); } catch (e) {} draw(); };
    const prev = () => { if (i > 0) { i--; draw(); } };
    document.getElementById('next').onclick = next;
    document.getElementById('prev').onclick = prev;
    document.getElementById('spk').onclick = e => { e.stopPropagation(); speak(w.word); };
    document.getElementById('all').onclick = () => partView(d, n, true);
    const wc = document.getElementById('wc');
    wc.onclick = next;
    let x0 = null;
    wc.ontouchstart = e => { x0 = e.touches[0].clientX; };
    wc.ontouchend = e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) { e.preventDefault(); dx < 0 ? next() : prev(); } };
    document.onkeydown = e => { if (!document.getElementById('wc')) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); } if (e.key === 'ArrowLeft') prev(); };
  };
  draw();
}

function allView(letter = '', q = '') {
  const letters = [...new Set(VOCAB.map(w => w.letter))];
  $app.innerHTML = `<h1>All words <span class="mut" style="font-size:16px">(${VOCAB.length})</span></h1>
    <input type="search" id="q" placeholder="Search a word, synonym or Bangla meaning…" value="${esc(q)}">
    <div class="letters"><button data-l="" class="${!letter ? 'on' : ''}">All</button>${letters.map(l => `<button data-l="${l}" class="${l === letter ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div class="list" id="list"></div>`;
  const render = () => {
    const s = document.getElementById('q').value.trim().toLowerCase();
    const ws = VOCAB.filter(w => (!letter || w.letter === letter) && (!s || [w.word, ...w.syn, w.bn].join(' ').toLowerCase().includes(s)));
    const list = document.getElementById('list');
    list.innerHTML = ws.length ? ws.map(rowHTML).join('') : '<p class="mut">No match.</p>';
    bindRows(list);
  };
  document.getElementById('q').oninput = render;
  $app.querySelectorAll('.letters button').forEach(b => b.onclick = () => allView(b.dataset.l, document.getElementById('q').value));
  render();
}

function weakView() {
  const ws = VOCAB.filter(w => S.weak[w.id]);
  $app.innerHTML = `<h1>Weak words <span class="mut" style="font-size:16px">(${ws.length})</span></h1>
    <p class="mut bn">Flashcard এ "জানি না" দিলে বা test এ ভুল করলে word এখানে আসে। পরে ঠিক করলে চলে যায়।</p>
    ${ws.length ? `<div class="btns"><a class="btn pri" href="#/flash/weak">🃏 Flashcards</a><a class="btn pri" href="#/quiz/weak">📝 Test</a></div>
    <div class="list">${ws.map(rowHTML).join('')}</div>` : '<div class="card">🎉 No weak words right now.</div>'}`;
  bindRows($app);
}

const backOf = (set, key) => set.day ? (set.part ? `#/part/${set.day}/${set.part}` : `#/day/${set.day}`) : key === 'weak' ? '#/weak' : '#/all';

function flashView(key) {
  const set = getSet(key);
  let cards = set.words.slice(), i = 0, flipped = false, ok = 0;
  const back = backOf(set, key);
  const draw = () => {
    if (!cards.length) { $app.innerHTML = `<a href="${back}">← Back</a><div class="card">No cards.</div>`; return; }
    if (i >= cards.length) {
      $app.innerHTML = `<a href="${back}">← Back</a><h1>Done! 🎉</h1><div class="card">You knew <b>${ok}/${cards.length}</b> cards.</div>
        <div class="btns"><button class="pri" id="again">Again</button><a class="btn" href="#/quiz/${key}">📝 Take the test</a></div>`;
      document.getElementById('again').onclick = () => flashView(key); return;
    }
    const w = cards[i];
    $app.innerHTML = `<a href="${back}">← ${esc(set.title)}</a>
      <p class="mut">Card ${i + 1}/${cards.length} · #${w.id + 1} <button id="shuf" style="padding:3px 9px;font-size:12px">🔀 Shuffle</button></p><div class="bar"><i style="width:${pct(i, cards.length)}%"></i></div><br>
      <div class="card flash" id="fc">
        <div class="big">${esc(w.word)}</div>
        ${flipped ? `<div class="back">${w.syn.length ? `<div class="syn">= ${synLine(w)}</div>` : ''}<div class="bn">${esc(w.bn)}</div></div>` : '<p class="mut">Tap the card to see the answer</p>'}
      </div>
      <div class="btns" style="justify-content:center">
        <button onclick="speak(${esc(JSON.stringify(w.word))})">🔊</button>
        <button class="bad" id="no" ${flipped ? '' : 'disabled'}>✗ জানি না</button>
        <button class="ok" id="yes" ${flipped ? '' : 'disabled'}>✓ জানি</button>
      </div>`;
    document.getElementById('shuf').onclick = () => { cards = shuffle(cards); i = 0; flipped = false; draw(); };
    document.getElementById('fc').onclick = () => { flipped = !flipped; draw(); };
    document.getElementById('yes').onclick = () => { setKnown(w.id, true); ok++; i++; flipped = false; draw(); };
    document.getElementById('no').onclick = () => { setWeak(w.id); i++; flipped = false; draw(); };
  };
  draw();
}

// ---------- exam ----------
const norm = s => s.toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[’']/g, '').replace(/[^a-z0-9%]+/g, ' ').trim()
  .replace(/^(to|a|an|the) /, '').replace(/ +/g, ' ');
const forms = list => list.flatMap(s => s.includes('/') ? [s, ...expandSlash(s)] : [s]).map(norm).filter(Boolean);
function expandSlash(s) { // "own a business/company" -> "own a business", "own a company"
  const m = s.match(/^(.*?)(\S+)\/(\S+)(.*)$/); return m ? [m[1] + m[2] + m[4], m[1] + m[3] + m[4]] : [];
}
function lev(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
  {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
  }
  return dp[a.length][b.length];
}
function checkTyped(input, accepted) {
  const x = norm(input); if (!x) return { ok: false };
  for (const a of forms(accepted)) {
    if (x === a) return { ok: true };
    const tol = a.length >= 9 ? 2 : a.length >= 4 ? 1 : 0;
    if (tol && lev(x, a) <= tol) return { ok: true, typo: a };
  }
  return { ok: false };
}
const shortish = s => s.split(' ').length <= 3 && s.length <= 24;

function makeQuestion(w, want) {
  const own = new Set([w.word, ...w.syn].map(norm));
  const types = [];
  if (w.syn.length) types.push('mcq');
  if (w.syn.some(shortish) || shortish(w.word)) types.push('write');
  types.push('twist');
  if (shortish(w.word)) types.push('bn');
  const type = types.includes(want) ? want : types[Math.random() * types.length | 0] || 'mcq';
  if (type === 'mcq') {
    const answer = w.syn[Math.random() * w.syn.length | 0];
    const wrong = [];
    for (const o of shuffle(VOCAB)) {
      if (wrong.length === 3) break;
      if (!o.syn.length || own.has(norm(o.word)) || o.syn.some(s => own.has(norm(s)))) continue;
      const c = o.syn[0]; if (!wrong.includes(c) && c !== answer) wrong.push(c);
    }
    return { type, tag: '✅ টিক দাও', prompt: `“${w.word}” এর synonym কোনটি?`, answer, opts: shuffle([answer, ...wrong]) };
  }
  if (type === 'twist') return twistQuestion(w, own);
  if (type === 'write') {
    if (!w.syn.some(shortish)) // only long synonyms: show the synonym, write the main word
      return { type, tag: '✍️ লেখো', prompt: `“${w.syn[0]}” এর synonym word টা লেখো`, accepted: [w.word], hint: w.word };
    const hintWord = w.syn.filter(shortish).sort((a, b) => a.length - b.length)[0];
    return { type, tag: '✍️ লেখো', prompt: `“${w.word}” এর একটা synonym লেখো`, accepted: w.syn, hint: hintWord };
  }
  return { type, tag: '🇧🇩 বাংলা → English', prompt: `${w.bn}`, sub: 'এই বাংলা অর্থের English word লেখো', accepted: [w.word, ...w.syn], hint: w.word, bn: true };
}
// pick options from other groups that share nothing with this word's group
function others(own, n, pickFn, avoid = []) {
  const out = [];
  for (const o of shuffle(VOCAB)) {
    if (out.length === n) break;
    if (own.has(norm(o.word)) || o.syn.some(x => own.has(norm(x)))) continue;
    const c = pickFn(o); if (c && !out.includes(c) && !avoid.includes(c)) out.push(c);
  }
  return out;
}
function twistQuestion(w, own) {
  const group = [w.word, ...w.syn];
  const kinds = ['rev'];
  if (group.length >= 3) kinds.push('syn2', 'odd');
  const kind = kinds[Math.random() * kinds.length | 0];
  const tag = '🔄 ঘুরিয়ে-পেঁচিয়ে';
  if (kind === 'rev') {
    const s = w.syn[Math.random() * w.syn.length | 0];
    const opts = shuffle([w.word, ...others(own, 3, o => o.word)]);
    return { type: 'mcq', tag, prompt: `“${s}” কোন word এর synonym?`, answer: w.word, opts };
  }
  if (kind === 'syn2') {
    const s = w.syn[Math.random() * w.syn.length | 0];
    const answer = shuffle(group.filter(x => x !== s))[0];
    const opts = shuffle([answer, ...others(own, 3, o => o.syn[0] || o.word)]);
    return { type: 'mcq', tag, prompt: `“${s}” এর সাথে কোনটি একই অর্থের?`, answer, opts };
  }
  const three = shuffle(group).slice(0, 3);
  const answer = others(own, 1, o => o.syn[0] || o.word)[0];
  return { type: 'mcq', tag, prompt: 'কোনটি বাকি তিনটির synonym নয়? (odd one out)', answer, opts: shuffle([...three, answer]) };
}
const hintText = h => h.split(' ').map(t => t[0] + ' _'.repeat(Math.max(0, t.replace(/[^a-z]/gi, '').length - 1))).join('   ');

function quizView(key) {
  const set = getSet(key);
  if (set.day && (!dayOpen(set.day) || (set.part ? !partOpen(set.day, set.part) : !dayParts(set.day).every(passed)))) { location.hash = `#/day/${set.day}`; return; }
  const max = set.part || (set.day && !REVISION[set.day]) ? set.words.length : key === 'all' ? 50 : REVISION[set.day] ? 40 : 30;
  let qs, plan, sections = null;
  if (set.part) {
    // Section A: every word as tick, Section B: every word as write, Section C: twisted synonym questions
    const A = shuffle(set.words), B = shuffle(set.words), C = shuffle(set.words).slice(0, Math.min(PART_TWIST, set.words.length));
    qs = [...A, ...B, ...C];
    plan = [...A.map(() => 'mcq'), ...B.map(() => 'write'), ...C.map(() => 'twist')];
    sections = [[0, A.length, 'Section A · টিক দাও'], [A.length, A.length + B.length, 'Section B · synonym লেখো'], [A.length + B.length, qs.length, 'Section C · ঘুরিয়ে-পেঁচিয়ে']];
  } else {
    qs = shuffle(set.words).slice(0, Math.min(set.words.length, max));
    plan = shuffle(qs.map((_, i) => ['mcq', 'write', 'bn', 'twist'][i % 4]));
  }
  let i = 0, score = 0, ended = false;
  const wrongs = [];
  const back = backOf(set, key);
  const timed = !!set.day;
  let left = set.part ? PART_MIN * 60 : qs.length * SEC_PER_Q;
  const fmt = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  if (timed) {
    clearInterval(TIMER);
    TIMER = setInterval(() => {
      left--; const el = document.getElementById('clock'); if (el) { el.textContent = '⏱ ' + fmt(left); el.classList.toggle('hurry', left <= 60); }
      if (left <= 0) { clearInterval(TIMER); for (; i < qs.length; i++) wrongs.push(qs[i]); result(true); }
    }, 1000);
  }
  const draw = () => {
    if (!qs.length) { $app.innerHTML = `<a href="${back}">← Back</a><div class="card">No questions.</div>`; return; }
    if (i >= qs.length) return result();
    const w = qs[i], q = makeQuestion(w, plan[i]);
    $app.innerHTML = `<a href="${back}">← ${esc(set.title)}</a>
      <p class="mut qhead"><span>Question ${i + 1}/${qs.length} · Score ${score}</span>${timed ? `<b id="clock" class="clock">⏱ ${fmt(left)}</b>` : ''}</p><div class="bar"><i style="width:${pct(i, qs.length)}%"></i></div>
      ${sections ? `<div class="secbar">${sections.map(([a, b, t]) => `<span class="${i >= a && i < b ? 'on' : i >= b ? 'past' : ''}">${t.split(' · ')[0]} (${b - a})</span>`).join('')}</div>
        ${sections.some(([a]) => a === i && i > 0) ? `<div class="card bn secnote">➡️ এখন ${sections.find(([a]) => a === i)[2]}</div>` : ''}` : ''}
      <div class="card" style="margin-top:14px"><span class="pill">${q.tag}</span>
        <div class="q ${q.bn ? 'bn' : ''}">${esc(q.prompt)}</div>${q.sub ? `<p class="mut bn" style="margin:0">${q.sub}</p>` : ''}
        ${q.type === 'mcq'
          ? `<div class="opts">${q.opts.map(o => `<button>${esc(o)}</button>`).join('')}</div>`
          : `<input class="ans" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="এখানে English এ লেখো…">
             <p class="mut" id="hint" style="min-height:1.4em;letter-spacing:1px"></p>
             <div class="btns"><button class="pri" id="chk">Check ✓</button><button id="hb">💡 Hint</button><button id="skip">জানি না</button></div>`}
        <div id="fb"></div></div>`;
    const finish = (ok, note) => {
      if (ok) { score++; setKnown(w.id, true); } else { setWeak(w.id); wrongs.push(w); }
      document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'badfb'}"><b>${ok ? '✓ সঠিক!' : '✗ ভুল'}</b>${note ? ` <span class="mut">${note}</span>` : ''}
        <p class="bn" style="margin:6px 0 0"><b>${esc(w.word)}</b> = ${synLine(w)}<br>${esc(w.bn)}</p></div>
        <button class="pri" id="nx" style="margin-top:10px">Next →</button>`;
      const nx = document.getElementById('nx'); nx.onclick = () => { i++; draw(); }; nx.focus();
    };
    if (q.type === 'mcq') {
      const btns = [...$app.querySelectorAll('.opts button')];
      btns.forEach((b, idx) => b.onclick = () => {
        const ok = q.opts[idx] === q.answer;
        btns.forEach((x, j) => { x.disabled = true; if (q.opts[j] === q.answer) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        finish(ok);
      });
    } else {
      const inp = document.getElementById('ans'); inp.focus();
      let hinted = false;
      const lock = () => { inp.disabled = true; ['chk', 'hb', 'skip'].forEach(id => document.getElementById(id).disabled = true); };
      const submit = () => {
        if (!inp.value.trim()) return inp.focus();
        const r = checkTyped(inp.value, q.accepted); lock();
        inp.classList.add(r.ok ? 'okin' : 'badin');
        finish(r.ok, r.typo ? `(বানান: ${r.typo})` : hinted && r.ok ? '(hint নিয়ে)' : '');
      };
      document.getElementById('chk').onclick = submit;
      inp.onkeydown = e => { if (e.key === 'Enter') submit(); };
      document.getElementById('hb').onclick = () => { hinted = true; document.getElementById('hint').textContent = hintText(q.hint); inp.focus(); };
      document.getElementById('skip').onclick = () => { lock(); finish(false); };
    }
  };
  const result = (timeUp) => {
    if (ended) return; ended = true; clearInterval(TIMER);
    wrongs.forEach(w => setWeak(w.id));
    const p = pct(score, qs.length);
    const needMarks = set.part ? partNeed(qs.length) : Math.ceil(qs.length * PASS_DAY / 100);
    const pass = score >= needMarks;
    const uniqW = [...new Set(wrongs)];
    const nParts = set.day ? dayParts(set.day).length : 0;
    if (pass && set.part) { const g = gid(set.words); S.gp[g] = Math.max(S.gp[g] || 0, p); save(); }
    if (pass && set.day && !set.part) { S.dn[`${S.ppd}-${set.day}`] = 1; save(); }
    $app.innerHTML = `<a href="${back}">← Back</a>${timeUp ? '<p class="bn" style="color:var(--bad);font-weight:600">⏱ সময় শেষ! বাকি প্রশ্নগুলো ভুল ধরা হয়েছে।</p>' : ''}<h1>Score: ${score}/${qs.length} মার্ক (${p}%)</h1>
      <div class="card bn">${pass ? (set.part ? (set.part < nParts ? `🎉 পাস! Part ${set.part + 1} খুলে গেছে।` : `🎉 সব part শেষ! এবার Day ${set.day} Test দাও।`) : set.day ? `🎉 Day ${set.day} done! Day ${set.day + 1} খুলে গেছে।` : '🎉 দারুণ!') : `❌ Fail। পাস করতে <b>${needMarks}/${qs.length}</b> লাগবে, পেয়েছ ${score}। পরের ধাপে যাওয়া যাবে না।<br>নিচের ${uniqW.length}টা ভুল word ভালো করে পড়ো, তারপর আবার ${qs.length} মার্কের exam দাও।`}</div>
      <div class="btns">${pass ? '<button id="again">Retry</button>' : ''}
      ${set.part && pass ? (set.part < nParts ? `<a class="btn ok" href="#/part/${set.day}/${set.part + 1}">Next: Part ${set.part + 1} →</a>` : `<a class="btn ok" href="#/quiz/d${set.day}">🏁 Day ${set.day} Test →</a>`) : ''}
      ${!pass && set.day ? `<a class="btn" href="${set.part ? `#/part/${set.day}/${set.part}` : `#/day/${set.day}`}">📖 পুরো part আবার পড়ো</a>` : ''}
      ${set.day && !set.part && pass && set.day < TOTAL_DAYS ? `<a class="btn ok" href="#/day/${set.day + 1}">Day ${set.day + 1} →</a>` : ''}</div>
      ${uniqW.length ? `<h2>${pass ? 'ভুলগুলো' : '📖 এগুলো পড়ো'} (${uniqW.length}টা word)</h2><div class="list">${uniqW.map(rowHTML).join('')}</div>` : ''}
      ${!pass ? `<div class="card bn" style="margin-top:14px;text-align:center"><b>ভুলগুলো পড়া শেষ?</b><div class="btns" style="justify-content:center"><button class="pri" id="again2">📝 আবার ${qs.length} মার্কের exam দাও</button></div></div>` : ''}`;
    const ag = document.getElementById('again') || document.getElementById('again2'); ag.onclick = () => quizView(key);
    const ag2 = document.getElementById('again2'); if (ag2) ag2.onclick = () => quizView(key);
    bindRows($app);
  };
  draw();
}

// ---------- router ----------
function route() {
  const [, view, arg, arg2] = (location.hash || '#/').split('/');
  window.scrollTo(0, 0); clearInterval(TIMER);
  if (view === 'day' && +arg >= 1 && +arg <= TOTAL_DAYS) return +arg2 ? (location.hash = `#/part/${arg}/${arg2}`) : dayView(+arg);
  if (view === 'part' && +arg >= 1 && +arg <= TOTAL_DAYS) return partView(+arg, +arg2 || 1);
  if (view === 'all') return allView();
  if (view === 'weak') return weakView();
  if (view === 'flash') return flashView(arg || 'all');
  if (view === 'quiz') return quizView(arg || 'all');
  home();
}
addEventListener('hashchange', route);
route();
