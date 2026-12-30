// ---------- the daily routine of one portal, with reminders on the phone ----------
// Only a portal that opened #/routine/on has it (ROOT.rt), nobody else sees a link. ROOT.rt = { s: first day, x: { id: own changes }, d: { day: { id: 1 } } }
const RT_DAYS = 60, RT_KEY = 'vocab20-push';
const PHASES = [   // [from day, to day]
  { d: [1, 14], name: 'ভিত্তি আর নিয়ম', do: ['Vocab: দিনে ২টা part', 'Grammar: জানা topic এ সরাসরি Topic Test, পাস হলে lesson বাদ', 'Listening: spelling, দিনে ২টা part', 'Reading: গাইড, তারপর passage ১ থেকে ৩', 'Writing: Task 1 আর Task 2 এর গঠন', 'Speaking: রোজ ২ মিনিট record'] },
  { d: [15, 28], name: 'দক্ষতা বাড়ানো', do: ['Vocab আর spelling চালু', 'Grammar: complex sentence, passive, condition', 'Reading: passage ৪ থেকে ৬, সময় ধরে', 'Writing: সপ্তাহে ৪টা, একটা কাউকে দেখাও', 'Idiom ও phrase দিয়ে Speaking'] },
  { d: [29, 42], name: 'গতি আর সঠিকতা', do: ['Vocab শেষ, spelling শেষ', 'Listening Test ঘড়ি ধরে', 'Reading: পরীক্ষার মাপের passage, ২০ মিনিটে ১টা', 'Writing: Task 2 ৪০ মিনিটে, Task 1 ২০ মিনিটে', 'ভুলের খাতা রোজ'] },
  { d: [43, 60], name: 'Mock test আর শেষ প্রস্তুতি', do: ['প্রতি ৩ থেকে ৪ দিনে একটা full mock test, মোট ৫টা', 'পরদিন শুধু ভুল বিশ্লেষণ', 'Writing Task 1 + 2 একটানা ৬০ মিনিট', 'Speaking Part 1, 2, 3 একটানা', 'শেষ ২ দিন: নতুন কিছু না, শুধু revision আর ঘুম'] },
];
// where to be on day n when everything is finished in time: how many there are, and the day they should be done
const RT_GOALS = { v: ['Vocab', 'day', 42], l: ['Listening spelling', 'day', 35], g: ['Grammar', 'topic', 42], r: ['Reading', 'passage', 50], w: ['Writing', 'কাজ', 48], i: ['শব্দের রূপ, Phrase, Idiom', 'lesson', 58] };
// k: what the time is for. b: reminder on from the start. The times of prayer are worked out for every day
const RT_BASE = [
  { id: 'wake', t: '03:45', m: 25, k: 'life', i: '🌙', n: 'ঘুম থেকে ওঠা, তাহাজ্জুদ' },
  { id: 'v', t: '04:15', m: 50, k: 'v', b: 1 },
  { id: 'fajr', k: 'pray', i: '🕌', n: 'ফজর', m: 20 },
  { id: 'g', t: '05:45', m: 55, k: 'g', b: 1 },
  { id: 'gym', t: '07:00', m: 90, k: 'life', i: '🏋️', n: 'Workout (৭টা থেকে ৮টা), তারপর বাসায় ফেরা' },
  { id: 'food1', t: '08:40', m: 30, k: 'life', i: '🍳', n: 'সকালের নাস্তা' },
  { id: 'l', t: '09:30', m: 45, k: 'l', b: 1 },
  { id: 'r', t: '10:30', m: 60, k: 'r', b: 1 },
  { id: 'zuhr', k: 'pray', i: '🕌', n: 'যোহর', m: 25 },
  { id: 'food2', t: '13:40', m: 40, k: 'life', i: '🍛', n: 'দুপুরের খাবার, একটু বিশ্রাম' },
  { id: 'w', t: '14:30', m: 60, k: 'w', b: 1 },
  { id: 'asr', k: 'pray', i: '🕌', n: 'আসর', m: 20 },
  { id: 's', t: '16:30', m: 40, k: 's', b: 1 },
  { id: 'magh', k: 'pray', i: '🕌', n: 'মাগরিব', m: 20 },
  { id: 'i', t: '17:50', m: 40, k: 'i', b: 1 },
  { id: 'isha', k: 'pray', i: '🕌', n: 'এশা', m: 25 },
  { id: 'e', t: '19:25', m: 35, k: 'e', b: 1 },
  { id: 'food3', t: '20:05', m: 25, k: 'life', i: '🍽️', n: 'রাতের খাবার' },
  { id: 'bed', t: '20:45', m: 15, k: 'life', i: '😴', n: 'Phone রেখে ঘুমের প্রস্তুতি, ৯টায় ঘুম', b: 1 },
];
const RT_KIND = { v: ['📚', 'Vocab'], g: ['✍️', 'Grammar'], l: ['🎧', 'Listening'], r: ['📖', 'Reading'], w: ['📝', 'Writing'], i: ['🔤', 'শব্দের রূপ, Phrase, Idiom'], s: ['🗣️', 'Speaking'], e: ['🔁', 'রিভিশন'], life: ['⏰', 'নিজের কাজ'] };
const p2 = n => String(n).padStart(2, '0'), toMin = t => +t.slice(0, 2) * 60 + +t.slice(3), toT = m => `${p2(Math.floor(m / 60) % 24)}:${p2(Math.round(m) % 60)}`;
const clock12 = t => { const h = +t.slice(0, 2); return `${bnNum(h % 12 || 12)}:${bnNum(t.slice(3))}`; };
const partOfDay = t => { const h = +t.slice(0, 2); return h < 4 ? 'রাত' : h < 6 ? 'ভোর' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকেল' : h < 20 ? 'সন্ধ্যা' : 'রাত'; };
const rtDate = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;

// start of each prayer in Dhaka: sun 18° under the horizon for fajr and isha, asr by the Hanafi rule
function prayers(day) {
  const LAT = 23.81, LON = 90.41, TZ = 6, r = Math.PI / 180, sin = x => Math.sin(x * r), cos = x => Math.cos(x * r), acos = x => Math.acos(x) / r;
  const D = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) / 864e5 - 10957.5 + (12 - TZ) / 24, g = 357.529 + .98560028 * D, q = 280.459 + .98564736 * D, L = q + 1.915 * sin(g) + .02 * sin(2 * g), e = 23.439 - .00000036 * D;
  const ra = Math.atan2(cos(e) * sin(L), cos(L)) / r / 15, dec = Math.asin(sin(e) * sin(L)) / r, eq = ((q / 15 - ra) % 24 + 36) % 24 - 12, noon = 12 + TZ - LON / 15 - eq;
  const at = a => acos((sin(a) - sin(LAT) * sin(dec)) / (cos(LAT) * cos(dec))) / 15, asr = Math.atan(1 / (2 + Math.tan(Math.abs(LAT - dec) * r))) / r;
  const m = h => toT(Math.ceil(h * 60)); return { fajr: m(noon - at(-18)), zuhr: m(noon + 2 / 60), asr: m(noon + at(asr)), magh: m(noon + at(-.833) + 1 / 60), isha: m(noon + at(-18)) };
}
// the list of one day in order of time, with the person's own changes
function rtItems(day) {
  const x = ROOT.rt.x || {}, pr = prayers(day), fri = day.getDay() === 5;
  const own = Object.keys(x).filter(id => /^own/.test(id)).map(id => ({ id, t: '12:00', m: 30, k: 'life', n: 'নতুন কাজ' }));
  const all = [...RT_BASE, ...own].map(o => { const c = x[o.id] || {}, z = { ...o, ...c, auto: pr[o.id] }; z.t = c.t || (z.id === 'zuhr' ? '13:10' : o.t || toT(toMin(pr[o.id]) + 5)); z.b = c.b === undefined ? !!o.b : !!c.b;
    if (z.k !== 'life' && z.k !== 'pray') { z.i = RT_KIND[z.k][0]; z.n = RT_KIND[z.k][1]; } else z.i = z.i || '⏰';
    if (z.id === 'zuhr' && fri) z.n = 'জুমা'; return z; }), byTime = (a, b) => toMin(a.t) - toMin(b.t), free = z => z.k !== 'pray' && !(x[z.id] || {}).t && !z.off;
  // the time of prayer moves through the year: a study time that meets it waits until the prayer is over. Times the person has set stay
  all.filter(free).forEach(z => { const h = all.find(o => o.k === 'pray' && !o.off && toMin(o.t) > toMin(z.t) && toMin(o.t) < toMin(z.t) + z.m); if (h && isStudy(z)) z.t = toT(Math.ceil((toMin(h.t) + h.m) / 5) * 5); });
  all.sort(byTime); let end = 0; all.forEach(z => { if (z.off) return; const t = toMin(z.t); if (free(z) && isStudy(z) && end > t) z.t = toT(Math.ceil(end / 5) * 5); end = Math.max(end, toMin(z.t) + z.m); });
  return all.sort(byTime);
}
const rtDay = d => Math.floor((new Date(rtDate(d) + 'T12:00') - new Date(ROOT.rt.s + 'T12:00')) / 864e5 + .5) + 1;
const rtSay = () => ['vforms', 'family', 'phrase', 'idiom'].flatMap(id => topicSteps(GRAMMAR.find(t => t.id === id)));
const rtCore = () => { const o = ['sent', 'tense', 'art', 'sva', 'voice', 'nom', 'para', 'prep', 'cond', 'degree', 'narr']; return GRAMMAR.filter(t => !t.say).sort((a, b) => ((o.indexOf(a.id) + 1) || 99) - ((o.indexOf(b.id) + 1) || 99)); };   // what counts most for band 7 first
// done, all, and how many should be done by today. One course is looked at without leaving the other
function rtPace(k, day) {
  const keep = [S, WORDS, H, LIS, GR]; let n, all;
  try {
    if (k === 'v' || k === 'l') { const c = courseInfo(k); n = c.done; all = c.days; }
    if (k === 'g') { const t = rtCore(); n = t.filter(topicDone).length; all = t.length; }
    if (k === 'r') { n = READING.filter(t => best(t.id)).length; all = READING.length; }
    if (k === 'w') { const t = SKILLS.filter(x => x.id[0] === 'w'); n = t.filter(x => ROOT.r.dn[x.id]).length; all = t.length; }
    if (k === 'i') { const t = rtSay(); n = t.filter(x => x.done).length; all = t.length; }
  } finally { [S, WORDS, H, LIS, GR] = keep; setPlan(); }
  const need = Math.min(all, Math.floor(all * Math.max(0, rtDay(day) - 1) / RT_GOALS[k][2])); return { n, all, need, behind: need - n };
}
// what to do in this time today: always the next thing that is not finished, and more of it when behind, so a missed day never breaks the routine
function rtTask(k, day) {
  const fri = day.getDay() === 5, late = rtDay(day) > 42, keep = [S, WORDS, H, LIS, GR], more = RT_GOALS[k] && rtPace(k, day).behind > 0;
  try {
    if (k === 'v') { const c = courseInfo('v'); if (fri) return { name: 'এই সপ্তাহের Weak word', how: 'Flashcard, তারপর test। আজ নতুন word নয়।', href: '#/v/weak' };
      return c.done < c.days ? { name: c.task.name, how: `আজ ${more ? '৩টা part (একটু পিছিয়ে আছ)' : '২টা part'}। সব synonym আর sentence জোরে পড়ো, তারপর test।`, href: c.task.href } : { name: 'সব word এর quiz', how: '৫০টা প্রশ্ন, ভুলগুলো আবার।', href: '#/v/quiz/all' }; }
    if (k === 'g') { if (fri) return { name: 'Grammar Boss Test', how: 'সব grammar মিলিয়ে ৩০টা। ভুলগুলো খাতায় দেখো।', href: '#/r/boss' };
      const t = rtCore().find(t => !topicDone(t)); if (!t) return { name: 'ভুলের খাতা', how: 'পুরোনো ভুলগুলো ঠিক করো।', href: '#/r/weak' };
      const s = topicSteps(t).find(x => !x.done); return { name: `${t.name}: ${s.name}`, how: `${more ? 'আজ ২টা lesson।' : 'আজ ১টা lesson।'} Topic টা জানা থাকলে আগে Topic Test দাও, পাস হলে পুরো topic শেষ।`, href: s.href }; }
    if (k === 'l') { const c = courseInfo('l'), t = LTESTS.find(x => !best(x.id)); if ((fri || late || c.done >= c.days) && t) return { name: `Listening Test: ${t.name}`, how: 'একবারই শোনো, থামিও না। পরে script মিলিয়ে ভুলের কারণ লেখো।', href: `#/x/${t.id}` };
      return c.done < c.days ? { name: `Spelling ${c.task.name}`, how: `শুনে লেখো। আজ ${more ? '৩টা part (একটু পিছিয়ে আছ)' : '২টা part'}, তারপর মিলিয়ে test।`, href: c.task.href } : { name: 'Listening Test আবার', how: '৪০ এ ৩০ এর বেশি লক্ষ্য।', href: '#/x' }; }
    if (k === 'r') { if (!best('rhow')) return { name: 'Reading কীভাবে পড়বে', how: 'Chunk ধরে পড়া আর শব্দ না জানলে কী করবে, আগে এটা।', href: '#/p/how' };
      const t = READING.find(x => (!fri || x.mock) && readSteps(x).some(s => !s.done)), s = t && readSteps(t).find(s => !s.done); return s ? { name: `${t.name}: ${s.name}`, how: t.mock ? 'ঘড়ি ধরে ২০ মিনিট, তারপর ভুলের কারণ লেখো।' : `আজ ${more ? '৩টা' : '২টা'} ধাপ। Chunk গুলো জোরে পড়ো।`, href: s.href } : { name: 'Reading Test আবার, ৬০ মিনিট', how: '৪০ এ ৩০ এর বেশি লক্ষ্য।', href: '#/p' }; }
    if (k === 'w') { const w = SKILLS.find(x => x.id[0] === 'w' && !ROOT.r.dn[x.id]); return w ? { name: w.name, how: `${late ? 'Task 1 আর 2 একটানা ৬০ মিনিট।' : 'ঘড়ি ধরে লেখো, নমুনার সাথে মেলাও, তারপর ভুল ঠিক করে আবার লেখো।'}`, href: `#/w/${w.id}` } : { name: 'আগের একটা আবার লেখো', how: 'আগের চেয়ে ভালো: complex sentence আর paraphrase বাড়াও। সপ্তাহে একটা কাউকে দেখাও।', href: '#/w' }; }
    if (k === 'i') { const s = rtSay().find(x => !x.done); return s && !fri ? { name: s.name.replace(/^🏁 /, ''), how: `${more ? 'আজ ২টা lesson। ' : ''}তালিকা জোরে পড়ো, ২টা test দাও, তারপর ৩টা দিয়ে নিজের sentence বলো।`, href: s.href } : { name: 'Verb, word family, phrase একবার দেখো', how: '🔊 শুনে জোরে বলো। Writing এ শুধু 📝 দেওয়া গুলো।', href: '#/r/phrase/all' }; }
    if (k === 's') { const s = SKILLS.filter(x => x.id[0] === 's'), t = s.find(x => !ROOT.r.dn[x.id]) || s[Math.max(0, rtDay(day)) % s.length]; return { name: t.name, how: '২ মিনিট বলে record করো, শোনো, আবার বলো। একই topic দুবার।', href: `#/s/${t.id}` }; }
    const n = Object.keys(ROOT.weak).length; return n ? { name: `Weak word ${bnNum(n)}টা`, how: 'Flashcard, তারপর Grammar এর ভুলের খাতা। আজ শেখা ৫টা word দিয়ে মুখে sentence।', href: '#/v/weak' } : { name: 'ভুলের খাতা', how: 'আজকের ভুলগুলো আবার করো। আজ শেখা ৫টা word দিয়ে মুখে sentence।', href: '#/r/weak' };
  } finally { [S, WORDS, H, LIS, GR] = keep; setPlan(); }
}
const isStudy = x => x.k !== 'life' && x.k !== 'pray';
function rtNow() { const day = new Date(), now = day.getHours() * 60 + day.getMinutes(), list = rtItems(day).filter(x => !x.off), done = (ROOT.rt.d || {})[rtDate(day)] || {};
  const cur = list.filter(x => toMin(x.t) <= now && now < toMin(x.t) + x.m).pop(), next = list.find(x => toMin(x.t) > now); return { day, list, done, cur, next }; }

// one line on the home page, only in the portal that has the routine
function rtHome() {
  if (!ROOT.rt || !ROOT.rt.s) return '';
  const { cur, next, day, list, done } = rtNow(), x = cur || next, st = list.filter(isStudy), t = x && isStudy(x) && rtTask(x.k, day);
  return `<a class="card rthome bn" href="#/routine"><span class="ti">⏰</span><div><b>${x ? `${cur ? 'এখন' : `${partOfDay(x.t)} ${clock12(x.t)} টায়`}: ${x.i} ${esc(x.n)}` : 'আজকের routine শেষ, শুভ রাত্রি'}</b><small>${t ? esc(t.name) + ' · ' : ''}আজ ${bnNum(st.filter(z => done[z.id]).length)}/${bnNum(st.length)} পড়া শেষ</small></div><span class="ar">→</span></a>`;
}

function routineView(arg) {
  if (arg === 'on') { if (!ROOT.rt || !ROOT.rt.s) { ROOT.rt = { ...ROOT.rt, s: rtDate(new Date()) }; save(); } return location.replace('#/routine'); }
  if (!ROOT.rt || !ROOT.rt.s) return location.replace('#/');
  if (arg === 'edit') return rtEdit();
  const { day, list, done, cur, next } = rtNow(), st = list.filter(isStudy), nd = st.filter(x => done[x.id]).length, p = pct(nd, st.length), n = rtDay(day), ph = Math.max(0, PHASES.findIndex((x, i) => n <= x.d[1] || i === 3)), goals = Object.keys(RT_GOALS).map(k => ({ k, ...rtPace(k, day) })), slow = goals.filter(x => x.behind > 0);
  const focus = st.find(x => cur && x.id === cur.id) || st.find(x => !done[x.id] && toMin(x.t) + x.m > day.getHours() * 60 + day.getMinutes()) || st.find(x => !done[x.id]), ft = focus && rtTask(focus.k, day);
  $app.innerHTML = `<a href="#/">← Home</a>
    <section class="hero" data-c="r"><div class="htxt"><p class="bn mut">${['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'][day.getDay()]} · দিন ${bnNum(Math.min(n, RT_DAYS))}/${bnNum(RT_DAYS)} · লক্ষ্য ৭</p>
      <h1 class="bn">${focus ? `${focus.i} ${esc(focus.n)}` : '🎉 আজকের পড়া শেষ!'}</h1>${focus ? `<p class="bn mut">${partOfDay(focus.t)} ${clock12(focus.t)} · ${esc(ft.name)}</p><a class="btn pri go bn" href="${ft.href}">শুরু করো →</a>` : ''}</div>
      ${ring(p, `<b><span data-n="${p}">${p}</span>%</b><small class="bn">${bnNum(nd)}/${bnNum(st.length)} আজ</small>`)}</section>
    <div id="rtpush"></div>
    <div class="rth"><h2 class="bn">আজকের routine</h2><a class="btn bn" href="#/routine/edit">✏️ সময় বদলাও</a></div>
    <div class="rtl">${list.map(x => { const t = isStudy(x) && rtTask(x.k, day), on = cur && cur.id === x.id;
      return `<div class="rti ${t ? 'st' : ''} ${on ? 'now' : ''} ${done[x.id] ? 'ok' : ''}"><time class="bn">${partOfDay(x.t)}<b>${clock12(x.t)}</b></time><div class="rtb"><b class="bn">${x.i} ${esc(x.n)}</b>${on ? ' <span class="pill bn">এখন</span>' : ''}
        ${t ? `<a class="bn" href="${t.href}">${esc(t.name)} →</a><small class="bn">${esc(t.how)}</small>` : x.auto ? `<small class="bn">ওয়াক্ত শুরু ${clock12(x.auto)}</small>` : ''}<small class="bn mut">${bnNum(x.m)} মিনিট${x.b ? ' · 🔔' : ''}</small></div>
        ${t ? `<button class="tick" data-id="${x.id}" aria-pressed="${!!done[x.id]}" aria-label="${esc(x.n)} শেষ">${done[x.id] ? '✓' : ''}</button>` : ''}</div>`; }).join('')}</div>
    <p class="bn mut" style="font-size:13px">নামাজের ওয়াক্ত ঢাকার জন্য রোজ হিসাব করা হয়, ২ থেকে ৩ মিনিট এদিক ওদিক হতে পারে। জামাতের সময় “সময় বদলাও” থেকে বসাও।</p>
    <h2 class="bn">তোমার গতি</h2><div class="card bn"><p style="margin:0 0 8px">${slow.length ? `একটু পিছিয়ে: <b>${slow.map(x => RT_GOALS[x.k][0]).join(', ')}</b>। আজকের কাজে একটু বেশি দেওয়া হয়েছে।` : '✓ সব ঠিক সময়ে চলছে।'}</p>
      ${goals.map(x => { const [a, u, d] = RT_GOALS[x.k]; return `<div class="rtg"><span>${RT_KIND[x.k][0]} ${a}</span><div class="bar"><i style="width:${pct(x.n, x.all)}%"></i></div><small>${bnNum(x.n)}/${bnNum(x.all)} ${u}, দিন ${bnNum(d)} এর মধ্যে</small></div>`; }).join('')}</div>
    <h2 class="bn">৬০ দিনের পথ</h2>
    ${PHASES.map((x, i) => `<details class="fold" ${i === ph ? 'open' : ''}><summary class="bn">${i === ph ? '👉' : i < ph ? '✅' : '⚪'} দিন ${bnNum(x.d[0])} থেকে ${bnNum(x.d[1])}: ${x.name}</summary><ul class="tips bn">${x.do.map(t => `<li>${t}</li>`).join('')}</ul></details>`).join('')}
    <div class="card bn"><b>৭ পেতে যা লাগবে</b><ul class="tips"><li>Listening আর Reading এ ৪০ এ প্রায় <b>৩০টা</b> ঠিক।</li><li>শুক্রবার নতুন পড়া নেই: Weak word, Boss Test, Listening Test, Reading পরীক্ষা, আর জুমা।</li><li>Writing আর Speaking সপ্তাহে একবার শিক্ষক বা ভালো English জানা কাউকে দেখাও। এই দুইটায় একা ৭ বোঝা কঠিন।</li><li>২ মাসে ৭ তখনই বাস্তব, যখন এখন প্রায় ৫.৫ থেকে ৬ এ আছ। প্রথম সপ্তাহে একটা full mock দিয়ে নিজের band দেখে নাও। কম হলে সময় বাড়াও।</li></ul></div>`;
  $app.querySelectorAll('.tick').forEach(b => b.onclick = () => { const k = rtDate(new Date()), d = ROOT.rt.d = ROOT.rt.d || {}; d[k] = d[k] || {}; if (d[k][b.dataset.id]) delete d[k][b.dataset.id]; else d[k][b.dataset.id] = 1; save(); const y = scrollY; routineView(); window.scrollTo(0, y); });
  countUp(); pushCard(); rtShare();
}
function rtEdit() {
  const list = rtItems(new Date()), set = (id, o) => { const x = ROOT.rt.x = ROOT.rt.x || {}; x[id] = { ...x[id], ...o }; save(); };
  $app.innerHTML = `<a href="#/routine">← Routine</a><h1 class="bn">✏️ সময় বদলাও</h1><p class="bn mut">বদলালেই save হয়, notification ও নতুন সময়ে আসে।</p>
    <div class="list">${list.map(x => `<div class="rte ${x.off ? 'off' : ''}" data-id="${x.id}">${/^own/.test(x.id) ? `<input class="nm bn" type="text" maxlength="40" value="${esc(x.n)}" aria-label="কাজের নাম">` : `<b class="bn">${x.i} ${esc(x.n)}</b>`}
      <label class="bn">শুরু <input class="tm" type="time" required value="${x.t}"></label><label class="bn">মিনিট <input class="mn" type="number" min="5" max="240" step="5" value="${x.m}"></label>
      ${isStudy(x) ? `<label class="bn">কী পড়বে <select class="kd">${Object.entries(RT_KIND).filter(([k]) => k !== 'life').map(([k, v]) => `<option value="${k}" ${k === x.k ? 'selected' : ''}>${v[1]}</option>`).join('')}</select></label>` : ''}
      <label class="bn"><input class="bl" type="checkbox" ${x.b ? 'checked' : ''}> 🔔</label><label class="bn"><input class="on" type="checkbox" ${x.off ? '' : 'checked'}> রাখো</label></div>`).join('')}</div>
    <div class="btns"><button class="bn" id="add">＋ নিজের কাজ যোগ করো</button><button class="bn" id="rst">↺ আগের সময়ে ফেরাও</button><a class="btn pri bn" href="#/routine">✓ শেষ</a></div>`;
  $app.querySelectorAll('.rte').forEach(r => { const id = r.dataset.id, on = (c, f) => { const e = r.querySelector(c); if (e) e.onchange = () => { f(e); rtShare(); }; };
    on('.tm', e => { if (/^\d\d:\d\d$/.test(e.value)) set(id, { t: e.value }); }); on('.mn', e => { const v = Math.min(240, Math.max(5, Math.round(+e.value) || 30)); e.value = v; set(id, { m: v }); });
    on('.kd', e => set(id, { k: e.value })); on('.nm', e => set(id, { n: e.value.trim() || 'নিজের কাজ' })); on('.bl', e => set(id, { b: e.checked ? 1 : 0 })); on('.on', e => { set(id, { off: e.checked ? 0 : 1 }); r.classList.toggle('off', !e.checked); }); });
  document.getElementById('add').onclick = () => { set('own' + Date.now().toString(36), { t: '11:00', m: 30, n: 'নিজের কাজ', b: 1 }); rtEdit(); };
  document.getElementById('rst').onclick = () => { if (!confirm('সব সময় প্রথমের মতো হয়ে যাবে। নিজের যোগ করা কাজও মুছবে। করবে?')) return; delete ROOT.rt.x; save(); rtEdit(); rtShare(); };
}

// ---------- reminders. The server only knows the times; what to show is kept on the phone, so nobody else can read it ----------
const PUSH = DB ? 'push.php' : window.TEST_PUSH || '', canPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushAsk = (what, o) => fetch(`${AT}${PUSH}?${what}`, o ? { method: 'POST', body: b64(JSON.stringify(o)), headers: { 'Content-Type': 'text/plain' } } : { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject(new Error('server ' + r.status)));
const pushSub = async () => { if (!canPush) return null; const r = await Promise.race([navigator.serviceWorker.ready, new Promise(ok => setTimeout(ok, 8000))]); return r ? r.pushManager.getSubscription() : null; };
// times to the server, words for the next days to the service worker
async function rtShare() {
  if (!PUSH || !canPush || !ROOT.rt || !ROOT.rt.s || localStorage.getItem(RT_KEY) !== storeKey()) return;
  try {
    const sub = await pushSub(); if (!sub) return;
    const plan = {}, words = []; const today = new Date();
    for (let i = 0; i < 7; i++) { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i); rtItems(d).filter(x => x.b && !x.off).forEach(x => { const t = isStudy(x) && rtTask(x.k, d), w = d.getDay(); (plan[x.t] = plan[x.t] || []).push(w); words.push({ w, t: x.t, title: `${x.i} ${x.n}`, body: t ? `${t.name} · ${bnNum(x.m)} মিনিট` : `${clock12(x.t)} বেজেছে`, url: t ? t.href : '#/routine' }); }); }
    await (await caches.open('routine')).put(AT + 'routine.json', new Response(JSON.stringify(words)));
    const o = { e: sub.endpoint, z: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka', s: Object.fromEntries(Object.entries(plan).map(([t, w]) => [t, [...new Set(w)].sort().join('')])) }, text = JSON.stringify(o);
    if (localStorage.getItem(RT_KEY + ':sent') === text) return;
    await pushAsk('sub', o); localStorage.setItem(RT_KEY + ':sent', text);
  } catch (e) {}
}
async function pushCard(msg = '') {
  const box = () => document.getElementById('rtpush'), ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, put = h => { if (box()) box().innerHTML = `<div class="card bn rtp">${h}${msg ? `<p class="mut" role="status">${msg}</p>` : ''}</div>`; };
  if (!box()) return;
  if (!PUSH) return put('🔔 Notification শুধু আসল site এ চলে।');
  if (!canPush) return put(ios ? '<b>🔔 iPhone এ notification পেতে</b><ol class="tips"><li>Safari তে এই site খোলো।</li><li>নিচে Share, তারপর <b>Add to Home Screen</b>।</li><li>Home screen এর icon দিয়ে ঢুকে login করো, আবার এই পাতায় এসে চালু করো।</li></ol>' : '🔔 এই browser এ notification চলে না। Chrome দিয়ে খোলো।');
  let sub = null, info = null; try { info = await pushAsk('key'); sub = await pushSub(); } catch (e) {}
  if (!box()) return;
  const on = sub && Notification.permission === 'granted' && localStorage.getItem(RT_KEY) === storeKey();
  if (!info) return put('🔔 Notification এর server এ যাওয়া যাচ্ছে না। একটু পরে আবার দেখো।');
  if (Notification.permission === 'denied') return put('<b>🔕 Notification বন্ধ করা আছে</b><p>Browser এর settings এ এই site এর Notification “Allow” করো, তারপর পাতাটা আবার খোলো।</p>');
  put(on ? `<b>🔔 এই device এ notification চালু</b>${info.ran === null || info.ran > 600 ? '<p style="color:var(--bad)">⚠️ Server এর ঘড়ি (cron) এখনো চালু হয়নি, তাই সময়মতো আসবে না। Test টা কাজ করবে।</p>' : ''}<div class="btns"><button id="ptest">Test পাঠাও</button><button id="poff">বন্ধ করো</button></div>`
    : '<b>🔔 পড়ার সময় হলে phone এ মনে করিয়ে দেবে</b><div class="btns"><button class="pri" id="pon">Notification চালু করো</button></div>');
  const el = z => document.getElementById(z), fail = () => pushCard('হলো না। Internet দেখে আবার চেষ্টা করো।');
  if (el('pon')) el('pon').onclick = async () => { el('pon').disabled = true; try {
    if (await Notification.requestPermission() !== 'granted') return pushCard('অনুমতি দাওনি, তাই চালু হয়নি।');
    const raw = Uint8Array.from(atob(info.key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), reg = await navigator.serviceWorker.ready;
    if (!sub) await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
    localStorage.setItem(RT_KEY, storeKey()); localStorage.removeItem(RT_KEY + ':sent'); await rtShare();
    if (!localStorage.getItem(RT_KEY + ':sent')) throw new Error('not saved'); pushCard('✓ চালু হয়েছে। একটা test পাঠিয়ে দেখো।');
  } catch (e) { fail(); } };
  if (el('ptest')) el('ptest').onclick = () => { el('ptest').disabled = true; pushAsk('test', { e: sub.endpoint }).then(r => pushCard(r === true ? 'পাঠানো হয়েছে, কয়েক সেকেন্ডে আসবে।' : 'পাঠানো গেল না। বন্ধ করে আবার চালু করো।')).catch(fail); };
  if (el('poff')) el('poff').onclick = async () => { try { await pushAsk('off', { e: sub.endpoint }); await sub.unsubscribe(); localStorage.removeItem(RT_KEY); localStorage.removeItem(RT_KEY + ':sent'); pushCard('বন্ধ হয়েছে।'); } catch (e) { fail(); } };
}
// logged out: this device no longer gets the reminders of that portal
const pushLeave = async () => { try { if (localStorage.getItem(RT_KEY)) { const sub = await pushSub(); if (sub) { await pushAsk('off', { e: sub.endpoint }); await sub.unsubscribe(); } } } catch (e) {} localStorage.removeItem(RT_KEY); localStorage.removeItem(RT_KEY + ':sent'); try { await caches.delete('routine'); } catch (e) {} };
