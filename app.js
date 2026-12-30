// ---------- state ----------
const fresh = () => ({ known: {}, weak: {}, gp: {}, pr: {}, dn: {}, ppd: 4 });
const ROOT = {};                       // vocab progress sits at the top level, ROOT.l is listening, ROOT.g is GRE with the user's own sentences, ROOT.r is grammar, reading, writing and speaking
// read what is stored into the same objects. Done again on every page change, so a second open tab never saves old progress over new
function load() {
  const d = JSON.parse(localStorage.getItem(storeKey()) || '{}'), put = (o, x) => { for (const k in o) if (k !== 'l' && k !== 'g' && k !== 'r') delete o[k]; const { l, g, r, ...rest } = x; return Object.assign(o, rest); };
  put(ROOT, { ...fresh(), ...d });
  ROOT.l = put(ROOT.l || {}, { ...fresh(), ...d.l });
  ROOT.g = put(ROOT.g || {}, { ...fresh(), sent: {}, ...d.g });
  ROOT.r = put(ROOT.r || {}, { gp: {}, tx: {}, dn: {}, wk: {}, ...d.r });
}
load();
const save = () => { localStorage.setItem(storeKey(), JSON.stringify(ROOT)); syncSoon(); };
const COURSES = { v: { name: 'Vocab', words: VOCAB, st: ROOT }, l: { name: 'Listening', words: LISTEN, st: ROOT.l }, g: { name: 'Vocab', words: GRE, st: ROOT.g } };
let S = ROOT, WORDS = VOCAB, H = '#/v', LIS = false, GR = false; // current course: progress, words, link prefix, is it listening / GRE
function useCourse(c) { S = COURSES[c].st; WORDS = COURSES[c].words; H = `#/${c}`; LIS = c === 'l'; GR = c === 'g'; setPlan(); }
const setKnown = (id, v) => { if (v) { S.known[id] = 1; delete S.weak[id]; } else delete S.known[id]; save(); };
const setWeak = id => { S.weak[id] = 1; delete S.known[id]; save(); };

// ---------- plan ----------
const PART = 15;                       // words per part, always 15
const passDay = () => LIS ? 95 : 90;   // day test: % needed
const partNeed = nq => nq - Math.max(1, Math.round(nq / 15)); // part test: 2 mistakes allowed in 30
const REDO_OVER = 2;                   // listening: more mistakes than this in section A -> those words again before section B
const qSec = () => LIS ? 20 : 15, daySec = () => LIS ? 20 : 12;   // seconds for one question: part tests (and part 1+2 tests), day tests. Spelling takes longer than a tick
const OVER_MS = 2200;                  // time over: the right answer stays this long, then the next question
// part test. Listening and GRE: every word twice. Vocab: every synonym of every word once + one sentence for every word
const partQ = ws => LIS || GR ? ws.length * 2 : ws.reduce((n, w) => n + w.syn.length + 1, 0);
let TIMER = null;
let perDay, NEW_DAYS, TOTAL_DAYS, REVISION;
function setPlan() {
  perDay = PART * S.ppd;               // 3 parts = 45 words, 4 parts = 60 words
  NEW_DAYS = Math.ceil(WORDS.length / perDay);
  const a = Math.ceil(NEW_DAYS / 3);
  REVISION = { [NEW_DAYS + 1]: [1, a], [NEW_DAYS + 2]: [a + 1, 2 * a], [NEW_DAYS + 3]: [2 * a + 1, NEW_DAYS] };
  TOTAL_DAYS = NEW_DAYS + 3;
}
setPlan();
const dayWords = d => {
  if (REVISION[d]) { const [a, b] = REVISION[d]; return WORDS.slice((a - 1) * perDay, b * perDay); }
  return WORDS.slice((d - 1) * perDay, d * perDay);
};
const dayParts = d => { const ws = dayWords(d), out = []; for (let i = 0; i < ws.length; i += PART) out.push(ws.slice(i, i + PART)); return out; };
const gid = ws => ws[0].id / PART;     // global part number, stable whatever the day size
const passed = ws => S.gp[gid(ws)];
const isDone = d => !!S.dn[`${S.ppd}-${d}`];
const dayOpen = d => ALL_OPEN || d === 1 || isDone(d - 1);
// what has to be passed in a day, in order. Listening also has a 30-mark test after every two parts
function daySteps(d) {
  const parts = dayParts(d), out = [];
  parts.forEach((ws, i) => {
    out.push({ n: i + 1, ws, done: !!passed(ws), name: `Part ${i + 1}`, href: `${H}/part/${d}/${i + 1}` });
    if (LIS && !REVISION[d] && i % 2) out.push({ pair: (i + 1) / 2, ws: [...parts[i - 1], ...ws], done: !!S.pr[gid(parts[i - 1])], name: `Part ${i} + ${i + 1} Test`, href: `${H}/quiz/d${d}c${(i + 1) / 2}` });
  });
  out.forEach((x, k) => x.open = ALL_OPEN || x.done || k === 0 || out[k - 1].done);
  return out;
}
const pairMarks = ws => Math.min(30, ws.length * 2);
const halfMarks = ws => Math.min(50, ws.length * 2);
// listening day test: two halves of up to 50 marks
const dayHalves = d => { const ws = REVISION[d] ? shuffle(dayWords(d)).slice(0, 100) : dayWords(d), m = d && dayParts(d).length === 4 && !REVISION[d] ? 2 * PART : Math.ceil(ws.length / 2); return [ws.slice(0, m), ws.slice(m)]; };
const dayMarks = d => LIS ? dayHalves(d).reduce((n, h) => n + halfMarks(h), 0) : REVISION[d] ? 40 : dayWords(d).length;
const dayReady = d => ALL_OPEN || isDone(d) || daySteps(d).every(x => x.done);
const partOpen = (d, n) => daySteps(d).find(x => x.n === n).open;

// ---------- helpers ----------
const $app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (n, d) => d ? Math.round(n / d * 100) : 0;
const knownIn = ws => ws.filter(w => S.known[w.id]).length;
// Listening words have recorded files (audio/l/, a British woman and man in turn), the same on every device. One player for all,
// because iPhones only let a player that was started by a tap go on by itself. If a file does not come, the voice of the device speaks
const CLIPS = false;                    // true once the files are in audio/l/
const NO_CLIP = new Set(''.split(' '));   // no clean recording of these: the voice of the device says them
const voicer = new Audio(); let sayNo = 0;
const clip = t => `audio/l/${t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.mp3`;
const hasClip = t => CLIPS && !NO_CLIP.has(clip(t).slice(8, -4));
const hush = () => { sayNo++; voicer.onerror = voicer.onplaying = null; voicer.pause(); try { speechSynthesis.cancel(); } catch (e) {} };
const clips = new Map();                // address -> the file itself, loaded before it is asked for ('' while loading)
const fetchClips = ws => ws.forEach(w => { const u = clip(w.word); if (clips.has(u) || !hasClip(w.word)) return; clips.set(u, '');
  fetch(u).then(r => r.ok && /audio/.test(r.headers.get('content-type')) ? r.blob() : Promise.reject()).then(b => clips.set(u, URL.createObjectURL(b))).catch(() => clips.delete(u)); });
const SAY_WAIT = 2500;                 // no sound after this long: another way is tried
// heard() is called once, when the sound really begins (or when it clearly will not come), so a test clock never runs before the word is heard
function speak(t, rate = 1, heard) {
  let busy = false; try { busy = speechSynthesis.speaking || speechSynthesis.pending; } catch (e) {}
  hush(); const no = sayNo; let told = false; const on = () => { if (!told && no === sayNo) { told = true; if (heard) heard(); } };
  if (!LIS || !hasClip(t)) return deviceSpeak(t, rate, on, no, busy);
  let gone = false, begun = false; const other = e => { if (no !== sayNo || gone || begun || e && e.name === 'AbortError') return; gone = true; voicer.pause(); deviceSpeak(t, rate, on, no); };
  voicer.onplaying = () => { begun = true; on(); }; voicer.onerror = other;
  voicer.src = clips.get(clip(t)) || clip(t); voicer.defaultPlaybackRate = voicer.playbackRate = Math.max(rate, .6); voicer.preservesPitch = voicer.webkitPreservesPitch = true;
  const p = voicer.play(); if (p) p.catch(other); setTimeout(other, SAY_WAIT);
}
let british = null, saying = null;     // `saying` keeps the sentence alive: Chrome drops it, and its events, otherwise
const pickVoice = () => { try { const v = speechSynthesis.getVoices().filter(x => /^en[-_]GB/i.test(x.lang)); british = v.find(x => /google|natural|online|enhanced|premium/i.test(x.name)) || v[0] || null; } catch (e) {} };
function deviceSpeak(t, rate = 1, on = () => {}, no = sayNo, busy = false) {
  let begun = false;
  const say = own => { if (no !== sayNo || begun) return; try { if (!british) pickVoice(); speechSynthesis.resume(); const u = saying = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; const v = own ? speechSynthesis.getVoices().find(x => x.localService && /^en/i.test(x.lang)) : british; if (v) u.voice = v; u.rate = rate; u.onstart = () => { begun = true; on(); }; speechSynthesis.speak(u); } catch (e) {} };
  if (busy) setTimeout(() => say(), 80); else say();   // Chrome swallows a word said in the same moment as the one before is stopped
  setTimeout(() => { if (begun || no !== sayNo) return; try { speechSynthesis.cancel(); } catch (e) {} setTimeout(() => say(true), 80); }, 1500);   // silent: once more, with a voice that needs no internet
  setTimeout(on, SAY_WAIT);
}
if ('speechSynthesis' in window) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) {} }
window.speak = speak;
const canSpeak = 'speechSynthesis' in window;

function getSet(key) {
  if (key === 'all') return { title: 'All words', words: WORDS };
  if (key === 'weak') return { title: 'Weak words', words: WORDS.filter(w => S.weak[w.id]) };
  const m = key.match(/^d(\d+)(?:([pc])(\d+))?$/);
  const d = +m[1], p = m[2] === 'p' ? +m[3] : 0;
  if (m[2] === 'c') { const x = daySteps(d).find(x => x.pair === +m[3]); return { title: x ? `Day ${d} · ${x.name}` : '', words: x ? x.ws : [], day: d, pair: +m[3], open: !!x && x.open }; }
  if (p) return { title: `Day ${d} · Part ${p}`, words: dayParts(d)[p - 1] || [], day: d, part: p };
  return { title: `Day ${d} Test`, words: dayWords(d), day: d };
}

const altLine = w => w.alt && w.alt.length ? `<span class="mut">এভাবেও ঠিক: ${w.alt.map(esc).join(', ')}</span>` : '';
// GRE words also have an English meaning and an example sentence
const inText = w => { const k = w.word.replace(/[ey]$/, '').slice(0, Math.max(4, w.word.length - 3)), i = w.ex.toLowerCase().indexOf(k); return i < 0 ? null : [w.ex.slice(0, i), w.ex.slice(i).match(new RegExp(`^.{${k.length}}[a-z-]*`))[0]]; };
const exLine = w => { if (w.eg) return `<div class="ex eg"><button class="spk" aria-label="Sentence শোনো" onclick="event.stopPropagation();speak(${esc(JSON.stringify(w.eg.join('')))})">🔊</button><div>${esc(w.eg[0])}<b>${esc(w.eg[1])}</b>${esc(w.eg[2])}<br><span class="mut bn">${esc(w.egBn)}</span></div></div>`;
  if (!w.ex) return ''; const t = inText(w), mine = ROOT.g.sent[w.id];
  return `<div class="ex"><span class="mut">${esc(w.en)}</span><br>${t ? `${esc(t[0])}<b>${esc(t[1])}</b>${esc(w.ex.slice(t[0].length + t[1].length))}` : esc(w.ex)}${mine ? `<br><span class="mine">✍️ ${esc(mine)}</span>` : ''}</div>`; };
const synLine = w => w.syn.map(x => `<span class="sy">${esc(x)}${w.ex ? '' : `<small class="sb"> : ${esc(synBn(x))}</small>`}</span>`).join('<span class="eq"> = </span>');
function rowHTML(w) {
  return `<div class="row ${S.known[w.id] ? 'known' : ''}" data-id="${w.id}">
    <input type="checkbox" ${S.known[w.id] ? 'checked' : ''} title="Mark as learned">
    <span class="sl">${w.id + 1}.</span>
    <div><div class="w">${esc(w.word)}</div>
      ${w.syn.length ? `<div class="syn">= ${synLine(w)}</div>` : ''}
      <div class="bn">${esc(w.bn)}</div>${altLine(w)}${exLine(w)}</div>
    <button class="spk" onclick="speak(${esc(JSON.stringify(w.word))})">🔊</button>
  </div>`;
}
function bindRows(root) {
  root.querySelectorAll('.row input').forEach(cb => cb.onchange = () => {
    const row = cb.closest('.row'); setKnown(+row.dataset.id, cb.checked); row.classList.toggle('known', cb.checked);
  });
}

// ---------- views ----------
const bnNum = n => String(n).replace(/\d/g, x => '০১২৩৪৫৬৭৮৯'[x]);
// what to do next in the current course: the first part not passed yet, then the day test
function nextTask() {
  let d = 1; while (isDone(d) && d < TOTAL_DAYS) d++;
  const steps = daySteps(d), at = steps.findIndex(x => !x.done), all = isDone(d);
  if (at < 0 || all) return { d, steps, at: steps.length, all, name: `Day ${d} Test`, href: `${H}/quiz/d${d}`, info: `${dayMarks(d)}টা প্রশ্ন, ${passDay()}% পেলে পাস` };
  const x = steps[at], nq = x.pair ? pairMarks(x.ws) : partQ(x.ws);
  return { d, steps, at, all, name: `Day ${d} · ${x.name}`, href: x.href, info: x.pair ? `${nq} মার্ক, ${partNeed(nq)} পেলে পাস` : `${x.ws.length}টা word দেখো, তারপর ${partQ(x.ws)}টা প্রশ্ন` };
}
const daysDone = () => { let n = 0; for (let d = 1; d <= TOTAL_DAYS; d++) if (isDone(d)) n++; return n; };

// answers per date, for "today" and the streak
const dateKey = (back = 0) => { const t = new Date(); t.setDate(t.getDate() - back); return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`; };
const logAnswer = () => { ROOT.log = ROOT.log || {}; ROOT.log[dateKey()] = (ROOT.log[dateKey()] || 0) + 1; save(); };
const todayN = () => (ROOT.log || {})[dateKey()] || 0;
function streak() { let n = 0, b = todayN() ? 0 : 1; while ((ROOT.log || {})[dateKey(b)]) { n++; b++; } return n; }

const ring = (p, inner, cls = '') => `<div class="ring ${cls}" role="img" aria-label="${p}%"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="v" cx="50" cy="50" r="43" pathLength="100" style="--p:${p}"/></svg><div class="in">${inner}</div></div>`;
// numbers count up from 0 when a page opens
function countUp() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $app.querySelectorAll('[data-n]').forEach(el => {
    const n = +el.dataset.n, t0 = performance.now();
    const step = t => { const k = Math.min(1, Math.max(0, (t - t0) / 700)); el.textContent = Math.round(n * (1 - (1 - k) ** 3)); if (k < 1 && el.isConnected) requestAnimationFrame(step); };
    if (n) requestAnimationFrame(step);
  });
}

function home() {
  const k = Object.keys(S.known).length, doneN = daysDone(), t = nextTask(), weakN = Object.keys(S.weak).length;
  let days = '';
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const rev = REVISION[d], steps = daySteps(d), open = dayOpen(d), done = isDone(d), now = d === t.d && !t.all;
    const p = done ? 100 : !open ? 0 : pct(steps.filter(x => x.done).length, steps.length + 1);
    const label = done ? 'শেষ' : now ? 'এখন' : rev ? 'রিভিশন' : '';
    days += `<a class="node ${done ? 'done' : ''} ${now ? 'now' : ''} ${rev ? 'rev' : ''} ${open ? '' : 'lock'}" style="--p:${p};--i:${d}" ${open ? `href="${H}/day/${d}"` : 'aria-disabled="true"'} title="Day ${d}${rev ? `: Day ${rev[0]}–${rev[1]} রিভিশন` : ''}">
      <span class="dot"><b>${done ? '✓' : d}</b></span><small class="bn">${label || `Day ${d}`}</small></a>`;
  }
  const steps = REVISION[t.d] ? '' : `<div class="path">${t.steps.map((x, n) => `<i class="${x.pair ? 'sq ' : ''}${x.done ? 'ok' : n === t.at ? 'on' : ''}" title="${x.name}">${x.done ? '✓' : x.pair ? pairMarks(x.ws) : x.n}</i>`).join('')}<i class="${t.all ? 'ok' : t.at === t.steps.length ? 'on' : ''}">🏁</i></div>`;
  $app.innerHTML = `
    ${GR ? '<a href="#/">← Home</a>' : LIS ? '<a href="#/listen">← Listening</a>' : '<a href="#/ielts">← IELTS</a>'}
    <section class="hero">
      <div class="htxt">
        <p class="bn mut">${t.all ? 'সব দিন শেষ! আবার ঝালিয়ে নাও' : t.at === 0 && t.d === 1 ? 'এখান থেকে শুরু করো' : 'এখন তোমার কাজ'}</p>
        <h1>${t.name}</h1>
        <p class="bn mut">${t.info}</p>
        ${steps}
        <a class="btn pri go bn" href="${t.href}">${t.at === 0 && t.d === 1 ? 'শুরু করো' : 'চালিয়ে যাও'} →</a>
      </div>
      ${ring(pct(k, WORDS.length), `<b><span data-n="${k}">${k}</span></b><small class="bn">/ ${WORDS.length} শেখা</small>`)}
    </section>
    ${LIS ? '' : `<a class="tile gcard" href="#/play/${GR ? 'g' : 'v'}${t.d}"><span class="ti">🎮</span><div><b>Vocab Game</b><small class="bn">এই word গুলো নিয়ে বন্ধুদের সাথে খেলো</small></div><span class="ar">→</span></a>`}
    <div class="facts bn">
      <div><b data-n="${todayN()}">${todayN()}</b>আজকের উত্তর</div>
      <div><b data-n="${streak()}">${streak()}</b>টানা দিন ${streak() ? '🔥' : ''}</div>
      <div><b data-n="${TOTAL_DAYS - doneN}">${TOTAL_DAYS - doneN}</b>দিন বাকি</div>
      <a href="${H}/weak"><b data-n="${weakN}">${weakN}</b>Weak word →</a>
    </div>
    <h2 class="bn">${bnNum(TOTAL_DAYS)} দিনের পথ</h2>
    <div class="trail">${days}</div>
    <details class="fold bn"><summary>কিভাবে পড়বে</summary>
    <ol class="tips">
${LIS ? `      <li><b>Part 1 (১৫টা word):</b> card এ word, বাংলা অর্থ দেখো আর উচ্চারণ শোনো। বানানটা মুখস্থ করো।</li>
      <li><b>Part Test (৩০ প্রশ্ন, ৩০ মার্ক, প্রতি প্রশ্নে ${bnNum(qSec())} সেকেন্ড):</b> audio শুনে সঠিক spelling লিখবে।
        <br>🐢 <b>Section A (১৫টা):</b> একটু ধীরে বলবে
        <br>🎧 <b>Section B (১৫টা):</b> একই word, স্বাভাবিক speed এ
        <br>🔁 Section A তে ${REDO_OVER} টার বেশি ভুল হলে ভুল word গুলো আবার লিখতে হবে, তারপর Section B। এতে মার্ক যোগ হয় না, ঘড়িও থেমে থাকে।
        <br>একটা অক্ষর ভুল হলেও ভুল, আসল IELTS এর মতো। বড়/ছোট হাতের অক্ষরে সমস্যা নেই।</li>
` : GR ? `      <li><b>Part 1 (১৫টা word):</b> card এ synonym, বাংলা অর্থ, English meaning আর উদাহরণ sentence দেখো। তারপর word টা দিয়ে নিজে একটা sentence বানাও।</li>
      <li><b>Part Test (৩০ প্রশ্ন, ৩০ মার্ক, প্রতি প্রশ্নে ${bnNum(qSec())} সেকেন্ড):</b> ৩০টাই টিক।
        <br>✅ <b>Synonym (১০টা):</b> word দেখে synonym এ টিক দাও
        <br>🇧🇩 <b>বাংলা (১০টা):</b> বাংলা অর্থ দেখে word এ টিক দাও
        <br>✏️ <b>Sentence (১০টা):</b> ফাঁকা জায়গায় কোন word বসবে, টিক দাও</li>
` : `      <li><b>Part 1 (১৫টা word):</b> প্রতিটা word এর সব synonym আর একটা সহজ sentence পড়ো, 🔊 শোনো, মুখস্থ করো।</li>
      <li><b>Part Test (সবগুলোই টিক, প্রতি প্রশ্নে ${bnNum(qSec())} সেকেন্ড):</b> কিছু লিখতে হবে না। synonym যত বেশি, প্রশ্নও তত বেশি।
        <br>✅ <b>সব synonym:</b> part এর প্রতিটা synonym থেকে একটা করে প্রশ্ন, সোজা আর ঘুরিয়ে
        <br>✏️ <b>Sentence (১৫টা):</b> ফাঁকা জায়গায় কোন word বসবে, টিক দাও</li>
`}      <li><b>সময়:</b> part test এ প্রতি প্রশ্নে ${bnNum(qSec())} সেকেন্ড, Day Test এ ${bnNum(daySec())} সেকেন্ড। সময় শেষ হলে উত্তরটা ভুল ধরা হবে আর পরের প্রশ্ন নিজে থেকেই আসবে।</li>
${LIS ? `      <li><b>পাস ২৮/৩০:</b> সর্বোচ্চ ২টা ভুল চলবে। বেশি ভুল হলে শেষে শুধু ভুল word গুলো আবার দেবে, সব ঠিক হলেই পাস। পুরো test আবার দিতে হবে না। সব test এ একই নিয়ম।</li>
      <li><b>Part 1 + 2 Test (৩০ মার্ক):</b> দুইটা part পাস করলে মিলিয়ে ৩০ মার্কের test, পাস ২৮। তারপর Part 3, Part 4, আর Part 3 + 4 Test।</li>
      <li><b>Day Test (১০০ মার্ক):</b> দুই ভাগে ৫০ + ৫০। <b>৯৫</b> পেলে পরের Day খুলবে।</li>
` : `      <li><b>${GR ? 'পাস ২৮/৩০:</b> সর্বোচ্চ ২টা' : 'পাস:</b> প্রতি ১৫টা প্রশ্নে ১টা'} ভুল চলবে। বেশি ভুল হলে শেষে শুধু ভুল word গুলো আবার দেবে, সব ঠিক হলেই পাস। পুরো test আবার দিতে হবে না। সব test এ একই নিয়ম।</li>
      <li><b>সব part শেষ → Day Test:</b> পুরো দিনের সব word এর উপর exam। <b>${passDay()}%+</b> পেলে পরের Day খুলবে।</li>
`}      <li><b>রিভিশন:</b> প্রতিদিন আগের দিনের Day Test আবার দাও, আর Weak list এর flashcards করো।</li>
    </ol></details>
    <details class="fold bn" id="plan"><summary>প্রতিদিন কয়টা part? <span class="mut">এখন ${bnNum(S.ppd)}টা</span></summary>
      <div class="btns">
        ${[3, 4].map(n => `<button data-ppd="${n}" class="${S.ppd === n ? 'pri' : ''}">${bnNum(n)} part (${bnNum(n * PART)} word) → ${bnNum(Math.ceil(WORDS.length / (n * PART)) + 3)} দিন</button>`).join('')}
      </div>
      <span class="mut">বদলালেও পাস করা part গুলো হারাবে না।</span></details>`;
  $app.querySelectorAll('[data-ppd]').forEach(b => b.onclick = () => { S.ppd = +b.dataset.ppd; save(); setPlan(); home(); document.getElementById('plan').open = true; });
  countUp();
}

// one step on the way: a ring that fills with the score, the step to do now stands out
const stepCard = ({ i, cls = '', name, sub, note, href, open, score, now, icon }) => `<a class="pcard ${cls} ${score ? 'pass' : ''} ${open ? '' : 'lock'} ${now ? 'now' : ''}" style="--i:${i}" ${open ? `href="${href}"` : 'aria-disabled="true"'}>
  ${ring(score || 0, score ? `<b><span data-n="${score}">${score}</span>%</b>` : `<b>${open ? icon : '🔒'}</b>`, 'sm')}
  <div class="pt"><div class="pn">${name}</div><div class="ps bn">${sub}</div></div><div class="pd bn">${score ? '✓ ' : ''}${note}</div></a>`;
function dayView(d) {
  if (!dayOpen(d)) { $app.innerHTML = `<a href="${H}">← Plan</a><div class="card bn" style="margin-top:12px">🔒 Day ${d} বন্ধ। আগে Day ${d - 1} এর Day Test এ ${passDay()}%+ পাও।<div class="btns"><a class="btn pri" href="${H}/day/${d - 1}">Day ${d - 1} এ যাও</a></div></div>`; return; }
  const parts = dayParts(d), rev = REVISION[d];
  const steps = daySteps(d), allPassed = dayReady(d), nDayQ = dayMarks(d);
  const next = steps.findIndex(x => !x.done), doneAll = isDone(d), n = steps.filter(x => x.done).length + (doneAll ? 1 : 0), p = pct(n, steps.length + 1);
  const card = (x, k) => {
    const pw = x.ws, nq = pairMarks(pw), sc = x.pair ? S.pr[gid(pw)] : passed(pw);
    return stepCard({ i: k, cls: x.pair ? 'pair' : '', name: x.name, href: x.href, open: x.open, score: x.done ? sc : 0, now: k === next && !doneAll, icon: x.pair ? '📝' : x.n,
      sub: x.pair ? `${nq} মার্ক · প্রতি প্রশ্নে ${bnNum(qSec())} সেকেন্ড` : `Word ${pw[0].id + 1}–${pw[pw.length - 1].id + 1}`,
      note: x.done ? 'পাস' : x.open ? (x.pair ? `পাস ${partNeed(nq)}/${nq}` : 'শুরু করো →') : steps[k - 1].pair ? `আগে ${steps[k - 1].name}` : `আগে ${steps[k - 1].name} পাস করো` });
  };
  // listening: two parts and their test make one group; elsewhere all parts stand in one row
  const size = steps.some(x => x.pair) ? 3 : steps.length, groups = []; steps.forEach((x, k) => { if (k % size === 0) groups.push([]); groups[groups.length - 1].push(card(x, k)); });
  const t = next < 0 ? null : steps[next], go = doneAll ? (d < TOTAL_DAYS ? { href: `${H}/day/${d + 1}`, name: `Day ${d + 1} এ যাও` } : null) : t ? { href: t.href, name: t.name } : { href: `${H}/quiz/d${d}`, name: `Day ${d} Test` };
  $app.innerHTML = `
    <a href="${H}">← Plan</a>
    <section class="hero dayhero">
      <div class="htxt"><p class="bn mut">${doneAll ? '🎉 এই দিন শেষ!' : t ? `আর ${bnNum(steps.length + 1 - n)}টা ধাপ বাকি` : 'শেষ ধাপ!'}</p>
        <h1>Day ${d} ${rev ? '<span class="pill">Revision</span>' : ''}</h1>
        ${go ? `<a class="btn pri go bn" href="${go.href}">${go.name} →</a>` : ''}</div>
      ${ring(p, `<b><span data-n="${p}">${p}</span>%</b><small class="bn">${n}/${steps.length + 1} ধাপ</small>`)}
    </section>
    <div class="flow">${groups.map(g => `<div class="lane" style="--n:${g.length}">${g.join('')}</div>`).join('')}
      <a class="pcard final ${allPassed ? '' : 'lock'} ${doneAll ? 'pass' : ''} ${allPassed && !doneAll ? 'now' : ''}" style="--i:${steps.length}" ${allPassed ? `href="${H}/quiz/d${d}"` : ''}>
        <span class="flag">${doneAll ? '🏆' : allPassed ? '🏁' : '🔒'}</span>
        <div class="pt"><div class="pn">Day ${d} Test</div>
          <div class="ps bn">${LIS ? `${dayHalves(d).map(halfMarks).join(' + ')} = ${nDayQ} মার্ক` : `সব ${nDayQ}টা word`} · প্রতি প্রশ্নে ${bnNum(daySec())} সেকেন্ড</div></div>
        <div class="pd bn">${doneAll ? '✓ শেষ' : allPassed ? `${passDay()}% পেলে Day ${d + 1} খুলবে` : `${steps.filter(x => x.done).length}/${steps.length} পাস হয়েছে`}</div></a>
    </div>
    <div class="btns">${d > 1 ? `<a class="btn" href="${H}/day/${d - 1}">← Day ${d - 1}</a>` : ''}${d < TOTAL_DAYS && isDone(d) ? `<a class="btn ok" href="${H}/day/${d + 1}">Day ${d + 1} →</a>` : ''}</div>`;
  countUp();
}

function partView(d, n, showAll) {
  const parts = dayParts(d);
  if (!dayOpen(d) || !parts[n - 1] || !partOpen(d, n)) { location.hash = `${H}/day/${d}`; return; }
  const ws = parts[n - 1], sc = passed(ws), nq = partQ(ws);
  const head = `<a href="${H}/day/${d}">← Day ${d}</a>
    <h1>Day ${d} · Part ${n} ${sc ? `<span class="pill">Passed ${sc}%</span>` : ''}</h1>`;
  const startCard = `<div class="card bn" style="margin-top:14px;text-align:center">
      <b>${ws.length}টা word শেষ?</b><br><span class="mut">Test এ ${nq}টা ${LIS ? 'audio শুনে spelling লেখার' : 'টিক'} প্রশ্ন (${nq} মার্ক)${LIS || GR ? '' : `: সব synonym ${nq - ws.length}টা + sentence ${ws.length}টা`}, প্রতি প্রশ্নে ${bnNum(qSec())} সেকেন্ড, পাস করতে কমপক্ষে <b>${partNeed(nq)}/${nq}</b>।</span>
      <div class="btns" style="justify-content:center"><a class="btn pri" href="${H}/quiz/d${d}p${n}">📝 Test শুরু করো</a></div></div>`;
  if (showAll) {
    $app.innerHTML = `${head}<div class="btns"><button id="one">👆 একটা একটা করে দেখো</button></div>
      <div class="list">${ws.map(rowHTML).join('')}</div>${startCard}`;
    bindRows($app); document.getElementById('one').onclick = () => partView(d, n); return;
  }
  let i = 0; if (LIS && CLIPS) fetchClips(ws);
  const draw = () => {
    if (i >= ws.length) {
      $app.innerHTML = `${head}<div class="card bn" style="text-align:center;padding:30px 16px"><div style="font-size:40px">🎉</div>
        <b>Part ${n} এর ${ws.length}টা word দেখা শেষ!</b><p class="mut">আরেকবার দেখতে চাইলে শুরু থেকে দেখো, নাহলে test দাও।</p>
        <div class="btns" style="justify-content:center"><button id="again">↺ শুরু থেকে</button><button id="all">📋 সব একসাথে</button><a class="btn pri" href="${H}/quiz/d${d}p${n}">📝 Test শুরু করো</a></div></div>`;
      document.getElementById('again').onclick = () => { i = 0; draw(); };
      document.getElementById('all').onclick = () => partView(d, n, true);
      return;
    }
    const w = ws[i];
    $app.innerHTML = `${head}
      <p class="mut qhead"><span>Word ${i + 1}/${ws.length}</span><button id="all" style="padding:4px 10px;font-size:13px">📋 সব একসাথে</button></p>
      <div class="bar"><i style="width:${pct(i + 1, ws.length)}%"></i></div>
      <div class="card wordcard" id="wc">
        <div class="wsl">${w.id + 1}${LIS || GR ? ` · ${esc(w.letter)}` : ''}</div>
        <div class="big">${esc(w.word)}</div>
        ${w.syn.length ? `${w.eg ? `<p class="mut bn synn">${bnNum(w.syn.length)}টা synonym · ${w.syn.length > 1 ? 'সবগুলোই' : 'এটাও'} test এ আসবে</p>` : ''}<div class="wsyn">${w.syn.map(x => `<span${w.eg ? ` role="button" onclick="event.stopPropagation();speak(${esc(JSON.stringify(x))})"` : ''}>${w.eg ? '🔊 ' : ''}${esc(x)}${GR ? '' : `<small> : ${esc(synBn(x))}</small>`}</span>`).join('')}</div>` : ''}
        <div class="wbn bn">${esc(w.bn)}</div>${altLine(w)}${exLine(w)}
        <p class="mut" style="font-size:12px;margin:14px 0 0">কার্ডে tap করলে পরের word</p>
      </div>
      <div class="btns navbtns">
        <button id="prev" ${i === 0 ? 'disabled' : ''}>← আগের</button>
        <button id="spk">🔊</button>
        <button class="pri" id="next">${i === ws.length - 1 ? 'শেষ ✓' : 'পরের →'}</button>
      </div>${GR ? `<form class="own bn" id="own"><label for="mine">✍️ “${esc(w.word)}” দিয়ে নিজে একটা sentence বানাও</label>
        <div><input id="mine" type="text" autocomplete="off" maxlength="200" value="${esc(ROOT.g.sent[w.id] || '')}" placeholder="English এ লেখো"><button>Save</button></div><p class="mut" id="ownmsg" aria-live="polite"></p></form>` : ''}`;
    if (GR) document.getElementById('own').onsubmit = e => {
      e.preventDefault(); const t = document.getElementById('mine').value.trim(), msg = document.getElementById('ownmsg');
      if (t && !inText({ word: w.word, ex: t })) { msg.textContent = `Sentence এ “${w.word}” word টা নেই। ওটা দিয়ে লেখো।`; return; }
      if (t) ROOT.g.sent[w.id] = t; else delete ROOT.g.sent[w.id]; save();
      msg.textContent = t ? '✓ Save হয়েছে। উপরের উদাহরণের সাথে মিলিয়ে দেখো।' : 'মুছে ফেলা হয়েছে।';
    };
    if (LIS) speak(w.word, .85);
    const next = () => { i++; hush(); draw(); };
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
    document.onkeydown = e => { if (!document.getElementById('wc') || e.target.closest('input,button')) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); } if (e.key === 'ArrowLeft') prev(); };
  };
  draw();
}

function allView(letter = '', q = '') {
  const letters = [...new Set(WORDS.map(w => w.letter))];
  $app.innerHTML = `<h1>All words <span class="mut" style="font-size:16px">(${WORDS.length})</span></h1>
    <input type="search" id="q" placeholder="Search a word, synonym or Bangla meaning…" value="${esc(q)}">
    <div class="letters"><button data-l="" class="${!letter ? 'on' : ''}">All</button>${letters.map(l => `<button data-l="${esc(l)}" class="${l === letter ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>
    <div class="list" id="list"></div>`;
  const render = () => {
    const s = document.getElementById('q').value.trim().toLowerCase();
    const ws = WORDS.filter(w => (!letter || w.letter === letter) && (!s || [w.word, ...w.syn, w.bn, w.en || ''].join(' ').toLowerCase().includes(s)));
    const list = document.getElementById('list');
    list.innerHTML = ws.length ? ws.map(rowHTML).join('') : '<p class="mut">No match.</p>';
    bindRows(list);
  };
  document.getElementById('q').oninput = render;
  $app.querySelectorAll('.letters button').forEach(b => b.onclick = () => allView(b.dataset.l, document.getElementById('q').value));
  render();
}

function weakView() {
  const ws = WORDS.filter(w => S.weak[w.id]);
  $app.innerHTML = `<h1>Weak words <span class="mut" style="font-size:16px">(${ws.length})</span></h1>
    <p class="mut bn">Flashcard এ "জানি না" দিলে বা test এ ভুল করলে word এখানে আসে। পরে ঠিক করলে চলে যায়।</p>
    ${ws.length ? `<div class="btns"><a class="btn pri" href="${H}/flash/weak">🃏 Flashcards</a><a class="btn pri" href="${H}/quiz/weak">📝 Test</a></div>
    <div class="list">${ws.map(rowHTML).join('')}</div>` : '<div class="card">🎉 No weak words right now.</div>'}`;
  bindRows($app);
}

const backOf = (set, key) => set.day ? (set.part ? `${H}/part/${set.day}/${set.part}` : `${H}/day/${set.day}`) : key === 'weak' ? `${H}/weak` : `${H}/all`;

function flashView(key) {
  const set = getSet(key);
  let cards = set.words.slice(), i = 0, flipped = false, ok = 0;
  const back = backOf(set, key);
  const draw = () => {
    if (!cards.length) { $app.innerHTML = `<a href="${back}">← Back</a><div class="card">No cards.</div>`; return; }
    if (i >= cards.length) {
      $app.innerHTML = `<a href="${back}">← Back</a><h1>Done! 🎉</h1><div class="card">You knew <b>${ok}/${cards.length}</b> cards.</div>
        <div class="btns"><button class="pri" id="again">Again</button><a class="btn" href="${H}/quiz/${key}">📝 Take the test</a></div>`;
      document.getElementById('again').onclick = () => flashView(key); return;
    }
    const w = cards[i];
    $app.innerHTML = `<a href="${back}">← ${esc(set.title)}</a>
      <p class="mut">Card ${i + 1}/${cards.length} <button id="shuf" style="padding:3px 9px;font-size:12px">🔀 Shuffle</button></p><div class="bar"><i style="width:${pct(i, cards.length)}%"></i></div><br>
      <div class="card flash" id="fc">
        <div class="big">${esc(w.word)}</div>
        ${flipped ? `<div class="back">${w.syn.length ? `<div class="syn">= ${synLine(w)}</div>` : ''}<div class="bn">${esc(w.bn)}</div>${exLine(w)}</div>` : '<p class="mut">Tap the card to see the answer</p>'}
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

// typed spelling must be exact; only capitals, apostrophes and hyphen/space do not matter
const SOUNDS = /^(meat|flower|steel|suite|stationery|storey|cheque|sea level|mail address|hire a car|cargo plane|weather forecast|current account)$/i;   // sounds like another word, so the meaning is shown too
const spellOk = (text, w) => !!norm(text) && [w.word, ...w.alt].some(x => norm(x) === norm(text));

// vocab questions are all tick questions: 'syn' (word -> synonym), 'bn' (Bangla -> English) or 'twist'
function makeQuestion(w, kind) {
  if (kind.includes(':')) { const [k, n] = kind.split(':'); return synQuestion(w, k, w.syn[n]); }
  if (kind === 'use')
    return { tag: '✏️ Sentence পূরণ করো', prompt: `${w.eg[0].replace(/\b(a)n? $/i, '$1(n) ')}_____${w.eg[2]}`, sub: esc(w.egBn), answer: w.word, opts: shuffle([w.word, ...others(w, 3, o => o.word, [w.word])]) };
  if (kind === 'slow' || kind === 'audio') return { tag: kind === 'slow' ? '🐢 ধীরে শুনে লেখো' : '🎧 শুনে লেখো', listen: true, rate: kind === 'slow' ? .75 : 1, sub: w.same || SOUNDS.test(w.word) ? `অর্থ: ${esc(w.bn)}` : '' };
  if (kind === 'twist') return twistQuestion(w);
  if (kind === 'fill') {
    const t = inText(w);
    return { tag: '✏️ Sentence পূরণ করো', prompt: `${t[0].replace(/\b(a)n? $/i, '$1(n) ')}_____${w.ex.slice(t[0].length + t[1].length)}`, sub: `Meaning: ${esc(w.en)}`, answer: w.word, opts: shuffle([w.word, ...others(w, 3, o => o.word, [w.word])]) };
  }
  if (kind === 'bn')
    return { tag: '🇧🇩 বাংলা → English', prompt: w.bn, sub: 'এই বাংলা অর্থের English word কোনটি?', answer: w.word, opts: shuffle([w.word, ...others(w, 3, o => o.word, [w.word])]), bn: true };
  const answer = w.syn[Math.random() * w.syn.length | 0];
  return { tag: '✅ টিক দাও', prompt: `“${w.word}” এর synonym কোনটি?`, answer, opts: shuffle([answer, ...others(w, 3, o => o.syn, [answer, answer, w.word])]) };
}
// ---- confusing but wrong options ----
// words of a group reduced to rough stems, and its Bangla words; groups that share either may mean the same, so never mix them
const bnTok = w => w.bn.split(/[\s,;\/()।-]+/).filter(x => x.length > 1);
const enTok = w => [w.word, ...w.syn].flatMap(x => norm(x).split(' ')).filter(x => x.length > 3).map(x => x.slice(0, 5));
const enMean = w => w.en ? norm(w.en).split(' ').filter(x => x.length > 4).map(x => '=' + x.slice(0, 5)) : [];
const banks = new Map();               // course words -> set of meaning marks for each word
function meanings() {
  if (banks.has(WORDS)) return banks.get(WORDS);
  const n = {}, rare = w => [...bnTok(w), ...enMean(w)];
  WORDS.forEach(w => new Set(rare(w)).forEach(t => n[t] = (n[t] || 0) + 1));
  const m = WORDS.map(w => new Set([...[w.word, ...w.syn].map(norm), ...enTok(w), ...rare(w).filter(t => n[t] <= 30), ...w.bn.split(/[,;\/]/).map(x => x.trim())]));
  banks.set(WORDS, m); return m;
}
const looks = {};                      // cache: normalised text, letter pairs, word count
const look = t => looks[t] || (looks[t] = (x => { const p = ` ${x} `, set = new Set(); for (let i = 0; i < p.length - 1; i++) set.add(p.slice(i, i + 2)); return { x, set, n: x.split(' ').length, end: x.slice(-3) }; })(norm(t)));
// how alike two options look: letters, word count, length, beginning and ending
function alike(a, b) {
  const p = look(a), q = look(b); let common = 0;
  for (const t of p.set) if (q.set.has(t)) common++;
  return 2 * common / (p.set.size + q.set.size) + (p.n === q.n ? .35 : 0) + (p.end === q.end ? .25 : 0)
    + (p.x[0] === q.x[0] ? .15 : 0) - Math.min(.4, Math.abs(p.x.length - q.x.length) * .04);
}
// every text that stands in one synonym list with a word of this group: too close in meaning to be a wrong option
const groups = new Map();              // course words -> each word with its synonyms, normalised
function related(w) {
  const own = new Set([w.word, ...w.syn].map(norm)), near = new Set(own);
  if (!groups.has(WORDS)) groups.set(WORDS, WORDS.map(o => [o.word, ...o.syn].map(norm)));
  for (const g of groups.get(WORDS)) { if (g.some(x => own.has(x))) g.forEach(x => near.add(x)); }
  return near;
}
// n wrong options that look like the texts in `like` (cycled); picked from the closest few so they change every time
function others(w, n, pickFn, like) {
  const meaning = meanings(), own = meaning[w.id], near = related(w), out = [];
  const cand = [...new Set(WORDS.filter(o => { for (const t of meaning[o.id]) if (own.has(t)) return false; return true; }).flatMap(pickFn))].filter(c => !near.has(norm(c)));
  for (let k = 0; k < n; k++) {
    const t = like[k % like.length];
    const top = cand.filter(c => !out.some(o => norm(o) === norm(c))).map(c => [alike(c, t), c]).sort((a, b) => b[0] - a[0]).slice(0, 6);
    out.push(top[Math.random() * top.length | 0][1]);
  }
  return out;
}
// a question about one given synonym s: word -> s, s -> word, or s -> another word of the same meaning
function synQuestion(w, k, s) {
  if (k === 'syn') return { tag: '✅ টিক দাও', prompt: `“${w.word}” এর synonym কোনটি?`, answer: s, opts: shuffle([s, ...others(w, 3, o => o.syn, [s, s, w.word])]) };
  if (k === 'rev') return { tag: '🔄 উল্টো করে', prompt: `“${s}” কোন word এর synonym?`, answer: w.word, opts: shuffle([w.word, ...others(w, 3, o => o.word, [w.word, w.word, s])]) };
  const answer = shuffle(w.syn.filter(x => x !== s))[0];
  return { tag: '🔄 ঘুরিয়ে-পেঁচিয়ে', prompt: `“${s}” এর সাথে কোনটি একই অর্থের?`, answer, opts: shuffle([answer, ...others(w, 3, o => o.syn, [answer, answer, s])]) };
}
function twistQuestion(w) {
  const group = [w.word, ...w.syn];
  const kinds = ['rev'];
  if (group.length >= 3) kinds.push('syn2', 'odd');
  const kind = kinds[Math.random() * kinds.length | 0];
  const tag = '🔄 ঘুরিয়ে-পেঁচিয়ে';
  if (kind === 'rev') {
    const s = w.syn[Math.random() * w.syn.length | 0];
    const opts = shuffle([w.word, ...others(w, 3, o => o.word, [w.word, w.word, s])]);
    return { tag, prompt: `“${s}” কোন word এর synonym?`, answer: w.word, opts };
  }
  if (kind === 'syn2') {
    const s = w.syn[Math.random() * w.syn.length | 0];
    const answer = shuffle(group.filter(x => x !== s))[0];
    const opts = shuffle([answer, ...others(w, 3, o => o.syn, [answer, answer, s])]);
    return { tag, prompt: `“${s}” এর সাথে কোনটি একই অর্থের?`, answer, opts };
  }
  const three = shuffle(group).slice(0, 3);
  const answer = others(w, 1, o => o.syn, three)[0];
  return { tag, prompt: 'কোনটি বাকি তিনটির synonym নয়? (odd one out)', answer, opts: shuffle([...three, answer]) };
}

function quizView(key) {
  const set = getSet(key);
  if (set.day && (!dayOpen(set.day) || (set.pair ? !set.open : set.part ? !partOpen(set.day, set.part) : !dayReady(set.day)))) { location.hash = `${H}/day/${set.day}`; return; }
  const max = set.part || (set.day && !REVISION[set.day]) ? set.words.length : key === 'all' ? 50 : REVISION[set.day] ? 40 : 30;
  let qs, plan, sections = null;
  if (set.part) {
    if (GR) { // three sections of 10, every word comes twice, never in the same section
      const W = shuffle(set.words), pick = n => shuffle(W.filter((_, i) => i % 3 !== n)), A = pick(0), B = pick(1), C = pick(2);
      qs = [...A, ...B, ...C]; plan = [...A.map(() => 'syn'), ...B.map(() => 'bn'), ...C.map(() => 'fill')];
      sections = [[0, A.length, 'Synonym · টিক'], [A.length, A.length + B.length, 'বাংলা · টিক'], [A.length + B.length, qs.length, 'Sentence · টিক']];
    } else if (!LIS) { // vocab: every synonym of every word, then the sentence of every word
      const A = shuffle(set.words.flatMap(w => w.syn.map((_, n) => [w, n]))), B = shuffle(set.words);
      qs = [...A.map(x => x[0]), ...B];
      plan = [...A.map(([w, n], k) => `${['syn', 'rev', w.syn.length > 1 ? 'same' : 'syn'][k % 3]}:${n}`), ...B.map(() => 'use')];
      sections = [[0, A.length, 'সব synonym · টিক'], [A.length, qs.length, 'Sentence · টিক']];
    } else {
    // listening: every word once in each section, slow audio, then normal speed
    const A = shuffle(set.words), B = shuffle(set.words);
    qs = [...A, ...B];
    plan = [...A.map(() => 'slow'), ...B.map(() => 'audio')];
    sections = [[0, A.length, 'Section A · টিক দাও'], [A.length, qs.length, 'Section B · ঘুরিয়ে-পেঁচিয়ে']];
    }
  } else if (LIS && set.day) { // parts together: every word once. Day test: 50 marks from every 30 words, some come again
    const block = ws => { const a = shuffle(ws); return [...a, ...shuffle(ws)].slice(0, (set.pair ? pairMarks : halfMarks)(ws)); };
    const halves = set.pair ? [set.words] : dayHalves(set.day), bl = halves.map(block);
    qs = bl.flat(); plan = qs.map(() => 'audio');
    if (bl.length > 1) sections = [[0, bl[0].length, 'ভাগ ১ · প্রথম অর্ধেক'], [bl[0].length, qs.length, 'ভাগ ২ · শেষ অর্ধেক']];
  } else {
    qs = shuffle(set.words).slice(0, Math.min(set.words.length, max));
    plan = shuffle(qs.map((_, i) => LIS ? 'audio' : GR ? ['syn', 'bn', 'fill'][i % 3] : ['syn', 'bn', 'twist', 'use'][i % 4]));
  }
  let i = 0, score = 0, ended = false; if (LIS && CLIPS) fetchClips(new Set(qs));
  // mistakes asked again, without marks or clock: in listening after section A, and in every test at the end
  let redo = null, redoAt = 0, redone = false, final = false;
  const miss = new Map();              // words still to be put right -> kinds of questions that went wrong (listening: only the last)
  const again = () => shuffle([...miss].flatMap(([w, ks]) => [...ks].map(k => [w, k])));
  const wrongs = [];
  const back = backOf(set, key);
  const secs = !set.day ? 0 : set.part || set.pair ? qSec() : daySec();
  let late = 0;                        // questions lost to the clock
  clearInterval(TIMER);
  // one clock for every question; over(): what happens when it runs out
  const startClock = over => {
    const end = Date.now() + secs * 1000;
    TIMER = setInterval(() => {
      const t = Math.max(0, Math.ceil((end - Date.now()) / 1000)), el = document.getElementById('clock');
      if (el) { el.textContent = `⏱ ${t}s`; el.classList.toggle('hurry', t <= 5); }
      if (!t) { clearInterval(TIMER); over(); }
    }, 200);
  };
  const draw = () => {
    if (!qs.length) { $app.innerHTML = `<a href="${back}">← Back</a><div class="card">No questions.</div>`; return; }
    if (redo && redoAt >= redo.length) { redo = null; if (final) return result(); }
    if (!redo && i >= qs.length) return result();
    if (LIS && set.part && !redone && i === sections[0][1]) {
      redone = true; const ws = [...miss.keys()];
      if (ws.length > REDO_OVER) {
        redo = again(); redoAt = 0;
        $app.innerHTML = `<div class="quizwrap"><h1 class="bn">🔁 Section A শেষ, ${ws.length}টা ভুল</h1>
          <div class="card bn">বানানগুলো দেখে নাও। এবার শুধু এই ${ws.length}টা word আবার লিখবে, তারপর Section B। এতে মার্ক যোগ হবে না, ঘড়ি থেমে আছে।</div>
          <div class="list" style="margin-top:12px">${ws.map(rowHTML).join('')}</div>
          <div class="btns"><button class="pri bn" id="redo">ভুলগুলো আবার লেখো →</button></div></div>`;
        bindRows($app); window.scrollTo(0, 0); document.getElementById('redo').onclick = () => { window.scrollTo(0, 0); draw(); }; return;
      }
    }
    const [w, kind] = redo ? redo[redoAt] : [qs[i], plan[i]], q = makeQuestion(w, kind);
    $app.innerHTML = `<div class="quizwrap"><a href="${back}">← ${esc(set.title)}</a>
      <p class="mut qhead"><span>${redo ? `🔁 ভুল প্রশ্ন ${redoAt + 1}/${redo.length}` : `Question ${i + 1}/${qs.length} · Score ${score}`}</span>${secs && !redo ? `<b id="clock" class="clock">⏱ ${secs}s</b>` : ''}</p><div class="bar"><i style="width:${pct(i, qs.length)}%"></i></div>
      ${sections ? `<div class="secbar">${sections.map(([a, b, t]) => `<span class="${i >= a && i < b && !redo ? 'on' : i >= b ? 'past' : ''}">${t.split(' · ')[0]} (${b - a})</span>`).join('')}</div>
` : ''}
      <div class="card qcard"><span class="pill">${q.tag}</span>${!redo && sections && sections.some(([a]) => a === i && i > 0) ? `<span class="secnote bn">➡️ নতুন section শুরু</span>` : ''}
        ${q.listen ? `<div class="listen"><button class="pri" id="play" aria-label="আবার শোনো">🔊</button><button id="slow">🐢 আরও ধীরে</button></div>` : `<div class="q ${q.bn ? 'bn' : ''}">${esc(q.prompt)}</div>`}${q.sub ? `<p class="mut bn" style="margin:0">${q.sub}</p>` : ''}
        ${q.listen ? `<input class="ans" id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="যা শুনলে তার spelling লেখো">
        <div class="btns"><button class="pri" id="chk">Check ✓</button><button id="skip">জানি না</button></div>` : `<div class="opts">${q.opts.map(o => `<button>${esc(o)}</button>`).join('')}</div>`}
        <div id="fb"></div></div></div>`;
    const finish = (ok, typed, over) => {
      clearInterval(TIMER); logAnswer(); if (over && !ok) late++;
      if (redo) { if (ok) { const ks = miss.get(w); ks.delete(kind); if (!ks.size) miss.delete(w); } } else if (ok) { score++; setKnown(w.id, true); } else { setWeak(w.id); wrongs.push(w); miss.set(w, LIS ? new Set([kind]) : (miss.get(w) || new Set()).add(kind)); }
      document.getElementById('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'badfb'}"><b>${ok ? '✓ সঠিক!' : over ? '⏱ সময় শেষ' : '✗ ভুল'}</b>${typed && !ok ? ` <span class="mut">তুমি লিখেছ: <s>${esc(typed)}</s></span>` : ''}
        <p class="bn" style="margin:6px 0 0"><b>${esc(w.word)}</b>${w.syn.length ? ` = ${synLine(w)}` : ''}<br>${esc(w.bn)} ${altLine(w)}</p>${exLine(w)}</div>
        <button class="pri" id="nx" style="margin-top:10px">Next →</button>`;
      const nx = document.getElementById('nx'); nx.onclick = () => { clearInterval(TIMER); redo ? redoAt++ : i++; draw(); }; nx.focus({ preventScroll: !!over });
      // the next question comes by itself, but not while the page is out of sight
      if (over) { const till = Date.now() + OVER_MS; TIMER = setInterval(() => { if (Date.now() >= till && !document.hidden) nx.click(); }, 100); }
    };
    if (q.listen) {
      const inp = document.getElementById('ans'), id = x => document.getElementById(x);
      const say = (rate, heard) => { speak(w.word, rate, heard); if (!inp.disabled) inp.focus(); };
      const answer = (typed, over) => { if (inp.disabled) return; inp.disabled = id('chk').disabled = id('skip').disabled = true; const ok = spellOk(typed, w); inp.classList.add(ok ? 'okin' : 'badin'); finish(ok, typed, over); };
      const submit = () => inp.value.trim() ? answer(inp.value.trim()) : inp.focus();
      id('chk').onclick = submit; id('skip').onclick = () => answer('');
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
      let ticking = false; const tick = () => { if (ticking || inp.disabled || !inp.isConnected) return; ticking = true; if (secs && !redo) startClock(() => answer(inp.value.trim(), true)); };
      say(q.rate, tick); inp.oninput = tick; id('play').onclick = () => say(q.rate, tick); id('slow').onclick = () => say(.5, tick); return;   // the clock starts with the sound
    }
    const btns = [...$app.querySelectorAll('.opts button')];
    btns.forEach((b, idx) => b.onclick = () => {
      const ok = q.opts[idx] === q.answer;
      btns.forEach((x, j) => { x.disabled = true; if (q.opts[j] === q.answer) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      finish(ok);
    });
    if (secs && !redo) startClock(() => { btns.forEach((x, j) => { x.disabled = true; if (q.opts[j] === q.answer) x.classList.add('right'); }); finish(false, '', true); });
  };
  const result = () => {
    if (ended && !final) return; ended = true; clearInterval(TIMER);
    wrongs.forEach(w => setWeak(w.id));
    const p = pct(score, qs.length) || 1;
    const needMarks = set.part || set.pair ? partNeed(qs.length) : Math.ceil(qs.length * passDay() / 100);
    const pass = score >= needMarks || !miss.size;   // enough marks, or every mistake put right
    const uniqW = pass ? [...new Set(wrongs)] : [...miss.keys()];
    if (pass && set.part) { const g = gid(set.words); S.gp[g] = Math.max(S.gp[g] || 0, p); save(); }
    if (pass && set.pair) { const g = gid(set.words); S.pr[g] = Math.max(S.pr[g] || 0, p); save(); }
    if (pass && set.day && !set.part && !set.pair) { S.dn[`${S.ppd}-${set.day}`] = 1; save(); }
    const step = set.part || set.pair, nextStep = step ? daySteps(set.day).find(x => !x.done) : null;
    $app.innerHTML = `<a href="${back}">← Back</a>${late && !final ? `<p class="bn" style="color:var(--bad);font-weight:600">⏱ ${bnNum(late)}টা প্রশ্নে সময় শেষ হয়ে গিয়েছিল।</p>` : ''}<h1>Score: ${score}/${qs.length} মার্ক (${pct(score, qs.length)}%)</h1>
      <div class="card bn">${pass ? (score < needMarks ? '✓ ভুলগুলো সব ঠিক করেছ। ' : '') + (step ? (nextStep ? `🎉 পাস! এবার ${nextStep.name}।` : `🎉 সব part শেষ! এবার Day ${set.day} Test দাও।`) : set.day ? `🎉 Day ${set.day} done! Day ${set.day + 1} খুলে গেছে।` : '🎉 দারুণ!') : `${final ? `আর ${uniqW.length}টা word বাকি।` : `পাস ${needMarks}/${qs.length}, পেয়েছ ${score}।`} পুরো test আবার দিতে হবে না। নিচের <b>${uniqW.length}টা word</b> পড়ো, তারপর শুধু এগুলো আবার দাও। সব ঠিক হলেই পাস।`}</div>
      <div class="btns">${pass ? '<button id="again">Retry</button>' : ''}
      ${step && pass ? (nextStep ? `<a class="btn ok" href="${nextStep.href}">Next: ${nextStep.name} →</a>` : `<a class="btn ok" href="${H}/quiz/d${set.day}">🏁 Day ${set.day} Test →</a>`) : ''}
      ${set.day && !step && pass && set.day < TOTAL_DAYS ? `<a class="btn ok" href="${H}/day/${set.day + 1}">Day ${set.day + 1} →</a>` : ''}</div>
      ${uniqW.length ? `<h2>${pass ? 'ভুলগুলো' : '📖 এগুলো পড়ো'} (${uniqW.length}টা word)</h2><div class="list">${uniqW.map(rowHTML).join('')}</div>` : ''}
      ${!pass ? `<div class="card bn" style="margin-top:14px;text-align:center"><b>ভুলগুলো পড়া শেষ?</b><div class="btns" style="justify-content:center"><button class="pri" id="again2">🔁 শুধু এই ${uniqW.length}টা আবার দাও</button></div></div>` : ''}`;
    window.scrollTo(0, 0);
    const ag = document.getElementById('again'); if (ag) ag.onclick = () => quizView(key);
    const ag2 = document.getElementById('again2'); if (ag2) ag2.onclick = () => { final = true; redo = again(); redoAt = 0; window.scrollTo(0, 0); draw(); };
    bindRows($app);
  };
  draw();
}

// ---------- main menu ----------
function courseInfo(c) {
  useCourse(c); const n = Object.keys(S.known).length;
  return { c, icon: LIS ? '🎧' : GR ? '📘' : '📚', name: GR ? 'GRE' : COURSES[c].name, n, total: WORDS.length, p: pct(n, WORDS.length), task: nextTask(), done: daysDone(), days: TOTAL_DAYS };
}
function menuView() {
  const last = ROOT.last || 'v', a = courseInfo('v'), b = courseInfo('l'), g = courseInfo('g'), x = { v: a, l: b, g }[last];
  const h = new Date().getHours(), hi = h < 5 ? 'শুভ রাত্রি' : h < 12 ? 'শুভ সকাল' : h < 17 ? 'শুভ দুপুর' : h < 20 ? 'শুভ সন্ধ্যা' : 'শুভ রাত্রি';
  $app.innerHTML = `${accountLine()}${rtHome()}
    <section class="hero" data-c="${x.c}">
      <div class="htxt">
        <p class="bn mut">${hi}! ${todayN() ? `আজ ${bnNum(todayN())}টা উত্তর দিয়েছ${streak() > 1 ? `, টানা ${bnNum(streak())} দিন 🔥` : ''}` : 'আজকের পড়া এখনো বাকি'}</p>
        <h1>${x.icon} ${x.name}: ${x.task.name}</h1>
        <p class="bn mut">${x.task.info}</p>
        <a class="btn pri go bn" href="${x.task.href}">${ROOT.last ? 'চালিয়ে যাও' : 'শুরু করো'} →</a>
      </div>
      ${ring(x.p, `<b><span data-n="${x.p}">${x.p}</span>%</b><small class="bn">শেখা শেষ</small>`)}
    </section>
    <h2 class="bn">কোনটা practice করবে?</h2>
    <div class="tiles">
      <a class="tile" href="#/ielts"><span class="ti">🎓</span><div><b>IELTS</b><small>Vocab, Listening, Grammar, Reading, Writing, Speaking</small></div><span class="ar">→</span></a>
      <a class="tile" data-c="g" href="#/g"><span class="ti">📘</span><div><b>GRE</b><small>${g.total} word · ${g.p}%</small></div><span class="ar">→</span></a>
      <a class="tile" data-c="l" href="#/play"><span class="ti">🎮</span><div><b>Vocab Game</b><small class="bn">বন্ধুদের সাথে একসাথে খেলো</small></div><span class="ar">→</span></a></div>
    ${ME ? '' : '<p class="bn" style="margin-top:22px"><a href="#/move">📱 অন্য ফোন বা কম্পিউটারে progress নাও →</a></p>'}`;
  const out = document.getElementById('out'); if (out) out.onclick = logout;
  countUp();
}

// ---------- carry progress to another device ----------
// progress as short text: JSON, deflated where the browser can, in letters that are safe in a link
const MOVE_KEYS = ['v', 'l', 'g'];
const gaps = o => { let p = -1; return Object.keys(o).map(Number).sort((a, b) => a - b).map(x => { const d = x - p; p = x; return d; }); };
const ungaps = a => { let p = -1; return a.map(d => p += d); };
const viaStream = async (bytes, T) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
async function packProgress() {
  const o = { c: MOVE_KEYS.map(k => { const t = COURSES[k].st; return [gaps(t.known), gaps(t.weak), t.gp, t.pr, Object.keys(t.dn), t.ppd]; }), s: ROOT.g.sent, log: ROOT.log || {}, r: ROOT.r };
  let b = new TextEncoder().encode(JSON.stringify(o)), z = '0';
  if (window.CompressionStream) { b = await viaStream(b, CompressionStream); z = '1'; }
  let t = ''; b.forEach(x => t += String.fromCharCode(x));
  return z + btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function unpackProgress(text) {
  const t = text.trim().replace(/^.*#\/move\//s, '').replace(/\s+/g, '');
  let b = Uint8Array.from(atob(t.slice(1).replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0));
  if (t[0] === '1') b = await viaStream(b, DecompressionStream);
  const o = JSON.parse(new TextDecoder().decode(b));
  if (!Array.isArray(o.c) || o.c.length !== 3) throw new Error('not progress');
  const num = (x, max) => Object.fromEntries(Object.entries(x || {}).filter(([k, n]) => /^\d+$/.test(k) && n > 0 && n <= 100 && +k < max).map(([k, n]) => [k, +n]));
  const R = o.r || {}, ids = new Set(['boss', ...GRAMMAR.flatMap(t => topicSteps(t).flatMap(x => [x.id, x.id + 'B'])), ...READING.map(x => x.id), ...READ_IDS, ...EXAM_IDS]), sk = k => SKILLS.some(x => x.id === k), only = (x, f) => Object.fromEntries(Object.entries(x || {}).filter(([k, v]) => f(k, v)));
  return { r: { gp: only(R.gp, (k, n) => ids.has(k) && n > 0 && n <= 100), tx: only(R.tx, (k, x) => sk(k) && typeof x === 'string' && x.length <= 6000), dn: only(R.dn, (k, n) => sk(k) && n === 1), wk: only(R.wk, (k, n) => BY_ID[k] && n === 1) },
    sent: Object.fromEntries(Object.entries(o.s || {}).filter(([k, x]) => GRE[k] && typeof x === 'string').map(([k, x]) => [k, x.slice(0, 200)])),
    log: Object.fromEntries(Object.entries(o.log || {}).filter(([k, n]) => /^\d{4}-\d{1,2}-\d{1,2}$/.test(k) && n > 0).map(([k, n]) => [k, +n])),
    c: o.c.map(([k, w, gp, pr, dn, ppd], i) => { const W = COURSES[MOVE_KEYS[i]].words, ok = a => ungaps(a).filter(x => W[x]); return { known: ok(k), weak: ok(w), gp: num(gp, W.length), pr: num(pr, W.length), dn: dn.filter(x => /^[34]-\d+$/.test(x)), ppd: ppd === 3 ? 3 : 4 }; }) };
}
// only adds: nothing that was done on this device is taken away
function mergeProgress(o) {
  load();
  o.c.forEach((x, i) => {
    const t = COURSES[MOVE_KEYS[i]].st, max = (a, b) => { for (const k in b) a[k] = Math.max(a[k] || 0, b[k]); };
    if (!Object.keys(t.gp).length && !Object.keys(t.dn).length) t.ppd = x.ppd;
    x.known.forEach(k => { if (!t.weak[k]) t.known[k] = 1; }); x.weak.forEach(k => { if (!t.known[k]) t.weak[k] = 1; });
    max(t.gp, x.gp); max(t.pr, x.pr); x.dn.forEach(k => t.dn[k] = 1);
  });
  ROOT.g.sent = { ...o.sent, ...ROOT.g.sent };
  for (const k in o.r.gp) ROOT.r.gp[k] = Math.max(best(k) || 0, o.r.gp[k]);
  ROOT.r.tx = { ...o.r.tx, ...ROOT.r.tx }; Object.assign(ROOT.r.dn, o.r.dn); Object.assign(ROOT.r.wk, o.r.wk);
  ROOT.log = ROOT.log || {}; for (const k in o.log) ROOT.log[k] = Math.max(ROOT.log[k] || 0, o.log[k]);
  save();
}
function moveView(code) {
  $app.innerHTML = `<a href="#/">← Home</a><h1 class="bn">📱 অন্য device এ progress নাও</h1>
    <p class="mut bn">Progress যে device এ পড়ো শুধু সেখানেই save থাকে। নিচের মতো করে অন্যটায় নিয়ে যাও।</p>
    <div class="card bn"><b>১. যেখানে পড়েছ সেখানে</b><p class="mut" style="margin:4px 0">Code টা copy করে নিজেকে পাঠাও (WhatsApp, Messenger, email)।</p>
      <button class="pri" id="mvcopy">Code copy করো</button> <span id="mvmsg" aria-live="polite"></span></div>
    <div class="card bn" style="margin-top:12px"><b>২. যেখানে আনতে চাও সেখানে</b><p class="mut" style="margin:4px 0">এই একই page খুলে code টা এখানে paste করো।</p>
      <form class="own" id="mvform" style="margin:0;max-width:none"><div><input id="mvin" type="text" autocomplete="off" aria-label="Code" placeholder="Code paste করো" value="${esc(code || '')}"><button class="pri">যোগ করো</button></div><p id="mvres" aria-live="polite">${code ? 'Code এসে গেছে। “যোগ করো” চাপো।' : ''}</p></form>
      <span class="mut" style="font-size:13px">এখানকার আগের progress মুছবে না, শুধু নতুনটা যোগ হবে।</span></div>`;
  const el = x => document.getElementById(x);
  el('mvcopy').onclick = async () => {
    const link = location.href.split('#')[0] + '#/move/' + await packProgress();
    try { await navigator.clipboard.writeText(link); el('mvmsg').textContent = '✓ Copy হয়েছে'; }
    catch (e) { el('mvin').value = link; el('mvin').select(); el('mvmsg').textContent = 'নিচের box থেকে copy করে নাও'; }
  };
  el('mvform').onsubmit = async e => {
    e.preventDefault(); let o;
    try { o = await unpackProgress(el('mvin').value); } catch (x) { el('mvres').textContent = 'Code টা ঠিক নেই। পুরোটা copy হয়েছে কিনা দেখো।'; return; }
    mergeProgress(o);
    const n = c => { useCourse(c); return `${daysDone()} day, ${Object.keys(S.gp).length} part`; };
    el('mvres').innerHTML = `✓ যোগ হয়েছে। IELTS Vocab: ${n('v')} · Listening: ${n('l')} · GRE: ${n('g')}। <a href="#/">Home এ যাও →</a>`;
  };
}
// one box of the IELTS and Listening pages: how far, what comes next, and its own colour
const skillBox = (href, icon, name, small, nx, p, col, i) => `<a class="tile sk" style="--acc:${col};--i:${i}" href="${href}">${ring(p, `<span class="ti">${icon}</span>`, 'sm')}<div><b class="bn">${name}</b><small class="bn">${small}</small><small class="nx bn">${nx}</small></div><span class="pc">${p ? `${p}%` : '→'}</span></a>`;
const listenTests = () => { const n = LTESTS.filter(t => best(t.id)).length; return { n, all: LTESTS.length, p: pct(n, LTESTS.length), next: LTESTS.find(t => !best(t.id)) }; };
function ieltsView() {
  const road = roadNow(), l = courseInfo('l'), v = courseInfo('v'), lt = listenTests(), first = road.today[0];
  const gn = GRAMMAR.filter(topicDone).length, gx = GRAMMAR.find(t => !topicDone(t)), pn = READING.filter(t => best(t.id)).length, px = READING.find(t => !best(t.id));
  const skill = k => { const a = SKILLS.filter(x => x.id[0] === k), n = a.filter(x => ROOT.r.dn[x.id]).length, x = a.find(x => !ROOT.r.dn[x.id]); return [`${n}/${a.length} শেষ`, x ? `এরপর: ${x.name.replace(/^(Writing|Speaking) /, '')}` : '✅ শেষ', pct(n, a.length)]; };
  const after = (x, name) => x ? `এরপর: ${esc(name || x.name)}` : '✅ শেষ', w = skill('w'), s = skill('s');
  $app.innerHTML = `<a href="#/">← Home</a>
    <section class="hero" data-c="r"><div class="htxt"><p class="bn mut">${first ? `ধাপ ${bnNum(road.at + 1)}: ${road.st[road.at].name}` : 'সব ধাপ শেষ!'}</p><h1 class="bn">${first ? `${first.icon} ${esc(first.next)}` : '🎓 IELTS'}</h1>
      <a class="btn pri go bn" href="${first ? first.href : '#/road'}">${first ? 'এখন করো' : 'Roadmap দেখো'} →</a></div>${ring(road.p, `<b><span data-n="${road.p}">${road.p}</span>%</b><small class="bn">পথ শেষ</small>`)}</section>
    ${road.today.length > 1 ? `<div class="todo bn"><span class="mut">তারপর</span>${road.today.slice(1).map(x => `<a href="${x.href}">${x.icon} ${esc(x.next)}</a>`).join('')}</div>` : ''}
    <div class="tiles">${[
      ['#/road', '🛤️', '০ থেকে ৬.৫ Roadmap', `${road.st.filter(x => x.items.every(y => y.done)).length}/${road.st.length} ধাপ শেষ`, first ? `এখন ধাপ ${bnNum(road.at + 1)}` : '✅ শেষ', road.p, '#6b3fa0'],
      ['#/r', '✍️', 'Grammar', `${gn}/${GRAMMAR.length} topic শেষ`, after(gx), pct(gn, GRAMMAR.length), '#b04a1c'],
      ['#/listen', '🎧', 'Listening', `Spelling ${l.n}/${l.total} · Test ${lt.n}/${lt.all}`, after(l.task), Math.round((l.p + lt.p) / 2), '#0b7f6c'],
      ['#/p', '📖', 'Reading', `${pn}/${READING.length} passage শেষ`, after(px), pct(pn, READING.length), '#1f6fa8'],
      ['#/w', '📝', 'Writing', ...w, '#a8326b'], ['#/s', '🗣️', 'Speaking', ...s, '#8a6100'],
      ['#/v', '📚', 'Vocab', `${v.n}/${v.total} word · ${v.done}/${v.days} day`, after(v.task), v.p, '#3557d6'],
      ['#/play', '🎮', 'Vocab Game', 'বন্ধুদের সাথে একসাথে খেলো', 'Key দিয়ে ঢোকো বা game বানাও', 0, '#2f7d32']].map((x, i) => skillBox(...x, i)).join('')}</div>`;
  countUp();
}
function listenHome() {                     // both parts of Listening: the spelling of the words, and the tests
  const l = courseInfo('l'), t = listenTests(), p = Math.round((l.p + t.p) / 2);
  $app.innerHTML = `<a href="#/ielts">← IELTS</a>
    <section class="hero" data-c="l"><div class="htxt"><p class="bn mut">এখন তোমার কাজ</p><h1>🎧 ${l.task.name}</h1><p class="bn mut">${l.task.info}</p><a class="btn pri go bn" href="${l.task.href}">${l.n ? 'চালিয়ে যাও' : 'শুরু করো'} →</a></div>${ring(p, `<b><span data-n="${p}">${p}</span>%</b><small class="bn">Listening শেষ</small>`)}</section>
    <div class="tiles" style="margin-top:14px">${skillBox('#/l', '✏️', 'Listening Spelling', `Audio শুনে spelling লেখো<br>${l.n}/${l.total} word · ${l.done}/${l.days} day`, `এরপর: ${l.task.name}`, l.p, '#0b7f6c', 0)}${skillBox('#/x', '🎧', 'Listening Test', `কথা শুনে উত্তর, পরীক্ষার মতো<br>${t.n}/${t.all} section শেষ`, t.next ? `এরপর: ${esc(t.next.name)}` : '✅ শেষ', t.p, '#1f6fa8', 1)}</div>`;
  countUp();
}
// top bar and bottom tabs follow the current course; the menu pages have none
function setNav(c, view) {
  document.body.classList.toggle('menu', !c); document.body.dataset.c = c;
  document.querySelector('.brand').textContent = c ? `${LIS ? '🎧' : GR ? '📘' : '📚'} ${GR ? 'GRE' : 'IELTS'} ${COURSES[c].name}` : '🎓 IELTS & GRE';
  document.querySelectorAll('[data-v]').forEach(a => { a.href = a.dataset.v ? `#/${c}/${a.dataset.v}` : `#/${c}`; a.classList.toggle('on', a.dataset.v.split('/')[0] === (view || '')); });
}

// ---------- router ----------
// quiet: only redraw. Two open tabs on different courses must not answer each other's save with another save
// ielts.wonderkdc.com/vocab opens the game (see .htaccess); every other page belongs to the main address
const atGame = () => GAME_PATH.exec(location.pathname);
const hashNow = () => { const m = atGame(); return location.hash || (m ? `#/play${m[2] ? `/${m[2]}${m[3]}` : ''}` : '#/'); };
function route(quiet) {
  load();
  const seg = hashNow().split('/').slice(1);
  if (atGame() && seg[0] !== 'play') history.replaceState(null, '', AT + location.hash);
  if (/^#?\/?$/.test(location.hash) && location.href !== location.origin + AT + location.search) history.replaceState(null, '', AT + location.search);   // home is the bare address, without #/
  if (DB && seg[0] === 'play' && /^\d{6}$|^$/.test(seg[1] || '')) history.replaceState(null, '', `${AT}vocab/play${seg[1] ? '/' + seg[1] : ''}`);   // the game has a clean address
  if (['day', 'part', 'all', 'weak', 'flash', 'quiz'].includes(seg[0])) return location.replace('#/v/' + seg.join('/')); // old links
  window.scrollTo(0, 0); clearInterval(TIMER); hush();
  const [c, view, arg, arg2] = seg;
  stage(c === 'play');
  if (c === 'play') { setNav('', ''); return playView(view); }   // friends without a login may play too
  if (DB && !ME) { setNav('', ''); return loginView(); }
  if (c === 'move') { setNav('', ''); return moveView(seg.slice(1).join('/')); }
  if (!COURSES[c]) {
    setNav('', '');
    if (c === 'ielts') return ieltsView();
    if (c === 'listen') return listenHome();
    if (c === 'road') return roadView();
    if (c === 'routine') return routineView(view);
    if (c === 'r') return grammarView(view, arg, arg2);
    if (c === 'p') return readingView(view, arg);
    if (c === 'x') return listenView(view);
    if (c === 'w' || c === 's') return skillView(c, view);
    return menuView();
  }
  useCourse(c); setNav(c, view); if (quiet !== true && ROOT.last !== c) { ROOT.last = c; save(); }
  if (view === 'day' && +arg >= 1 && +arg <= TOTAL_DAYS) return +arg2 ? (location.hash = `${H}/part/${arg}/${arg2}`) : dayView(+arg);
  if (view === 'part' && +arg >= 1 && +arg <= TOTAL_DAYS) return partView(+arg, +arg2 || 1);
  if (view === 'all') return allView();
  if (view === 'weak') return weakView();
  if (view === 'flash') return flashView(arg || 'all');
  if (view === 'quiz') return quizView(arg || 'all');
  home();
}
addEventListener('hashchange', route);
// Home tapped on the home page: nothing new for the back button to go through
document.addEventListener('click', e => { if (!location.hash && !atGame() && e.target.closest && e.target.closest('a[href="#/"]')) { e.preventDefault(); window.scrollTo(0, 0); } });
addEventListener('popstate', () => { if (!location.hash) route(); });   // back and forward between addresses without #
// another tab saved something, or this one was in the background: take the newest progress, redraw only the overview pages
const refresh = () => { load(); const [c, view] = hashNow().split('/').slice(1); if (c !== 'move' && c !== 'play' && (!view || view === 'day') && !document.getElementById('lf')) { const y = scrollY; route(true); window.scrollTo(0, y); } };
addEventListener('storage', e => { if (e.key === storeKey() || e.key === null) refresh(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
addEventListener('pageshow', e => { if (e.persisted) refresh(); });
route();
sync();
rtShare();
