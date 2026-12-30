// Listening tests, exam sheets (all questions on one page), the writing check and the speaking recorder
const LTESTS = (() => { const out = []; let t;
  for (const l of LISTEN_RAW.split('\n')) {
    if (!l.trim()) continue;
    if (l.startsWith('# ')) { const [id, test, part, name, scene] = l.slice(2).split(' | '); out.push(t = { id, test: +test, part: +part, name, scene, lines: [], qs: [] }); }
    else if (/^[AB]: /.test(l)) t.lines.push([l[0], l.slice(3)]);
    else t.qs.push(qLine(l));
  } return out; })();
const nextOf = (all, t) => { const i = all.indexOf(t); return [...all.slice(i + 1), ...all.slice(0, i)].find(x => !best(x.id)); };
const EXAM_IDS = [...LTESTS, ...READING.filter(t => t.mock)].flatMap(t => [t.id, t.id + 'F']);   // F: marks of the very first try
// about how many right answers out of 40 make which band
const BANDS = { l: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4]], p: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4]] };
const bandOf = (k, n) => (BANDS[k].find(x => n >= x[0]) || [0, ''])[1];
const firstMarks = t => best(t.id + 'F') === undefined ? null : Math.round(best(t.id + 'F') * t.qs.length / 100);
function bandCard(k, set, title) {
  const m = set.map(firstMarks), got = m.filter(x => x !== null);
  if (got.length < set.length) return `<p class="mut bn bandline">${title}: ${got.length}/${set.length} অংশ দিয়েছ। সব দিলে আনুমানিক band দেখাবে।</p>`;
  const n = got.reduce((a, b) => a + b, 0), b = bandOf(k, n);
  return `<div class="card bn bandline"><b>${title}: ${n}/40</b> → আনুমানিক band <b class="bnd">${!b ? '৪ এর নিচে' : b}</b><br><span class="mut">প্রথমবারের নম্বর ধরে। ৬.৫ এর জন্য লাগে মোটামুটি ${k === 'l' ? 26 : 27}।</span></div>`;
}

// ---------- audio: one sentence at a time, because Chrome stops long speech ----------
function voicesFor() {
  const v = canSpeak ? speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)) : [], gb = v.filter(x => /GB/i.test(x.lang)), a = gb[0] || v[0], b = gb.find(x => x !== a) || v.find(x => x !== a);
  return { A: { v: a, p: b ? 1 : 1.2 }, B: { v: b || a, p: b ? 1 : .8 } };
}
function player(lines, el, onEnd) {          // el: button, bar, note
  const parts = lines.flatMap(([who, t]) => (t.match(/[^.?!]+[.?!]+(?=\s|$)|.+$/g) || [t]).map(x => [who, x.trim()])).filter(x => x[1]);
  let i = 0, on = false, run = 0;
  const show = () => { el.btn.textContent = on ? '⏸ থামাও' : i ? '▶ চালাও' : '▶ Audio শুরু'; el.bar.style.width = `${Math.round(i / parts.length * 100)}%`; };
  const stop = () => { on = false; run++; try { speechSynthesis.cancel(); } catch (e) {} show(); };
  const go = () => {
    if (!on || !el.btn.isConnected) return;
    if (i >= parts.length) { on = false; i = 0; show(); el.bar.style.width = '100%'; return onEnd && onEnd(); }
    const my = run, vs = voicesFor()[parts[i][0]], u = player.u = new SpeechSynthesisUtterance(parts[i][1]); u.lang = 'en-GB'; if (vs.v) u.voice = vs.v; u.pitch = vs.p; u.rate = .95;
    u.onend = () => { if (my === run) { i++; show(); go(); } };
    u.onerror = e => { if (my !== run) return; stop(); if (!/cancel|interrupt/.test(e.error)) el.note.textContent = 'Audio চলেনি। Chrome বা Safari তে খুলে আবার চেষ্টা করো।'; };
    speechSynthesis.speak(u);
  };
  el.btn.onclick = () => { if (on) return stop(); run++; on = true; try { speechSynthesis.cancel(); } catch (e) {} show(); go(); };
  show(); return { stop };
}

// ---------- one sheet: every question on the page, then only the wrong ones again ----------
function examSheet({ t, back, backName, title, top, mins, after, next, stop }) {
  let old = loadRun(t.id) || {}; if (old.end && old.end < Date.now() && !Object.keys(old.ans).length) old = {};   // opened once and left
  const ans = old.ans || {}; let fixed = old.fixed || null, first = old.first === undefined ? null : old.first, end = old.end || 0;
  const N = t.qs.length, need = Math.ceil(N * .7), stand = () => saveRun(t.id, { ans, fixed, first, end });
  const order = t.qs.map(q => q.k === 'm' ? shuffle(q.opts) : q.opts);
  const good = n => ans[n] !== undefined && answerOk(t.qs[n], ans[n]);
  const row = (q, n) => { const lock = fixed && fixed.includes(n), chosen = ans[n];
    const body = q.opts ? `<div class="bn">${esc(q.q)}</div><div class="xo ${q.k}" role="radiogroup">${order[n].map(o => `<button data-q="${n}" role="radio" aria-checked="${o === chosen}" ${lock ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`
      : `<div>${esc(q.q).replace('___', `<input data-q="${n}" type="text" aria-label="প্রশ্ন ${n + 1}" value="${esc(chosen || '')}" ${lock ? 'disabled' : ''} autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">`)}</div>`;
    return `<div class="xq ${lock ? 'fine' : ''}" id="x${n}"><span class="xn">${lock ? '✓' : n + 1}</span><div class="xb">${body}<div class="xf"></div></div></div>`; };
  $app.innerHTML = `<a href="${back}">← ${backName}</a><h1>${esc(title)}</h1>
    <div class="exam ${t.text ? 'two' : ''}"><div class="xtop">${top}</div>
    <div class="xs"><div class="xhead bn"><span id="xc"></span><span id="xt"></span></div>
      ${t.qs.map(row).join('')}
      <div class="btns"><button class="pri bn" id="xgo">${fixed ? 'ভুলগুলো আবার জমা দাও' : 'জমা দাও'} ✓</button></div><div id="xr" aria-live="polite"></div></div></div>`;
  const el = x => document.getElementById(x), count = () => { const n = t.qs.filter((q, i) => (ans[i] || '').trim()).length; el('xc').textContent = `উত্তর দিয়েছ ${n}/${N}`; return n; };
  count();
  $app.querySelectorAll('.xq input').forEach(x => x.oninput = () => { ans[x.dataset.q] = x.value; count(); stand(); });
  $app.querySelectorAll('.xo button').forEach(b => b.onclick = () => { ans[b.dataset.q] = b.textContent; b.parentNode.querySelectorAll('button').forEach(o => o.setAttribute('aria-checked', o === b)); count(); stand(); });
  if (mins && !fixed) {
    if (!end) { end = Date.now() + mins * 60000; stand(); }
    const tick = () => { const s = Math.round((end - Date.now()) / 1000); if (!el('xt')) return; el('xt').textContent = s > 0 ? `⏱ ${s / 60 | 0}:${String(s % 60).padStart(2, '0')}` : '⏱ সময় শেষ, তবু শেষ করতে পারো'; };
    clearInterval(TIMER); tick(); TIMER = setInterval(tick, 1000);
  }
  let sure = false;
  el('xgo').onclick = () => {
    const left = N - count(); if (left && !sure) { sure = true; el('xr').innerHTML = `<p class="bn">${left}টা খালি আছে। আবার চাপলে জমা হবে।</p>`; return; }
    if (stop) stop(); clearInterval(TIMER);
    const ok = t.qs.map((q, n) => good(n)), score = ok.filter(Boolean).length, wrong = N - score;
    if (first === null) { first = score; if (best(t.id + 'F') === undefined) setBest(t.id + 'F', pct(score, N)); logAnswer(); }
    const pass = first >= need || !wrong; if (pass) setBest(t.id, pct(first, N) || 1);
    t.qs.forEach((q, n) => { const box = el('x' + n), inp = box.querySelector('input'); box.classList.add(ok[n] ? 'yes' : 'no'); box.querySelectorAll('button,input').forEach(b => b.disabled = true);
      if (q.opts) box.querySelectorAll('button').forEach(b => { if ((pass || ok[n]) && b.textContent === q.a[0]) b.classList.add('right'); else if (b.textContent === ans[n]) b.classList.add('wrong'); });
      // the answer stays hidden while the question still has to be tried again
      box.querySelector('.xf').innerHTML = ok[n] || pass ? `<b>${ok[n] ? '✓' : '✗'} ${esc(q.a[0])}</b> <span class="bn mut">${esc(q.why)}</span>` : '<b class="bn">✗ ভুল, আবার চেষ্টা করো</b>'; if (inp && !ok[n]) inp.classList.add('badin'); });
    if (pass) saveRun(t.id); else { fixed = ok.map((x, n) => x ? n : -1).filter(n => n >= 0); wrongClear(ok); end = 0; stand(); }
    const nx = pass && next();
    el('xgo').hidden = true; el('xt').textContent = '';
    el('xr').innerHTML = `<div class="card bn"><b class="xscore">${score}/${N}</b><br>${pass ? `🎉 শেষ!${first < need ? ' ভুলগুলো সব ঠিক করেছ।' : ''}` : `${need}টা ঠিক হলে পাস। পুরোটা আবার লাগবে না, শুধু ভুল ${wrong}টা ঠিক করো।`}</div>${pass && after ? after() : ''}
      <div class="btns">${pass ? `${nx ? `<a class="btn ok" href="${nx.href}">Next: ${esc(nx.name)} →</a>` : ''}<a class="btn" href="${back}">ফিরে যাও</a>` : `<button class="pri bn" id="xre">🔁 শুধু ভুল ${wrong}টা আবার</button>`}</div>`;
    if (!pass) el('xre').onclick = () => { examSheet({ t, back, backName, title, top, mins, after, next, stop }); if (t.wire) t.wire(); window.scrollTo(0, 0); };
    el('xr').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  function wrongClear(ok) { ok.forEach((x, n) => { if (!x) delete ans[n]; }); }
}

const hub = (kind, icon, title, sub, list, extra = '') => {   // the page of one skill: what is next on top, then the steps
  const n = list.filter(x => x.done).length, now = list.find(x => !x.done);
  return `${kind === 'x' ? '<a href="#/listen">← Listening</a>' : '<a href="#/ielts">← IELTS</a>'}<section class="hero" data-c="r"><div class="htxt"><p class="bn mut">${now ? 'এখন তোমার কাজ' : 'সব শেষ!'}</p><h1>${icon} ${title}</h1><p class="bn mut">${sub}</p>${now ? `<p style="margin-top:14px"><a class="btn go bn" href="${now.href}">${esc(now.name)} →</a></p>` : ''}</div>${ring(pct(n, list.length), `<b>${pct(n, list.length)}%</b><small class="bn">${n}/${list.length}</small>`)}</section>${extra}`;
};
const flowOf = (list, all) => { const now = all.find(x => !x.done); return `<div class="flow" data-c="r"><div class="lane" style="--n:${Math.min(4, list.length)}">${list.map((x, i) => stepCard({ i, name: esc(x.name), sub: x.sub, href: x.href, open: true, score: x.done ? x.score || 100 : 0, now: x === now, icon: x.icon, note: x.done ? `✓ ${x.score ? x.score + '%' : 'শেষ'}` : x.note })).join('')}</div></div>`; };

function listenView(id) {
  const t = LTESTS.find(x => x.id === id), item = x => ({ name: x.name, sub: `Section ${x.part} · ১০টা প্রশ্ন`, href: `#/x/${x.id}`, done: !!best(x.id), score: best(x.id), icon: x.part, note: 'শোনো →' });
  if (!t) {
    const all = LTESTS.map(item);
    $app.innerHTML = hub('x', '🎧', 'Listening Test', 'শুনতে শুনতে উত্তর লেখো', all, `<details class="fold"><summary class="bn">কীভাবে করবে</summary><ol class="tips bn"><li>আগে ৩০ সেকেন্ড প্রশ্ন পড়ো, কী ধরনের শব্দ লাগবে আন্দাজ করো: নাম, সংখ্যা, না দিন।</li><li>Audio একবার শোনো। আসল পরীক্ষায় একবারই বাজে।</li><li>বক্তা কথা বদলাতে পারে: “Thursday, no, Tuesday”। শেষেরটা নাও।</li><li>বানান ভুল হলে নম্বর নেই।</li></ol></details>`)
      + [1, 2].map(n => { const set = LTESTS.filter(x => x.test === n); return `<h2>Test ${n}</h2>${bandCard('l', set, `Test ${n}`)}${flowOf(set.map(x => all[LTESTS.indexOf(x)]), all)}`; }).join('');
    return;
  }
  let p; t.wire = () => { p = player(t.lines, { btn: document.getElementById('ply'), bar: document.getElementById('plb'), note: document.getElementById('pln') }, () => { const n = document.getElementById('pln'); if (n) n.textContent = 'Audio শেষ। উত্তর মিলিয়ে জমা দাও।'; }); };
  examSheet({ t, back: '#/x', backName: 'Listening Test', title: t.name, stop: () => p && p.stop(),
    top: `<div class="card aud"><p class="bn mut" style="margin:0 0 10px">Test ${t.test} · Section ${t.part} · ${t.scene}</p><button class="pri bn" id="ply">▶ Audio শুরু</button><div class="bar"><i id="plb" style="width:0"></i></div><p class="mut bn" id="pln" style="margin:8px 0 0">${canSpeak ? 'আগে প্রশ্নগুলো পড়ে নাও, তারপর চালাও।' : 'এই browser এ audio চলে না। Chrome বা Safari তে খোলো।'}</p></div>`,
    after: () => `<details class="fold" open><summary class="bn">📜 যা বলেছে (পড়ে মিলিয়ে নাও)</summary>${t.lines.map(([w, x]) => `<p>${t.lines.some(l => l[0] === 'B') ? `<b>${w}:</b> ` : ''}${esc(x)}</p>`).join('')}</details>${bandCard('l', LTESTS.filter(x => x.test === t.test), `Test ${t.test}`)}`,
    next: () => { const x = nextOf(LTESTS, t); return x && { name: x.name, href: `#/x/${x.id}` }; } });
  t.wire();
}

function readingHub() {
  const item = (t, i) => ({ name: t.name, sub: `${t.mock ? '২০ মিনিট' : t.level} · ${(s => `${s.filter(x => x.done).length}/${s.length} ধাপ`)(readSteps(t))}`, href: `#/p/${t.id}`, done: !!best(t.id), score: best(t.id), icon: i + 1, note: 'পড়ো →' }), all = READING.map(item), mock = READING.filter(t => t.mock);
  $app.innerHTML = hub('p', '📖', 'Reading', 'সহজ থেকে পরীক্ষার মাপ পর্যন্ত', all, `<details class="fold"><summary class="bn">কীভাবে করবে</summary><ol class="tips bn"><li>প্রতিটা passage এ ধাপ ধরে যাও: শব্দ, chunk, paraphrase, প্রশ্ন, তারপর সময় ধরে। পরীক্ষার মাপের গুলোতে পরীক্ষা আগে।</li><li>আগে প্রশ্ন পড়ো, তারপর passage এ উত্তর খোঁজো।</li><li>প্রশ্নে passage এর শব্দ হুবহু থাকে না, synonym থাকে।</li><li><b>FALSE</b> = লেখা উল্টো বলছে। <b>NOT GIVEN</b> = লেখায় কথাটাই নেই।</li><li>Heading মেলাতে অনুচ্ছেদের প্রথম ও শেষ বাক্য দেখো, আর মূল কথা ধরো।</li></ol></details>`)
    + `<div class="tiles">${tileRow('#/p/how', '🧭', 'কীভাবে পড়বে', 'Chunk ধরে পড়া, আর শব্দ না জানলে কী করবে', best('rhow') ? '' : 'আগে এটা দেখো', best('rhow') || 0)}</div><h2>Practice</h2>${flowOf(all.filter((x, i) => !READING[i].mock), all)}<h2 class="bn">পরীক্ষার মাপ: ৪০টা প্রশ্ন, ৬০ মিনিট</h2>${bandCard('p', mock, 'Reading Test')}${flowOf(all.filter((x, i) => READING[i].mock), all)}`;
}
const passageHTML = t => t.text.map((p, i) => `<p>${t.mock ? `<b class="pl">${'ABCDEFGH'[i]}</b>` : ''}${esc(p)}</p>`).join('');
const readingExam = t => examSheet({ t, back: `#/p/${t.id}`, backName: 'Reading', title: t.name, mins: 20, top: `<details class="card passage" open><summary>${esc(t.name)}</summary>${passageHTML(t)}</details>`,
  after: () => bandCard('p', READING.filter(x => x.mock), 'Reading Test'), next: () => nextStep(t) });

function skillHub(kind) {
  const mine = SKILLS.filter(x => x.id[0] === kind), w = kind === 'w', group = x => w ? (/Task 1/.test(x.name) ? 'Task 1' : /Task 2/.test(x.name) ? 'Task 2' : 'শুরু') : (x.name.match(/Part \d/) || ['Mock'])[0];
  const all = mine.map(x => ({ x, name: x.name.replace(/^(Writing|Speaking) (Task \d: |Part \d: |শুরু: |Mock: )/, ''), sub: x.min ? `কমপক্ষে ${x.min} শব্দ` : 'বলে record করো', href: `#/${kind}/${x.id}`, done: !!ROOT.r.dn[x.id], icon: x.icon, note: 'শুরু →' }));
  $app.innerHTML = hub(kind, w ? '📝' : '🗣️', w ? 'Writing' : 'Speaking', w ? 'লেখো, নিজে মেলাও, নমুনা দেখো' : 'প্রশ্ন শোনো, উত্তর বলো, নিজেরটা শোনো', all) + [...new Set(mine.map(group))].sort((a, b) => (/^[TP]/.test(a) ? a : a === 'Mock' ? 'Z' : 'A').localeCompare(/^[TP]/.test(b) ? b : b === 'Mock' ? 'Z' : 'A')).map(g => `<h2 class="bn">${g}</h2>${flowOf(all.filter(a => group(a.x) === g), all)}`).join('');
}
const barChart = c => c ? `<div class="card chart" role="img" aria-label="Bar chart: ${c.rows.map(r => `${r[0]} ${r.slice(1).map((v, i) => `${v}${c.unit} in ${c.groups[i]}`).join(', ')}`).join('; ')}"><div class="lg">${c.groups.map((g, i) => `<span><i class="b${i}"></i>${g}</span>`).join('')}</div>${c.rows.map(r => `<div class="cr"><span>${r[0]}</span><div>${r.slice(1).map((v, i) => `<div class="cb"><i class="b${i}" style="width:${v * 1.5}%"></i><small>${v}${c.unit}</small></div>`).join('')}</div></div>`).join('')}</div>` : '';

// ---------- the writing check: things a program can really see, no band ----------
const LINKERS = ['however', 'although', 'because', 'therefore', 'moreover', 'furthermore', 'in addition', 'for example', 'for instance', 'as a result', 'in conclusion', 'on the other hand', 'on the one hand', 'while', 'whereas', 'by contrast', 'in contrast', 'despite', 'finally', 'first', 'firstly', 'secondly', 'also', 'then', 'after that', 'since', 'thus', 'overall', 'similarly', 'admittedly', 'nevertheless', 'to sum up', 'compared with', 'before', 'once'];
const rx = (t, f) => { try { return new RegExp(t, f); } catch (e) { return /$^/; } };   // older iPhones do not know look-behind
const SLIPS = [
  [/\b(peoples)\b/i, 'people নিজেই plural, peoples নয়'], [rx(String.raw`(?<!\bof )\b(people|children|men|women|they|we|you) (is|was|has|does)\b`, 'i'), 'plural subject, তাই are / were / have / do'],
  [rx(String.raw`(?<!\b(does|did|do|let|lets|make|makes|made|help|helps|see|saw|can|could|will|would|should|may|might|must) )\b(he|she|it) (have|do|go|are|were not|want|need|like|make)\b`, 'i'), 'he/she/it এর সাথে has / does / goes / wants'], [/\b(more) (better|easier|faster|bigger|cheaper|higher|lower|larger|smaller|worse)\b/i, 'more আর -er একসাথে হয় না'],
  [/\bdiscuss(ed|es|ing)? about\b/i, 'discuss এর পরে about বসে না'], [/\b(informations|advices|furnitures|equipments|homeworks|knowledges|researches|trafics?)\b/i, 'এই noun এর plural হয় না বা বানান ভুল'],
  [/\b(could|should|would|must) of\b/i, 'of নয়, have হবে'], [/\b(can|could|will|would|should|must|may|might) to\b/i, 'modal এর পরে to বসে না'], [rx(String.raw`\b(can|could|will|would|should|must|may|might) \w+(ing)\b(?<!\b(bring|sing|ring|spring|swing|fling|cling|string)\b)`, 'i'), 'modal এর পরে verb এর মূল রূপ'],
  [rx(String.raw`\b(did not|didn't|does not|doesn't|do not|don't) (went|came|saw|took|gave|made|had|has|was|is|got|knew|\w+ed)\b(?<!\b(need|feed|succeed|proceed|exceed|speed|breed|bleed|embed|shed|wed)\b)`, 'i'), 'do/does/did not এর পরে V1'], [rx(String.raw`\ba ([aeio]\w+)\b(?<!\ba (one|once|euro\w*|ones)\b)`, 'i'), 'vowel শব্দের আগে an'],
  [/\ban ([bcdfgjklmnpqrstvwz]\w+)\b/i, 'consonant শব্দের আগে a'], [rx(String.raw`\b(\w{2,}) \1\b(?<!\b(had had|that that)\b)`, 'i'), 'একই শব্দ পরপর দুবার'], [/\baccording to me\b/i, 'In my opinion লেখো'], [/\b(although|though)\b[^.?!]*,\s*but\b/i, 'although আর but একসাথে নয়'], [/\b(alot|becuase|goverment|enviroment|teh|recieve|beleive|definately|seperate|untill|wich|thier|tecnology|developement|oppurtunity|advantanges?)\b/i, 'বানান দেখো'], [/(^|[\s(])i(?=[\s,.'])/, 'I সবসময় বড় হাতের'],
];
function checkWriting(text, t) {
  const n = wordsIn(text), low = ` ${text.toLowerCase().replace(/\s+/g, ' ')} `, paras = text.split(/\n+/).filter(x => x.trim()).length, sents = text.replace(/\n+/g, ' ').replace(/([.?!])\s+/g, '$1\n').split('\n').filter(x => /[a-z]/i.test(x)), out = [], add = (ok, bn) => out.push([ok, bn]);
  const t1 = /Task 1/.test(t.name), t2 = /Task 2/.test(t.name), has = w => new RegExp(`\\b${w}\\b`).test(low), used = LINKERS.filter(has);
  add(n >= t.min, `${n}টা শব্দ (লাগে ${t.min})`);
  if (t1 || t2) add(paras >= (t1 ? 3 : 4), `${paras}টা অনুচ্ছেদ (ভালো হয় ৪টা, মাঝে Enter দাও)`);
  if (t1) { add(has('overall') || has('in general'), 'Overall বাক্য'); add(!/\b(i think|in my opinion|i believe|in my view)\b/.test(low), 'Task 1 এ নিজের মতামত নেই'); }
  if (t2) { add(/\b(i (\w+ )?(think|believe|agree|disagree|consider|feel)|in my (view|opinion)|convinced|this essay)\b/.test(low), 'নিজের মত পরিষ্কার বলা'); add(/\b(in conclusion|to conclude|to sum up|in summary)\b/.test(low), 'Conclusion আছে'); }
  add(used.length >= (t2 ? 5 : t1 ? 4 : 3), `সংযোগ শব্দ ${used.length} রকম${used.length ? `: ${used.slice(0, 6).join(', ')}` : ''}`);
  const cx = (low.match(/\b(because|although|while|which|who|if|when|since|whereas|unless|so that|where)\b/g) || []).length; if (t.min > 100) add(cx >= (t2 ? 4 : 2), `Complex sentence এর শব্দ ${cx}টা (because, which, although, if)`);
  if (t1 || t2) { const c = text.match(/\b\w+(n['’]t|['’](re|ve|ll|m))\b/gi); add(!c, c ? `ছোট রূপ লিখো না: ${[...new Set(c)].slice(0, 3).join(', ')}` : 'ছোট রূপ (don’t, it’s) নেই'); }
  const longest = Math.max(0, ...sents.map(wordsIn)); add(longest <= 40, longest <= 40 ? 'বাক্যগুলো বেশি লম্বা নয়' : `একটা বাক্যে ${longest}টা শব্দ, ভেঙে দুইটা করো`);
  const f = {}; (low.match(/[a-z]{5,}/g) || []).filter(w => !/^(their|there|these|those|which|about|would|could|should|because|people|other|while|where|after|before|being|between|percentage)$/.test(w) && !t.task.toLowerCase().includes(w.replace(/(ies|s)$/, ''))).forEach(w => f[w] = (f[w] || 0) + 1);
  const rep = Object.entries(f).filter(([, c]) => c >= Math.max(5, n / 35)).sort((a, b) => b[1] - a[1]).slice(0, 3); add(!rep.length, rep.length ? `বারবার এসেছে: ${rep.map(([w, c]) => `${w} (${c})`).join(', ')}। synonym দাও` : 'একই শব্দ বারবার আসেনি');
  const small = sents.filter(x => /^[a-z]/.test(x.trim())).length; add(!small, small ? `${small}টা বাক্য ছোট হাতের অক্ষরে শুরু` : 'সব বাক্য বড় হাতের অক্ষরে শুরু');
  const slips = SLIPS.map(([re, bn]) => { const m = text.match(re); return m && [m[0].trim(), bn]; }).filter(Boolean);
  return { list: out, slips };
}
const checkHTML = r => `<div class="card bn wchk">${r.list.map(([ok, x]) => `<div>${ok ? '✅' : '⚠️'} ${esc(x)}</div>`).join('')}${r.slips.length ? `<b style="display:block;margin-top:10px">ভুল মনে হচ্ছে</b>${r.slips.map(([a, b]) => `<div>✏️ <b>${esc(a)}</b>: ${esc(b)}</div>`).join('')}` : ''}<p class="mut" style="margin:10px 0 0">এটা শুধু চোখে পড়া জিনিস ধরে, band দেয় না। সব ভুল ধরতেও পারে না, তাই একজন শিক্ষককেও দেখাও।</p></div>`;

// ---------- clocks and the recorder ----------
function clock(btn, secs, label, done) {
  const show = s => btn.textContent = `⏱ ${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
  btn.onclick = () => { clearInterval(TIMER); const end = Date.now() + secs * 1000; show(secs); TIMER = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); if (!btn.isConnected) return clearInterval(TIMER); show(s); if (!s) { clearInterval(TIMER); btn.textContent = `✓ ${label} শেষ`; if (done) done(); } }, 250); };
}
function recorder(btn, out, note) {          // the voice stays in this page and is never sent or saved
  let rec = null;
  if (!navigator.mediaDevices || !window.MediaRecorder) { btn.hidden = true; note.textContent = 'এই browser এ record হয় না। ফোনের recorder ব্যবহার করো।'; return; }
  btn.onclick = async () => {
    if (rec) return rec.stop();
    let s; try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { note.textContent = 'Microphone এর অনুমতি দাও, তারপর আবার চাপো।'; return; }
    const off = () => { s.getTracks().forEach(x => x.stop()); removeEventListener('hashchange', leave); }, leave = () => { if (rec) rec.stop(); };
    if (!btn.isConnected) return off();
    const parts = [], t0 = Date.now(), r = rec = new MediaRecorder(s), tick = setInterval(() => { const n = (Date.now() - t0) / 1000 | 0; btn.textContent = `⏹ থামাও ${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; }, 500);
    r.ondataavailable = e => parts.push(e.data);
    r.onstop = () => { clearInterval(tick); off(); rec = null; const n = Math.round((Date.now() - t0) / 1000); btn.textContent = '🎙️ আবার record'; if (out.src) URL.revokeObjectURL(out.src); if (!btn.isConnected) return; out.src = URL.createObjectURL(new Blob(parts, { type: r.mimeType })); out.hidden = false; note.textContent = `${n} সেকেন্ড বলেছ। শুনে tense আর s এর ভুল ধরো। Page ছাড়লে মুছে যাবে।`; };
    addEventListener('hashchange', leave); try { speechSynthesis.cancel(); } catch (e) {} r.start(); btn.textContent = '⏹ থামাও 0:00'; note.textContent = '';
  };
}
