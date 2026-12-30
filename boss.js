// Deeper grammar: common mistakes for every topic, the 12 tenses one by one, and drills that make new questions every time.
// "wrong => right => why"; the right sentence is built from tiles that also hold the wrong words
const MISTAKES = {
base: `I am agree with this opinion. => I agree with this opinion. => agree নিজেই verb, am লাগে না।
The city have a serious traffic problem. => The city has a serious traffic problem. => city একবচন, তাই has।
The chart do not show the total cost. => The chart does not show the total cost. => chart একবচন, তাই does not।
Where most tourists stay? => Where do most tourists stay? => প্রশ্নে do লাগে।
There is many reasons for this trend. => There are many reasons for this trend. => reasons বহুবচন, তাই are।
The population is grow every year. => The population grows every year. => is আর V1 একসাথে বসে না।
I very like learning languages. => I like learning languages very much. => very সরাসরি verb এর আগে বসে না।
House prices rose dramatic in 2010. => House prices rose dramatically in 2010. => verb কে বোঝায় adverb।`,
art: `The tour lasts a hour. => The tour lasts an hour. => hour এর h উচ্চারণ হয় না।
She works as architect. => She works as an architect. => পেশার আগে a/an লাগে।
The website gives an information about courses. => The website gives information about courses. => information গোনা যায় না।
Many childs learn online. => Many children learn online. => child এর বহুবচন children।
The chart compares five country. => The chart compares five countries. => five এর পরে বহুবচন।
The education is the key to success. => Education is the key to success. => সাধারণভাবে education এ the লাগে না।
There are too much cars in big cities. => There are too many cars in big cities. => cars গোনা যায়, তাই many।
The company changed it's policy. => The company changed its policy. => it's মানে it is, "তার" হলো its।`,
tense: `The population has increased in 1995. => The population increased in 1995. => নির্দিষ্ট অতীত সাল থাকলে Past Simple।
I am living here since 2015. => I have been living here since 2015. = I have lived here since 2015. => since থাকলে Present Perfect।
The government did not solved the problem. => The government did not solve the problem. => did এর পরে V1।
The tour will start when the guide will arrive. => The tour will start when the guide arrives. => when এর পাশে will বসে না।
Many people are knowing the risks of smoking. => Many people know the risks of smoking. => know, like, want, believe সাধারণত -ing হয় না।
When the police arrived, the thief already escaped. => When the police arrived, the thief had already escaped. => আগের ঘটনা had + V3।
Did you ever been to a foreign country? => Have you ever been to a foreign country? => অভিজ্ঞতা জানতে Have you ever + V3।
Sales are rising sharply between 2000 and 2005. => Sales rose sharply between 2000 and 2005. => অতীতের সময়, Task 1 এ Past Simple।`,
voice: `The accident was happened in 2010. => The accident happened in 2010. => happen এর passive হয় না।
The report was wrote by two researchers. => The report was written by two researchers. => passive এ V3 লাগে।
A new bridge is building near the port. => A new bridge is being built near the port. => কাজ চলছে, passive: is being + V3।
English is spoke in many countries. => English is spoken in many countries. => speak এর V3 spoken।
Plastic waste should recycled. => Plastic waste should be recycled. => modal এর পরে be + V3।
Many old buildings was destroyed. => Many old buildings were destroyed. => buildings বহুবচন, were।
The survey results have published. => The survey results have been published. => Perfect passive এ been লাগে।
The birth rate was risen in 1990. => The birth rate rose in 1990. => rise এর passive হয় না।`,
prep: `The essay discusses about climate change. => The essay discusses climate change. => discuss এর পরে about লাগে না।
Many students are good in mathematics. => Many students are good at mathematics. => good at।
The figure rose with 10% in 2005. => The figure rose by 10% in 2005. => কতটুকু বেড়েছে: by।
Passengers were waiting the train. => Passengers were waiting for the train. => wait for।
The interview is in Monday. => The interview is on Monday. => দিনের আগে on।
Success depends of many factors. => Success depends on many factors. => depend on।
The museum has been open since ten years. => The museum has been open for ten years. => সময়ের পরিমাণে for।
There was an increase of house prices. => There was an increase in house prices. => increase in।`,
sva: `Everyone have the right to education. => Everyone has the right to education. => everyone একবচন।
One of the main reason is poverty. => One of the main reasons is poverty. => one of + বহুবচন noun।
The number of private cars are rising. => The number of private cars is rising. => the number of একবচন।
The information in the leaflet are out of date. => The information in the leaflet is out of date. => information একবচন।
Many people thinks that zoos are cruel. => Many people think that zoos are cruel. => people বহুবচন।
The quality of school meals are poor. => The quality of school meals is poor. => আসল subject quality।
Each of the flats have a balcony. => Each of the flats has a balcony. => each একবচন।
Diet and exercise affects our health. => Diet and exercise affect our health. => and দিয়ে দুই বিষয়, বহুবচন।`,
narr: `The guide said us that the castle was closed. => The guide told us that the castle was closed. => tell + ব্যক্তি।
The examiner asked me where did I live. => The examiner asked me where I lived. => indirect প্রশ্নে did থাকে না।
The interviewer asked that I was ready. => The interviewer asked if I was ready. => হ্যাঁ/না প্রশ্নে if।
The doctor told him to not smoke. => The doctor told him not to smoke. => not to + V1।
The minister said that taxes will fall. => The minister said that taxes would fall. => said থাকলে will → would।
I would like to know when does the course start. => I would like to know when the course starts. => subject আগে, verb পরে।
The tutor suggested me to read more. => The tutor suggested that I should read more. => suggest that + subject + should।
According to me, zoos are necessary. => In my opinion, zoos are necessary. => নিজের মতে In my opinion।`,
cond: `If it will rain, the event will be cancelled. => If it rains, the event will be cancelled. => If এর পাশে will বসে না।
If I would be the minister, I would build more schools. => If I were the minister, I would build more schools. => If পাশে were / V2।
If the council had acted, it would saved money. => If the council had acted, it would have saved money. => would have + V3।
Unless we do not act now, sea levels will rise. => Unless we act now, sea levels will rise. => unless এ না আগে থেকেই আছে।
If public transport is free, more people would use it. => If public transport were free, more people would use it. => would আছে, কাল্পনিক, তাই were।
If you heat metal, it would expand. => If you heat metal, it expands. => সত্য ঘটনা, দুই পাশে V1।
You will get a discount if you will book online. => You will get a discount if you book online. => if পাশে V1।
If they had knew the risks, they would have stopped. => If they had known the risks, they would have stopped. => had এর পরে V3।`,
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
degree: `City life is more busier than village life. => City life is busier than village life. => more আর -er একসাথে নয়।
This is the most easiest solution. => This is the easiest solution. => most আর -est একসাথে নয়।
Most students prefer online classes than lectures. => Most students prefer online classes to lectures. => senior, junior, prefer এর পরে to।
Coal was the more important source of all. => Coal was the most important source of all. => সবার মধ্যে superlative।
Train travel is cheaper from air travel. => Train travel is cheaper than air travel. => তুলনায় than।
The figure for tea was as high than that for coffee. => The figure for tea was as high as that for coffee. => as...as জোড়া।
Dhaka is one of the most crowded city. => Dhaka is one of the most crowded cities. => one of the + বহুবচন noun।
The rate in 2010 was very higher than in 2000. => The rate in 2010 was much higher than in 2000. => comparative এর আগে much, very নয়।`,
nom: `There was a sharply increase in sales. => There was a sharp increase in sales. => noun এর আগে adjective।
The develop of the city took years. => The development of the city took years. => the ... of এর মাঝে noun।
Governments must make action now. => Governments must take action now. => take action।
Because of prices rose, demand fell. => Because of the rise in prices, demand fell. => because of এর পরে noun।
The increase of population is a problem. => The increase in population is a problem. => increase in।
The researchers made a research into sleep. => The researchers conducted research into sleep. = The researchers did research into sleep. => research গোনা যায় না, conduct research।
Poor is the main cause of crime. => Poverty is the main cause of crime. => subject এ noun: poverty।
The lack for clean water is serious. => The lack of clean water is serious. => lack of।`,
para: `Many people enjoy swimming and to cook. => Many people enjoy swimming and cooking. => and এর দুই পাশে V-ing।
The plan is cheap, simple and effectively. => The plan is cheap, simple and effective. => তিনটিই adjective।
The population of China is larger than Japan. => The population of China is larger than that of Japan. => জনসংখ্যার সাথে জনসংখ্যা: that of।
The course is not only useful but also it is free. => The course is not only useful but also free. => but also এর পরে শুধু adjective।
The samples were collected, tested and they stored them. => The samples were collected, tested and stored. => were + V3, V3, V3।
To live abroad is harder than staying at home. => Living abroad is harder than staying at home. => দুই পাশেই V-ing।
We can save energy by using less and turn off lights. => We can save energy by using less and turning off lights. => by + V-ing দুই জায়গায়।
The aims are to reduce costs and improving quality. => The aims are to reduce costs and to improve quality. = The aims are to reduce costs and improve quality. => to + V1 দুই জায়গায়।`,
};
for (const t of GRAMMAR) t.parts.push({ name: 'ভুল ধরে ঠিক করো', qs: MISTAKES[t.id].split('\n').map(l => { const [bad, good, why] = l.split(' => '), a = good.split(' = '); return { k: 'b', q: `ভুল ঠিক করো: ${bad}`, a, why, fix: bad }; }) });
GRAMMAR.forEach(t => t.parts.forEach((p, n) => p.qs.forEach((q, i) => q.id = `${t.id}${n + 1}.${i}`)));
const BY_ID = Object.fromEntries(GRAMMAR.flatMap(t => t.parts.flatMap(p => p.qs)).map(q => [q.id, q]));

// ---------- the 12 tenses ----------
// name, when to use it, form (+ - ?), example, Bangla, signal words
const TENSES = [
  ['Present Simple', 'অভ্যাস, নিয়ম, চিরসত্য', 'V1 (s/es)', 'do/does not + V1', 'Do/Does + subject + V1?', 'The museum opens at nine every day.', 'জাদুঘরটি প্রতিদিন নয়টায় খোলে।', 'every day, usually, often, always'],
  ['Present Continuous', 'ঠিক এখন চলছে, বা এখনকার সাময়িক কাজ', 'am/is/are + V-ing', 'am/is/are not + V-ing', 'Am/Is/Are + subject + V-ing?', 'The population is growing rapidly now.', 'জনসংখ্যা এখন দ্রুত বাড়ছে।', 'now, at the moment, Look!, currently'],
  ['Present Perfect', 'কাজ শেষ, ফল এখনো আছে, সময় বলা নেই', 'have/has + V3', 'have/has not + V3', 'Have/Has + subject + V3?', 'Scientists have just discovered a new species.', 'বিজ্ঞানীরা এইমাত্র একটি নতুন প্রজাতি আবিষ্কার করেছেন।', 'just, already, yet, ever, never, recently'],
  ['Present Perfect Continuous', 'আগে শুরু, এখনো চলছে, কতক্ষণ ধরে', 'have/has been + V-ing', 'have/has not been + V-ing', 'Have/Has + subject + been + V-ing?', 'Researchers have been studying the disease for two years.', 'গবেষকেরা দুই বছর ধরে রোগটি নিয়ে গবেষণা করছেন।', 'for, since, how long, all day'],
  ['Past Simple', 'অতীতে শেষ, কখন তা জানা', 'V2', 'did not + V1', 'Did + subject + V1?', 'Sales fell sharply in 2010.', '২০১০ সালে বিক্রি দ্রুত কমেছিল।', 'yesterday, ago, last week, in 2010'],
  ['Past Continuous', 'অতীতের একটা মুহূর্তে চলছিল', 'was/were + V-ing', 'was/were not + V-ing', 'Was/Were + subject + V-ing?', 'The team was collecting data when the storm began.', 'ঝড় যখন শুরু হয় দলটি তখন তথ্য সংগ্রহ করছিল।', 'while, when, at 8 p.m. yesterday'],
  ['Past Perfect', 'অতীতের দুই কাজের আগেরটা', 'had + V3', 'had not + V3', 'Had + subject + V3?', 'The train had left before the passengers arrived.', 'যাত্রীরা পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।', 'before, after, by the time, already'],
  ['Past Perfect Continuous', 'অতীতের এক ঘটনার আগে কতক্ষণ ধরে চলছিল', 'had been + V-ing', 'had not been + V-ing', 'Had + subject + been + V-ing?', 'Farmers had been using the well for years before it dried up.', 'কুয়াটি শুকিয়ে যাওয়ার আগে কৃষকেরা বহু বছর ধরে তা ব্যবহার করছিলেন।', 'for ... before, since ... when'],
  ['Future Simple', 'ভবিষ্যৎ, পূর্বাভাস, হঠাৎ সিদ্ধান্ত', 'will + V1', 'will not + V1', 'Will + subject + V1?', 'The population will grow.', 'জনসংখ্যা বাড়বে।', 'tomorrow, next year, soon, I think'],
  ['Future Continuous', 'ভবিষ্যতের একটা মুহূর্তে চলতে থাকবে', 'will be + V-ing', 'will not be + V-ing', 'Will + subject + be + V-ing?', 'This time next year, engineers will be testing the new system.', 'আগামী বছর এই সময়ে প্রকৌশলীরা নতুন সিস্টেমটি পরীক্ষা করতে থাকবেন।', 'this time tomorrow, at 9 tomorrow'],
  ['Future Perfect', 'ভবিষ্যতের একটা সময়ের আগেই শেষ হয়ে যাবে', 'will have + V3', 'will not have + V3', 'Will + subject + have + V3?', 'The city will have built ten new schools by 2030.', '২০৩০ সালের মধ্যে শহরটি দশটি নতুন স্কুল বানিয়ে ফেলবে।', 'by tomorrow, by 2030, by the time'],
  ['Future Perfect Continuous', 'ভবিষ্যতের এক সময়ে গিয়ে কতক্ষণ হবে (কম লাগে)', 'will have been + V-ing', 'will not have been + V-ing', 'Will + subject + have been + V-ing?', 'By June, the company will have been working here for ten years.', 'জুনে কোম্পানিটির এখানে কাজের দশ বছর হবে।', 'by ... for'],
];
const PAIRS = [
  ['Past Simple না Present Perfect?', 'Sales rose in 2010. / Sales have risen since 2010.', 'নির্দিষ্ট অতীত সময় (in 2010) থাকলে Past Simple। since, so far থাকলে বা সময় না বললে Present Perfect।'],
  ['Present Simple না Continuous?', 'Most people work in offices. / More people are working from home this year.', 'স্থায়ী বা নিয়মিত হলে Simple, সাময়িক বা এখন চললে Continuous।'],
  ['Past Simple না Past Perfect?', 'When the police arrived, the thief left. / When the police arrived, the thief had left.', 'প্রথমটা: পুলিশ আসার পর চোর গেল। দ্বিতীয়টা: পুলিশ আসার আগেই চলে গেছে।'],
  ['Present Perfect না Perfect Continuous?', 'Engineers have built the bridge. / Engineers have been building the bridge.', 'প্রথমটা: বানানো শেষ। দ্বিতীয়টা: বানাচ্ছে, শেষ হয়নি।'],
  ['will না going to?', 'I will answer that first. / I am going to study abroad next year.', 'এখনই সিদ্ধান্ত হলে will, আগে থেকে ঠিক করা হলে going to।'],
];

// ---------- drills ----------
// V1, he-form, -ing, V2, V3, object, Bangla object, then Bangla stems: I-form, he-form, continuous, perfect, future, "-te", "-e", verbal noun
const DV = [
  ['write', 'writes', 'writing', 'wrote', 'written', 'a report', 'একটি প্রতিবেদন', 'লিখি', 'লেখে', 'লিখছ', 'লিখেছ', 'লিখব', 'লিখতে', 'লিখে', 'লেখা'],
  ['read', 'reads', 'reading', 'read', 'read', 'an article', 'একটি নিবন্ধ', 'পড়ি', 'পড়ে', 'পড়ছ', 'পড়েছ', 'পড়ব', 'পড়তে', 'পড়ে', 'পড়া'],
  ['draw', 'draws', 'drawing', 'drew', 'drawn', 'a diagram', 'একটি চিত্র', 'আঁকি', 'আঁকে', 'আঁকছ', 'এঁকেছ', 'আঁকব', 'আঁকতে', 'এঁকে', 'আঁকা'],
  ['make', 'makes', 'making', 'made', 'made', 'a presentation', 'একটি প্রেজেন্টেশন', 'বানাই', 'বানায়', 'বানাচ্ছ', 'বানিয়েছ', 'বানাব', 'বানাতে', 'বানিয়ে', 'বানানো'],
  ['clean', 'cleans', 'cleaning', 'cleaned', 'cleaned', 'the laboratory', 'গবেষণাগারটি', 'পরিষ্কার করি', 'পরিষ্কার করে', 'পরিষ্কার করছ', 'পরিষ্কার করেছ', 'পরিষ্কার করব', 'পরিষ্কার করতে', 'পরিষ্কার করে', 'পরিষ্কার করা'],
  ['repair', 'repairs', 'repairing', 'repaired', 'repaired', 'the bridge', 'সেতুটি', 'মেরামত করি', 'মেরামত করে', 'মেরামত করছ', 'মেরামত করেছ', 'মেরামত করব', 'মেরামত করতে', 'মেরামত করে', 'মেরামত করা'],
  ['prepare', 'prepares', 'preparing', 'prepared', 'prepared', 'a questionnaire', 'একটি প্রশ্নমালা', 'তৈরি করি', 'তৈরি করে', 'তৈরি করছ', 'তৈরি করেছ', 'তৈরি করব', 'তৈরি করতে', 'তৈরি করে', 'তৈরি করা'],
  ['check', 'checks', 'checking', 'checked', 'checked', 'the data', 'তথ্যগুলো', 'যাচাই করি', 'যাচাই করে', 'যাচাই করছ', 'যাচাই করেছ', 'যাচাই করব', 'যাচাই করতে', 'যাচাই করে', 'যাচাই করা'],
];
// subject, Bangla, first person in Bangla, he-form in English
const DS = [['I', 'আমি', 1, 0], ['We', 'আমরা', 1, 0], ['They', 'তারা', 0, 0], ['The student', 'ছাত্রটি', 0, 1], ['The team', 'দলটি', 0, 1]];
const be = s => s[0] === 'I' ? 'am' : s[3] ? 'is' : 'are', was = s => s[3] || s[0] === 'I' ? 'was' : 'were', have = s => s[3] ? 'has' : 'have';
// [auxiliaries, main verb]
const AUX = [(s, v) => [[], s[3] ? v[1] : v[0]], (s, v) => [[be(s)], v[2]], (s, v) => [[have(s)], v[4]], (s, v) => [[have(s), 'been'], v[2]], (s, v) => [[], v[3]], (s, v) => [[was(s)], v[2]],
  (s, v) => [['had'], v[4]], (s, v) => [['had', 'been'], v[2]], (s, v) => [['will'], v[0]], (s, v) => [['will', 'be'], v[2]], (s, v) => [['will', 'have'], v[4]], (s, v) => [['will', 'have', 'been'], v[2]]];
const TIME = [['every week', 'প্রতি সপ্তাহে'], ['now', 'এখন'], ['', 'এইমাত্র'], ['for two hours', 'দুই ঘণ্টা ধরে'], ['yesterday', 'গতকাল'], ['when the lecture began', 'লেকচার যখন শুরু হলো তখন'], ['before the lecture began', 'লেকচার শুরু হওয়ার আগেই'],
  ['for two hours before the lecture began', 'লেকচার শুরু হওয়ার আগে দুই ঘণ্টা ধরে'], ['tomorrow', 'আগামীকাল'], ['at this time tomorrow', 'আগামীকাল এই সময়ে'], ['by tomorrow', 'আগামীকালের মধ্যে'], ["for two hours by ten o'clock", 'দশটা বাজলে দুই ঘণ্টা ধরে']];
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
    : { k: 'b', q: `প্রশ্ন বানাও: ${plus}`, a: [[cap(helper), s[0] === 'I' ? 'I' : s[0].toLowerCase(), ...rest, v[5]].join(' ') + '?'], why: `প্রশ্ন: ${TENSES[t][4]}` };
}
const DRILL_N = 30;
function tenseDrill() { const kinds = ['pick', 'gap', 'neg', 'bn', 'ask', 'name']; return shuffle(Array.from({ length: DRILL_N }, (_, i) => tenseQ(i % 12, kinds[(i + (i / 12 | 0)) % 6]))); }

// passive forms: name, helper before V3 for one thing, helper in the active, Bangla ending
const PV = [[0, ['is'], 'হয়'], [1, ['is', 'being'], 'হচ্ছে'], [2, ['has', 'been'], 'হয়েছে'], [4, ['was'], 'হয়েছিল'], [5, ['was', 'being'], 'হচ্ছিল'], [8, ['will', 'be'], 'হবে'], [6, ['had', 'been'], ''], ['should', ['should', 'be'], 'উচিত'], ['can', ['can', 'be'], 'যায়'], ['must', ['must', 'be'], '']];
const VS = [['The students', '', 0, 0], ['The workers', '', 0, 0], ['The manager', '', 0, 1], ['The council', '', 0, 1], ['The company', '', 0, 1]];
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
