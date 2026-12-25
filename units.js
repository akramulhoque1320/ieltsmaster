// Every grammar topic cut into small lessons. Each lesson: rules, free practice, then a test that opens the next one.
// How the Bangla verb ends for each of the 12 tenses: ending, examples, hint
const BN_END = [
  ['ই, এ, ও, এন', 'করি, করে, করো, করেন', 'কাজটা রোজ হয় বা সবসময় সত্য।'],
  ['ছি, ছে, ছো, ছেন', 'করছি, করছে, করছো, করছেন', 'সাথে "এখন" বসানো যায়।'],
  ['করেছি, করেছে, করেছেন', 'লিখেছি, লিখেছে, লিখেছেন', '"এ" + "ছি/ছে"। সাথে "এইমাত্র, ইতিমধ্যে" বসানো যায়, কিন্তু কবে তা বলা নেই।'],
  ['ধরে / থেকে ... ছি, ছে', 'দুই ঘণ্টা ধরে করছি', 'শেষে "ছি/ছে", আর আগে সময়ের সাথে "ধরে" বা "থেকে"।'],
  ['লাম, ল, লে, লেন', 'করলাম, করল, করলেন; গতকাল করেছিলাম', '"গতকাল, গত বছর, আগে" এর মতো সময় থাকলে "করেছিলাম" ও Past Simple।'],
  ['ছিলাম, ছিল, ছিলে, ছিলেন', 'করছিলাম, করছিল', '"ছি" এর পরে "লাম", মাঝে এ-কার নেই: করছিলাম।'],
  ['এছিলাম, এছিল (আরেক ঘটনার আগে)', 'সে আসার আগে করেছিলাম', 'মাঝে এ-কার আছে, আর অতীতের আরেকটা ঘটনার আগে শেষ।'],
  ['ধরে ... ছিলাম, ছিল', 'সে আসার আগে দুই ঘণ্টা ধরে করছিলাম', '"ধরে" + "ছিলাম", আর অতীতের আরেকটা ঘটনা।'],
  ['ব, বে, বেন', 'করব, করবে, করবেন', 'সাথে "আগামীকাল, পরে" বসানো যায়।'],
  ['তে থাকব, তে থাকবে', 'করতে থাকব, করতে থাকবে', '"থাকব/থাকবে" মানে ভবিষ্যতে তখনো চলবে।'],
  ['এ ফেলব, এ ফেলবে', 'আগামীকালের মধ্যে করে ফেলব', '"মধ্যে" + "ফেলব" মানে তার আগেই শেষ।'],
  ['ধরে ... তে থাকব', 'দশটা বাজলে দুই ঘণ্টা ধরে করতে থাকব', '"ধরে" + "থাকব", ভবিষ্যতের একটা সময়ে গিয়ে কতক্ষণ হলো।'],
];
// IELTS style questions, 6 for each tense. Same line format as grammar.js
const TENSE_IELTS = `
## 1
m | Writing Task 1: The bar chart _____ the number of tourists in four cities. | shows | is showing ; showed yesterday ; has been showing | চার্টের পরিচয় দিতে সবসময় Present Simple।
a | The library [closes at six] on Fridays. | শুক্রবার লাইব্রেরি ছয়টায় বন্ধ হয়। | Listening: নিয়মিত সময়সূচি, library একবচন, তাই closes।
g | Reading: Bees ___ (carry) pollen from one flower to another. | carry | প্রাকৃতিক সত্য, bees বহুবচন।
t | Text: "The museum opens daily, but guided tours take place only at weekends." Statement: Guided tours are available on Tuesdays. | FALSE | take place only at weekends। Present Simple এখানে নিয়মিত সূচি বোঝায়।
b | Speaking এর উত্তর English করো: আমি সাধারণত বাসে কলেজে যাই। | I usually go to college by bus | usually বসে মূল verb এর আগে।
m | Writing Task 2: কোনটি ঠিক? | Technology plays an important role in education. | Technology play an important role in education. ; Technology is play an important role in education. ; Technology playing an important role in education. | সাধারণ সত্য, technology একবচন।
## 2
m | Writing Task 2: More and more people _____ from home these days. | are working | worked ; have work ; is working | these days ও more and more = এখনকার চলমান পরিবর্তন।
a | We [are currently offering] a discount on family tickets. | আমরা এখন পারিবারিক টিকিটে ছাড় দিচ্ছি। | Listening: currently = এখন চলছে।
g | Reading: Sea levels ___ (rise) at the moment. | are rising | at the moment, levels বহুবচন।
t | Text: "The city is building a second metro line." Statement: The second metro line is already finished. | FALSE | is building মানে কাজ চলছে, শেষ হয়নি।
b | Speaking এর উত্তর English করো: আমি এখন ব্যবসা নিয়ে পড়ছি। | I am studying business now = now I am studying business | এখন চলছে: am + V-ing।
m | Speaking: "What are you doing at the moment?" কোন উত্তরটি ঠিক? | I'm preparing for the IELTS test. | I prepare for the IELTS test yesterday. ; I'm prepare for the IELTS test. ; I preparing for the IELTS test. | am + V-ing দুটোই লাগে।
## 3
m | Writing Task 2: The internet _____ the way people communicate. | has changed | is change ; have changed ; has change | ফল এখনো আছে, internet একবচন।
a | Applicants must [have completed] the online form. | আবেদনকারীদের অনলাইন ফরম পূরণ করা থাকতে হবে। | Listening: must have + V3 = আগেই শেষ করা থাকতে হবে।
g | Reading: Researchers ___ (recently, find) a cheaper method. | have recently found | recently বসে have আর V3 এর মাঝে।
t | Text: "Engineers have tested the bridge, but it has not opened yet." Statement: People can use the bridge now. | FALSE | has not opened yet = এখনো খোলেনি।
b | Speaking এর উত্তর English করো: আমি কখনো বিদেশে যাইনি। | I have never been abroad | অভিজ্ঞতা: have never + V3।
m | Writing Task 1: _____ since 2010. | The number of users has doubled | The number of users doubled ; The number of users doubles ; The number of users is doubling | since থাকলে Present Perfect।
## 4
m | Reading: Scientists _____ the glacier for thirty years. | have been studying | are studying ; studied since ; study | for thirty years, এখনো চলছে।
a | She [has been teaching] here since March. | সে মার্চ থেকে এখানে পড়াচ্ছে। | Listening: since March, এখনো পড়ায়।
g | Writing Task 2: Pollution ___ (increase) for decades. | has been increasing = has increased | for decades = কয়েক দশক ধরে।
t | Text: "The team has been working on the vaccine since 2020." Statement: The team stopped its work in 2020. | FALSE | since 2020 = ২০২০ থেকে এখনো।
b | Speaking এর উত্তর English করো: আমি তিন বছর ধরে ইংরেজি শিখছি। | I have been learning English for three years = for three years I have been learning English | ধরে + ছি = have been + V-ing।
m | Speaking: "How long have you been living here?" কোন উত্তরটি ঠিক? | I've been living here for ten years. | I'm living here since ten years. ; I live here for ten years ago. ; I was living here since ten years. | পরিমাণে for, আর have been + V-ing।
## 5
m | Writing Task 1: In 2005, sales _____ to 500 units. | fell | fall ; have fallen ; are falling | নির্দিষ্ট অতীত সাল, fall এর V2 fell।
a | The company [moved to London] in 1998. | কোম্পানিটি ১৯৯৮ সালে লন্ডনে চলে যায়। | Listening: সাল আছে, তাই V2।
g | Reading: The ancient Egyptians ___ (build) the pyramids. | built | ইতিহাসের ঘটনা, V2।
t | Text: "The factory employed 300 people in 1950 and closed ten years later." Statement: The factory closed in 1960. | TRUE | 1950 এর ten years later = 1960।
b | Speaking এর উত্তর English করো: আমি গত বছর কক্সবাজার গিয়েছিলাম। | I went to Cox's Bazar last year = last year I went to Cox's Bazar | last year আছে, তাই go এর V2 went।
m | Writing Task 1: কোনটি ঠিক? | The figure rose sharply between 1990 and 2000. | The figure has risen sharply between 1990 and 2000. ; The figure rises sharply between 1990 and 2000. ; The figure was rose sharply between 1990 and 2000. | সময়টা শেষ, তাই Past Simple।
## 6
m | Reading: Fleming noticed the mould while he _____ his laboratory. | was tidying | tidied up since ; is tidying ; has tidied | while + চলমান অতীত।
a | They [were waiting] outside when the doors opened. | দরজা খোলার সময় তারা বাইরে অপেক্ষা করছিল। | Listening: were + V-ing।
g | Speaking: I ___ (live) in a village when I started school. | was living = lived | স্কুল শুরুর সময় চলছিল।
t | Text: "The guests were having dinner when the alarm rang." Statement: Dinner had finished before the alarm. | FALSE | were having = তখনো চলছিল।
b | Speaking এর উত্তর English করো: আমি যখন হাঁটছিলাম, বৃষ্টি শুরু হলো। | It started to rain while I was walking = while I was walking it started to rain | চলমান কাজে was + V-ing, হঠাৎ কাজে V2।
m | Speaking Part 2: What _____ when you met this person? | were you doing | did you doing ; are you doing ; you were do | প্রশ্ন: were + you + V-ing।
## 7
m | Reading: By 1900, the railway _____ most of the country. | had reached | has reached ; reaches ; is reaching | By + অতীত সাল = তার আগেই, had + V3।
a | The tickets [had already sold] out before noon. | দুপুরের আগেই টিকিট শেষ হয়ে গিয়েছিল। | Listening: had already + V3।
g | Writing Task 1: By 2010, the figure ___ (double). | had doubled | By 2010 = ২০১০ এর আগেই।
t | Text: "When the doctor arrived, the patient had recovered." Statement: The patient recovered after the doctor came. | FALSE | had recovered আগের ঘটনা।
b | English করো: সভা শুরু হওয়ার আগে সে চলে গিয়েছিল। | He had left before the meeting started = before the meeting started he had left | আগের কাজ had + V3।
m | Speaking Part 2: I was nervous because I _____ before. | had never flown | have never fly ; never flying ; was never flew | অতীতের আগের অভিজ্ঞতা: had never + V3।
## 8
m | Reading: The volcano _____ smoke for weeks before it erupted. | had been producing | has been producing ; is producing ; produces | for weeks + অতীতের ঘটনার আগে।
a | We [had been driving] for hours when we saw the sign. | সাইনটা দেখার আগে আমরা কয়েক ঘণ্টা গাড়ি চালাচ্ছিলাম। | Listening: had been + V-ing।
g | He was tired because he ___ (work) all night. | had been working = had worked | ক্লান্তির আগে সারা রাত চলেছে।
t | Text: "Workers had been digging for a month when they found the coins." Statement: The coins were found on the first day. | FALSE | এক মাস ধরে খোঁড়ার পরে পাওয়া।
b | English করো: বাস আসার আগে আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম। | We had been waiting for an hour before the bus came = before the bus came we had been waiting for an hour | ধরে + ছিলাম = had been + V-ing।
m | কোনটি ঠিক? | She had been teaching for ten years before she retired. | She has been teaching for ten years before she retired. ; She had been teach for ten years before she retired. ; She is teaching for ten years before she retired. | retired অতীত, তার আগে দশ বছর ধরে।
## 9
m | Writing Task 1: The population _____ 10 million by 2040, according to the forecast. | will reach | reached ; has reached ; is reach | ভবিষ্যতের পূর্বাভাস।
a | The coach [will leave from] the main entrance. | বাসটি প্রধান প্রবেশপথ থেকে ছাড়বে। | Listening: will + V1।
g | Writing Task 2: If nothing is done, traffic ___ (get) worse. | will get | If + V1, will + V1।
t | Text: "The new airport will open next spring." Statement: The new airport is already open. | FALSE | will open = এখনো খোলেনি।
b | Speaking এর উত্তর English করো: আমি আগামী বছর পরীক্ষা দেব। | I will take the exam next year = next year I will take the exam | পরীক্ষা দেওয়া = take an exam।
m | Speaking Part 3: "Will cities change in the future?" কোন উত্তরটি ঠিক? | I think they will become more crowded. | I think they will became more crowded. ; I think they will becoming more crowded. ; I think they become more crowded yesterday. | will এর পরে V1।
## 10
m | Listening: This time next week, the students _____ the museum. | will be visiting | will visiting ; are visit ; visited | this time next week = তখন চলতে থাকবে।
a | Our guide [will be waiting] for you at the station. | আমাদের গাইড স্টেশনে আপনাদের জন্য অপেক্ষা করতে থাকবেন। | Listening: will be + V-ing।
g | At ten tomorrow, I ___ (take) the speaking test. | will be taking | ভবিষ্যতের নির্দিষ্ট মুহূর্তে চলবে।
t | Text: "At noon on Friday, workers will be repairing the pool." Statement: The pool repair will be in progress at noon on Friday. | TRUE | will be repairing = in progress।
b | English করো: কাল এই সময়ে আমি পরীক্ষা দিতে থাকব। | This time tomorrow I will be taking the exam = I will be taking the exam this time tomorrow | তে থাকব = will be + V-ing।
m | Reading: In 2050, most people _____ in cities. | will be living | will living ; are live ; lived | ভবিষ্যতের সেই সময়ে চলমান অবস্থা।
## 11
m | Writing Task 1: By 2030, the figure _____ to 80%. | will have risen | will has risen ; has rose ; will have rose | By + ভবিষ্যৎ সাল: will have + V3। rise এর V3 risen।
a | They [will have finished] the building by June. | জুনের মধ্যে তারা ভবনটি শেষ করে ফেলবে। | Listening: by June = তার আগেই শেষ।
g | Reading: By 2100, many glaciers ___ (disappear). | will have disappeared | by 2100 এর মধ্যে শেষ।
t | Text: "By Friday, the staff will have sent all the letters." Statement: Some letters will still be waiting on Saturday. | FALSE | শুক্রবারের মধ্যে সব পাঠানো শেষ।
b | English করো: আমি শুক্রবারের মধ্যে রিপোর্টটি শেষ করে ফেলব। | I will have finished the report by Friday = by Friday I will have finished the report | মধ্যে + ফেলব = will have + V3।
m | Speaking: কোনটি ঠিক? | By next year, I will have graduated. | By next year, I will have graduate. ; By next year, I have will graduated. ; By next year, I will graduated. | will have এর পরে V3।
## 12
m | By next May, she _____ here for twenty years. | will have been working | will be work ; has been working ; will has been working | by next May + for twenty years।
a | By noon, we [will have been walking] for five hours. | দুপুরে আমাদের পাঁচ ঘণ্টা হাঁটা হবে। | Listening: will have been + V-ing।
g | By 2030, the company ___ (make) cars for a century. | will have been making = will have made | by + for: কতদিন হবে।
t | Text: "By December, the team will have been studying the birds for ten years." Statement: The study began about ten years before that December. | TRUE | for ten years = দশ বছর আগে শুরু।
b | English করো: জুন মাসে আমি দুই বছর ধরে ইংরেজি শিখতে থাকব। | By June I will have been learning English for two years = I will have been learning English for two years by June | ধরে + থাকব = will have been + V-ing।
m | কোনটি ঠিক? | By ten o'clock, they will have been playing for three hours. | By ten o'clock, they will been playing for three hours. ; By ten o'clock, they will have playing for three hours. ; By ten o'clock, they will have been play for three hours. | চারটা অংশ: will + have + been + V-ing।
`;
// lessons of the other topics: name, numbers of its rules, extra hint. `tag` says which lesson each of the 45 questions belongs to
const UNITS = {
  base: { tag: 'AAABABAAAAABAABCDCEDECECCEEDEDFFFFFFFFFFFFFFF', u: [['am, is, are', [1, 5]], ['have, has (আছে)', [2]], ['প্রতিদিনের কাজ: V1 না V1 + s', [0]], ['না বলা: do not, does not', [3]], ['প্রশ্ন করা', [4]], ['Noun, Verb, Adjective, Adverb', [6]]] },
  art: { tag: 'AABAAABBBABBABBCCCCCCCCCCCCCCCDEEEDDEEDDDDEED', u: [['a না an', [0]], ['the, আর কখন কিছুই নয়', [1, 2]], ['Pronoun', [3]], ['একবচন ও বহুবচন', [4]], ['many, much, few, little', [5, 6]]] },
  voice: { tag: 'ABDBCEAEBDBACEEFFFFFFFFFFFFFFFAAAAECFEBFFAEEB', u: [['Present Simple Passive', [0, 1, 7], 'বাংলায় শেষে "করা হয়": is/are + V3'], ['Past Simple Passive', [4], 'বাংলায় শেষে "করা হয়েছিল": was/were + V3'], ['Continuous Passive', [2], 'বাংলায় শেষে "করা হচ্ছে / হচ্ছিল": being + V3'], ['Perfect Passive', [3], 'বাংলায় শেষে "করা হয়েছে": have/has been + V3'], ['Modal Passive (will, can, should, must)', [5], 'বাংলায় "করা হবে, করা উচিত, করতে হবে": be + V3'], ['Passive থেকে Active', [6]]] },
  prep: { tag: 'AAAABAABBBBBAAGGGFFGGGEEFFEGFGDDDDDEGEGEEAAEE', skip: 'C', u: [['সময়: at, on, in, since, for', [0, 2]], ['জায়গা: at, on, in', [1]], null, ['Task 1 এর সংখ্যা: by, to, at, of', [3]], ['Noun + preposition', [4]], ['Adjective + preposition', [5]], ['Verb + preposition', [6, 7]]] },
  sva: { tag: 'ACECFFFFFFACCFABDDCBEEDDDFEEBCAADDAFEBBACDFEB', u: [['মূল নিয়ম', [0]], ['আসল subject খোঁজা', [1]], ['each, every, one of', [2]], ['the number of, a number of, পরিমাণ', [3, 7]], ['and, either...or, neither...nor', [4]], ['information, news, people, police', [5, 6]]] },
  narr: { tag: 'AAAAAAAABBBAAABCCDDCCDCCDCDCCAEEEEAADEEEEDDAE', u: [['Statement', [0, 1, 2]], ['সময়ের শব্দ বদলানো', [3]], ['প্রশ্ন', [4, 5]], ['আদেশ, অনুরোধ, পরামর্শ', [6]], ['IELTS এ অন্যের মত লেখা', [7]]] },
  cond: { tag: 'ABBBBEAEABEBABBCCDCDCDCCCDDDCDCBCEBEDBCCBECEC', u: [['Zero Conditional', [0]], ['First Conditional', [1, 7]], ['Second Conditional', [2, 4]], ['Third Conditional', [3]], ['unless, as long as, provided that', [5, 6]]] },
  sent: { tag: 'AAACBBBDDCBDCDBECBBCEEEEDBEDEECDCBDBCACDCBCDC', u: [['Simple, Compound, Complex চেনা', [0, 1, 2]], ['Compound: and, but, so, or', [1]], ['although, because, despite', [3, 6]], ['who, which, that, where', [7]], ['এক ধরন থেকে আরেক ধরনে', [4, 5]]] },
  degree: { tag: 'ABAAAADBCDCBABDEEEEEEEEEEEEEEECBBAAAABBEADAAB', u: [['Comparative (দুইয়ের তুলনা)', [1, 3, 6]], ['Superlative (সবার মধ্যে)', [2, 3]], ['as ... as', [0]], ['good, bad, much, little', [4]], ['রূপান্তর, আর The more ... the more', [5, 7]]] },
};
// more IELTS style questions, by topic and lesson
const EXTRA = `
# base
## A
t | Text: "The hotel is near the airport, and the rooms are quiet." Statement: The hotel is far from the airport. | FALSE | near আর far উল্টো।
a | The classes [are free] for new students. | নতুন ছাত্রদের জন্য ক্লাস বিনামূল্যে। | Listening: classes বহুবচন, are।
## B
m | Listening: The flat _____ two bedrooms. | has | have ; is ; are | flat একবচন, তাই has।
g | Speaking: I ___ a big family. (আছে) | have | I এর সাথে have।
t | Text: "The college has a gym but no swimming pool." Statement: Students can swim at the college. | FALSE | no swimming pool।
b | Speaking এর উত্তর English করো: আমার শহরে একটি নদী আছে। | My town has a river | town একবচন, has।
a | All rooms [have a private] bathroom. | সব ঘরে আলাদা বাথরুম আছে। | Listening: rooms বহুবচন, have।
## C
m | Reading: Whales _____ long distances every year. | travel | travels ; is travel ; travelling | whales বহুবচন, s বসে না।
g | Listening: The tour ___ (start) at the main gate. | starts | tour একবচন।
t | Text: "Most shops close early on Sundays." Statement: Sunday opening hours are shorter in most shops. | TRUE | close early = shorter hours।
b | Speaking এর উত্তর English করো: আমার বাবা একটি দোকান চালান। | My father runs a shop | চালান (দোকান) = run, father = he।
## D
m | Listening: The ticket _____ include lunch. | does not | do not ; is not ; not | ticket একবচন: does not + V1।
g | Writing Task 2: Many people ___ (not have) enough free time. | do not have = don't have | people বহুবচন।
t | Text: "The course does not require any experience." Statement: Beginners can join the course. | TRUE | অভিজ্ঞতা লাগে না, তাই নতুনরাও পারে।
b | Speaking এর উত্তর English করো: আমি বেশি টেলিভিশন দেখি না। | I do not watch much television | I + do not + V1।
## E
m | Speaking: পরীক্ষক জানতে চান তুমি কী কাজ করো। প্রশ্নটি কোনটি? | What do you do? | What you do? ; What are you do? ; What does you do? | What + do + you + V1।
a | [How much does] the ticket cost? | টিকিটের দাম কত? | Listening: ticket একবচন, does।
b | English করো: জাদুঘরটি কখন খোলে? | When does the museum open | When + does + subject + V1।
## F
g | Reading: The ___ of the city took ten years. (develop) | development | The এর পরে noun লাগে।
a | You need a [comfortable] pair of shoes. | তোমার আরামদায়ক জুতা লাগবে। | Listening: noun এর আগে adjective।
# art
## A
a | You will need [an identity card] to enter. | ঢুকতে পরিচয়পত্র লাগবে। | Listening: identity স্বর ধ্বনি, an।
m | Writing Task 1: There was _____ increase in sales. | an | a ; the most ; many | increase স্বর ধ্বনি।
g | Reading: It is ___ useful tool. (a / an) | a | useful এর শুরু "ইউ" ধ্বনি।
## B
m | Writing Task 1: _____ percentage of men was higher. | The | A ; An ; Many | নির্দিষ্ট percentage, তাই The।
m | Writing Task 2: _____ is important for every child. | Education | The education ; An education ; Educations | সাধারণভাবে বললে article লাগে না।
g | Listening: Turn left at ___ end of the road. | the | রাস্তার শেষ একটাই।
## C
t | Text: "Rina gave her brother his passport." Statement: The passport belonged to Rina. | FALSE | his = ভাইয়ের।
a | Visitors can leave [their coats] at reception. | দর্শনার্থীরা কোট রিসেপশনে রাখতে পারেন। | Listening: visitors → their।
## D
a | Please bring two [photographs] with you. | দুটি ছবি সাথে আনবেন। | Listening: two এর পরে s। s বাদ দিলে ভুল।
g | Reading: Several ___ (country) signed the agreement. | countries | several এর পরে বহুবচন, y → ies।
m | Writing Task 1: The chart compares three _____. | cities | city ; citys ; city's | three এর পরে বহুবচন।
## E
m | Writing Task 2: _____ traffic would mean cleaner air. | Less | Fewer ; Few ; Many | traffic গোনা যায় না।
g | Writing Task 1: ___ people used trains in 2010 than in 2000. (কম) | Fewer | people গোনা যায়।
t | Text: "Few visitors know about the garden." Statement: The garden is well known to visitors. | FALSE | few = প্রায় কেউ না।
# voice
## A
m | Writing Task 1 (process): The mixture _____ to 100 degrees. | is heated | heats by ; is heating ; heated is | process এ Present passive।
a | Breakfast [is served] from seven to nine. | সকালের নাস্তা সাতটা থেকে নয়টা পর্যন্ত দেওয়া হয়। | Listening: is + V3।
## B
g | Reading: The telephone ___ (invent) in the nineteenth century. | was invented | অতীত, is নয় was।
a | The hall [was damaged] by a fire. | হলটি আগুনে ক্ষতিগ্রস্ত হয়েছিল। | Listening: was + V3।
t | Text: "The painting was stolen in 1990 and returned in 1995." Statement: The painting was missing for about five years. | TRUE | ১৯৯০ থেকে ১৯৯৫।
## C
m | Listening: The lift _____ at the moment, so please use the stairs. | is being repaired | is repairing ; has repaired ; is been repaired | এখন মেরামত হচ্ছে: is being + V3।
g | Reading: New homes ___ (build) near the river now. | are being built | now, homes বহুবচন।
t | Text: "The old station is being turned into a museum." Statement: The museum is already complete. | FALSE | is being = কাজ চলছে।
b | Passive এ English করো: রাস্তাটি প্রশস্ত করা হচ্ছে। | The road is being widened | করা হচ্ছে = is being + V3।
## D
m | Reading: Three new species _____ this year. | have been discovered | have discovered ; has been discovered ; are been discovered | species এখানে বহুবচন।
g | Listening: The meeting ___ (cancel), so you can go home. | has been cancelled = has been canceled | ফল এখন আছে: has been + V3।
t | Text: "The tickets have all been sold." Statement: Visitors can still buy a ticket. | FALSE | সব বিক্রি হয়ে গেছে।
b | Passive এ English করো: সমস্যাটি সমাধান করা হয়েছে। | The problem has been solved | করা হয়েছে = has been + V3।
## E
a | Mobile phones [must be switched] off. | মোবাইল ফোন বন্ধ রাখতে হবে। | Listening: must be + V3।
m | Writing Task 2: More money _____ on schools. | should be spent | should spend ; should be spend ; should spent | should be + V3।
## F
m | Reading: "The theory was supported by many scientists." একই অর্থ কোনটি? | Many scientists supported the theory. | Many scientists were supported by the theory. ; The theory supported many scientists. ; Many scientists support the theory. | was supported → supported।
# prep
## A
a | The course starts [on the third] of May. | কোর্সটি তেসরা মে শুরু হয়। | Listening: তারিখের আগে on।
g | Writing Task 1: The figure peaked ___ 2008. | in | সালের আগে in।
## B
a | The ticket office is [next to the] lift. | টিকিট অফিস লিফটের পাশে। | Listening map: next to = পাশে।
m | Listening map: The café is _____ the corner of the building. | on | in to ; since ; for | রাস্তা বা ভবনের কোণে on/at the corner।
g | Reading: Many species live ___ the Amazon forest. | in | ভেতরে = in।
## D
g | Writing Task 1: The rate fell ___ 5%, from 20% to 15%. | by | কতটুকু কমেছে।
m | Writing Task 1: Sales stood _____ 300 units in 2001. | at | by ; to ; on | স্থির সংখ্যা: stood at।
b | Writing Task 1 এর জন্য English করো: দাম ১০% বেড়েছিল। | The price rose by 10% | কতটুকু = by।
g | Writing Task 1: There was a rise ___ 200 to 350 students. | from | from ... to।
## E
g | Writing Task 2: One advantage ___ online study is low cost. | of | advantage of।
m | Writing Task 2: There is a close link _____ diet and health. | between | of ; from ; for | link between A and B।
## F
m | Reading: The desert is famous _____ its red sand. | for | of ; by ; with | famous for।
g | Writing Task 2: Many teenagers are addicted ___ their phones. | to | addicted to।
t | Text: "The staff are used to working at night." Statement: Night work is normal for the staff. | TRUE | used to + V-ing = অভ্যস্ত।
b | English করো: পার্কটি পর্যটকে পূর্ণ। | The park is full of tourists | full of।
## G
a | You can [pay for] the trip online. | ভ্রমণের টাকা অনলাইনে দেওয়া যায়। | Listening: pay for + জিনিস।
g | Writing Task 2: Governments should focus ___ public health. | on | focus on।
# sva
## A
g | Writing Task 1: The figures ___ (show) a clear trend. | show | figures বহুবচন।
a | The buses [run every] twenty minutes. | প্রতি বিশ মিনিটে বাস চলে। | Listening: buses বহুবচন, run।
## B
m | Writing Task 1: The percentage of students who own cars _____ low. | is | are ; were being ; have | আসল subject percentage।
g | Reading: The effects of noise on sleep ___ (be) well known today. | are | আসল subject effects।
t | Text: "The owner of the shops is a doctor." Statement: The shops have one owner. | TRUE | owner is = একজন।
## C
a | Each group [has its own] guide. | প্রতিটি দলের নিজস্ব গাইড আছে। | Listening: each + has।
m | Writing Task 2: One of the best solutions _____ to plant trees. | is | are ; were ; have | one = একবচন।
## D
g | Writing Task 1: The number of visitors ___ (be) highest in July last year. | was | the number of = একবচন, অতীত।
m | Writing Task 2: A large number of people _____ alone. | live | lives ; is living ; has lived | a number of = বহুবচন।
## E
g | Reading: Both heat and light ___ (be) necessary for plants. | are | both ... and = বহুবচন।
m | Listening: Either the bus or the trains _____ late today. | are | is ; was ; has | or এর কাছের subject trains।
## F
m | Writing Task 2: The advice given by experts _____ often ignored. | is | are ; were ; have | advice একবচন।
a | The luggage [is still] on the plane. | মালপত্র এখনো বিমানে। | Listening: luggage একবচন।
# narr
## A
a | He said that the course [was very useful]. | সে বলল কোর্সটি খুব কাজের ছিল। | Listening: is → was।
## B
g | She said, "The exam is today." → She said that the exam was ___. | that day | today → that day।
m | Direct "last week" indirect এ কী হয়? | the previous week | that week ; the next week ; this week | last → the previous।
g | "I will stay here," he said. → He said that he would stay ___. | there | here → there।
m | "We met two days ago," they said. → কোনটি ঠিক? | They said that they had met two days before. | They said that they met two days ago before. ; They said that they had met two days after. ; They said that we had met two days before. | ago → before, we → they।
b | Indirect করো: She said, "I am leaving tomorrow." | She said that she was leaving the next day | tomorrow → the next day।
## C
m | Speaking: প্রশ্ন বুঝতে না পারলে কোনটি ভদ্র ও ঠিক? | Could you tell me what that word means? | Could you tell me what does that word mean? ; Could you tell me what means that word? ; Could you tell me that word what means? | পরোক্ষ প্রশ্নে subject আগে, does থাকে না।
a | The student asked [whether the library] was open. | ছাত্রটি জিজ্ঞেস করল লাইব্রেরি খোলা কি না। | Listening: whether = কি না।
## D
a | The guide told us [not to touch] the statues. | গাইড আমাদের মূর্তি না ছুঁতে বললেন। | Listening: not to + V1।
t | Text: "The nurse advised him to drink more water." Statement: The nurse said he should drink more water. | TRUE | advised ... to = said he should।
## E
t | Text: "Dr Lee admits that the test has limits, but denies that it is useless." Statement: Dr Lee thinks the test has no value. | FALSE | denies that it is useless = কাজের মনে করেন।
b | Writing Task 2 এর জন্য English করো: কেউ কেউ দাবি করেন যে পরীক্ষা অপ্রয়োজনীয়। | Some people claim that exams are unnecessary | claim that + sentence।
# cond
## A
m | Reading: If the temperature falls below zero, water _____. | freezes | will froze ; froze ; would freeze | সবসময় সত্য, দুই পাশে V1।
g | Reading: If plants get no light, they ___ (die). | die | সত্য ঘটনা, plants বহুবচন।
a | The alarm rings [if someone opens] the door. | কেউ দরজা খুললে অ্যালার্ম বাজে। | Listening: if + V1, someone একবচন।
t | Text: "If the red light is on, the machine is too hot." Statement: The red light shows that the machine is cold. | FALSE | too hot এর উল্টো।
b | English করো: তুমি এই বোতাম চাপলে দরজা খোলে। | The door opens if you press this button = if you press this button the door opens | সবসময় হয়, দুই পাশে V1।
## B
a | If you arrive late, you [will not be] allowed in. | দেরিতে এলে ঢুকতে দেওয়া হবে না। | Listening: will not be + V3।
m | Writing Task 2: If cities _____ more parks, people will be healthier. | build | will build ; built ; would build | will আছে, তাই If পাশে V1।
## C
g | Writing Task 2: If public transport were free, fewer people ___ (drive). | would drive = 'd drive | were → would + V1।
b | Speaking এর উত্তর English করো: আমার সময় থাকলে আমি আরও পড়তাম। | If I had more time I would read more = I would read more if I had more time | এখনকার কল্পনা, Second।
## D
t | Text: "If the crew had seen the ice, the ship would have turned." Statement: The crew saw the ice. | FALSE | had seen কল্পনা, আসলে দেখেনি।
m | Speaking Part 2: If my teacher hadn't helped me, I _____. | would have failed | will fail ; would failed ; had failed | Third: would have + V3।
## E
a | You cannot enter [unless you have] a ticket. | টিকিট না থাকলে ঢোকা যাবে না। | Listening: unless = না থাকলে।
t | Text: "Members may bring a guest provided that they book in advance." Statement: Guests can come without a booking. | FALSE | provided that = বুকিং এর শর্তে।
# sent
## A
m | "Many tourists visit the island in summer." কোন ধরনের sentence? | Simple | Compound ; Complex ; Compound-complex | finite verb একটাই: visit।
m | "Prices rose, and demand fell." কোন ধরনের sentence? | Compound | Simple ; Complex ; Compound-complex | and দিয়ে দুই স্বাধীন অংশ।
m | "The figure fell when the factory closed." কোন ধরনের sentence? | Complex | Simple ; Compound ; Compound-complex | when দিয়ে নির্ভরশীল অংশ।
m | Writing: কোনটি simple sentence? | Air pollution harms children. | Air pollution harms children who live in cities. ; Children suffer because the air is dirty. ; The air is dirty, so children suffer. | verb একটাই, আর জোড়া লাগানো অংশ নেই।
m | "I stayed at home because it was raining, but my brother went out." কোন ধরনের sentence? | Compound-complex | Simple ; Compound ; Complex | because ও but দুটোই আছে।
## B
a | You can take the bus, [or you can] walk. | বাস নিতে পারো, অথবা হাঁটতে পারো। | Listening: or দিয়ে দুই অংশ।
g | Writing Task 2: Cars are useful, ___ they pollute the air. (কিন্তু) | but = yet | বিপরীত কথা = but।
## C
g | Writing Task 1: ___ sales rose in Japan, they fell in Italy. (যদিও/যেখানে) | While = Although = Whereas = Though | বিপরীত তুলনা।
m | Writing Task 2: _____ its high cost, the project was popular. | Despite | Although ; Because ; Even though | its high cost = noun, তাই Despite।
## D
a | Students [who need help] should see Mr Brown. | যেসব ছাত্রের সাহায্য দরকার তারা মি. ব্রাউনের কাছে যাবে। | Listening: মানুষ = who।
t | Text: "The bridge, which was built in 1880, is still in use." Statement: People still use the bridge. | TRUE | still in use।
## E
b | Writing: এক sentence এ জোড়ো: He was ill. He went to work. (although দিয়ে শুরু) | Although he was ill he went to work | Although + sentence, তারপর মূল অংশ।
g | Reading: The rock was ___ hard that no tool could cut it. | so | so + adjective + that।
# degree
## A
a | The evening class is [slightly cheaper] than the morning one. | সন্ধ্যার ক্লাস সকালেরটার চেয়ে সামান্য সস্তা। | Listening: slightly + comparative।
## B
g | Writing Task 1: Japan had the ___ (high) figure of all the countries. | highest | সবার মধ্যে, the + -est।
t | Text: "Lake Baikal is the deepest lake in the world." Statement: Some lakes are deeper than Lake Baikal. | FALSE | the deepest = এর চেয়ে গভীর নেই।
## C
m | Writing Task 1: In 2005, the figure for tea was as high _____ that for coffee. | as | than ; so ; like | as...as জোড়া।
t | Text: "The new phone is not as heavy as the old one." Statement: The new phone is lighter. | TRUE | not as heavy = হালকা।
g | Writing Task 1: Twice ___ many men as women were employed. | as | twice as many ... as।
b | Speaking এর উত্তর English করো: ট্রেন বাসের মতো ব্যয়বহুল নয়। | The train is not as expensive as the bus | not as...as।
a | The south hall is [as large as] the north hall. | দক্ষিণ হল উত্তর হলের মতোই বড়। | Listening: as...as।
## D
g | Writing Task 1: The situation was ___ (bad) in 2010 than in 2000. | worse | bad → worse।
m | Writing Task 1: Teenagers spent the _____ time on reading. | least | less ; little ; lesser | the + superlative: least।
a | The later train is a [better choice] for families. | পরের ট্রেনটি পরিবারের জন্য ভালো পছন্দ। | Listening: good → better।
t | Text: "Prices were bad in May but even worse in June." Statement: June was better than May. | FALSE | worse = আরও খারাপ।
## E
m | Reading: "Few rivers are longer than the Nile." একই অর্থ কোনটি? | The Nile is one of the longest rivers. | The Nile is shorter than most rivers. ; Many rivers are longer than the Nile. ; The Nile is not long. | few...longer = one of the longest।
`;
(() => {
  const read = raw => { const out = {}; let t = '', u; for (const l of raw.split('\n')) { if (!l.trim()) continue; if (l.startsWith('# ')) t = l.slice(2); else if (l.startsWith('## ')) out[t + l.slice(3)] = u = []; else u.push(qLine(l)); } return out; };
  const ti = read(TENSE_IELTS), ex = read(EXTRA), add = (q, id) => { q.id = id; BY_ID[id] = q; return q; };
  for (const t of GRAMMAR) {
    if (t.id === 'tense') { t.units = TENSES.map((x, i) => ({ name: x[0], sub: BN_END[i][0], tense: i, qs: ti[i + 1].map((q, n) => add(q, `tenseu${i + 1}.${n}`)) }));
      // after the four tenses of a time. Added at the end, so the numbers of the older lessons (and everybody's progress) stay
      ['Present', 'Past', 'Future'].forEach((g, i) => [['do', ['Do / Does', 'Did / Was / Had', 'Will'][i] + ' দিয়ে প্রশ্ন', 'হ্যাঁ বা না উত্তরের প্রশ্ন'], ['wh', 'WH প্রশ্ন', 'What, Why, Where, When, Who, How'], ['neg', 'Negative', 'না, নি']].forEach(([f, name, sub]) => t.units.push({ name: `${g}: ${name}`, sub, turn: [f, i], qs: [] }))); continue; }
    const { tag, u } = UNITS[t.id], old = t.parts.slice(0, 3).flatMap(p => p.qs); let n = 0;
    t.units = u.map((x, i) => { if (!x) return null; const L = 'ABCDEFG'[i]; n++; return { name: x[0], rules: x[1].map(k => t.rules[k]), hint: x[2], qs: [...old.filter((_, k) => tag[k] === L), ...(ex[t.id + L] || []).map((q, m) => add(q, `${t.id}u${n}.${m}`))] }; }).filter(Boolean);
  }
})();
const UNIT_N = 50;
(t => [...allQs(t), ...t.parts[3].qs].forEach(writeIt))(GRAMMAR.find(t => t.id === 'voice'));   // the questions added after study.js
const VOICE_OF = [[0], [3], [1, 4], [2, 6], [7, 8, 9], [0, 1, 2, 3, 5, 7]];
// free practice: half Bangla, half IELTS
function unitQs(t, k, n) { return shuffle([...unitTest(t, k, 1, n / 2), ...unitTest(t, k, 2, n / 2)]); }
const moreRules = (t, k) => (r => r ? `<h2 class="bn">আরও নিয়ম</h2><div class="list">${r.map(x => row3(...x, true)).join('')}</div>` : '')(RULES2[t.id + (t.id === 'tense' ? k + 1 : letterOf(t, k))]);
const row3 = (a, b, c, say) => `<div class="row"><div><div class="bn"><b>${esc(a)}</b></div><div class="rule-en">${esc(b)}</div><div class="mut bn">${esc(c)}</div></div>${say ? `<button class="spk" data-say="${esc(b)}" aria-label="শোনো">🔊</button>` : ''}</div>`;
// voice: the end of the Bangla verb, form, how to be sure; then the same pattern from easy to IELTS (level | active | passive | Bangla of the passive)
const V_END = [
  [[['হয়', 'am / is / are + V3']], 'করা হয়, খাওয়া হয়, বলা হয়', 'রোজ হয় বা সবসময় সত্য।'],
  [[['হয়েছিল', 'was / were + V3'], ['হলো', 'was / were + V3']], 'করা হয়েছিল, লেখা হয়েছিল', 'সাথে "গতকাল, গত বছর, ১৯৯০ সালে" এর মতো অতীতের সময় থাকে। "গতকাল করা হয়েছে" বললেও was/were।'],
  [[['হচ্ছে', 'am / is / are + being + V3'], ['হচ্ছিল', 'was / were + being + V3']], 'করা হচ্ছে, করা হচ্ছিল', '"হচ্ছে" দেখলেই being। এখন হলে is/are, তখন হলে was/were।'],
  [[['হয়েছে', 'have / has + been + V3'], ['হয়েছিল (আরেক ঘটনার আগে)', 'had + been + V3']], 'করা হয়েছে, বানানো হয়েছে', '"হয়েছে" দেখলেই been। গতকাল, গত বছর থাকলে been নয়, was/were।'],
  [[['হবে', 'will + be + V3'], ['যায় / যেতে পারে', 'can / may + be + V3'], ['উচিত', 'should + be + V3'], ['করতেই হবে', 'must + be + V3']], 'করা হবে, করা যায়, করা উচিত', 'Modal এর পরে সবসময় be, কখনো is বা are নয়।'],
  [[['করা হয় → করে', 'is / are + V3 → V1 (s/es)'], ['করা হচ্ছে → করছে', 'is / are being + V3 → is / are + V-ing'], ['করা হয়েছে → করেছে', 'have / has been + V3 → have / has + V3'], ['করা হয়েছিল → করেছিল', 'was / were + V3 → V2']], 'চিঠিটি লেখা হয়েছে → সে চিঠিটি লিখেছে', '"হ" এর অংশটা চলে গেলে Active। by এর পরের জন সামনে আসে।'],
];
const V_EX = [`
Class 6 | I eat rice. | Rice is eaten by me. | আমার দ্বারা ভাত খাওয়া হয়।
Class 7 | She sings a song. | A song is sung by her. | তার দ্বারা একটি গান গাওয়া হয়।
Class 8 | The teacher teaches the students. | The students are taught by the teacher. | শিক্ষকের দ্বারা ছাত্রদের পড়ানো হয়।
Class 9 | Farmers do not grow tea here. | Tea is not grown here by farmers. | কৃষকদের দ্বারা এখানে চা চাষ করা হয় না।
Class 10 | People speak English all over the world. | English is spoken all over the world. | সারা বিশ্বে ইংরেজি বলা হয়।
IELTS | Workers collect the leaves and dry them in the sun. | The leaves are collected and dried in the sun. | পাতাগুলো সংগ্রহ করা হয় এবং রোদে শুকানো হয়।`, `
Class 6 | He wrote a letter. | A letter was written by him. | তার দ্বারা একটি চিঠি লেখা হয়েছিল।
Class 7 | They played football yesterday. | Football was played by them yesterday. | গতকাল তাদের দ্বারা ফুটবল খেলা হয়েছিল।
Class 8 | The police caught the thieves. | The thieves were caught by the police. | পুলিশের দ্বারা চোরদের ধরা হয়েছিল।
Class 9 | Did you break the glass? | Was the glass broken by you? | গ্লাসটি কি তোমার দ্বারা ভাঙা হয়েছিল?
Class 10 | Someone stole my bicycle last night. | My bicycle was stolen last night. | গত রাতে আমার সাইকেল চুরি করা হয়েছিল।
IELTS | The council replaced the old market with a car park in 2005. | The old market was replaced with a car park in 2005. | ২০০৫ সালে পুরোনো বাজারটির জায়গায় গাড়ি রাখার জায়গা করা হয়েছিল।`, `
Class 6 | I am reading a book. | A book is being read by me. | আমার দ্বারা একটি বই পড়া হচ্ছে।
Class 7 | Mother is cooking rice. | Rice is being cooked by Mother. | মায়ের দ্বারা ভাত রান্না করা হচ্ছে।
Class 8 | The boys were flying kites. | Kites were being flown by the boys. | ছেলেদের দ্বারা ঘুড়ি ওড়ানো হচ্ছিল।
Class 9 | Is he repairing the radio? | Is the radio being repaired by him? | রেডিওটি কি তার দ্বারা মেরামত করা হচ্ছে?
Class 10 | They are building a new school in our village. | A new school is being built in our village. | আমাদের গ্রামে একটি নতুন স্কুল নির্মাণ করা হচ্ছে।
IELTS | Factories are gradually replacing traditional skills with machines. | Traditional skills are gradually being replaced with machines. | ঐতিহ্যবাহী দক্ষতার জায়গায় ধীরে ধীরে যন্ত্র আনা হচ্ছে।`, `
Class 6 | I have done the work. | The work has been done by me. | আমার দ্বারা কাজটি করা হয়েছে।
Class 7 | She has bought two pens. | Two pens have been bought by her. | তার দ্বারা দুটি কলম কেনা হয়েছে।
Class 8 | They have not finished the game. | The game has not been finished by them. | তাদের দ্বারা খেলাটি শেষ করা হয়নি।
Class 9 | Have you posted the letter? | Has the letter been posted by you? | চিঠিটি কি তোমার দ্বারা ডাকে দেওয়া হয়েছে?
Class 10 | They had closed the gate before we arrived. | The gate had been closed before we arrived. | আমরা পৌঁছানোর আগেই গেটটি বন্ধ করা হয়েছিল।
IELTS | Scientists have recorded a sharp rise in temperature since 1980. | A sharp rise in temperature has been recorded since 1980. | ১৯৮০ সাল থেকে তাপমাত্রার তীব্র বৃদ্ধি রেকর্ড করা হয়েছে।`, `
Class 6 | I will help him. | He will be helped by me. | আমার দ্বারা তাকে সাহায্য করা হবে।
Class 7 | She can solve the sum. | The sum can be solved by her. | তার দ্বারা অঙ্কটি সমাধান করা যেতে পারে।
Class 8 | We should obey our parents. | Our parents should be obeyed. | বাবা-মায়ের কথা মানা উচিত।
Class 9 | You must finish the work today. | The work must be finished today. | কাজটি আজই শেষ করতে হবে।
Class 10 | They may cancel the meeting. | The meeting may be cancelled. | সভাটি বাতিল করা হতে পারে।
IELTS | Governments should encourage people to use public transport. | People should be encouraged to use public transport. | মানুষকে গণপরিবহন ব্যবহারে উৎসাহিত করা উচিত।`, `
Class 6 | He eats a mango. | A mango is eaten by him. | তার দ্বারা একটি আম খাওয়া হয়। → সে একটি আম খায়।
Class 7 | Rina opened the door. | The door was opened by Rina. | রিনার দ্বারা দরজাটি খোলা হয়েছিল। → রিনা দরজাটি খুলেছিল।
Class 8 | The boy is drawing a picture. | A picture is being drawn by the boy. | ছেলেটির দ্বারা একটি ছবি আঁকা হচ্ছে। → ছেলেটি একটি ছবি আঁকছে।
Class 9 | The farmers have cut the paddy. | The paddy has been cut by the farmers. | কৃষকদের দ্বারা ধান কাটা হয়েছে। → কৃষকেরা ধান কেটেছে।
Class 10 | Someone has stolen my watch. | My watch has been stolen. | আমার ঘড়ি চুরি করা হয়েছে। → কেউ আমার ঘড়ি চুরি করেছে।
IELTS | The government introduced a new tax in 2015. | A new tax was introduced by the government in 2015. | ২০১৫ সালে সরকারের দ্বারা নতুন কর চালু করা হয়েছিল। → সরকার নতুন কর চালু করেছিল।`]
  .map(s => s.trim().split('\n').map(l => l.split(' | ')));
function voiceLesson(k) {
  const [ends, eg, hint] = V_END[k], back = k === 5;
  return `<div class="card bn endcard"><b>🔎 বাংলা ক্রিয়ার শেষ দেখে চেনো</b>${ends.map(([a, b]) => `<div class="vend"><span class="end">${esc(a)}</span><span>→ <b>${esc(b)}</b></span></div>`).join('')}যেমন: <b>${esc(eg)}</b><br><span class="mut">${esc(hint)}</span></div>
    <h2 class="bn">উদাহরণ: সহজ থেকে IELTS</h2><div class="list">${V_EX[k].map(([lv, a, p, bn]) => { const [x, y] = back ? [p, a] : [a, p]; return `<div class="row"><div><span class="lv ${lv === 'IELTS' ? 'top' : ''}">${lv}</span><div class="mut">${esc(x)}</div><div class="w">→ ${esc(y)}</div><div class="mut bn">${esc(bn)}</div></div><button class="spk" data-say="${esc(y)}" aria-label="শোনো">🔊</button></div>`; }).join('')}</div><h2 class="bn">নিয়ম</h2>`;
}
const voiceTable = () => `<details class="fold" open><summary class="bn">🔎 হয়, হচ্ছে, হয়েছে দেখে passive চেনো</summary><div class="list" style="margin-top:10px">${V_END.slice(0, 5).flatMap(x => x[0]).map(([a, b]) => `<div class="row"><div><span class="w bn">${esc(a)}</span> → <b>${esc(b)}</b></div></div>`).join('')}</div></details>`;
const TURN_EX = {   // two IELTS speaking style lines for each
  do0: [['Do you enjoy studying English?', 'তুমি কি ইংরেজি পড়তে পছন্দ করো?'], ['Has your home town changed much?', 'তোমার শহর কি অনেক বদলেছে?']],
  do1: [['Did you learn to swim as a child?', 'তুমি কি ছোটবেলায় সাঁতার শিখেছিলে?'], ['Were people using the internet in 1990?', '১৯৯০ সালে মানুষ কি ইন্টারনেট ব্যবহার করছিল?']],
  do2: [['Will people read printed books in the future?', 'ভবিষ্যতে মানুষ কি ছাপা বই পড়বে?'], ['Will robots have replaced teachers by 2050?', '২০৫০ সালের মধ্যে রোবট কি শিক্ষকদের জায়গা নিয়ে ফেলবে?']],
  wh0: [['What do you usually do at weekends?', 'ছুটির দিনে তুমি সাধারণত কী করো?'], ['How long have you been learning English?', 'তুমি কতদিন ধরে ইংরেজি শিখছ?']],
  wh1: [['Where did you grow up?', 'তুমি কোথায় বড় হয়েছ?'], ['Why did you choose this subject?', 'তুমি এই বিষয়টি কেন বেছে নিয়েছিলে?']],
  wh2: [['How will cities change in the next fifty years?', 'আগামী পঞ্চাশ বছরে শহর কীভাবে বদলাবে?'], ['What will you be doing at this time next year?', 'আগামী বছর এই সময়ে তুমি কী করতে থাকবে?']],
  neg0: [["I don't eat meat, but I like fish.", 'আমি মাংস খাই না, তবে মাছ পছন্দ করি।'], ['The government has not solved the problem yet.', 'সরকার এখনো সমস্যাটির সমাধান করেনি।']],
  neg1: [['The number of visitors did not change in 2010.', '২০১০ সালে দর্শনার্থীর সংখ্যা বদলায়নি।'], ['Many people had not used a computer before 1995.', '১৯৯৫ সালের আগে অনেকেই কম্পিউটার ব্যবহার করেনি।']],
  neg2: [['Free transport will not solve every problem.', 'বিনামূল্যে পরিবহন সব সমস্যার সমাধান করবে না।'], ['The new bridge will not have opened by June.', 'জুনের মধ্যে নতুন সেতুটি চালু হয়ে যাবে না।']] };
const WH_LIST = [['What', 'কী'], ['Why', 'কেন'], ['Where', 'কোথায়'], ['When', 'কখন'], ['Who', 'কে'], ['How', 'কীভাবে'], ['Which', 'কোনটা'], ['How long', 'কতক্ষণ ধরে'], ['How often', 'কতবার']];
function turnLesson([form, g]) {
  const say = (en, bn, tag) => `<div class="row"><div>${tag ? `<span class="lv ${tag === 'IELTS' ? 'top' : ''}">${tag}</span>` : ''}<div class="w">${esc(en)}</div><div class="mut bn">${esc(bn)}</div></div><button class="spk" data-say="${esc(en)}" aria-label="শোনো">🔊</button></div>`;
  const top = { do: `<b>🔎 বাংলায় চেনো</b><div class="end">... কি ...?</div>“রহিম <b>কি</b> বই পড়ে?” → উত্তর হ্যাঁ বা না। Helping verb সবার আগে বসে।`,
    wh: `<b>🔎 বাংলায় চেনো</b><div class="end">কী, কেন, কোথায়, কখন, কে</div>প্রশ্ন শব্দ + helping verb + subject + verb। <br><span class="mut">“কি” = হ্যাঁ/না প্রশ্ন, “কী” = What।</span>`,
    neg: `<b>🔎 বাংলায় চেনো</b><div class="end">${['না, নি', 'নি, না', 'না'][g]}</div>${['“পড়ে <b>না</b>” → does not read<br>“পড়ছে <b>না</b>” → is not reading<br>“এখনো পড়ে<b>নি</b>” → has not read', '“গতকাল পড়ে<b>নি</b>” → did not read<br>“পড়ছিল <b>না</b>” → was not reading<br>“আসার আগে পড়ে<b>নি</b>” → had not read', '“পড়বে <b>না</b>” → will not read (won\'t read)'][g]}` }[form];
  const rows = [0, 1, 2, 3].map(i => { const t = g * 4 + i, s = DS[3], v = DV[i], w = WH[i % 3], x = turnParts([form, g], t, s, v, form === 'wh' && t === 2 ? '' : TURN_TIME[t][0], w); return [TENSES[t][0], x.pre + x.slot + x.tail, turnBn(t, s, v, form, w), form === 'neg' ? TENSES[t][3] : (form === 'wh' ? 'WH + ' : '') + TENSES[t][4]]; });
  const note = form === 'wh' ? 'Who নিজে subject হলে do/does/did লাগে না: <b>Who wrote the report?</b>' : [form === 'neg' ? 'does not বসলে verb এর s চলে যায়: <b>He does not writes</b> ভুল, <b>He does not write</b> ঠিক।' : 'do/does বসলে verb এর s চলে যায়: <b>Does he writes</b> ভুল, <b>Does he write</b> ঠিক।', 'did বসলে verb V1 হয়: <b>did wrote</b> ভুল, <b>did write</b> ঠিক।', 'will এর পরে s, ed, to কিছুই বসে না: <b>will to write</b> ভুল।'][g];
  return `<div class="card bn endcard">${top}</div><h2 class="bn">চারটা tense এ</h2><div class="card"><table class="form">${rows.map(r => `<tr><th>${esc(r[0])}</th><td>${esc(r[3])}</td></tr>`).join('')}</table></div>
    <div class="card bn" style="margin-top:12px">⚠️ ${note}</div>${form === 'wh' ? `<h2>WH words</h2><div class="card bn">${WH_LIST.map(([a, b]) => `<b>${a}</b> = ${b}`).join(' · ')}</div>` : ''}
    <h2 class="bn">উদাহরণ</h2><div class="list">${rows.map(r => say(r[1], r[2], r[0])).join('')}${TURN_EX[form + g].map(x => say(...x, 'IELTS')).join('')}</div>`;
}
function unitLesson(t, k) {
  const u = t.units[k];
  if (u.turn) return turnLesson(u.turn);
  if (u.tense === undefined) return `${t.id === 'voice' ? voiceLesson(k) : ''}<div class="list">${u.rules.map(r => row3(...r, true)).join('')}</div>${u.hint && t.id !== 'voice' ? `<div class="card bn endcard">🔎 ${esc(u.hint)}</div>` : ''}${moreRules(t, k)}`;
  const [, use, p, m, q, ex, bn, sig] = TENSES[k], [end, eg, hint] = BN_END[k], v = DV[k % DV.length];
  return `<div class="card bn endcard"><b>🔎 বাংলা ক্রিয়ার শেষ দেখে চেনো</b><div class="end">${esc(end)}</div>যেমন: <b>${esc(eg)}</b><br><span class="mut">${esc(hint)}</span></div>
    <div class="card" style="margin-top:12px"><b class="bn">কখন: ${esc(use)}</b><table class="form"><tr><th>+</th><td>${p}</td></tr><tr><th>−</th><td>${m}</td></tr><tr><th>?</th><td>${q}</td></tr></table>🔑 <span class="mut">${sig}</span></div>
    <h2 class="bn">উদাহরণ</h2><div class="list">${[[ex, bn], [enS(k, DS[0], v), bnS(k, DS[0], v)], [enS(k, DS[3], v), bnS(k, DS[3], v)], [enS(k, DS[2], v), bnS(k, DS[2], v)]].map(([a, b]) => `<div class="row"><div><div class="w">${esc(a)}</div><div class="mut bn">${esc(b)}</div></div><button class="spk" data-say="${esc(a)}" aria-label="শোনো">🔊</button></div>`).join('')}</div>${moreRules(t, k)}`;
}
const endTable = () => `<details class="fold"><summary class="bn">🔎 বাংলা ক্রিয়ার শেষ দেখে ১২টা tense চেনো</summary><div class="list" style="margin-top:10px">${BN_END.map(([a, b, c], i) => `<div class="row"><span class="sl">${i + 1}.</span><div><div class="w bn">${esc(a)}</div><div>→ <b>${TENSES[i][0]}</b></div><div class="mut bn">${esc(b)}। ${esc(c)}</div></div></div>`).join('')}</div></details>`;
