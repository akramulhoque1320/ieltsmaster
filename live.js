// The IELTS, Listening and home pages: a coloured top with the road, and cards that do something (a question, a sound, changing lines)
const COL = { road: '#5b3bb5', r: '#c2541b', l: '#0b7f6c', p: '#1f6fa8', w: '#a8326b', s: '#8a6100', v: '#3557d6', play: '#2f7d32', g: '#b04a1c' };
const alive = () => document.body.classList.add('alive');
const weekBars = () => {                  // answers of the last seven days
  const d = [6, 5, 4, 3, 2, 1, 0].map(b => { const t = new Date(); t.setDate(t.getDate() - b); return [(ROOT.log || {})[dateKey(b)] || 0, ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'][t.getDay()]]; }), top = Math.max(20, ...d.map(x => x[0]));
  return `<div class="week bn" role="img" aria-label="শেষ ৭ দিনে উত্তর: ${d.map(x => `${x[1]} ${x[0]}`).join(', ')}">${d.map(([n, w], i) => `<span class="${i === 6 ? 'td' : ''}"><em>${n || ''}</em><i style="height:${Math.max(4, Math.round(n / top * 54))}px;--i:${i}"></i>${w}</span>`).join('')}</div>`;
};
// one card. `body` is what lives inside it; the head and the foot open the page
const lcard = ({ k, href, icon, name, small, nx, p, body = '', wide = '', i = 0 }) => `<section class="lc ${wide}" style="--acc:${COL[k]};--i:${i}">
  <a class="lh" href="${href}"><span class="li">${icon}</span><span class="ln"><b class="bn">${name}</b><small class="bn">${small}</small></span>${p === null ? '' : `<span class="lp">${p}%</span>`}</a>
  ${body ? `<div class="lb">${body}</div>` : ''}<a class="lf bn" href="${href}"><span>${nx}</span><i>→</i></a>${p === null ? '' : `<div class="lbar"><i style="width:${p}%"></i></div>`}</section>`;
const turner = (id, lines, cls = '') => `<p class="turn ${cls}" id="${id}" data-l="${esc(JSON.stringify(lines))}">${esc(lines[0])}</p>`;
function turnAll() {                      // the changing lines; stops by itself when another page opens (route clears TIMER)
  const all = [...$app.querySelectorAll('.turn')].map(el => ({ el, l: JSON.parse(el.dataset.l) })); let n = 0;
  clearInterval(TIMER); if (all.length) TIMER = setInterval(() => { if (document.hidden) return; n++; all.forEach(({ el, l }) => { el.textContent = l[n % l.length]; el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); }); }, 5000);
}
// ---------- the small questions ----------
const bnParts = s => s.split(/[,;/]/).map(x => x.trim()).filter(Boolean);
const poolOf = c => { useCourse(c); const k = WORDS.filter(w => S.known[w.id]); return k.length >= 12 ? k : WORDS.slice(0, 60); };   // words already learned, else the first ones
const MINI = {
  v() { const p = poolOf('v'), w = shuffle(p)[0], b = bnParts(w.bn), o = shuffle(WORDS.filter(x => x !== w && !bnParts(x.bn).some(y => b.includes(y)))).slice(0, 2); return { q: w.word, big: 1, opts: shuffle([w, ...o]).map(x => x.bn), a: w.bn, why: w.syn.length ? `= ${w.syn.join(', ')}` : '', bn: 1 }; },
  l() { const p = poolOf('l').filter(w => !w.same && !SOUNDS.test(w.word)), w = shuffle(p)[0], near = x => (x.word[0].toLowerCase() === w.word[0].toLowerCase() ? 0 : 5) + Math.abs(x.word.length - w.word.length), o = shuffle(WORDS.filter(x => x.word !== w.word && !x.same && !SOUNDS.test(x.word))).sort((a, b) => near(a) - near(b)).slice(0, 2); return { say: w.word, opts: shuffle([w, ...o]).map(x => x.word), a: w.word, why: w.bn }; },
  r() { const t = GRAMMAR.find(t => !topicDone(t) && allQs(t).some(q => q.k === 'm')) || GRAMMAR[0], q = shuffle(allQs(t).filter(q => q.k === 'm' && q.opts.length <= 4 && q.q.length < 110))[0]; return { q: q.q, opts: shuffle(q.opts), a: q.a[0], why: q.why }; },
};
function mini(k) {
  const box = document.getElementById('mini-' + k); if (!box) return;
  const m = MINI[k](); let said = false;
  const say = () => { said = true; useCourse('l'); box.classList.add('saying'); speak(m.say, .95, () => setTimeout(() => box.classList.remove('saying'), 1300)); };
  box.innerHTML = `${m.say ? '<button class="mplay" aria-label="শোনো"><span>🔊</span></button><p class="bn mq">চাপ দিয়ে শোনো, কোন শব্দটা বলল?</p>' : `<p class="mq ${m.big ? 'big' : 'bn'}">${esc(m.q)}</p>`}<div class="mo ${m.bn ? 'bn' : ''}">${m.opts.map(o => `<button>${esc(o)}</button>`).join('')}</div><div class="mr bn" aria-live="polite"></div>`;
  if (m.say) box.querySelector('.mplay').onclick = say;
  const bs = [...box.querySelectorAll('.mo button')];
  bs.forEach((b, n) => b.onclick = () => {
    if (m.say && !said) return say();                    // nothing was heard yet
    const ok = m.opts[n] === m.a; logAnswer(); bs.forEach(x => x.disabled = true); bs[m.opts.indexOf(m.a)].classList.add('yes'); if (!ok) b.classList.add('no');
    const r = box.querySelector('.mr'); r.innerHTML = `<span><b>${ok ? '✓ সঠিক!' : '✗ ভুল'}</b> ${esc(m.why || '')}</span><button class="mn">আরেকটা →</button>`; r.querySelector('.mn').onclick = () => mini(k);
    const t = document.getElementById('tdn'); if (t) t.textContent = bnNum(todayN());
  });
}
const miniBox = k => `<div class="mini" id="mini-${k}"></div>`;
const listenTests = () => { const n = LTESTS.filter(t => best(t.id)).length; return { n, all: LTESTS.length, p: pct(n, LTESTS.length), next: LTESTS.find(t => !best(t.id)) }; };
const todayLine = () => `<p class="bn tdl">আজ <b id="tdn">${bnNum(todayN())}</b>টা উত্তর${streak() > 1 ? ` · 🔥 টানা ${bnNum(streak())} দিন` : ''}</p>`;

function ieltsView() {
  const road = roadNow(), l = courseInfo('l'), v = courseInfo('v'), lt = listenTests(), first = road.today[0], at = road.at < 0 ? road.st.length : road.at;
  const gn = GRAMMAR.filter(topicDone).length, gx = GRAMMAR.find(t => !topicDone(t)), pn = READING.filter(t => best(t.id)).length, px = READING.find(t => !best(t.id));
  const skill = k => { const a = SKILLS.filter(x => x.id[0] === k), n = a.filter(x => ROOT.r.dn[x.id]).length, x = a.find(x => !ROOT.r.dn[x.id]); return { x: x || a[0], small: `${n}/${a.length} শেষ`, nx: x ? x.name.replace(/^(Writing|Speaking) /, '') : 'সব শেষ ✓', p: pct(n, a.length) }; };
  const w = skill('w'), s = skill('s'), rp = px || READING[0];
  $app.innerHTML = `<a href="#/">← Home</a>
    <section class="top2" style="--a:#3b2a86;--b:#7a3fa8"><div class="thd"><div class="tt"><p class="bn">${first ? `এখন তোমার কাজ · ধাপ ${bnNum(at + 1)}` : 'সব ধাপ শেষ!'}</p><h1 class="bn">${first ? `${first.icon} ${esc(first.next)}` : '🎓 এবার full mock test দাও'}</h1>
      <a class="btn tgo bn" href="${first ? first.href : '#/road'}">${first ? 'শুরু করো' : 'Roadmap দেখো'} →</a></div><div class="tw">${todayLine()}${weekBars()}</div></div>
      <a class="rail bn" href="#/road" aria-label="০ থেকে ৬.৫ Roadmap, ${road.p}% শেষ">${road.st.map((x, i) => `<span class="${i < at ? 'ok' : i === at ? 'on' : ''}"><i>${i < at ? '✓' : bnNum(i + 1)}</i><b>${x.name}</b><small>band ${x.band}</small></span>`).join('')}<span class="goal"><i>🏁</i><b>৬.৫</b><small>${road.p}% পথ শেষ</small></span></a></section>
    ${road.today.length > 1 ? `<div class="todo bn"><span class="mut">তারপর</span>${road.today.slice(1).map(x => `<a href="${x.href}">${x.icon} ${esc(x.next)}</a>`).join('')}</div>` : ''}
    <div class="live">${[
      { k: 'l', href: '#/listen', icon: '🎧', name: 'Listening', small: `Spelling ${l.n}/${l.total} · Test ${lt.n}/${lt.all}`, nx: l.task.name, p: Math.round((l.p + lt.p) / 2), body: miniBox('l') },
      { k: 'v', href: '#/v', icon: '📚', name: 'Vocab', small: `${v.n}/${v.total} word · ${v.done}/${v.days} day`, nx: v.task.name, p: v.p, body: miniBox('v') },
      { k: 'r', href: '#/r', icon: '✍️', name: 'Grammar', small: `${gn}/${GRAMMAR.length} topic শেষ`, nx: gx ? gx.name : 'সব শেষ ✓', p: pct(gn, GRAMMAR.length), body: miniBox('r') },
      { k: 'p', href: '#/p', icon: '📖', name: 'Reading', small: `${pn}/${READING.length} passage শেষ`, nx: esc(rp.name), p: pct(pn, READING.length), body: turner('tp', rp.text.map(t => t.split(/(?:[.?!]) /)[0].replace(/[.?!]?$/, '.')).filter(t => t.length < 170).slice(0, 5).concat(rp.name).slice(0, 5), 'quote') },
      { k: 'w', href: '#/w', icon: '📝', name: 'Writing', small: w.small, nx: esc(w.nx), p: w.p, body: turner('tw', w.x.use, 'quote') },
      { k: 's', href: '#/s', icon: '🗣️', name: 'Speaking', small: s.small, nx: esc(s.nx), p: s.p, body: turner('ts', s.x.task.split('\n').filter(Boolean), 'bubble') },
    ].map((x, i) => lcard({ ...x, i })).join('')}</div>
    <a class="gameb bn" href="#/play"><span>🎮</span><div><b>Vocab Game</b><small>বন্ধুদের সাথে একসাথে খেলো। Key দিয়ে ঢোকো বা game বানাও</small></div><i>খেলো →</i></a>`;
  alive(); ['l', 'v', 'r'].forEach(mini); turnAll();
}
function listenHome() {                   // both parts of Listening: the spelling of the words, and the tests
  const l = courseInfo('l'), t = listenTests(), p = Math.round((l.p + t.p) / 2), x = t.next || LTESTS[0];
  $app.innerHTML = `<a href="#/ielts">← IELTS</a>
    <section class="top2" style="--a:#075a4e;--b:#12917a"><div class="thd"><div class="tt"><p class="bn">এখন তোমার কাজ</p><h1>🎧 ${l.task.name}</h1><p class="bn">${l.task.info}</p><a class="btn tgo bn" href="${l.task.href}">${l.n ? 'চালিয়ে যাও' : 'শুরু করো'} →</a></div><div class="tw">${todayLine()}${weekBars()}</div></div>
      <div class="tbar bn"><i style="width:${p}%"></i></div><p class="bn tbl">Listening এর ${bnNum(p)}% শেষ</p></section>
    <div class="live two">${lcard({ k: 'l', href: '#/l', icon: '✏️', name: 'Listening Spelling', small: `${l.n}/${l.total} word · ${l.done}/${l.days} day`, nx: l.task.name, p: l.p, body: miniBox('l'), i: 0 })}${lcard({ k: 'p', href: '#/x', icon: '🎧', name: 'Listening Test', small: `${t.n}/${t.all} section শেষ`, nx: esc(x.name), p: t.p, body: `<p class="bn mq">পরীক্ষার মতো: কথা একবার শোনো, উত্তর লেখো।</p><div class="secs">${LTESTS.map(q => `<a href="#/x/${q.id}" class="${best(q.id) ? 'ok' : q === t.next ? 'on' : ''}" title="${esc(q.name)}"><b>${best(q.id) ? '✓' : q.part}</b><small>Test ${q.test}</small></a>`).join('')}</div>`, i: 1 })}</div>`;
  alive(); mini('l');
}
