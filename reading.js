// ---------- Reading: the five steps around one passage. Words, chunks, paraphrase, questions, against the clock ----------
// Progress in ROOT.r.gp: r1 (the questions, as before), r1W words, r1C chunks, r1X paraphrase, r1T timed (r1TF its first try)
const KINDS = { s: ['মূল অংশ', 'কে + কী করে'], c: ['সংযোগ শব্দ', 'because, but, and, while'], m: ['বাড়তি তথ্য', 'কতটা, কেমন, list'], p: ['Preposition এর দল', 'কোথায়, কখন, কীসের'], l: ['Clause', 'বাক্যের ভেতরে ছোট বাক্য'], n: ['থামার জায়গা', 'শুরুতে বা মাঝে একটু থামো'] };
const STUDY = (() => { const out = {}; let t;
  for (const l of CHUNKS_RAW.split('\n')) {
    const x = l.slice(2).trim();
    if (l.startsWith('# ')) out[x] = t = { col: [], par: [], ev: [], sents: [], timed: [] };
    else if (l.startsWith('C ')) t.col = x.split(' ; ').map(p => p.split(' = '));
    else if (l.startsWith('X ')) t.par = x.split(' ; ').map(p => p.split(' => '));
    else if (l.startsWith('E ')) t.ev = x.split(' ').map(Number);
    else if (l.startsWith('T ')) t.timed.push(qLine(x));
    else if (l.startsWith('S ')) { const [a, bn] = x.split(' => '), ch = a.split(' | ').map(c => { const [en, b] = c.slice(2).split('~'); return { k: c[0], en, bn: b }; }); t.sents.push({ ch, bn, en: ch.map(c => c.en).join(' ') }); }
  } return out; })();
const READ_IDS = ['rhow'].concat(READING.flatMap(t => ['W', 'C', 'X', 'T', 'TF'].map(x => t.id + x)));
// other options come from the same list, so they are all about this passage
const pickFrom = (list, n, right) => shuffle(list.filter(x => x !== right)).slice(0, n);
const wordQs = s => shuffle(s.col).map(([en, bn], i) => { const back = i % 2, a = back ? en : bn;
  return { k: 'm', q: back ? bn : en, a: [a], opts: [a, ...pickFrom(s.col.map(c => c[back ? 0 : 1]), 3, a)], why: `${en} = ${bn}` }; });
const paraQs = s => shuffle(s.par).map(([p, q]) => ({ k: 'm', q: `Passage এ আছে “${p}”। প্রশ্নে এটা কীভাবে লেখা থাকতে পারে?`, a: [q], opts: [q, ...pickFrom(s.par.map(x => x[1]), 3, q)], why: `${p} = ${q}` }));

// an exam passage comes first against the clock, or its marks would say nothing. What was studied is open afterwards
const examSeen = t => ALL_OPEN || !t.mock || best(t.id) !== undefined || best(t.id + 'F') !== undefined;
function readSteps(t) {
  const s = STUDY[t.id], at = x => `#/p/${t.id}/${x}`, open = examSeen(t);
  const study = [
    { id: t.id + 'W', icon: '📚', name: 'Topic এর শব্দ', sub: `${s.col.length}টা collocation`, href: at('w') },
    { id: t.id + 'C', icon: '🧩', name: 'Chunk', sub: t.mock ? `সবচেয়ে কঠিন ${s.sents.length}টা বাক্য` : `${s.sents.length}টা বাক্য ভেঙে পড়ো`, href: at('c') },
    { id: t.id + 'X', icon: '🔁', name: 'Paraphrase', sub: 'একই কথা, অন্য শব্দে', href: at('x') }];
  const list = t.mock ? [{ id: t.id, icon: '⏱', name: 'আগে পরীক্ষা', sub: `${t.qs.length}টা প্রশ্ন, ২০ মিনিট`, href: at('go') }, ...study]
    : [...study, { id: t.id, icon: '❓', name: 'প্রশ্ন', sub: `${t.qs.length}টা, উত্তর কোন লাইনে তা দেখাবে`, href: at('go') }, { id: t.id + 'T', icon: '⏱', name: 'সময় ধরে', sub: `নতুন ${s.timed.length}টা প্রশ্ন, ${TIMED_MIN} মিনিট`, href: at('t') }];
  return list.map(x => ({ ...x, done: !!best(x.id), score: best(x.id), open: open || x.id === t.id }));
}
const TIMED_MIN = 8;
const nextStep = t => { const x = readSteps(t).find(x => !x.done); if (x) return { name: x.name, href: x.href }; const n = nextOf(READING, t); return n && { name: n.name, href: `#/p/${n.id}` }; };
// the passage with every sentence marked, so the line of an answer can be shown
function markedHTML(t) {
  const s = STUDY[t.id].sents; let n = 0;
  return t.text.map(p => { let h = '', len = 0; while (n < s.length && len < p.length) { h += `<span data-s="${n + 1}">${esc(s[n].en)}</span> `; len += s[n].en.length + 1; n++; } return `<p>${h}</p>`; }).join('');
}

function readingView(id, step) {
  if (id === 'how') return readingGuide(step);
  const t = READING.find(x => x.id === id);
  if (!t) return readingHub();
  const s = STUDY[t.id], back = `#/p/${t.id}`, next = () => nextStep(t);
  if (step && step !== 'go' && !examSeen(t)) return location.replace(back);
  if (step === 'go' && t.mock) return readingExam(t);
  if (step === 'go') return studyQuiz({ title: t.name, back, qs: t.qs, next, onPass: p => setBest(t.id, p),
    top: `<details class="card passage" open><summary>${esc(t.name)}</summary>${markedHTML(t)}</details>`,
    seen: q => { const n = s.ev[t.qs.indexOf(q)], box = $app.querySelector('.passage'), x = n && box.querySelector(`[data-s="${n}"]`);
      if (!x) return `<p class="bn where">📍 ${q.a[0] === 'NOT GIVEN' ? 'এই কথাটা passage এর কোথাও নেই।' : 'এক লাইনে নয়, পুরো passage মিলিয়ে উত্তর।'}</p>`;
      x.classList.add('hit'); box.open = true; box.scrollTop += x.getBoundingClientRect().top - box.getBoundingClientRect().top - 40;
      return `<p class="where"><span class="bn">📍 উত্তর এই লাইনে:</span> “${esc(s.sents[n - 1].en)}”</p>`; } });
  if (step === 't' && !t.mock) return examSheet({ t: { id: t.id + 'T', qs: s.timed, text: t.text }, back, backName: esc(t.name), title: 'সময় ধরে', mins: TIMED_MIN, next, top: `<details class="card passage" open><summary>${esc(t.name)}</summary>${passageHTML(t)}</details>` });
  if (step === 'wt') return studyQuiz({ title: t.name, back, qs: wordQs(s), next, onPass: p => setBest(t.id + 'W', p) });
  if (step === 'x') return studyQuiz({ title: t.name, back, qs: paraQs(s), next, onPass: p => setBest(t.id + 'X', p) });
  if (step === 'c') return chunkView(t);
  const say = () => $app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  if (step === 'w') {
    $app.innerHTML = `<a href="${back}">← ${esc(t.name)}</a><h1 class="bn">📚 Topic এর শব্দ</h1><p class="mut bn">এই শব্দগুলো একসাথে বসে। একটা একটা শব্দ না, পুরো দলটা মনে রাখো।</p>
      <div class="list">${s.col.map(([en, bn]) => `<div class="row"><div><b>${esc(en)}</b><div class="mut bn">${esc(bn)}</div></div><button data-say="${esc(en)}" aria-label="শোনো">🔊</button></div>`).join('')}</div>
      <div class="btns"><a class="btn pri bn" href="${back}/wt">এবার test দাও (${s.col.length}টা) →</a></div>`;
    return say();
  }
  const steps = readSteps(t), done = steps.filter(x => x.done).length, now = steps.find(x => !x.done), p = pct(done, steps.length);
  $app.innerHTML = `<a href="#/p">← Reading</a>
    <section class="hero" data-c="r"><div class="htxt"><p class="bn mut">${now ? 'এখন তোমার কাজ' : '🎉 এই passage শেষ!'}</p><h1>${esc(t.name)}</h1>${now ? `<a class="btn go bn" href="${now.href}">${now.name} →</a>` : ''}</div>${ring(p, `<b><span data-n="${p}">${p}</span>%</b><small class="bn">${done}/${steps.length} ধাপ</small>`)}</section>
    ${examSeen(t) ? '' : '<p class="mut bn">পরীক্ষা আগে, তাই passage আর শব্দ এখন দেখানো হচ্ছে না। জমা দিলে বাকি ধাপগুলো খুলবে।</p>'}
    <div class="flow" data-c="r"><div class="lane" style="--n:${steps.length}">${steps.map((x, i) => stepCard({ i, name: `<span class="bn">${x.name}</span>`, sub: x.sub, href: x.href, open: x.open, score: x.done ? x.score : 0, now: x === now, icon: x.icon, note: x.done ? 'শেষ' : x.open ? 'শুরু →' : 'আগে পরীক্ষা' })).join('')}</div></div>
    ${examSeen(t) ? `<details class="fold" ${done ? '' : 'open'}><summary class="bn">📖 পুরো passage</summary><div class="passage">${passageHTML(t)}</div></details>
    <details class="fold"><summary class="bn">কঠিন শব্দ</summary><p class="bn">${t.words.map(([a, b]) => `<b>${esc(a)}</b>: ${esc(b)}`).join('<br>')}</p></details>` : ''}`;
  countUp();
}

// ---------- chunks: break the sentence yourself, then see the parts. Another way to break it is not a mistake ----------
const chunkHTML = x => `<div class="chs">${x.ch.map(c => `<div class="ch k${c.k}"><b>${esc(c.en)}</b><span class="bn">${esc(c.bn)}</span><small class="bn">${KINDS[c.k][0]}</small></div>`).join('')}</div><p class="bn mean"><b>পুরো অর্থ:</b> ${esc(x.bn)}</p>`;
function chunkView(t) {
  const list = STUDY[t.id].sents, key = t.id + 'C', back = `#/p/${t.id}`;
  let i = Math.min((loadRun(key) || {}).i || 0, list.length - 1);
  const legend = `<details class="fold"><summary class="bn">🎨 রঙের মানে</summary><div class="chs">${Object.entries(KINDS).map(([k, [a, b]]) => `<div class="ch k${k}"><b class="bn">${a}</b><span class="bn">${b}</span></div>`).join('')}</div></details>`;
  const draw = () => {
    const x = list[i], words = x.en.split(' '), cuts = new Set(), right = new Set(); let n = 0;
    x.ch.slice(0, -1).forEach(c => right.add((n += c.en.split(' ').length) - 1));
    $app.innerHTML = `<div class="quizwrap"><a href="${back}">← ${esc(t.name)}</a><p class="mut qhead bn"><span>বাক্য ${i + 1}/${list.length}</span></p><div class="bar"><i style="width:${pct(i, list.length)}%"></i></div>
      <div class="card qcard"><span class="pill bn">🧩 আগে নিজে ভাঙো</span><p class="bn mut" style="margin:8px 0 0">যে শব্দের পরে থামবে, সেই শব্দে চাপ দাও।</p>
        <div class="cws">${words.map((w, k) => `<button class="cw" data-k="${k}" aria-pressed="false" ${k === words.length - 1 ? 'disabled' : ''}>${esc(w)}</button>`).join(' ')}</div>
        <div class="btns"><button class="pri bn" id="shw">দেখাও</button><button id="say" aria-label="শোনো">🔊</button>${i ? '<button class="bn" id="prv">← আগেরটা</button>' : ''}</div><div id="out" aria-live="polite"></div></div>${legend}</div>`;
    const el = z => document.getElementById(z);
    $app.querySelectorAll('.cw').forEach(b => b.onclick = () => { const k = +b.dataset.k, on = !cuts.has(k); on ? cuts.add(k) : cuts.delete(k); b.classList.toggle('cut', on); b.setAttribute('aria-pressed', on); });
    el('say').onclick = () => speak(x.en, .9);
    if (i) el('prv').onclick = () => { i--; saveRun(key, { i }); draw(); };
    el('shw').onclick = () => {
      const hit = [...cuts].filter(k => right.has(k)).length;
      el('shw').hidden = true; $app.querySelectorAll('.cw').forEach(b => b.disabled = true);
      el('out').innerHTML = `${cuts.size ? `<p class="bn cmp">আমাদের ${right.size}টা ভাঙার জায়গার ${hit}টা তোমার সাথে মিলেছে।${hit < right.size || cuts.size > hit ? ' <span class="mut">অন্যভাবে ভাঙলেও ভুল নয়, অর্থ ঠিক থাকলেই হলো।</span>' : ' 🎉'}</p>` : ''}${chunkHTML(x)}<button class="pri bn" id="nx">${i + 1 < list.length ? 'পরের বাক্য' : 'শেষ করো'} →</button>`;
      el('nx').onclick = () => { logAnswer(); if (++i < list.length) { saveRun(key, { i }); draw(); window.scrollTo(0, 0); } else { setBest(key, 100); saveRun(key); end(); } };
      el('out').scrollIntoView({ block: 'nearest' });
    };
  };
  const end = () => {
    const nx = nextStep(t);
    $app.innerHTML = `<a href="${back}">← ${esc(t.name)}</a><h1 class="bn">🧩 Chunk শেষ!</h1><p class="bn mut">এবার বাক্যগুলো একবার জোরে পড়ো, প্রতিটা chunk এর পরে একটু থেমে।</p>
      <div class="btns">${nx ? `<a class="btn ok bn" href="${nx.href}">Next: ${esc(nx.name)} →</a>` : ''}<button class="bn" id="again">🔁 আবার করো</button></div>
      ${legend}${list.map(x => `<div class="card chall">${chunkHTML(x)}</div>`).join('')}`;
    window.scrollTo(0, 0); document.getElementById('again').onclick = () => { i = 0; saveRun(key, { i }); draw(); window.scrollTo(0, 0); };
  };
  best(key) && !loadRun(key) ? end() : draw();
}
