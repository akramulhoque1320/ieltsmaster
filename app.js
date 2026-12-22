const NEW_DAYS = 17;          // days 1–17: new words
const TOTAL_DAYS = 20;        // days 18–20: revision
const REVISION = { 18: [1, 6], 19: [7, 12], 20: [13, 17] };

const perDay = Math.ceil(VOCAB.length / NEW_DAYS);
const dayWords = d => {
  if (REVISION[d]) { const [a, b] = REVISION[d]; return VOCAB.slice((a - 1) * perDay, b * perDay); }
  return VOCAB.slice((d - 1) * perDay, d * perDay);
};

const PART = 15;              // words per step
const dayParts = d => { const ws = dayWords(d), out = []; for (let i = 0; i < ws.length; i += PART) out.push(ws.slice(i, i + PART)); return out; };

// ---------- state ----------
const KEY = 'vocab20-state';
const S = Object.assign({ known: {}, weak: {}, done: {}, passed: {} }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const setKnown = (id, v) => { if (v) { S.known[id] = 1; delete S.weak[id]; } else delete S.known[id]; save(); };
const setWeak = id => { S.weak[id] = 1; delete S.known[id]; save(); };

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
  return { title: `Day ${d}`, words: dayWords(d), day: d };
}

function rowHTML(w) {
  return `<div class="row ${S.known[w.id] ? 'known' : ''}" data-id="${w.id}">
    <input type="checkbox" ${S.known[w.id] ? 'checked' : ''} title="Mark as learned">
    <span class="sl">${w.id + 1}.</span>
    <div><div class="w">${esc(w.word)}</div>
      ${w.syn.length ? `<div class="syn">= ${w.syn.map(esc).join(' = ')}</div>` : ''}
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
  const k = Object.keys(S.known).length, doneN = Object.keys(S.done).length;
  let next = 1; while (S.done[next] && next < TOTAL_DAYS) next++;
  let days = '';
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const ws = dayWords(d), rev = !!REVISION[d];
    days += `<a class="day ${S.done[d] ? 'done' : ''} ${rev ? 'rev' : ''}" href="#/day/${d}">
      <div class="n">Day ${d} ${S.done[d] ? '✅' : ''}</div>
      <div class="s">${rev ? `Revision: Day ${REVISION[d][0]}–${REVISION[d][1]}` : `${ws.length} entries · ${esc(ws[0].word)} → ${esc(ws[ws.length - 1].word)}`}</div>
      <div class="bar"><i style="width:${pct(knownIn(ws), ws.length)}%"></i></div></a>`;
  }
  $app.innerHTML = `
    <h1>Cambridge Reading Synonyms in 20 Days</h1>
    <p class="mut bn">মোট ${VOCAB.length}টি synonym group। দিন ১–১৭: প্রতিদিন ~${perDay}টি নতুন। দিন ১৮–২০: পুরো রিভিশন আর কুইজ।</p>
    <div class="stats">
      <div class="card stat"><b>${k}/${VOCAB.length}</b><span class="mut">Learned</span></div>
      <div class="card stat"><b>${doneN}/${TOTAL_DAYS}</b><span class="mut">Days done</span></div>
      <div class="card stat"><b>${Object.keys(S.weak).length}</b><span class="mut">Weak words</span></div>
    </div>
    <div class="bar"><i style="width:${pct(k, VOCAB.length)}%"></i></div>
    <div class="btns"><a class="btn pri" href="#/day/${next}">▶ Continue: Day ${next}</a></div>

    <h2>Daily plan (about 60–90 minutes)</h2>
    <div class="card bn"><ol class="tips">
      <li><b>ধাপে ধাপে:</b> প্রতিদিনের word ${PART}টা করে part এ ভাগ করা। Part 1 এর ${PART}টা মুখস্থ করো, তারপর Flashcards, তারপর Part 1 Test।</li>
      <li><b>৮০% নিয়ম:</b> Part test এ ৮০%+ পেলে পরের part খুলবে। না পেলে আবার flashcards দেখে test দাও।</li>
      <li><b>দিনের শেষে ১টা Day Test:</b> সব part শেষ হলে পুরো দিনের ৩০ প্রশ্নের test। ৮০%+ পেলে দিন done।</li>
      <li><b>Spaced revision (১০ মিনিট):</b> প্রতিদিন আগের দিনের আর ৩ দিন আগের দিনের quiz একবার দাও (Day পেজে বাটন আছে)। সাথে Weak list এর flashcards।</li>
      <li><b>Tip:</b> IELTS Reading এ প্রশ্নে এক শব্দ থাকে, passage এ তার synonym। তাই শুধু অর্থ নয়, "এই শব্দটা অন্যভাবে কী বলা যায়" ভাবো। প্রতিদিন ৫টা word দিয়ে নিজে বাক্য বানাও।</li>
    </ol></div>

    <h2>20-day roadmap</h2>
    <div class="days">${days}</div>`;
}

const unlocked = (d, p) => p === 1 || !!S.passed[`d${d}p${p - 1}`];

function dayView(d, p) {
  const parts = dayParts(d), rev = REVISION[d];
  const allPassed = parts.every((_, i) => S.passed[`d${d}p${i + 1}`]);
  if (!p) { p = 1; while (p < parts.length && S.passed[`d${d}p${p}`]) p++; }
  if (!unlocked(d, p)) p = 1;
  const ws = parts[p - 1], key = `d${d}p${p}`, score = S.passed[key];
  const steps = parts.map((pw, i) => {
    const n = i + 1, k = `d${d}p${n}`, open = unlocked(d, n);
    return `<a class="step ${n === p ? 'cur' : ''} ${S.passed[k] ? 'pass' : ''} ${open ? '' : 'lock'}" ${open ? `href="#/day/${d}/${n}"` : ''}>
      <b>Part ${n} ${S.passed[k] ? '✅' : open ? '' : '🔒'}</b><span>#${pw[0].id + 1}–${pw[pw.length - 1].id + 1}</span></a>`;
  }).join('');
  const reviewBtns = !rev ? [d - 1, d - 3].filter(x => x >= 1).map(x => `<a class="btn" href="#/quiz/d${x}">↺ Review test: Day ${x}</a>`).join('') : '';
  $app.innerHTML = `
    <a href="#/">← Plan</a>
    <h1>Day ${d} ${rev ? '<span class="pill">Revision</span>' : ''}</h1>
    <p class="mut bn">${rev ? `Day ${rev[0]}–${rev[1]} এর সব word রিভিশন` : `${dayWords(d).length}টি word`}, ${parts.length}টি part এ ভাগ করা (প্রতিটায় ${PART}টি)। এক part এর test এ ৮০%+ পেলে পরের part খুলবে।</p>
    <div class="steps">${steps}</div>

    <div class="card" style="margin-top:14px">
      <h2 style="margin-top:0">Part ${p} <span class="mut" style="font-size:14px">(#${ws[0].id + 1}–${ws[ws.length - 1].id + 1}, ${ws.length} words)</span> ${score ? `<span class="pill">Test passed: ${score}%</span>` : ''}</h2>
      <ol class="tips bn">
        <li><b>মুখস্থ:</b> নিচের ${ws.length}টা word পড়ো, 🔊 শোনো, জোরে বলো। মুখস্থ হলে ☑ দাও।</li>
        <li><b>শেখা:</b> <a href="#/flash/${key}">🃏 Flashcards</a> করো, যতক্ষণ না সব "জানি" হয়।</li>
        <li><b>Test:</b> <a href="#/quiz/${key}">📝 Part ${p} Test</a> দাও (${ws.length} প্রশ্ন)। ৮০%+ পেলে Part ${p + 1 <= parts.length ? p + 1 : ''} খুলবে।</li>
      </ol>
      <div class="btns"><a class="btn pri" href="#/flash/${key}">🃏 Flashcards</a><a class="btn pri" href="#/quiz/${key}">📝 Part ${p} Test</a></div>
    </div>
    <div class="list" style="margin-top:12px">${ws.map(rowHTML).join('')}</div>

    <h2>Day ${d} final test</h2>
    <div class="card bn">${allPassed
      ? `সব part শেষ! এবার পুরো দিনের ৩০ প্রশ্নের test দাও। ৮০%+ পেলে দিন done হবে।<div class="btns"><a class="btn pri" href="#/quiz/d${d}">🏁 Day ${d} Test</a>${reviewBtns}${d === TOTAL_DAYS ? '<a class="btn" href="#/quiz/all">🏆 Final: all words</a>' : ''}</div>`
      : `সব part এর test পাস করলে এখানে পুরো দিনের test খুলবে। (${parts.filter((_, i) => S.passed[`d${d}p${i + 1}`]).length}/${parts.length} part done)`}
      ${S.done[d] ? '<p><b>✅ Day done</b></p>' : ''}</div>
    <div class="btns">${d > 1 ? `<a class="btn" href="#/day/${d - 1}">← Day ${d - 1}</a>` : ''}${d < TOTAL_DAYS ? `<a class="btn" href="#/day/${d + 1}">Day ${d + 1} →</a>` : ''}</div>`;
  bindRows($app);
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
    <p class="mut bn">Flashcard এ "জানি না" দিলে বা quiz এ ভুল করলে word এখানে আসে। পরে "জানি" দিলে চলে যায়।</p>
    ${ws.length ? `<div class="btns"><a class="btn pri" href="#/flash/weak">🃏 Flashcards</a><a class="btn pri" href="#/quiz/weak">📝 Quiz</a></div>
    <div class="list">${ws.map(rowHTML).join('')}</div>` : '<div class="card">🎉 No weak words right now.</div>'}`;
  bindRows($app);
}

function flashView(key) {
  const set = getSet(key);
  let cards = set.words.slice(), i = 0, flipped = false, ok = 0;
  const back = set.day ? `#/day/${set.day}${set.part ? '/' + set.part : ''}` : key === 'weak' ? '#/weak' : '#/all';
  const draw = () => {
    if (!cards.length) { $app.innerHTML = `<a href="${back}">← Back</a><div class="card">No cards.</div>`; return; }
    if (i >= cards.length) {
      $app.innerHTML = `<a href="${back}">← Back</a><h1>Done! 🎉</h1><div class="card">You knew <b>${ok}/${cards.length}</b> cards.</div>
        <div class="btns"><button class="pri" id="again">Again</button><a class="btn" href="#/quiz/${key}">📝 Take the quiz</a></div>`;
      document.getElementById('again').onclick = () => flashView(key); return;
    }
    const w = cards[i];
    $app.innerHTML = `<a href="${back}">← ${esc(set.title)}</a>
      <p class="mut">Card ${i + 1}/${cards.length} · #${w.id + 1} <button id="shuf" style="padding:3px 9px;font-size:12px">🔀 Shuffle</button></p><div class="bar"><i style="width:${pct(i, cards.length)}%"></i></div><br>
      <div class="card flash" id="fc">
        <div class="big">${esc(w.word)}</div>
        ${flipped ? `<div class="back">${w.syn.length ? `<div class="syn">= ${w.syn.map(esc).join(' = ')}</div>` : ''}<div class="bn">${esc(w.bn)}</div></div>` : '<p class="mut">Tap the card to see the answer</p>'}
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

function makeQuestion(w, pool) {
  const ownWords = new Set([w.word, ...w.syn].map(s => s.toLowerCase()));
  const useSyn = w.syn.length && Math.random() < 0.6;
  if (useSyn) {
    const answer = w.syn[Math.random() * w.syn.length | 0];
    const wrong = shuffle(VOCAB).filter(o => o.syn.length && !ownWords.has(o.word.toLowerCase()) && !o.syn.some(s => ownWords.has(s.toLowerCase())))
      .slice(0, 3).map(o => o.syn[0]);
    return { prompt: `Which one is a synonym of “${w.word}”?`, answer, opts: shuffle([answer, ...wrong]) };
  }
  const wrong = shuffle(VOCAB).filter(o => o.bn !== w.bn && !ownWords.has(o.word.toLowerCase())).slice(0, 3).map(o => o.bn);
  return { prompt: `What does “${w.word}” mean?`, answer: w.bn, opts: shuffle([w.bn, ...wrong]), bn: true };
}

function quizView(key) {
  const set = getSet(key);
  const qs = shuffle(set.words).slice(0, set.part ? set.words.length : Math.min(set.words.length, key === 'all' ? 50 : 30));
  let i = 0, score = 0;
  const back = set.day ? `#/day/${set.day}${set.part ? '/' + set.part : ''}` : key === 'weak' ? '#/weak' : '#/';
  const draw = () => {
    if (!qs.length) { $app.innerHTML = `<a href="${back}">← Back</a><div class="card">No questions.</div>`; return; }
    if (i >= qs.length) {
      const p = pct(score, qs.length);
      const nParts = set.day ? dayParts(set.day).length : 0;
      if (p >= 80 && set.part) { S.passed[key] = Math.max(S.passed[key] || 0, p); save(); }
      if (p >= 80 && set.day && !set.part) { S.done[set.day] = 1; save(); }
      $app.innerHTML = `<a href="${back}">← Back</a><h1>Score: ${score}/${qs.length} (${p}%)</h1>
        <div class="card bn">${p >= 80 ? (set.part ? (set.part < nParts ? `🎉 পাস! Part ${set.part + 1} খুলে গেছে।` : '🎉 সব part শেষ! এবার Day test দাও।') : set.day ? `🎉 Day ${set.day} done!` : '🎉 দারুণ!') : '💪 ৮০% লাগবে। আবার flashcards দেখে test দাও। ভুলগুলো Weak list এ জমা আছে।'}</div>
        <div class="btns"><button class="pri" id="again">Retry</button>
        ${set.part && p >= 80 ? (set.part < nParts ? `<a class="btn ok" href="#/day/${set.day}/${set.part + 1}">Next: Part ${set.part + 1} →</a>` : `<a class="btn ok" href="#/quiz/d${set.day}">🏁 Day ${set.day} Test →</a>`) : ''}
        ${set.part && p < 80 ? `<a class="btn" href="#/flash/${key}">🃏 Flashcards</a>` : ''}
        ${set.day && !set.part && p >= 80 && set.day < TOTAL_DAYS ? `<a class="btn ok" href="#/day/${set.day + 1}">Day ${set.day + 1} →</a>` : ''}
        <a class="btn" href="#/weak">Weak words</a></div>`;
      document.getElementById('again').onclick = () => quizView(key);
      return;
    }
    const w = qs[i], q = makeQuestion(w);
    $app.innerHTML = `<a href="${back}">← ${esc(set.title)}</a>
      <p class="mut">Question ${i + 1}/${qs.length} · Score ${score}</p><div class="bar"><i style="width:${pct(i, qs.length)}%"></i></div>
      <div class="card" style="margin-top:14px"><div class="q">${esc(q.prompt)}</div>
      <div class="opts">${q.opts.map(o => `<button class="${q.bn ? 'bn' : ''}">${esc(o)}</button>`).join('')}</div>
      <div id="fb"></div></div>`;
    const btns = [...$app.querySelectorAll('.opts button')];
    btns.forEach((b, idx) => b.onclick = () => {
      const right = q.opts[idx] === q.answer;
      btns.forEach((x, j) => { x.disabled = true; if (q.opts[j] === q.answer) x.classList.add('right'); });
      if (right) { score++; setKnown(w.id, true); } else { b.classList.add('wrong'); setWeak(w.id); }
      document.getElementById('fb').innerHTML = `<p class="bn"><b>${esc(w.word)}</b> = ${w.syn.map(esc).join(' = ')} <br>${esc(w.bn)}</p>
        <button class="pri" id="nx">Next →</button>`;
      document.getElementById('nx').onclick = () => { i++; draw(); };
    });
  };
  draw();
}

// ---------- router ----------
function route() {
  const [, view, arg, arg2] = (location.hash || '#/').split('/');
  window.scrollTo(0, 0);
  if (view === 'day' && +arg >= 1 && +arg <= TOTAL_DAYS) return dayView(+arg, +arg2 || 0);
  if (view === 'all') return allView();
  if (view === 'weak') return weakView();
  if (view === 'flash') return flashView(arg || 'all');
  if (view === 'quiz') return quizView(arg || 'all');
  home();
}
addEventListener('hashchange', route);
route();
