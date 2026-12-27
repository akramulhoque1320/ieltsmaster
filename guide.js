// ---------- Reading guide: how to read in chunks, and what to do with a word nobody taught you. #/p/how ----------
const GUIDE_SENT = (() => { const c = (k, en, bn) => ({ k, en, bn }); return [
  { ch: [c('s', 'Many farmers', 'অনেক কৃষক'), c('l', 'who live near the river', 'যারা নদীর কাছে থাকে'), c('s', 'now plant trees', 'এখন গাছ লাগায়'), c('c', 'because the roots hold the soil', 'কারণ শিকড় মাটি ধরে রাখে'), c('p', 'in heavy rain.', 'প্রবল বৃষ্টিতে')], bn: 'নদীর কাছে থাকা অনেক কৃষক এখন গাছ লাগায়, কারণ প্রবল বৃষ্টিতে শিকড় মাটি ধরে রাখে।' },
  { ch: [c('c', 'Although the machine was expensive,', 'মেশিনটা দামি হলেও'), c('s', 'the factory bought it', 'কারখানা ওটা কিনল'), c('p', 'in 2015', '২০১৫ সালে'), c('m', 'to save time.', 'সময় বাঁচাতে')], bn: 'মেশিনটা দামি হলেও সময় বাঁচাতে কারখানা ২০১৫ সালে ওটা কিনল।' },
  { ch: [c('s', 'The number of tourists', 'পর্যটকের সংখ্যা'), c('l', 'visiting the island each year', 'যারা প্রতি বছর দ্বীপটায় আসে'), c('s', 'has fallen sharply', 'অনেক কমে গেছে'), c('p', 'since the storm.', 'ঝড়ের পর থেকে')], bn: 'ঝড়ের পর থেকে প্রতি বছর দ্বীপে আসা পর্যটকের সংখ্যা অনেক কমে গেছে।' }]; })();
const STOPS = [['কমা বা দাঁড়ির পরে', ', .', 'In 2010,'], ['Preposition এর আগে', 'in, on, at, of, with, from, by', 'in heavy rain'], ['সংযোগ শব্দের আগে', 'and, but, because, although, while', 'because the roots hold the soil'], ['who, which, that এর আগে', 'who, which, that, where', 'who live near the river'], ['লম্বা “কে” অংশ শেষ হলে, verb এর আগে', 'verb: is, has, plant, fell', 'The number of tourists']];
// clue in the passage -> how it gives the meaning away
const CLUES = [
  ['পাশেই মানে বলা থাকে', 'or, which means, is called, ( ), কমা', 'The bird is <u>nocturnal</u>, which means it is active at night.', 'nocturnal = রাতে জেগে থাকে'],
  ['উদাহরণ থাকে', 'such as, for example, like', 'They grow <u>legumes</u> such as beans and peas.', 'legumes = শিম, মটর জাতীয় ফসল'],
  ['উল্টো কথা থাকে', 'but, however, unlike, although', 'The first test was easy, but the second was <u>arduous</u>.', 'arduous = সহজ এর উল্টো, মানে কঠিন'],
  ['কারণ বা ফল থাকে', 'because, so, as a result', 'The land was so <u>arid</u> that no plants could grow.', 'arid = খুব শুকনো'],
  ['শব্দটা ভাঙা যায়', 'un-, re-, mis-, over-, -less, -ful, -able', 'The road is <u>impassable</u> in winter.', 'im (না) + pass (পার হওয়া) + able (যায়) = পার হওয়া যায় না'],
];
const GUIDE_Q = [
  ['The frog is <u>venomous</u>, so nobody should touch it.', 'বিষাক্ত', ['সুন্দর', 'খুব ছোট', 'দ্রুত'], '“so nobody should touch it” ফল দেখাচ্ছে: ছোঁয়া বিপদ, তাই বিষাক্ত।'],
  ['Some animals are <u>herbivores</u>, that is, they eat only plants.', 'তৃণভোজী', ['মাংসাশী', 'নিশাচর', 'পোষা'], '“that is” এর পরে মানে বলাই আছে: শুধু গাছপালা খায়।'],
  ['The old bridge was sturdy, but the new one is <u>flimsy</u>.', 'দুর্বল, নড়বড়ে', ['মজবুত', 'লম্বা', 'দামি'], '“but” মানে উল্টো কথা। sturdy (মজবুত) এর উল্টো flimsy।'],
  ['He sells <u>utensils</u> such as spoons, pots and knives.', 'রান্নার জিনিসপত্র', ['ফল', 'পোশাক', 'বই'], '“such as” এর পরে উদাহরণ: চামচ, হাঁড়ি, ছুরি।'],
  ['The city was <u>overpopulated</u>, and there were not enough houses.', 'অতিরিক্ত মানুষ', ['খালি', 'পরিষ্কার', 'পুরোনো'], 'over (অতিরিক্ত) + populated (মানুষ থাকে)। বাড়ি কম পড়ছে, সেটাও ইশারা।'],
  ['Because of the <u>drought</u>, the rivers dried up and crops died.', 'খরা', ['বন্যা', 'ঝড়', 'শীত'], 'নদী শুকাল, ফসল মরল: কারণ বৃষ্টি হয়নি, মানে খরা।'],
  ['Unlike her talkative sister, Mina is <u>taciturn</u>.', 'কম কথা বলে', ['বেশি কথা বলে', 'খুব লম্বা', 'রাগী'], '“Unlike” মানে উল্টো। talkative (বেশি কথা বলে) এর উল্টো।'],
  ['The scientists found <u>trilobites</u>, small sea animals that lived 500 million years ago. প্রশ্ন: When did trilobites live? শব্দটা না জানলে কী করবে?', 'নাম ধরে নিয়ে passage এ খুঁজব', ['Dictionary খুলব', 'প্রশ্নটা ছেড়ে দেব', 'আন্দাজে উত্তর দেব'], 'এটা একটা নাম। মানে লাগে না, প্রশ্নের নাম আর passage এর নাম মিলিয়ে উত্তর নাও: 500 million years ago।'],
  ['একটা কঠিন শব্দ পেলে, কিন্তু কোনো প্রশ্নে ওই লাইন লাগে না। কী করবে?', 'ছেড়ে সামনে যাব', ['দুই মিনিট ভাবব', 'পুরো paragraph আবার পড়ব', 'শব্দটা মুখস্থ করব'], 'প্রশ্নে না লাগলে ওই শব্দে সময় দিও না। পরীক্ষা শেষে শিখো।'],
  ['“The woman who won the prize lives in Dhaka.” মূল কথা কোনটা?', 'The woman lives in Dhaka.', ['The prize lives in Dhaka.', 'The woman won Dhaka.', 'The prize is in Dhaka.'], '“who won the prize” বাড়তি তথ্য। ওটা সরালে থাকে কে + কী করে।'],
  ['“The children / played football / ___ the rain stopped.” কোথায় নতুন chunk শুরু?', 'after the rain stopped', ['football after the', 'the rain', 'stopped'], 'সংযোগ শব্দ (after) থেকে নতুন chunk শুরু হয়, আর পুরো দলটা একসাথে থাকে।'],
  ['কোনটা ঠিকভাবে ভাঙা?', 'She works / in a small shop / near the station.', ['She / works in / a small / shop near the / station.', 'She works in a / small shop near / the station.', 'She works in / a small shop near / the station.'], 'Preposition (in, near) থেকে নতুন দল শুরু হয়। in আর shop আলাদা হয় না।'],
];
function readingGuide(step) {
  if (step === 't') return studyQuiz({ title: 'Reading গাইড', back: '#/p/how', qs: shuffle(GUIDE_Q).map(([q, a, o, why]) => ({ k: 'm', q: q.replace(/<\/?u>/g, m => m === '<u>' ? '“' : '”'), a: [a], opts: [a, ...o], why })), next: () => ({ name: 'প্রথম passage', href: '#/p/r1' }), onPass: p => setBest('rhow', p) });
  let n = 0; const x0 = GUIDE_SENT[0];
  $app.innerHTML = `<a href="#/p">← Reading</a><h1 class="bn">🧭 Reading কীভাবে পড়বে</h1>
    <div class="btns gnav"><a class="btn bn" href="#/p/how" data-to="g1">🧩 Chunk ধরে পড়া</a><a class="btn bn" href="#/p/how" data-to="g2">🤔 শব্দ না জানলে</a></div>
    <h2 class="bn" id="g1">🧩 Chunk ধরে পড়া</h2>
    <p class="bn">একটা একটা শব্দ না, <b>২ থেকে ৫টা শব্দের একটা দল</b> একবারে পড়ো। চোখ কম থামে, অর্থও তাড়াতাড়ি আসে।</p>
    <div class="card"><p class="bn mut" style="margin:0">নিজে দেখো। বোতামে চাপ দাও, বাক্যটা একটা করে দলে ভাঙবে।</p><p class="gsent" id="gs"></p><div id="gm" class="bn" aria-live="polite"></div><div class="btns"><button class="pri bn" id="gn">পরের দল →</button><button id="gv" aria-label="শোনো">🔊</button></div></div>
    <h3 class="bn">কোথায় থামবে</h3>
    <div class="gtab">${STOPS.map(([a, b, c]) => `<div><b class="bn">${a}</b><span>${b}</span><em>/ ${c}</em></div>`).join('')}</div>
    <h3 class="bn">পড়ার ৪টা ধাপ</h3>
    <ol class="tips bn"><li><b>মূল অংশ ধরো:</b> কে + কী করে। উপরের বাক্যে: Many farmers … plant trees।</li><li><b>বাকি দলগুলো জোড়ো:</b> কোন কৃষক? কেন? কখন? প্রতিটা দল একটা প্রশ্নের উত্তর।</li><li><b>শব্দ ধরে অনুবাদ কোরো না।</b> পুরো দলের ছবিটা মাথায় আনো।</li><li><b>একই passage ৩ বার:</b> প্রথমে / দাগ দিয়ে আস্তে, তারপর জোরে পড়ে, তারপর না থেমে শুধু চোখে।</li></ol>
    ${GUIDE_SENT.slice(1).map(x => `<details class="fold"><summary>${esc(x.ch.map(c => c.en).join(' '))}</summary>${chunkHTML({ ...x })}</details>`).join('')}
    <h2 class="bn" id="g2">🤔 শব্দ না জানলে কী করবে</h2>
    <p class="bn">পরীক্ষায় সব শব্দ কেউ জানে না। একটা শব্দে <b>১০ সেকেন্ডের বেশি</b> থেমো না। এই ক্রমে যাও:</p>
    <ol class="gsteps bn"><li><b>প্রশ্নে লাগবে?</b> না লাগলে ছেড়ে সামনে যাও।</li><li><b>এটা কি নাম?</b> মানুষ, জায়গা, গাছ বা প্রাণীর নাম হলে মানে লাগে না। প্রশ্নের সাথে শুধু মেলাও।</li><li><b>আশপাশ দেখো:</b> আগের আর পরের দলে ইশারা থাকে (নিচের ৫টা)।</li><li><b>ভালো না খারাপ?</b> মানে না পেলেও এটুকু বুঝলে অনেক প্রশ্ন হয়ে যায়।</li><li><b>তাও না হলে</b> “কিছু একটা” ধরে বাকি বাক্যটা পড়ো।</li></ol>
    <h3 class="bn">৫টা ইশারা</h3>
    ${CLUES.map(([a, b, s, m], i) => `<div class="card gclue"><b class="bn">${bnNum(i + 1)}. ${a}</b><small>${b}</small><p>${s}</p><p class="bn gwhy">👉 ${m}</p></div>`).join('')}
    <h3 class="bn">পড়া শেষে</h3>
    <ul class="tips bn"><li>প্রতি passage থেকে <b>মাত্র ৫টা</b> শব্দ খাতায় লেখো, যেগুলো বারবার এসেছে বা প্রশ্নে লেগেছে।</li><li>একা শব্দ না, <b>দলসহ</b> লেখো: heavy না, heavy rain।</li><li>পরদিন সকালে একবার, এক সপ্তাহ পরে আরেকবার দেখো।</li></ul>
    <div class="card bn" style="text-align:center"><b>বুঝেছ কিনা দেখো</b><br><span class="mut">${bnNum(GUIDE_Q.length)}টা প্রশ্ন${best('rhow') ? `, সেরা ${bnNum(best('rhow'))}%` : ''}</span><div class="btns" style="justify-content:center"><a class="btn pri" href="#/p/how/t">Test শুরু করো →</a><a class="btn" href="#/p/r1/c">🧩 আসল passage এ chunk করো</a></div></div>`;
  const el = z => document.getElementById(z);
  $app.querySelectorAll('[data-to]').forEach(b => b.onclick = e => { e.preventDefault(); el(b.dataset.to).scrollIntoView({ behavior: 'smooth' }); });
  const show = () => {
    el('gs').innerHTML = x0.ch.map((c, i) => i < n ? `<span class="gc k${c.k}">${esc(c.en)}</span>` : `<span class="gr">${esc(c.en)}</span>`).join(' ');
    el('gm').innerHTML = n ? `${x0.ch.slice(0, n).map(c => `<div>${esc(c.en)} <b>→ ${esc(c.bn)}</b></div>`).join('')}${n === x0.ch.length ? `<p><b>পুরো অর্থ:</b> ${esc(x0.bn)}</p>` : ''}` : '';
    el('gn').textContent = n === x0.ch.length ? '↺ আবার' : 'পরের দল →';
  };
  el('gn').onclick = () => { n = n === x0.ch.length ? 0 : n + 1; show(); };
  el('gv').onclick = () => speak(x0.ch.map(c => c.en).join(' '), .9);
  show();
}
