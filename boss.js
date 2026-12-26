// Deeper grammar: common mistakes for every topic, the 12 tenses one by one, and drills that make new questions every time.
// "wrong => right => why"; the right sentence is built from tiles that also hold the wrong words
const MISTAKES = {
base: `I am agree with you. => I agree with you. => agree নিজেই verb, am লাগে না।
He have a car. => He has a car. => he এর সাথে has।
She do not like tea. => She does not like tea. => she এর সাথে does not।
Where you live? => Where do you live? => প্রশ্নে do লাগে।
There is many people here. => There are many people here. => people বহুবচন, তাই are।
He is go to school. => He goes to school. => is আর V1 একসাথে বসে না।
I very like music. => I like music very much. => very সরাসরি verb এর আগে বসে না।
She sings beautiful. => She sings beautifully. => verb কে বোঝায় adverb।`,
art: `She is a honest girl. => She is an honest girl. => honest এর h উচ্চারণ হয় না।
He is engineer. => He is an engineer. => পেশার আগে a/an লাগে।
I need an information. => I need some information. => information গোনা যায় না।
There are five childs. => There are five children. => child এর বহুবচন children।
Me and Rafi went home. => Rafi and I went home. => subject এ I, আর নিজের কথা পরে।
The life is short. => Life is short. => সাধারণভাবে life এ the লাগে না।
How much books do you have? => How many books do you have? => books গোনা যায়, তাই many।
The company changed it's name. => The company changed its name. => it's মানে it is, "তার" হলো its।`,
tense: `I have seen him yesterday. => I saw him yesterday. => yesterday থাকলে Past Simple।
I am living here since 2015. => I have been living here since 2015. = I have lived here since 2015. => since থাকলে Present Perfect।
He did not went there. => He did not go there. => did এর পরে V1।
I will call you when I will arrive. => I will call you when I arrive. => when এর পাশে will বসে না।
She is knowing the answer. => She knows the answer. => know, like, want, believe সাধারণত -ing হয় না।
When I arrived, the film already started. => When I arrived, the film had already started. => আগের ঘটনা had + V3।
Did you ever been to London? => Have you ever been to London? => অভিজ্ঞতা জানতে Have you ever + V3।
I am working here every day. => I work here every day. => every day মানে অভ্যাস, Present Simple।`,
voice: `The accident was happened yesterday. => The accident happened yesterday. => happen এর passive হয় না।
The letter was wrote by him. => The letter was written by him. => passive এ V3 লাগে।
The bridge is building now. => The bridge is being built now. => কাজ চলছে, passive: is being + V3।
English is spoke here. => English is spoken here. => speak এর V3 spoken।
The work should finished today. => The work should be finished today. => modal এর পরে be + V3।
Many houses was destroyed. => Many houses were destroyed. => houses বহুবচন, were।
The results have published. => The results have been published. => Perfect passive এ been লাগে।
The price was risen. => The price rose. = The price has risen. => rise এর passive হয় না।`,
prep: `We discussed about the plan. => We discussed the plan. => discuss এর পরে about লাগে না।
She is good in English. => She is good at English. => good at।
He is married with a doctor. => He is married to a doctor. => married to।
I am waiting you. => I am waiting for you. => wait for।
We met in Monday. => We met on Monday. => দিনের আগে on।
It depends of the weather. => It depends on the weather. => depend on।
I have lived here since ten years. => I have lived here for ten years. => সময়ের পরিমাণে for।
There was an increase of the price. => There was an increase in the price. => increase in।`,
sva: `Everyone have a phone. => Everyone has a phone. => everyone একবচন।
One of my friend is ill. => One of my friends is ill. => one of + বহুবচন noun।
The number of cars are rising. => The number of cars is rising. => the number of একবচন।
The news are bad. => The news is bad. => news একবচন।
People thinks it is easy. => People think it is easy. => people বহুবচন।
The quality of these shoes are poor. => The quality of these shoes is poor. => আসল subject quality।
Each of the rooms have a window. => Each of the rooms has a window. => each একবচন।
My brother and sister lives here. => My brother and sister live here. => and দিয়ে দুজন, বহুবচন।`,
narr: `He said me that he was busy. => He told me that he was busy. => tell + ব্যক্তি।
She asked me where did I live. => She asked me where I lived. => indirect প্রশ্নে did থাকে না।
He asked that I was ready. => He asked if I was ready. => হ্যাঁ/না প্রশ্নে if।
He told me to not go. => He told me not to go. => not to + V1।
She said that she will come. => She said that she would come. => said থাকলে will → would।
I want to know what is your name. => I want to know what your name is. => subject আগে, verb পরে।
He suggested me to rest. => He suggested that I should rest. => suggest that + subject + should।
According to me, it is wrong. => In my opinion, it is wrong. => নিজের মতে In my opinion।`,
cond: `If it will rain, I will stay. => If it rains, I will stay. => If এর পাশে will বসে না।
If I would be rich, I would travel. => If I were rich, I would travel. => If পাশে were / V2।
If he had come, I would saw him. => If he had come, I would have seen him. => would have + V3।
Unless you do not try, you will fail. => Unless you try, you will fail. => unless এ না আগে থেকেই আছে।
If I am you, I would go. => If I were you, I would go. => কাল্পনিক, তাই were।
If you heat ice, it would melt. => If you heat ice, it melts. => সত্য ঘটনা, দুই পাশে V1।
I will help if you will ask. => I will help if you ask. => if পাশে V1।
If I had knew, I would have told you. => If I had known, I would have told you. => had এর পরে V3।`,
sent: `Although the scheme was expensive, but it reduced crime significantly. => Although the scheme was expensive, it reduced crime significantly. => although আর but একসাথে নয়।
Because the population is ageing, so healthcare costs are rising. => Because the population is ageing, healthcare costs are rising. => because আর so একসাথে নয়।
Despite the evidence is clear, many people deny climate change. => Although the evidence is clear, many people deny climate change. = Though the evidence is clear, many people deny climate change. => despite এর পরে noun লাগে, sentence নয়।
Scientists which study the ocean are deeply concerned. => Scientists who study the ocean are deeply concerned. => মানুষ বোঝাতে who।
Fuel prices rose sharply, many drivers switched to public transport. => Fuel prices rose sharply, so many drivers switched to public transport. => শুধু comma দিয়ে দুই sentence জোড়া যায় না।
Because of the roads were flooded, the schools remained closed. => Because the roads were flooded, the schools remained closed. => because of এর পরে noun, sentence নয়।
The lecture was too complicated that nobody could follow it. => The lecture was so complicated that nobody could follow it. => so + adjective + that।
In spite the economic crisis, the company increased its profits. => In spite of the economic crisis, the company increased its profits. => in spite of একসাথে।
Unless governments do not act now, sea levels will continue to rise. => Unless governments act now, sea levels will continue to rise. => unless এ না আগে থেকেই আছে।
Children who their parents read to them learn faster. => Children whose parents read to them learn faster. => যাদের = whose।`,
degree: `He is more taller than me. => He is taller than me. => more আর -er একসাথে নয়।
This is the most easiest way. => This is the easiest way. => most আর -est একসাথে নয়।
She is senior than me. => She is senior to me. => senior, junior, prefer এর পরে to।
It is the better film of all. => It is the best film of all. => সবার মধ্যে superlative।
Bangla is easier from English. => Bangla is easier than English. => তুলনায় than।
He is as tall than his father. => He is as tall as his father. => as...as জোড়া।
Dhaka is one of the biggest city. => Dhaka is one of the biggest cities. => one of the + বহুবচন noun।
My bag is very heavier than yours. => My bag is much heavier than yours. => comparative এর আগে much, very নয়।`,
};
for (const t of GRAMMAR) t.parts.push({ name: 'ভুল ধরে ঠিক করো', qs: MISTAKES[t.id].split('\n').map(l => { const [bad, good, why] = l.split(' => '), a = good.split(' = '); return { k: 'b', q: `ভুল ঠিক করো: ${bad}`, a, why, fix: bad }; }) });
GRAMMAR.forEach(t => t.parts.forEach((p, n) => p.qs.forEach((q, i) => q.id = `${t.id}${n + 1}.${i}`)));
const BY_ID = Object.fromEntries(GRAMMAR.flatMap(t => t.parts.flatMap(p => p.qs)).map(q => [q.id, q]));

// ---------- the 12 tenses ----------
// name, when to use it, form (+ - ?), example, Bangla, signal words
const TENSES = [
  ['Present Simple', 'অভ্যাস, নিয়ম, চিরসত্য', 'V1 (s/es)', 'do/does not + V1', 'Do/Does + subject + V1?', 'She drinks tea every day.', 'সে প্রতিদিন চা পান করে।', 'every day, usually, often, always'],
  ['Present Continuous', 'ঠিক এখন চলছে, বা এখনকার সাময়িক কাজ', 'am/is/are + V-ing', 'am/is/are not + V-ing', 'Am/Is/Are + subject + V-ing?', 'She is drinking tea now.', 'সে এখন চা পান করছে।', 'now, at the moment, Look!, currently'],
  ['Present Perfect', 'কাজ শেষ, ফল এখনো আছে, সময় বলা নেই', 'have/has + V3', 'have/has not + V3', 'Have/Has + subject + V3?', 'She has just drunk her tea.', 'সে এইমাত্র চা শেষ করেছে।', 'just, already, yet, ever, never, recently'],
  ['Present Perfect Continuous', 'আগে শুরু, এখনো চলছে, কতক্ষণ ধরে', 'have/has been + V-ing', 'have/has not been + V-ing', 'Have/Has + subject + been + V-ing?', 'She has been working for two hours.', 'সে দুই ঘণ্টা ধরে কাজ করছে।', 'for, since, how long, all day'],
  ['Past Simple', 'অতীতে শেষ, কখন তা জানা', 'V2', 'did not + V1', 'Did + subject + V1?', 'She visited London in 2019.', 'সে ২০১৯ সালে লন্ডন গিয়েছিল।', 'yesterday, ago, last week, in 2010'],
  ['Past Continuous', 'অতীতের একটা মুহূর্তে চলছিল', 'was/were + V-ing', 'was/were not + V-ing', 'Was/Were + subject + V-ing?', 'She was sleeping when I called.', 'আমি যখন ফোন করি সে ঘুমাচ্ছিল।', 'while, when, at 8 p.m. yesterday'],
  ['Past Perfect', 'অতীতের দুই কাজের আগেরটা', 'had + V3', 'had not + V3', 'Had + subject + V3?', 'The train had left before I arrived.', 'আমি পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।', 'before, after, by the time, already'],
  ['Past Perfect Continuous', 'অতীতের এক ঘটনার আগে কতক্ষণ ধরে চলছিল', 'had been + V-ing', 'had not been + V-ing', 'Had + subject + been + V-ing?', 'I had been waiting for an hour before he came.', 'সে আসার আগে আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম।', 'for ... before, since ... when'],
  ['Future Simple', 'ভবিষ্যৎ, পূর্বাভাস, হঠাৎ সিদ্ধান্ত', 'will + V1', 'will not + V1', 'Will + subject + V1?', 'The population will grow.', 'জনসংখ্যা বাড়বে।', 'tomorrow, next year, soon, I think'],
  ['Future Continuous', 'ভবিষ্যতের একটা মুহূর্তে চলতে থাকবে', 'will be + V-ing', 'will not be + V-ing', 'Will + subject + be + V-ing?', 'This time tomorrow I will be flying.', 'কাল এই সময়ে আমি বিমানে থাকব।', 'this time tomorrow, at 9 tomorrow'],
  ['Future Perfect', 'ভবিষ্যতের একটা সময়ের আগেই শেষ হয়ে যাবে', 'will have + V3', 'will not have + V3', 'Will + subject + have + V3?', 'I will have finished by Friday.', 'শুক্রবারের মধ্যে আমি শেষ করে ফেলব।', 'by tomorrow, by 2030, by the time'],
  ['Future Perfect Continuous', 'ভবিষ্যতের এক সময়ে গিয়ে কতক্ষণ হবে (কম লাগে)', 'will have been + V-ing', 'will not have been + V-ing', 'Will + subject + have been + V-ing?', 'By June, I will have been working here for ten years.', 'জুনে আমার এখানে কাজের দশ বছর হবে।', 'by ... for'],
];
const PAIRS = [
  ['Past Simple না Present Perfect?', 'I lost my key yesterday. / I have lost my key.', 'কখন হারিয়েছে বলা থাকলে Past Simple। সময় না বললে, আর এখনো চাবি না থাকলে Present Perfect।'],
  ['Present Simple না Continuous?', 'I live in Dhaka. / I am living with my uncle this month.', 'স্থায়ী বা নিয়মিত হলে Simple, সাময়িক বা এখন চললে Continuous।'],
  ['Past Simple না Past Perfect?', 'When I arrived, he left. / When I arrived, he had left.', 'প্রথমটা: আমি আসার পর সে গেল। দ্বিতীয়টা: আমি আসার আগেই চলে গেছে।'],
  ['Present Perfect না Perfect Continuous?', 'I have read the book. / I have been reading the book.', 'প্রথমটা: পড়া শেষ। দ্বিতীয়টা: পড়ছি, শেষ হয়নি।'],
  ['will না going to?', 'I will help you. / I am going to buy a car.', 'এখনই সিদ্ধান্ত হলে will, আগে থেকে ঠিক করা হলে going to।'],
];

// ---------- drills ----------
// V1, he-form, -ing, V2, V3, object, Bangla object, then Bangla stems: I-form, he-form, continuous, perfect, future, "-te", "-e", verbal noun
const DV = [
  ['write', 'writes', 'writing', 'wrote', 'written', 'a report', 'একটি প্রতিবেদন', 'লিখি', 'লেখে', 'লিখছ', 'লিখেছ', 'লিখব', 'লিখতে', 'লিখে', 'লেখা'],
  ['read', 'reads', 'reading', 'read', 'read', 'a book', 'একটি বই', 'পড়ি', 'পড়ে', 'পড়ছ', 'পড়েছ', 'পড়ব', 'পড়তে', 'পড়ে', 'পড়া'],
  ['draw', 'draws', 'drawing', 'drew', 'drawn', 'a map', 'একটি মানচিত্র', 'আঁকি', 'আঁকে', 'আঁকছ', 'এঁকেছ', 'আঁকব', 'আঁকতে', 'এঁকে', 'আঁকা'],
  ['make', 'makes', 'making', 'made', 'made', 'a cake', 'একটি কেক', 'বানাই', 'বানায়', 'বানাচ্ছ', 'বানিয়েছ', 'বানাব', 'বানাতে', 'বানিয়ে', 'বানানো'],
  ['clean', 'cleans', 'cleaning', 'cleaned', 'cleaned', 'the room', 'ঘরটি', 'পরিষ্কার করি', 'পরিষ্কার করে', 'পরিষ্কার করছ', 'পরিষ্কার করেছ', 'পরিষ্কার করব', 'পরিষ্কার করতে', 'পরিষ্কার করে', 'পরিষ্কার করা'],
  ['repair', 'repairs', 'repairing', 'repaired', 'repaired', 'a car', 'একটি গাড়ি', 'মেরামত করি', 'মেরামত করে', 'মেরামত করছ', 'মেরামত করেছ', 'মেরামত করব', 'মেরামত করতে', 'মেরামত করে', 'মেরামত করা'],
  ['prepare', 'prepares', 'preparing', 'prepared', 'prepared', 'a list', 'একটি তালিকা', 'তৈরি করি', 'তৈরি করে', 'তৈরি করছ', 'তৈরি করেছ', 'তৈরি করব', 'তৈরি করতে', 'তৈরি করে', 'তৈরি করা'],
  ['check', 'checks', 'checking', 'checked', 'checked', 'the data', 'তথ্যগুলো', 'যাচাই করি', 'যাচাই করে', 'যাচাই করছ', 'যাচাই করেছ', 'যাচাই করব', 'যাচাই করতে', 'যাচাই করে', 'যাচাই করা'],
];
// subject, Bangla, first person in Bangla, he-form in English
const DS = [['I', 'আমি', 1, 0], ['We', 'আমরা', 1, 0], ['They', 'তারা', 0, 0], ['Rahim', 'রহিম', 0, 1], ['Rina', 'রিনা', 0, 1]];
const be = s => s[0] === 'I' ? 'am' : s[3] ? 'is' : 'are', was = s => s[3] || s[0] === 'I' ? 'was' : 'were', have = s => s[3] ? 'has' : 'have';
// [auxiliaries, main verb]
const AUX = [(s, v) => [[], s[3] ? v[1] : v[0]], (s, v) => [[be(s)], v[2]], (s, v) => [[have(s)], v[4]], (s, v) => [[have(s), 'been'], v[2]], (s, v) => [[], v[3]], (s, v) => [[was(s)], v[2]],
  (s, v) => [['had'], v[4]], (s, v) => [['had', 'been'], v[2]], (s, v) => [['will'], v[0]], (s, v) => [['will', 'be'], v[2]], (s, v) => [['will', 'have'], v[4]], (s, v) => [['will', 'have', 'been'], v[2]]];
const TIME = [['every week', 'প্রতি সপ্তাহে'], ['now', 'এখন'], ['', 'এইমাত্র'], ['for two hours', 'দুই ঘণ্টা ধরে'], ['yesterday', 'গতকাল'], ['when the guests came', 'অতিথিরা যখন এলো তখন'], ['before the guests came', 'অতিথিরা আসার আগেই'],
  ['for two hours before the guests came', 'অতিথিরা আসার আগে দুই ঘণ্টা ধরে'], ['tomorrow', 'আগামীকাল'], ['at this time tomorrow', 'আগামীকাল এই সময়ে'], ['by tomorrow', 'আগামীকালের মধ্যে'], ["for two hours by ten o'clock", 'দশটা বাজলে দুই ঘণ্টা ধরে']];
// tenses that could also be right with the same time words are never used as wrong options
const NEAR = [[1, 3], [0, 3], [4, 6, 3], [2], [5, 6, 7], [4, 6, 7], [4, 5, 7], [4, 5, 6], [0, 1, 9, 10], [8, 1, 11], [8, 9, 11], [8, 9, 10]];
const enS = (t, s, v, time = true) => { const [a, m] = AUX[t](s, v), just = t === 2 && time ? ['just'] : []; return [s[0], ...a, ...just, m, v[5], time ? TIME[t][0] : ''].filter(Boolean).join(' ') + '.'; };
function bnS(t, s, v) {
  const p = s[2], e = p ? 'ি' : 'ে', past = p ? 'িলাম' : 'িল', f = p ? '' : 'ে';
  const verb = [p ? v[7] : v[8], v[9] + e, v[10] + e, v[9] + e, v[10] + past, v[9] + past, v[10] + past, v[9] + past, v[11] + f, `${v[12]} থাকব${f}`, `${v[13]} ফেলব${f}`, `${v[12]} থাকব${f}`][t];
  return `${s[1]} ${TIME[t][1]} ${v[6]} ${verb}।`;
}
const pickOne = a => a[Math.random() * a.length | 0];
const whyT = t => `${TENSES[t][0]}: ${TENSES[t][2]}। ${TENSES[t][1]}।`;
const short = { have: "'ve", has: "'s", had: "'d", will: "'ll", am: "'m", is: "'s", are: "'re" };
function tenseQ(t, kind) {
  const s = pickOne(DS), v = pickOne(DV);
  if (kind === 'name' || kind === 'bn') {   // name the tense, from English or from the end of the Bangla verb
    if (kind === 'name' && v[0] === 'read') return tenseQ(t, kind);
    const bn = kind === 'bn', wrong = shuffle(TENSES.map((_, i) => i).filter(i => i !== t && !(bn && NEAR[t].includes(i)))).slice(0, 3);
    return { k: 'm', q: bn ? `“${bnS(t, s, v)}” ক্রিয়ার শেষ দেখে বলো কোন tense?` : `“${enS(t, s, v)}” কোন tense?`, a: [TENSES[t][0]], opts: [t, ...wrong].map(i => TENSES[i][0]), why: bn ? `শেষে “${BN_END[t][0]}” = ${TENSES[t][0]}। ${BN_END[t][2]}` : whyT(t) }; }
  if (kind === 'pick') { const time = TIME[t][0], alt = i => { const [a, m] = AUX[i](s, v); return [s[0], ...a, ...(t === 2 ? ['just'] : []), m, v[5], time].filter(Boolean).join(' ') + '.'; }, right = alt(t);
    const wrong = [...new Set(shuffle(TENSES.map((_, i) => i).filter(i => i !== t && !NEAR[t].includes(i))).map(alt))].filter(x => x !== right).slice(0, 3);
    return { k: 'm', q: `“${bnS(t, s, v)}” এর English কোনটি?`, a: [right], opts: [right, ...wrong], why: whyT(t) }; }
  const [aux, main] = AUX[t](s, v);
  if (kind === 'gap') { const j = t === 2 ? ['just'] : [], full = [...aux, ...j, main].join(' '), a = [full];
    if (aux.length) a.push([short[aux[0]] || aux[0], ...aux.slice(1), ...j, main].join(' '));
    if (t === 8) a.push(`${be(s)} going to ${v[0]}`, `${be(s)} ${v[2]}`); if (t === 6) a.push(v[3]); if (t === 3) a.push(`${have(s)} ${v[4]}`);
    return { k: 'g', q: `${s[0]} ___ (${t === 2 ? 'just, ' : ''}${v[0]}) ${v[5]}${TIME[t][0] ? ' ' + TIME[t][0] : ''}. (${bnS(t, s, v)})`, a: [...new Set(a)], why: whyT(t) }; }
  // negative or question
  const plus = enS(t, s, v, false), simple = !aux.length, helper = simple ? (t === 4 ? 'did' : s[3] ? 'does' : 'do') : aux[0], rest = simple ? [v[0]] : [...aux.slice(1), main], cap = x => x[0].toUpperCase() + x.slice(1);
  if (v[0] === 'read' && simple) return tenseQ(t, kind);
  return kind === 'neg' ? { k: 'b', q: `Negative করো: ${plus}`, a: [[s[0], helper, 'not', ...rest, v[5]].join(' ')], why: `না বলতে: ${TENSES[t][3]}` }
    : { k: 'b', q: `প্রশ্ন বানাও: ${plus}`, a: [[cap(helper), s[0] === 'I' || s[3] ? s[0] : s[0].toLowerCase(), ...rest, v[5]].join(' ') + '?'], why: `প্রশ্ন: ${TENSES[t][4]}` };
}
const DRILL_N = 30;
function tenseDrill() { const kinds = ['pick', 'gap', 'neg', 'bn', 'ask', 'name']; return shuffle(Array.from({ length: DRILL_N }, (_, i) => tenseQ(i % 12, kinds[(i + (i / 12 | 0)) % 6]))); }

// passive forms: name, helper before V3 for one thing, helper in the active, Bangla ending
const PV = [[0, ['is'], 'হয়'], [1, ['is', 'being'], 'হচ্ছে'], [2, ['has', 'been'], 'হয়েছে'], [4, ['was'], 'হয়েছিল'], [5, ['was', 'being'], 'হচ্ছিল'], [8, ['will', 'be'], 'হবে'], [6, ['had', 'been'], ''], ['should', ['should', 'be'], 'উচিত'], ['can', ['can', 'be'], 'যায়'], ['must', ['must', 'be'], '']];
const VS = [['The students', '', 0, 0], ['The workers', '', 0, 0], ['The manager', '', 0, 1], ['Rahim', '', 0, 1], ['Rina', '', 0, 1]];
function voiceQ(n, kind) {
  const [t, h, bn] = PV[n], s = pickOne(VS), v = pickOne(DV.filter(x => x[5] !== 'the data' && x[0] !== 'read')), cap = x => x[0].toUpperCase() + x.slice(1), by = s[0].replace(/^The/, 'the');
  const [aux, main] = typeof t === 'number' ? AUX[t](s, v) : [[t], v[0]], act = [s[0], ...aux, main, v[5]].join(' '), pas = [cap(v[5]), ...h, v[4], 'by', by].join(' '), why = `Passive: ${h.join(' ')} + V3। Active: ${[...aux, main].join(' ')}।`;
  if (kind === 'ap') return { k: 'w', q: `Passive করো: ${act}.`, a: [pas], why };
  if (kind === 'pa') return { k: 'w', q: `Active করো: ${pas}.`, a: [act], why };
  if (kind === 'gap') return { k: 'g', q: `${act}. → ${cap(v[5])} ___ by ${by}.`, a: [[...h, v[4]].join(' ')], why };
  if (!bn) return voiceQ(n, 'ap');
  if (kind === 'end') {                       // tell the form from the end of the Bangla verb
    const f = i => `${PV[i][1].join(' ')} + V3`, no = { 2: [3, 6], 3: [2, 6], 7: [9] }[n] || [];
    return { k: 'm', q: `“${v[6]} ${v[14]} ${bn}।” ক্রিয়ার শেষ দেখে বলো passive টা কেমন হবে?`, a: [f(n)], opts: [f(n), ...shuffle(PV.map((_, i) => i).filter(i => i !== n && !no.includes(i))).slice(0, 3).map(f)], why: `শেষে “${bn}” থাকলে ${f(n)}।` };
  }
  const mk = i => `${cap(v[5])} ${PV[i][1].join(' ')} ${v[4]}.`, avoid = { 2: [3, 6], 3: [2, 6], 5: [], 7: [9], 8: [] }[n] || [];
  return { k: 'm', q: `“${v[6]} ${v[14]} ${bn}।” এর English কোনটি?`, a: [mk(n)], opts: [mk(n), ...shuffle(PV.map((_, i) => i).filter(i => i !== n && !avoid.includes(i))).slice(0, 3).map(mk)], why: `“${v[14]} ${bn}” = ${h.join(' ')} ${v[4]}।` };
}
function voiceDrill() { const kinds = ['ap', 'bn', 'pa', 'gap']; return shuffle(Array.from({ length: DRILL_N }, (_, i) => voiceQ(i % 10, kinds[(i + (i / 10 | 0)) % 4]))); }
const DRILLS = { tense: { name: '12 Tense Drill', make: tenseDrill }, voice: { name: 'Voice Drill', make: voiceDrill } };
const pairsHTML = () => `<details class="fold"><summary class="bn">🔀 যে tense গুলো গুলিয়ে যায়</summary><div class="list" style="margin-top:10px">${PAIRS.map(([a, b, c]) => `<div class="row"><div><b class="bn">${a}</b><div class="rule-en">${b}</div><div class="mut bn">${c}</div></div></div>`).join('')}</div></details>`;
// everything mixed: 3 from each topic. And the notebook of questions that went wrong before
const bossSet = () => shuffle(GRAMMAR.flatMap(t => shuffle(allQs(t)).slice(0, 3)));
const weakQs = () => Object.keys(ROOT.r.wk).map(k => BY_ID[k]).filter(Boolean);
