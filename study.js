// ---------- grammar, reading, writing, speaking and the road from 0 to 6.5 ----------
// Progress: ROOT.r = { gp: { 'tense1': best %, 'tenseT': topic test, 'r1': reading }, tx: { w1: own text }, dn: { w1: 1 }, wk: { 'tense1.3': 1 } wrong before }
const ALL_OPEN = true;                 // for now every lock is off, so that everything can be looked at. false = one step after the other again
const qLine = l => { const f = l.split(' | '), k = f[0];
  return k === 'm' ? { k, q: f[1], a: [f[2]], opts: [f[2], ...f[3].split(' ; ')], why: f[4] }
    : k === 't' ? { k, q: f[1], a: [f[2]], opts: ['TRUE', 'FALSE', 'NOT GIVEN'], why: f[3] }
    : k === 'a' ? { k, q: f[1].replace(/\[.*?\]/, '___'), a: [f[1].match(/\[(.*?)\]/)[1]], full: f[1].replace(/[[\]]/g, ''), bn: f[2], why: f[3] }
    : { k, q: f[1], a: f[2].split(' = '), why: f[3] }; };
function readTopics(raw) {
  const out = []; let t, p;
  for (const l of raw.split('\n')) {
    if (!l.trim()) continue;
    if (l.startsWith('# ')) { const [id, icon, name] = l.slice(2).split(' | '); out.push(t = { id, icon, name, rules: [], parts: [] }); }
    else if (l.startsWith('> ')) t.rules.push(l.slice(2).split(' => '));
    else if (l.startsWith('## ')) t.parts.push(p = { name: l.split(' | ')[1], qs: [] });
    else p.qs.push(qLine(l));
  }
  return out;
}
const GRAMMAR = [...readTopics(BASICS_RAW), ...readTopics(GRAMMAR_RAW)];
// Voice: no word tiles, the whole sentence is written ('w')
const writeIt = q => { if (q.k === 'b') q.k = 'w'; return q; };
GRAMMAR.find(t => t.id === 'voice').parts.forEach(p => p.qs.forEach(writeIt));
const READING = (() => { const out = []; let t;
  for (const l of (READING_RAW + MORE_READING).split('\n')) {
    if (!l.trim()) continue;
    if (l.startsWith('# ')) { const [id, name, level] = l.slice(2).split(' | '); out.push(t = { id, name, level, mock: level === 'পরীক্ষার মাপ', text: [], words: [], qs: [] }); }
    else if (l.startsWith('P ')) t.text.push(l.slice(2));
    else if (l.startsWith('W ')) t.words = l.slice(2).split(' ; ').map(x => x.split(' = '));
    else t.qs.push(qLine(l));
  } return out; })();
const TOPIC_Q = 30;                    // marks in the test of a whole topic
const best = id => ROOT.r.gp[id];
const setBest = (id, p) => { ROOT.r.gp[id] = Math.max(best(id) || 0, p); save(); };
// all questions of a topic, each once
const allQs = t => [...new Set([...t.parts.flatMap(p => p.qs), ...t.units.flatMap(u => u.qs)])];
// the way through a topic: its lessons one after the other, then mistakes, drill and the topic test
function topicSteps(t) {
  // passed when the topic still had three parts: each part counts for a third of the lessons, nothing is lost
  const olds = t.id === 'tense' ? 12 : t.id === 'sent' ? 5 : t.id === 'voice' ? 6 : t.units.length, old = Math.round(olds * [1, 2, 3].filter(n => best(t.id + n)).length / 3);
  const s = t.units.map((u, i) => ({ id: `${t.id}u${i + 1}`, name: u.name, sub: u.sub || '', unit: i, n: u.n || UNIT_N, old: i < old, href: `#/r/${t.id}/u${i + 1}` }));
  if (t.id === 'tense') s.splice(0, 21, ...[0, 1, 2].flatMap(g => [...s.slice(g * 4, g * 4 + 4), ...s.slice(12 + g * 3, 15 + g * 3)]));   // four tenses, then their questions and negatives
  if (t.id === 'tense') t.parts.slice(0, 3).forEach((p, i) => s.push({ id: t.id + (i + 1), name: `মিশ্র: ${p.name}`, sub: 'কয়েকটা tense একসাথে', n: p.qs.length, href: `#/r/${t.id}/${i + 1}` }));
  if (t.parts[3]) s.push({ id: t.id + 4, name: t.parts[3].name, sub: 'সবাই যে ভুল করে', n: t.parts[3].qs.length, href: `#/r/${t.id}/4` });
  if (DRILLS[t.id]) s.push({ id: t.id + 'D', name: DRILLS[t.id].name, sub: 'প্রতিবার নতুন প্রশ্ন', n: DRILL_N, href: `#/r/${t.id}/d` });
  s.push({ id: t.id + 'T', name: '🏁 Topic Test', sub: 'সব মিলিয়ে', n: TOPIC_Q, href: `#/r/${t.id}/t` });
  s.forEach((x, i) => { const two = x.unit !== undefined, a = best(x.id), b = two ? best(x.id + 'B') : a;   // a lesson has two tests
    x.t1 = !!a || !!x.old; x.t2 = !!b || !!x.old; x.done = x.t1 && x.t2; x.score = x.done ? Math.round(((a || 93) + (b || 93)) / 2) : 0; x.open = ALL_OPEN || x.done || i === 0 || s[i - 1].done || (two && (x.t1 || !!loadRun(x.id))); }); return s;
}
const topicDone = t => !!best(t.id + 'T');

// answers: capitals, punctuation and small number spellings do not matter
const NUMS = { 3: 'three', 12: 'twelve', 30: 'thirty' };
const plain = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/%/g, ' per cent ').replace(/percent/g, 'per cent').replace(/[^a-z0-9']+/g, ' ').trim().split(/ +/).map(w => NUMS[w] || w).join(' ');
const long = s => plain(s).replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not');   // isn't = is not
const answerOk = (q, text) => !!plain(text) && (q.soft && softOk(q, text) || q.a.some(x => q.k === 'w' ? long(x) === long(text) : plain(x) === plain(text)));
// word tiles; the first word loses its capital so it does not give the order away
const tiles = s => s.split(' ').map((w, i) => i || /^(I|Tokyo|Rahim|Rina|Rafi|English|Bangla|Dhaka|Cox's)$/.test(w) ? w : w[0].toLowerCase() + w.slice(1));

// one test: the questions once, then only the mistakes until they are right. Same pass rule as everywhere
// `keep` names a long test: where it stands is remembered on this device
const runKey = () => `${storeKey()}:run`;
const allRuns = () => { try { return JSON.parse(localStorage.getItem(runKey())) || {}; } catch (e) { return {}; } };
const loadRun = id => { const r = allRuns()[id]; return r && /^sentu/.test(id) && !r.qs[0].adv ? undefined : r; };   // the easy sentences of before are not continued
const saveRun = (id, r) => { const all = allRuns(); delete all[id]; if (r) all[id] = r; Object.keys(all).slice(0, -6).forEach(k => delete all[k]); localStorage.setItem(runKey(), JSON.stringify(all)); };
function studyQuiz({ title, back, qs, top = '', onPass, next, keep, seen }) {   // `seen` adds something under the answer
  const old = keep && loadRun(keep); if (typeof qs === 'function') qs = old ? old.qs : qs();
  let i = 0, score = 0, list = qs, final = false, miss = [];
  if (old && keep.startsWith('voice')) qs.forEach(writeIt);   // a test begun before
  if (old) { ({ i, score, final } = old); miss = old.miss.map(n => qs[n]); list = old.list.map(n => qs[n]); }
  const stand = () => { if (keep) saveRun(keep, { qs, i, score, final, miss: miss.map(q => qs.indexOf(q)), list: list.map(q => qs.indexOf(q)) }); };
  const draw = () => {
    if (i >= list.length) return result();
    stand();
    const q = list[i], opts = q.k === 'm' && q.opts.length > 2 ? shuffle(q.opts) : q.opts;
    const tag = { m: '✅ টিক দাও', t: '🔎 TRUE / FALSE / NOT GIVEN', g: '✏️ ফাঁকা জায়গা পূরণ করো', b: '🧱 শব্দ সাজাও', w: '✍️ পুরো sentence লেখো', a: '🎧 শুনে লেখো' }[q.k];
    $app.innerHTML = `<div class="quizwrap ${top ? 'wide' : ''}"><a href="${back}">← ${esc(title)}</a>
      <p class="mut qhead"><span>${final ? `🔁 ভুল প্রশ্ন ${i + 1}/${list.length}` : `Question ${i + 1}/${list.length} · Score ${score}`}</span></p><div class="bar"><i style="width:${pct(i, list.length)}%"></i></div>
      ${top}
      <div class="card qcard"><span class="pill">${tag}</span><div class="q bn">${esc(q.q).replace('___', q.k === 'm' ? '___' : '<u>&emsp;&emsp;&emsp;</u>')}</div>
        ${q.k === 'a' ? `<div class="listen"><button class="pri" id="play" aria-label="আবার শোনো">🔊</button><button id="slow">🐢 ধীরে</button></div>${canSpeak ? '' : '<p class="bn" style="color:var(--bad)">এই browser এ audio চলে না। Chrome বা Safari তে খোলো।</p>'}` : ''}
        ${opts ? `<div class="opts one">${opts.map(o => `<button>${esc(o)}</button>`).join('')}</div>`
        : q.k === 'b' ? '<div class="build" id="line" aria-live="polite"></div><div class="build pool" id="pool"></div><div class="btns"><button class="pri" id="chk">Check ✓</button><button id="skip">জানি না</button></div>'
        : q.k === 'w' ? '<textarea class="ans" id="ans" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="পুরো sentence টা English এ লেখো"></textarea><div class="btns"><button class="pri" id="chk">Check ✓</button><button id="skip">জানি না</button></div>'
        : '<input class="ans" id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="শুধু ফাঁকা জায়গার শব্দ লেখো"><div class="btns"><button class="pri" id="chk">Check ✓</button><button id="skip">জানি না</button></div>'}
        <div id="fb"></div></div></div>`;
    const el = x => document.getElementById(x);
    let answered = false;
    const finish = (ok, typed) => {
      if (answered) return; answered = true;
      if (q.id && !ok) ROOT.r.wk[q.id] = 1; else if (q.id && !final) delete ROOT.r.wk[q.id];   // the notebook of mistakes
      logAnswer(); if (ok) { if (!final) score++; } else miss.push(q);
      if (keep) { i++; stand(); i--; }
      $app.querySelectorAll('.qcard button:not(#play):not(#slow),.qcard input,.qcard textarea').forEach(b => b.disabled = true);
      const near = q.soft && typed && closest(q, typed), right = near ? near.x : q.k === 'a' ? q.full : q.a[0], exact = near && near.near === 1;
      el('fb').innerHTML = `<div class="fb ${ok ? 'good' : 'badfb'}"><b>${ok ? near && !exact ? '✓ প্রায় ঠিক! দাগ দেওয়া জায়গা মিলিয়ে দেখো' : '✓ সঠিক!' : '✗ ভুল'}</b>${typed && (!ok || near && !exact) ? ` <span class="mut">তোমার উত্তর: ${ok ? esc(typed) : `<s>${esc(typed)}</s>`}</span>` : ''}
        <p style="margin:6px 0 0"><b>${near ? right.split(' ').map((w, n) => near.same.has(n) ? esc(w) : `<mark>${esc(w)}</mark>`).join(' ') : esc(right)}</b>${q.bn ? `<br><span class="bn">${esc(q.bn)}</span>` : ''}</p><p class="bn" style="margin:4px 0 0">💡 ${esc(q.why)}</p>${seen ? seen(q) : ''}</div><button class="pri" id="nx">Next →</button>`;
      el('nx').onclick = () => { i++; draw(); }; el('nx').focus({ preventScroll: true }); el('nx').scrollIntoView({ block: 'nearest' });
    };
    if (opts) { const bs = [...$app.querySelectorAll('.opts button')]; bs.forEach((b, n) => b.onclick = () => { const ok = opts[n] === q.a[0]; bs[opts.indexOf(q.a[0])].classList.add('right'); if (!ok) b.classList.add('wrong'); finish(ok); }); return; }
    el('skip').onclick = () => finish(false);
    if (q.k === 'b') {
      const w = tiles(q.a[0]); if (q.fix) { const have = q.a.flatMap(x => plain(x).split(' ')); q.fix.split(' ').forEach(x => { if (!have.includes(plain(x))) w.push(x.replace(/[.,?]$/, '').toLowerCase()); }); if (q.a[1]) q.a.slice(1).forEach(a => a.split(' ').forEach(x => { if (!w.some(y => plain(y) === plain(x))) w.push(x.replace(/[.,?]$/, '')); })); }
      let pool = shuffle(w.map((_, n) => n)), line = [];
      if (w.length > 2 && plain(pool.map(n => w[n]).join(' ')) === plain(q.a[0])) pool.reverse();
      const show = () => { [['pool', pool], ['line', line]].forEach(([id, a]) => { el(id).innerHTML = a.map(n => `<button data-w="${n}">${esc(w[n])}</button>`).join('') || (id === 'line' ? '<span class="mut bn">নিচের শব্দে চাপ দিয়ে sentence বানাও</span>' : ''); }); el('chk').disabled = q.fix ? !line.length : !!pool.length;
        $app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const n = +b.dataset.w; if (pool.includes(n)) { pool = pool.filter(x => x !== n); line.push(n); } else { line = line.filter(x => x !== n); pool.push(n); } show(); }); };
      show(); el('chk').onclick = () => { const t = line.map(n => w[n]).join(' '); finish(answerOk(q, t), t); }; return;
    }
    const inp = el('ans'), submit = () => inp.value.trim() ? (inp.classList.add(answerOk(q, inp.value) ? 'okin' : 'badin'), finish(answerOk(q, inp.value), inp.value.trim())) : inp.focus();
    el('chk').onclick = submit; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    if (q.k === 'a') { el('play').onclick = () => speak(q.full, .95); el('slow').onclick = () => speak(q.full, .65); speak(q.full, .95); }
    if (!top) inp.focus();
  };
  const result = () => {
    const need = partNeed(qs.length), pass = score >= need || !miss.length, wrong = miss;
    if (pass) { onPass(pct(score, qs.length) || 1); if (keep) saveRun(keep); } else stand();
    const nx = pass && next && next();
    $app.innerHTML = `<a href="${back}">← ${esc(title)}</a><h1>Score: ${score}/${qs.length}</h1>
      <div class="card bn">${pass ? `🎉 পাস!${score < need ? ' ভুলগুলো সব ঠিক করেছ।' : ''}` : `পাস ${need}/${qs.length}। পুরো test আবার দিতে হবে না, শুধু নিচের ${wrong.length}টা আবার দাও। সব ঠিক হলেই পাস।`}</div>
      <div class="btns">${pass ? `${nx ? `<a class="btn ok" href="${nx.href}">Next: ${esc(nx.name)} →</a>` : ''}<a class="btn" href="${back}">ফিরে যাও</a>` : ''}</div>
      ${wrong.length ? `<div class="list">${wrong.map(q => `<div class="row"><div><div class="bn">${esc(q.q)}</div><div class="w">${esc(q.k === 'a' ? q.full : q.a[0])}</div><div class="mut bn">💡 ${esc(q.why)}</div></div></div>`).join('')}</div>` : ''}
      ${pass ? '' : `<div class="btns"><button class="pri bn" id="redo">🔁 শুধু এই ${wrong.length}টা আবার দাও</button></div>`}`;
    window.scrollTo(0, 0);
    if (!pass) document.getElementById('redo').onclick = () => { list = shuffle(wrong); miss = []; i = 0; final = true; window.scrollTo(0, 0); draw(); };
  };
  draw();
}

const tileRow = (href, icon, name, small, nx, p) => `<a class="tile" data-c="r" href="${href}">${ring(p, `<span class="ti">${icon}</span>`, 'sm')}<div><b class="bn">${name}</b><small class="bn">${small}</small>${nx ? `<small class="nx bn">${nx}</small>` : ''}</div><span class="ar">→</span></a>`;
function grammarView(id, step, mode) {
  if (id === 'boss') return studyQuiz({ title: '👑 Boss Test', back: '#/r', qs: bossSet(), onPass: p => setBest('boss', p) });
  if (id === 'weak' && weakQs().length) return studyQuiz({ title: '📒 ভুলের খাতা', back: '#/r', qs: shuffle(weakQs()).slice(0, 20), onPass: () => {} });
  const t = GRAMMAR.find(x => x.id === id);
  if (!t) {
    $app.innerHTML = `<a href="#/ielts">← IELTS</a><h1>✍️ Grammar</h1><p class="mut bn">উপর থেকে নিচে একটা একটা করে শেষ করো। আগে নিয়ম, তারপর practice।</p>
      <div class="tiles">${tileRow('#/r/boss', '👑', 'Boss Test', 'সব grammar মিলিয়ে ৩০টা প্রশ্ন, প্রতিবার নতুন', best('boss') ? `সেরা ${best('boss')}%` : 'সব topic শেষ করে দাও', best('boss') || 0)}${weakQs().length ? tileRow('#/r/weak', '📒', 'ভুলের খাতা', `${weakQs().length}টা প্রশ্নে আগে ভুল হয়েছিল`, 'প্রতিদিন এটা দিয়ে শুরু করো', 0) : ''}${GRAMMAR.map(t => { const s = topicSteps(t), n = s.filter(x => x.done).length, nx = s.find(x => !x.done); return tileRow(`#/r/${t.id}`, t.icon, t.name, `${n}/${s.length} শেষ`, nx ? `${esc(nx.name)}` : '✅ শেষ', pct(n, s.length)); }).join('')}</div>`;
    return;
  }
  const steps = topicSteps(t), back = `#/r/${t.id}`;
  if (step === 'all' && t.say) return sayAll(t);
  const bindSay = () => $app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say.replace(/ \/ /g, '. ')));
  if (step) {
    const s = steps.find(x => x.href.endsWith('/' + step));
    if (!s || !s.open) return location.replace(back);
    const onPass = p => setBest(s.id, p), next = () => topicSteps(t).find(x => !x.done) || (x => x && { name: x.name, href: `#/r/${x.id}` })(GRAMMAR.find(x => !topicDone(x)));
    if (s.unit !== undefined) {
      if (mode === 'p') return studyQuiz({ title: s.name, back: s.href, qs: unitQs(t, s.unit, 10), onPass: () => {}, next: () => (s.t1 ? null : { name: 'Test ১', href: `${s.href}/t` }) });
      if (mode === 't' || mode === 'i') { const id = mode === 't' ? s.id : s.id + 'B';
        return studyQuiz({ title: `${s.name} · ${t.units[s.unit].tests ? `Test ${mode === 't' ? '১' : '২'}` : mode === 't' ? 'বাংলা' : 'IELTS'}`, back: s.href, qs: () => unitTest(t, s.unit, mode === 't' ? 1 : 2, s.n), keep: id, onPass: p => setBest(id, p), next: () => mode === 't' && !topicSteps(t).find(x => x.id === s.id).t2 ? { name: 'Test ২', href: `${s.href}/i` } : next() }); }
      const after = steps[steps.indexOf(s) + 1], open2 = ALL_OPEN || s.t1 || s.t2, need = partNeed(s.n), run = id => (r => r ? `${r.i}/${s.n} পর্যন্ত হয়েছে, চালিয়ে যাও` : '')(loadRun(id));
      const test = (i, name, sub, id, href, open, done, now) => stepCard({ i, name, sub, href, open, score: done ? best(id) || 93 : 0, now, icon: i ? '🎓' : 'অ', note: done ? 'পাস' : !open ? 'আগে Test ১ পাস করো' : run(id) || `পাস ${need}/${s.n}` });
      $app.innerHTML = `<a href="${back}" class="bn">← ${t.name}</a><h1 class="bn">${steps.indexOf(s) + 1}. ${esc(s.name)} ${s.done ? '<span class="pill">✓ পাস</span>' : ''}</h1>
        ${unitLesson(t, s.unit)}
        <h2 class="bn">পড়া শেষ? এবার করো</h2><div class="btns"><a class="btn bn" href="${s.href}/p">✏️ আগে একটু practice (১০টা)</a></div>
        <div class="flow" data-c="r" style="margin-top:0"><div class="lane" style="--n:2">${test(0, (t.units[s.unit].tests || ['Test ১: বাংলা'])[0], `${bnNum(s.n)}টা প্রশ্ন`, s.id, `${s.href}/t`, true, s.t1, !s.t1)}${test(1, (t.units[s.unit].tests || [0, 'Test ২: IELTS'])[1], t.units[s.unit].tests ? `${bnNum(s.n)}টা প্রশ্ন` : '৫০টা, Listening Reading Writing ধরনে', s.id + 'B', `${s.href}/i`, open2, s.t2, s.t1 && !s.t2)}</div></div>
        <p class="mut bn">${after && !after.open ? `দুইটা test পাস করলে “${esc(after.name)}” খুলবে। ` : ''}মাঝখানে বন্ধ করলেও যেখানে ছিলে সেখান থেকে শুরু হবে।</p>`;
      countUp();
      return bindSay();
    }
    // topic test: every lesson gets its share, the rest from anywhere
    const mix = t.units.filter(u => u.qs.length).map(u => shuffle(u.qs)), each = Math.floor(TOPIC_Q / (mix.length + 1)), chosen = new Set(mix.flatMap(a => a.slice(0, each)));
    for (const q of shuffle(allQs(t))) if (chosen.size < TOPIC_Q) chosen.add(q);
    const qs = step === 'd' ? DRILLS[t.id].make() : step === 't' ? t.say ? sayMix(t, TOPIC_Q) : t.id === 'sent' ? sentMix(TOPIC_Q) : t.id === 'voice' ? shuffle([...shuffle([...chosen]).slice(0, TOPIC_Q - 12), ...voiceMix(12)]) : shuffle([...chosen]) : shuffle(t.parts[+step - 1].qs);
    return studyQuiz({ title: t.name, back, qs, onPass, next });
  }
  const now = steps.find(x => !x.done), done = steps.filter(x => x.done).length, p = pct(done, steps.length);
  $app.innerHTML = `<a href="#/r">← Grammar</a>
    <section class="hero" data-c="r"><div class="htxt"><p class="bn mut">${now ? 'এখন তোমার কাজ' : '🎉 এই topic শেষ!'}</p><h1 class="bn">${t.icon} ${t.name}</h1>
      ${now ? `<a class="btn pri go bn" href="${now.href}">${esc(now.name)} →</a>` : ''}</div>${ring(p, `<b><span data-n="${p}">${p}</span>%</b><small class="bn">${done}/${steps.length} ধাপ</small>`)}</section>
    ${t.say ? `<div class="tiles" style="margin-top:14px">${tileRow(`${back}/all`, '📖', `সব ${t.units.length * 15}টা একসাথে দেখো`, t.allSub || 'বাংলা, English, কোথায় ব্যবহার হয়, উদাহরণ', 'আগে এটা পড়ো, তারপর quiz', 0)}</div>` : ''}
    <div class="flow" data-c="r"><div class="lane" style="--n:3">${steps.map((s, i) => stepCard({ i, name: esc(s.name), sub: esc(s.sub), href: s.href, open: s.open, score: s.score, now: s === now, icon: i + 1, note: s.done ? 'পাস' : s.open ? (s.unit !== undefined ? (s.t1 || s.t2 ? 'আর একটা test' : 'পড়ো →') : `${s.n}টা প্রশ্ন`) : 'আগেরটা পাস করো' })).join('')}</div></div>
    <div style="margin-top:24px">${t.id === 'tense' ? endTable() + pairsHTML() : t.id === 'voice' ? voiceTable() : ''}${t.say ? '</div>' : `
    <details class="fold"><summary class="bn">📋 সব নিয়ম একসাথে</summary><div class="list" style="margin-top:10px">${t.rules.map(r => row3(...r, true)).join('')}</div></details>
    <details class="fold"><summary class="bn">⚠️ যে ভুলগুলো সবাই করে</summary><div class="list" style="margin-top:10px">${t.parts[3].qs.map(q => `<div class="row"><div><div><s class="mut">${esc(q.fix)}</s></div><div><b>${esc(q.a[0])}</b></div><div class="mut bn">${esc(q.why)}</div></div></div>`).join('')}</div></details></div>`}`;
  countUp(); bindSay();
}

const wordsIn = s => (s.match(/[A-Za-z0-9'’%-]+/g) || []).length;
function skillView(kind, id) {               // kind 'w' writing, 's' speaking
  const mine = SKILLS.filter(x => x.id[0] === kind), t = mine.find(x => x.id === id), title = kind === 'w' ? '📝 Writing' : '🗣️ Speaking';
  if (!t) return skillHub(kind);
  const lines = s => esc(s).replace(/\n/g, '<br>');
  $app.innerHTML = `<a href="#/${kind}">← ${title}</a><h1 class="bn">${t.icon} ${t.name}</h1>
    ${t.min ? `<div class="card"><b>${lines(t.task)}</b></div>${barChart(t.bars)}` : `<div class="card asks">${t.task.split('\n').map((x, i) => `<div><b>${esc(x)}</b><button data-ask="${i}" aria-label="প্রশ্ন শোনো">🔊</button></div>`).join('')}</div>`}
    <h2 class="bn">যেভাবে করবে</h2><div class="card bn"><ol class="tips" style="margin:0">${t.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
    <h2 class="bn">কাজের বাক্য</h2><div class="card">${t.use.map(esc).join('<br>')}</div>
    <h2 class="bn">${t.min ? 'এবার নিজে লেখো' : 'এবার নিজে বলো'}</h2>
    ${t.min ? `<div class="btns tools"><button class="bn" id="clk">⏱ ${t.min > 200 ? 40 : t.min > 100 ? 20 : 10} মিনিটের ঘড়ি</button></div>` : `<div class="btns tools"><button class="bn" id="prep">⏱ ১ মিনিট ভাবো</button><button class="pri bn" id="rec">🎙️ Record করো</button></div><audio id="aud" controls hidden></audio><p class="mut bn" id="rnote" style="margin:6px 0"></p>`}
    <textarea id="own" rows="${t.min ? 12 : 4}" aria-label="তোমার লেখা" placeholder="${t.min ? 'এখানে English এ লেখো' : 'চাইলে এখানে point লিখে নাও, তারপর জোরে বলো'}">${esc(ROOT.r.tx[t.id] || '')}</textarea><p class="mut bn" id="cnt" style="margin:4px 0 12px"></p>${t.min ? '<div class="btns"><button class="bn" id="wck">🔍 আমার লেখা check করো</button></div><div id="wres" aria-live="polite"></div>' : ''}
    <details class="fold"><summary class="bn">নমুনা উত্তর দেখো (আগে নিজে চেষ্টা করো)</summary><p>${lines(t.model)}</p><button id="say">🔊 শোনো</button></details>
    <h2 class="bn">নিজে মিলিয়ে দেখো</h2><div class="card bn">${t.check.map(x => `<label class="chk"><input type="checkbox" ${ROOT.r.dn[t.id] ? 'checked' : ''}> ${esc(x)}</label>`).join('')}
      <div class="btns"><button class="pri" id="done">✓ শেষ করেছি</button></div><p id="msg" aria-live="polite" style="margin:0">${ROOT.r.dn[t.id] ? '✅ এটা শেষ' : ''}</p></div>`;
  const el = x => document.getElementById(x), own = el('own'), cnt = () => { const n = wordsIn(own.value); el('cnt').textContent = t.min ? `${n}/${t.min} শব্দ` : ''; return n; };
  let wait; own.oninput = () => { cnt(); clearTimeout(wait); wait = setTimeout(keep, 500); };
  const keep = () => { clearTimeout(wait); const v = own.value.slice(0, 6000); if ((ROOT.r.tx[t.id] || '') === v) return; if (v.trim()) ROOT.r.tx[t.id] = v; else delete ROOT.r.tx[t.id]; save(); };
  own.onblur = keep; cnt();
  if (t.min) { clock(el('clk'), (t.min > 200 ? 40 : t.min > 100 ? 20 : 10) * 60, 'সময়'); el('wck').onclick = () => { keep(); el('wres').innerHTML = own.value.trim() ? checkHTML(checkWriting(own.value, t)) : '<p class="bn">আগে কিছু লেখো।</p>'; }; }
  else { clock(el('prep'), 60, 'ভাবার সময়'); recorder(el('rec'), el('aud'), el('rnote')); $app.querySelectorAll('[data-ask]').forEach(b => b.onclick = () => speak(t.task.split('\n')[b.dataset.ask], .95)); }
  el('say').onclick = () => speak(t.model.replace(/\n+/g, ' '));
  el('done').onclick = () => { keep();
    if (cnt() < t.min) { el('msg').textContent = `আরও ${t.min - cnt()}টা শব্দ লেখো।`; return; }
    if ([...$app.querySelectorAll('.chk input')].some(x => !x.checked)) { el('msg').textContent = 'সবগুলো মিলিয়ে টিক দাও।'; return; }
    ROOT.r.dn[t.id] = 1; save(); el('msg').innerHTML = '✅ শেষ! <a href="#/road">Roadmap এ ফেরো →</a>'; };
}

// ---------- the road ----------
// each stage lists what to finish; the days are a share of the vocab / listening plan so it fits 3 or 4 parts a day
const ROAD = [
  { name: 'ভিত্তি', band: '০ থেকে ৪', g: ['base', 'art', 'tense'], v: .2, l: 0, p: [], k: ['w0'] },
  { name: 'গড়ে তোলা', band: '৪ থেকে ৫', g: ['vforms', 'prep', 'sva', 'degree'], v: .5, l: .3, p: ['r1', 'r2'], k: ['s1'] },
  { name: 'IELTS দক্ষতা', band: '৫ থেকে ৬', g: ['family', 'voice', 'sent', 'cond', 'narr'], v: .8, l: .65, p: ['r3', 'r4'], x: 1, k: ['w1', 's4', 'w4', 's2', 'w5', 's5', 'w2'] },
  { name: 'পরীক্ষার প্রস্তুতি', band: '৬ থেকে ৬.৫', g: ['nom', 'para'], v: 1, l: 1, p: ['r5', 'r6', 'r7', 'r8', 'r9'], x: 2, k: ['w6', 'w3', 's6', 'w7', 's3', 'w8', 's7', 'w9', 's8'], boss: 1 },
];
function roadItems(s) {
  const out = [], course = (c, share, icon, name) => { if (!share) return; const x = courseInfo(c), need = Math.round(x.days * share); out.push({ icon, name: `${name}: Day ${need} পর্যন্ত`, sub: `${Math.min(x.done, need)}/${need} day`, done: x.done >= need, href: x.done >= need ? `#/${c}` : x.task.href, next: `${name} ${x.task.name}`, p: Math.min(1, x.done / need) }); };
  s.g.forEach(id => { const t = GRAMMAR.find(x => x.id === id), st = topicSteps(t), n = st.filter(x => x.done).length; out.push({ icon: t.icon, name: `Grammar: ${t.name}`, sub: `${n}/${st.length} ধাপ`, done: topicDone(t), href: `#/r/${id}`, next: `Grammar: ${t.name}`, p: n / st.length, kind: 'g' }); });
  if (s.boss) out.push({ icon: '👑', name: 'Grammar Boss Test', sub: 'সব grammar মিলিয়ে', done: !!best('boss'), href: '#/r/boss', next: 'Grammar Boss Test', p: best('boss') ? 1 : 0, kind: 'g' });
  course('v', s.v, '📚', 'Vocab'); course('l', s.l, '🎧', 'Listening');
  s.p.forEach(id => { const t = READING.find(x => x.id === id); out.push({ icon: '📖', name: `Reading: ${t.name}`, sub: t.level, done: !!best(id), href: `#/p/${id}`, next: `Reading: ${t.name}`, p: best(id) ? 1 : 0, kind: 'p' }); });
  LTESTS.filter(t => t.test === s.x).forEach(t => out.push({ icon: '🎧', name: `Listening Test ${t.test}, Section ${t.part}`, sub: t.name, done: !!best(t.id), href: `#/x/${t.id}`, next: `Listening Test: ${t.name}`, p: best(t.id) ? 1 : 0, kind: 'x' }));
  s.k.forEach(id => { const t = SKILLS.find(x => x.id === id); out.push({ icon: t.icon, name: t.name, sub: t.min ? `${t.min}+ শব্দ` : 'বলে practice', done: !!ROOT.r.dn[id], href: `#/${id[0]}/${id}`, next: t.name, p: ROOT.r.dn[id] ? 1 : 0, kind: 'k' }); });
  return out;
}
function roadNow() {
  const st = ROAD.map(s => ({ ...s, items: roadItems(s) })), at = st.findIndex(s => s.items.some(x => !x.done));
  const all = st.flatMap(s => s.items), p = Math.floor(all.reduce((n, x) => n + x.p, 0) / all.length * 100);
  // today: vocab, listening, then one of grammar, reading, listening test and writing / speaking of the current stage
  const now = at < 0 ? [] : st[at].items.filter(x => !x.done), today = [...now.filter(x => !x.kind), ...['g', 'p', 'x', 'k'].map(k => now.find(x => x.kind === k)).filter(Boolean)];
  return { st, at, p, today };
}
function roadView() {
  const { st, at, p, today } = roadNow();
  $app.innerHTML = `<a href="#/ielts">← IELTS</a>
    <section class="hero" data-c="r"><div class="htxt"><p class="bn mut">${at < 0 ? 'সব ধাপ শেষ!' : `এখন ধাপ ${bnNum(at + 1)}`}</p><h1 class="bn">${at < 0 ? 'এবার full mock test দাও' : st[at].name}</h1><p class="bn mut">${at < 0 ? 'ielts.org এর free sample test ঘড়ি ধরে দাও' : `লক্ষ্য: band ${st[at].band}`}</p></div>${ring(p, `<b>${p}%</b><small class="bn">পথ শেষ</small>`)}</section>
    ${today.length ? `<h2 class="bn">আজকের কাজ</h2><div class="list">${today.map(x => `<a class="row road" href="${x.href}"><span>${x.icon}</span><div><b class="bn">${esc(x.next)}</b></div><span class="ar">→</span></a>`).join('')}</div>` : ''}
    ${st.map((s, n) => `<details class="fold" ${n === at ? 'open' : ''}><summary class="bn">${s.items.every(x => x.done) ? '✅' : n === at ? '👉' : '⚪'} ধাপ ${bnNum(n + 1)}: ${s.name} <span class="mut">(band ${s.band}) · ${s.items.filter(x => x.done).length}/${s.items.length}</span></summary>
      <div class="list" style="margin-top:10px">${s.items.map(x => `<a class="row road ${x.done ? 'known' : ''}" href="${x.href}"><span>${x.done ? '✅' : x.icon}</span><div><b class="bn">${esc(x.name)}</b><div class="mut bn" style="font-size:13px">${x.sub}</div></div><span class="ar">→</span></a>`).join('')}</div></details>`).join('')}
    <div class="card bn" style="margin-top:20px"><b>৬.৫ পেতে যা মনে রাখবে</b><ul class="tips">
      <li>Listening ও Reading এ ৪০ এর মধ্যে মোটামুটি ২৬ থেকে ২৯টা ঠিক হলে ৬.৫ আসে।</li>
      <li>প্রতিদিন ২ থেকে ৩ ঘণ্টা দাও। একদম শুরু থেকে হলে সাধারণত কয়েক মাস লাগে।</li>
      <li>Writing আর Speaking এ নম্বর দিতে মানুষ লাগে। সপ্তাহে একবার শিক্ষক বা ভালো English জানা কাউকে দেখাও।</li>
      <li>Band গুলো আনুমানিক লক্ষ্য। এখানে সব শেষ করলেও পরীক্ষার আগে অন্তত ৪টা full mock test দাও।</li></ul></div>`;
}
