// Sentence patterns: from each line many sentences are made, and from each sentence several kinds of question.
// English with the [answer] || বাংলা || wrong ; wrong ; wrong || task it comes from (optional)
// {1:a|b} is a slot; the same choice is used for slot 1 in every column. [a=b] means b is accepted too.
const FRAMES_RAW = `
# base
## A
She [is] {1:busy|happy|tired|ready} {2:today|now}. || সে {2:আজ|এখন} {1:ব্যস্ত|খুশি|ক্লান্ত|প্রস্তুত}। || are ; am ; have
My {1:friends|brothers|teachers|neighbours} [are] {2:very kind|at home|in the garden}. || আমার {1:বন্ধুরা|ভাইয়েরা|শিক্ষকেরা|প্রতিবেশীরা} {2:খুব দয়ালু|বাড়িতে আছে|বাগানে আছে}। || is ; am ; has
I [am] {1:a student|a nurse|an engineer|a farmer} from {2:Dhaka|Sylhet|Khulna}. || আমি {2:ঢাকার|সিলেটের|খুলনার} একজন {1:ছাত্র|নার্স|প্রকৌশলী|কৃষক}। || is ; are ; has
There [are] {1:two|three|many|several} {2:shops|banks|trees|hotels} near the station. || স্টেশনের কাছে {1:দুটি|তিনটি|অনেক|কয়েকটি} {2:দোকান|ব্যাংক|গাছ|হোটেল} আছে। || is ; has ; have
## B
He [has] {1:a new phone|two sisters|a good job|an old car}. || তার {1:একটি নতুন ফোন|দুই বোন|একটি ভালো চাকরি|একটি পুরোনো গাড়ি} আছে। || have ; is ; are
{1:We|They|I} [have] {2:a small garden|enough time|many books|a big problem}. || {1:আমাদের|তাদের|আমার} {2:একটি ছোট বাগান|যথেষ্ট সময়|অনেক বই|একটি বড় সমস্যা} আছে। || has ; is ; am having
The {1:hotel|school|library|museum} [has] {2:a café|a large hall|free parking|a garden}. || {1:হোটেলটির|স্কুলটির|গ্রন্থাগারটির|জাদুঘরটির} {2:একটি ক্যাফে|একটি বড় হল|বিনামূল্যে পার্কিং|একটি বাগান} আছে। || have ; is ; are
## C
My {1:father|sister|uncle|friend} [works] in {2:a bank|a hospital|an office|a factory}. || আমার {1:বাবা|বোন|চাচা|বন্ধু} {2:একটি ব্যাংকে|একটি হাসপাতালে|একটি অফিসে|একটি কারখানায়} কাজ করে। || work ; working ; is work
{1:They|We|I} [drink] {2:tea|milk|coffee|water} every morning. || {1:তারা|আমরা|আমি} প্রতিদিন সকালে {2:চা|দুধ|কফি|পানি} {1:পান করে|পান করি|পান করি}। || drinks ; drinking ; are drink
The {1:shop|office|bank|market} [opens] at {2:eight|nine|ten}. || {1:দোকানটি|অফিসটি|ব্যাংকটি|বাজারটি} {2:আটটায়|নয়টায়|দশটায়} খোলে। || open ; opening ; is open at
## D
She [does not=doesn't] like {1:tea|fish|cold weather|loud music}. || সে {1:চা|মাছ|ঠান্ডা আবহাওয়া|জোরে গান} পছন্দ করে না। || do not ; is not ; not
{1:We|I} [do not=don't] {2:work on Friday|live in the city|eat meat|watch television}. || {1:আমরা|আমি} {2:শুক্রবার কাজ করি না|শহরে থাকি না|মাংস খাই না|টেলিভিশন দেখি না}। || does not ; are not ; not
The {1:bus|train|lift|shop} [does not=doesn't] {2:stop here|work at night|start before six}. || {1:বাসটি|ট্রেনটি|লিফটটি|দোকানটি} {2:এখানে থামে না|রাতে কাজ করে না|ছয়টার আগে শুরু হয় না}। || do not ; is not ; not
{1:The room|The answer|This seat|My bag} [is not=isn't] {2:free|ready|here|good}. || {1:ঘরটি|উত্তরটি|এই আসনটি|আমার ব্যাগটি} {2:খালি নয়|প্রস্তুত নয়|এখানে নেই|ভালো নয়}। || does not ; do not ; are not
## E
[Do] you {1:like tea|speak English|live here|work at night}? || তুমি কি {1:চা পছন্দ করো|ইংরেজি বলো|এখানে থাকো|রাতে কাজ করো}? || Does ; Are ; Is
[Does] {1:he|she|Rahim|your brother} {2:play football|need help|have a car|know the way}? || {1:সে (ছেলে)|সে (মেয়ে)|রহিম|তোমার ভাই} কি {2:ফুটবল খেলে|সাহায্য চায়|গাড়ির মালিক|রাস্তা চেনে}? || Do ; Is ; Are
[Where do] they {1:live|work|study|play}? || তারা কোথায় {1:থাকে|কাজ করে|পড়ে|খেলে}? || Where ; Where are ; Where does
What time [does] the {1:class|film|bus|show} {2:start|finish}? || {1:ক্লাসটি|ছবিটি|বাসটি|অনুষ্ঠানটি} কয়টায় {2:শুরু হয়|শেষ হয়}? || do ; is ; are
## F
He {1:works|drives|writes|listens} [carefully]. || সে মনোযোগ দিয়ে {1:কাজ করে|গাড়ি চালায়|লেখে|শোনে}। || careful ; care ; carefulness
It is a [beautiful] {1:garden|city|song|picture}. || এটি একটি সুন্দর {1:বাগান|শহর|গান|ছবি}। || beautifully ; beauty ; beautify
The [development] of {1:the city|the project|the country|new medicine} takes time. || {1:শহরের|প্রকল্পের|দেশের|নতুন ওষুধের} উন্নয়নে সময় লাগে। || develop ; developed ; develops
{1:Good|Public|Mental|Child} [health] is important. || {1:ভালো|জনসাধারণের|মানসিক|শিশুর} স্বাস্থ্য গুরুত্বপূর্ণ। || healthy ; healthily ; healthier
She {1:speaks|learns|walks|answers} very [quickly]. || সে খুব দ্রুত {1:কথা বলে|শেখে|হাঁটে|উত্তর দেয়}। || quick ; quickness ; quicker
# art
## A
{1:He is|She is|My uncle is|I am} [an] {2:engineer|artist|actor|office worker}. || {1:সে (ছেলে)|সে (মেয়ে)|আমার চাচা|আমি} একজন {2:প্রকৌশলী|শিল্পী|অভিনেতা|অফিস কর্মী}। || a ; the most ; some
{1:We need|They want|I saw|She bought} [a] {2:map|table|computer|uniform}. || {1:আমাদের দরকার|তারা চায়|আমি দেখেছিলাম|সে কিনেছিল} একটি {2:মানচিত্র|টেবিল|কম্পিউটার|ইউনিফর্ম}। || an ; many ; much
It takes [an] hour by {1:bus|train|car|boat}. || {1:বাসে|ট্রেনে|গাড়িতে|নৌকায়} এক ঘণ্টা লাগে। || a ; the most ; some
It was [an] {1:easy|old|important|unusual} {2:question|building|book}. || এটি একটি {1:সহজ|পুরোনো|গুরুত্বপূর্ণ|অস্বাভাবিক} {2:প্রশ্ন|ভবন|বই} ছিল। || a ; many ; much
## B
[The] {1:sun|moon|sky|earth} {2:is beautiful|looks different} today. || আজ {1:সূর্য|চাঁদ|আকাশ|পৃথিবী} {2:সুন্দর|অন্যরকম দেখাচ্ছে}। || A ; An ; Some
{1:Dhaka|Paris|London|Tokyo} is [the] capital of {2:the country|this nation}. || {1:ঢাকা|প্যারিস|লন্ডন|টোকিও} {2:দেশটির|এই জাতির} রাজধানী। || a ; an ; some
This is [the] best {1:hotel|school|road|market} in {2:the city|the area}. || এটি {2:শহরের|এলাকার} সেরা {1:হোটেল|স্কুল|রাস্তা|বাজার}। || a ; an ; some
I saw a {1:man|dog|car|boy} yesterday. [The] {1:man|dog|car|boy} was {2:very big|quite small}. || গতকাল আমি একটি {1:লোক|কুকুর|গাড়ি|ছেলে} দেখেছিলাম। {1:লোকটি|কুকুরটি|গাড়িটি|ছেলেটি} {2:বেশ বড়|বেশ ছোট} ছিল। || A ; An ; Some
## C
{1:Rahim|My father|The manager|The boy} lost [his] {2:key|phone|ticket|bag}. || {1:রহিম|আমার বাবা|ব্যবস্থাপক|ছেলেটি} তার {2:চাবি|ফোন|টিকিট|ব্যাগ} হারিয়েছে। || him ; he ; himself
{1:The teacher|My mother|The guide|A friend} helped [us] {2:yesterday|with the work}. || {1:শিক্ষক|আমার মা|গাইড|এক বন্ধু} {2:গতকাল|কাজে} আমাদের সাহায্য করেছিলেন। || we ; our ; ours
The students did the {1:project|work|test|report} by [themselves]. || ছাত্ররা নিজেরাই {1:প্রকল্পটি|কাজটি|পরীক্ষাটি|প্রতিবেদনটি} করেছিল। || them ; their ; they
This {1:book|room|car|seat} is [mine], not {2:yours|hers}. || এই {1:বইটি|ঘরটি|গাড়িটি|আসনটি} আমার, {2:তোমার|তার} নয়। || my ; me ; I
## D
{1:Two|Three|Many|Some} [children] were {2:in the park|at school|on the bus}. || {1:দুইজন|তিনজন|অনেক|কয়েকজন} শিশু {2:পার্কে|স্কুলে|বাসে} ছিল। || child ; childs ; childrens
The {1:report|chart|book|film} is about five [countries]. || {1:প্রতিবেদনটি|চার্টটি|বইটি|ছবিটি} পাঁচটি দেশ নিয়ে। || country ; countrys ; countryes
{1:Ten|Many|Several|Fifty} [women] {2:work here|joined the class|came late}. || {1:দশজন|অনেক|কয়েকজন|পঞ্চাশজন} নারী {2:এখানে কাজ করেন|ক্লাসে যোগ দিয়েছেন|দেরিতে এসেছেন}। || woman ; womans ; womens
I need some [information] about {1:the course|the hotel|the job|the test}. || আমার {1:কোর্সটি|হোটেলটি|চাকরিটি|পরীক্ষাটি} সম্পর্কে কিছু তথ্য দরকার। || informations ; an information ; informationes
## E
How [much] {1:water|money|time|sugar} do {2:you|they} need? || {2:তোমার|তাদের} কতটুকু {1:পানি|টাকা|সময়|চিনি} দরকার? || many ; few ; a number of
There are too [many] {1:cars|people|shops|buses} in {2:the city|this street}. || {2:শহরে|এই রাস্তায়} খুব বেশি {1:গাড়ি|মানুষ|দোকান|বাস}। || much ; little ; a lot
We have very [little] {1:time|money|water|information} left. || আমাদের খুব অল্প {1:সময়|টাকা|পানি|তথ্য} বাকি আছে। || few ; many ; a few
[Fewer] {1:tourists|students|workers|families} came this year than last year. || গত বছরের চেয়ে এ বছর কম {1:পর্যটক|ছাত্র|শ্রমিক|পরিবার} এসেছে। || Less ; Little ; Much
# prep
## A
The {1:meeting|exam|class|show} is [on] {2:Monday|Friday|5 May}. || {1:সভাটি|পরীক্ষাটি|ক্লাসটি|অনুষ্ঠানটি} {2:সোমবার|শুক্রবার|৫ মে}। || in ; at ; since
The {1:shop|bank|office|museum} opens [at] {2:nine|ten|eight thirty}. || {1:দোকানটি|ব্যাংকটি|অফিসটি|জাদুঘরটি} {2:নয়টায়|দশটায়|সাড়ে আটটায়} খোলে। || in ; on ; since
The {1:school|bridge|company|hotel} was built [in] {2:1950|2005|the nineteenth century}. || {1:স্কুলটি|সেতুটি|কোম্পানিটি|হোটেলটি} {2:১৯৫০ সালে|২০০৫ সালে|উনিশ শতকে} তৈরি হয়েছিল। || on ; at ; since
{1:I have lived here|She has worked here|They have studied English} [for] {2:ten years|two months|a long time}. || {1:আমি এখানে থাকছি|সে এখানে কাজ করছে|তারা ইংরেজি পড়ছে} {2:দশ বছর|দুই মাস|অনেক দিন} ধরে। || since ; from ; at
{1:I have lived here|She has worked here|They have studied English} [since] {2:2015|March|last year}. || {1:আমি এখানে থাকছি|সে এখানে কাজ করছে|তারা ইংরেজি পড়ছে} {2:২০১৫|মার্চ|গত বছর} থেকে। || for ; in ; at
## B
{1:She lives|He works|They study} [in] {2:London|a small village|Bangladesh}. || {1:সে থাকে|সে কাজ করে|তারা পড়ে} {2:লন্ডনে|একটি ছোট গ্রামে|বাংলাদেশে}। || on ; at the ; to
The {1:book|phone|map|key} is [on] the {2:table|floor|desk}. || {1:বইটি|ফোনটি|মানচিত্রটি|চাবিটি} {2:টেবিলের|মেঝের|ডেস্কের} উপরে। || since ; to ; of
The {1:bank|café|lift|exit} is [between] the {2:hotel and the park|shop and the school}. || {1:ব্যাংকটি|ক্যাফেটি|লিফটটি|বের হওয়ার পথটি} {2:হোটেল ও পার্কের|দোকান ও স্কুলের} মাঝখানে। || among ; since ; into
Walk [along] the {1:river|road|beach|corridor} for {2:five|ten} minutes. || {1:নদীর|রাস্তার|সৈকতের|বারান্দার} পাশ ধরে {2:পাঁচ|দশ} মিনিট হাঁটো। || between ; since ; among
## D
The {1:price|rate|figure|number} rose [by] {2:10%|a third|200 units}. || {1:দাম|হার|সংখ্যাটি|সংখ্যা} {2:১০%|এক-তৃতীয়াংশ|২০০ একক} বেড়েছিল। || at ; on ; in
The {1:price|rate|figure|total} fell from {2:50|80|90} [to] 20. || {1:দাম|হার|সংখ্যাটি|মোট} {2:৫০|৮০|৯০} থেকে কমে ২০ হয়েছিল। || by ; at ; on
The {1:price|rate|figure|total} remained stable [at] {2:30%|45%|60%}. || {1:দাম|হার|সংখ্যাটি|মোট} {2:৩০|৪৫|৬০} শতাংশে স্থির ছিল। || by ; of ; on
The {1:chart|table|graph|report} shows a peak [of] {2:70%|500 units|two million}. || {1:চার্টে|সারণিতে|গ্রাফে|প্রতিবেদনে} সর্বোচ্চ {2:৭০%|৫০০ একক|বিশ লাখ} দেখা যায়। || by ; on ; since
## E
There was {1:an increase|a rise|a fall|a drop} [in] {2:prices|sales|the population}. || {2:দাম|বিক্রি|জনসংখ্যা} {1:বৃদ্ধি পেয়েছিল|বেড়েছিল|পড়ে গিয়েছিল|কমেছিল}। || on ; at ; to
{1:Pollution|Stress|Noise|Smoking} has a bad effect [on] {2:health|children|sleep}. || {2:স্বাস্থ্যের|শিশুদের|ঘুমের} ওপর {1:দূষণের|মানসিক চাপের|শব্দের|ধূমপানের} খারাপ প্রভাব আছে। || to ; at ; for
There is {1:a high|a growing|little|a strong} demand [for] {2:houses|teachers|clean energy}. || {2:বাড়ির|শিক্ষকের|পরিষ্কার শক্তির} {1:উচ্চ|ক্রমবর্ধমান|অল্প|প্রবল} চাহিদা আছে। || on ; at ; by
{1:Education|Technology|Planning|Cooperation} is the solution [to] {2:this problem|the crisis|many problems}. || {1:শিক্ষা|প্রযুক্তি|পরিকল্পনা|সহযোগিতা} হলো {2:এই সমস্যার|সংকটের|অনেক সমস্যার} সমাধান। || on ; at ; by
## F
{1:She is|He is|My brother is} good [at] {2:maths|cooking|languages|drawing}. || {1:সে (মেয়ে)|সে (ছেলে)|আমার ভাই} {2:গণিতে|রান্নায়|ভাষায়|আঁকায়} ভালো। || in ; on ; of
{1:They are|We are|I am} interested [in] {2:music|history|science|sport}. || {1:তারা|আমরা|আমি} {2:সংগীতে|ইতিহাসে|বিজ্ঞানে|খেলায়} আগ্রহী। || on ; at ; about to
{1:The manager|The council|Each parent} is responsible [for] {2:safety|the money|the children}. || {1:ব্যবস্থাপক|পরিষদ|প্রত্যেক অভিভাবক} {2:নিরাপত্তার|টাকার|শিশুদের} দায়িত্বে আছেন। || of ; on ; at
{1:The city|This town|The island} is famous [for] its {2:food|beaches|old buildings}. || {1:শহরটি|এই নগরটি|দ্বীপটি} তার {2:খাবারের|সৈকতের|পুরোনো ভবনের} জন্য বিখ্যাত। || of ; at ; on
{1:Many people|Some parents|Few students} are aware [of] the {2:danger|problem|rules}. || {1:অনেক মানুষ|কিছু অভিভাবক|অল্প ছাত্র} {2:বিপদ|সমস্যা|নিয়ম} সম্পর্কে সচেতন। || on ; at ; for
## G
{1:Success|The result|The price} depends [on] {2:hard work|the weather|many things}. || {1:সাফল্য|ফলাফল|দাম} {2:কঠোর পরিশ্রমের|আবহাওয়ার|অনেক কিছুর} ওপর নির্ভর করে। || of ; from ; in
{1:Smoking|Stress|Bad food} can lead [to] {2:illness|serious problems|heart disease}. || {1:ধূমপান|মানসিক চাপ|খারাপ খাবার} {2:অসুস্থতার|গুরুতর সমস্যার|হৃদরোগের} কারণ হতে পারে। || for ; on ; at
{1:She applied|He applied|They applied} [for] {2:the job|a visa|a loan}. || {1:সে (মেয়ে)|সে (ছেলে)|তারা} {2:চাকরিটির|ভিসার|ঋণের} জন্য আবেদন করেছিল। || on ; at ; of
{1:The team|The course|The book} consists [of] {2:five parts|three groups|ten units}. || {1:দলটি|কোর্সটি|বইটি} {2:পাঁচটি অংশ|তিনটি দল|দশটি একক} নিয়ে গঠিত। || on ; from ; with
Governments should spend more money [on] {1:schools|hospitals|roads|parks|housing}. || সরকারের {1:স্কুলে|হাসপাতালে|রাস্তায়|পার্কে|আবাসনে} আরও অর্থ ব্যয় করা উচিত। || for ; at ; to
# sva
## A
The {1:students|workers|farmers|visitors} [want] {2:more time|better roads|clean water}. || {1:ছাত্ররা|শ্রমিকরা|কৃষকরা|দর্শনার্থীরা} {2:আরও সময়|ভালো রাস্তা|পরিষ্কার পানি} চায়। || wants ; is wanting ; has wanted
The {1:chart|graph|table|map} [shows] {2:the results|the changes|four cities}. || {1:চার্টটি|গ্রাফটি|সারণিটি|মানচিত্রটি} {2:ফলাফল|পরিবর্তন|চারটি শহর} দেখায়। || show ; are showing ; have shown
There [are] {1:many|several|two|some} {2:reasons|problems|benefits}. || {1:অনেক|কয়েকটি|দুটি|কিছু} {2:কারণ|সমস্যা|সুবিধা} আছে। || is ; has ; was
My {1:sister|uncle|friend|teacher} [lives] in {2:Rajshahi|a village|this street}. || আমার {1:বোন|চাচা|বন্ধু|শিক্ষক} {2:রাজশাহীতে|একটি গ্রামে|এই রাস্তায়} থাকে। || live ; are living ; have lived
## B
The quality of the {1:products|roads|services|schools} [is] {2:very high|quite low|different}. || {1:পণ্যগুলোর|রাস্তাগুলোর|সেবাগুলোর|স্কুলগুলোর} মান {2:খুব উঁচু|বেশ নিচু|ভিন্ন}। || are ; were ; have
The {1:causes|effects|results|dangers} of {2:pollution|the war|this change} [are] serious. || {2:দূষণের|যুদ্ধের|এই পরিবর্তনের} {1:কারণগুলো|প্রভাবগুলো|ফলাফলগুলো|বিপদগুলো} গুরুতর। || is ; has ; was
The {1:manager|teacher|doctor|driver}, along with {2:two assistants|some friends|the guests}, [is] here. || {1:ব্যবস্থাপক|শিক্ষক|ডাক্তার|চালক} {2:দুই সহকারীর|কয়েকজন বন্ধুর|অতিথিদের} সাথে এখানে আছেন। || are ; were ; have
The {1:price|size|number|colour} of these {2:houses|cars|bags} [has] changed. || এই {2:বাড়িগুলোর|গাড়িগুলোর|ব্যাগগুলোর} {1:দাম|আকার|সংখ্যা|রং} বদলেছে। || have ; are ; were
## C
{1:Every|Each} {2:student|worker|child|visitor} [needs] {3:a card|some help}. || {1:প্রত্যেক|প্রতিটি} {2:ছাত্রের|শ্রমিকের|শিশুর|দর্শনার্থীর} {3:একটি কার্ড|কিছু সাহায্য} দরকার। || need ; are needing ; have needed
{1:Everyone|Nobody|Everybody|Someone} [knows] {2:the answer|the way|this song}. || {1:সবাই জানে|কেউ জানে না|প্রত্যেকে জানে|কেউ একজন জানে}: {2:উত্তরটি|রাস্তাটি|এই গানটি}। || know ; are knowing ; have known
One of the {1:rooms|windows|machines|buses} [is] {2:dirty|broken|empty}. || {1:ঘরগুলোর|জানালাগুলোর|যন্ত্রগুলোর|বাসগুলোর} একটি {2:নোংরা|ভাঙা|খালি}। || are ; were ; have
## D
The number of {1:cars|tourists|students|factories} [has] {2:increased|fallen|doubled} since 2010. || ২০১০ সাল থেকে {1:গাড়ির|পর্যটকের|ছাত্রের|কারখানার} সংখ্যা {2:বেড়েছে|কমেছে|দ্বিগুণ হয়েছে}। || have ; are ; were
A number of {1:cars|tourists|students|factories} [have] {2:arrived|left|moved} already. || বেশ কিছু {1:গাড়ি|পর্যটক|ছাত্র|কারখানা} ইতিমধ্যে {2:এসেছে|চলে গেছে|সরে গেছে}। || has ; is ; was
{1:Ten dollars|Two hours|Five kilometres|Three weeks} [is] {2:enough|too much|not much}. || {1:দশ ডলার|দুই ঘণ্টা|পাঁচ কিলোমিটার|তিন সপ্তাহ} {2:যথেষ্ট|খুব বেশি|বেশি নয়}। || are ; were ; have
The amount of {1:money|water|waste|energy} we use [is] {2:growing|falling}. || আমাদের ব্যবহৃত {1:টাকার|পানির|বর্জ্যের|শক্তির} পরিমাণ {2:বাড়ছে|কমছে}। || are ; were ; have
## E
{1:Tea and coffee|Rice and fish|Buses and trains|Bread and milk} [are] {2:popular|cheap} here. || এখানে {1:চা ও কফি|ভাত ও মাছ|বাস ও ট্রেন|রুটি ও দুধ} {2:জনপ্রিয়|সস্তা}। || is ; has ; was
Neither the {1:teacher|manager|guide} nor the {2:students|workers|visitors} [know] the answer. || {1:শিক্ষক|ব্যবস্থাপক|গাইড} বা {2:ছাত্ররা|শ্রমিকরা|দর্শনার্থীরা} কেউই উত্তরটি জানে না। || knows ; is knowing ; has known
Either the {1:students|workers|parents} or the {2:teacher|manager|school} [has] the key. || {1:ছাত্রদের|শ্রমিকদের|অভিভাবকদের} অথবা {2:শিক্ষকের|ব্যবস্থাপকের|স্কুলের} কাছে চাবি আছে। || have ; are ; were
Both {1:men and women|adults and children|cities and villages} [need] {2:clean water|good schools|better transport}. || {1:নারী ও পুরুষ|বড় ও ছোট|শহর ও গ্রাম} উভয়েরই {2:পরিষ্কার পানি|ভালো স্কুল|উন্নত পরিবহন} দরকার। || needs ; is needing ; has needed
## F
The {1:information|advice|news|equipment} [is] {2:very useful|not new|quite good}. || {1:তথ্যটি|পরামর্শটি|খবরটি|সরঞ্জামগুলো} {2:খুব কাজের|নতুন নয়|বেশ ভালো}। || are ; were ; have
{1:People|The police|Children|Most people} [want] {2:safer roads|more help|better schools}. || {1:মানুষ|পুলিশ|শিশুরা|অধিকাংশ মানুষ} {2:আরও নিরাপদ রাস্তা|আরও সাহায্য|ভালো স্কুল} চায়। || wants ; is wanting ; has wanted
{1:Traffic|Pollution|Research|Technology} [has] {2:increased|changed} in recent years. || সাম্প্রতিক বছরে {1:যানজট|দূষণ|গবেষণা|প্রযুক্তি} {2:বেড়েছে|বদলেছে}। || have ; are ; were
# narr
## A
He said that he [was] {1:busy|tired|hungry|late}. || সে বলল যে সে {1:ব্যস্ত|ক্লান্ত|ক্ষুধার্ত|দেরি করে ফেলেছে}। || is ; has ; were || Indirect করো: He said, "I am {1:busy|tired|hungry|late}."
She said that she [would] {1:help us|come soon|call me|buy the book}. || সে বলল যে সে {1:আমাদের সাহায্য করবে|শীঘ্রই আসবে|আমাকে ফোন করবে|বইটি কিনবে}। || will ; is ; has || Indirect করো: She said, "I will {1:help you|come soon|call you|buy the book}."
They said that they [had finished] the {1:work|report|project|test}. || তারা বলল যে তারা {1:কাজ|প্রতিবেদন|প্রকল্প|পরীক্ষা} শেষ করেছে। || have finished ; has finished ; had finish || Indirect করো: They said, "We have finished the {1:work|report|project|test}."
Rina said that she [could] {1:swim|drive|cook|speak French}. || রিনা বলল যে সে {1:সাঁতার কাটতে|গাড়ি চালাতে|রান্না করতে|ফরাসি বলতে} পারে। || can ; can to ; is can || Indirect করো: Rina said, "I can {1:swim|drive|cook|speak French}."
He said that he [liked] {1:music|tea|football|history}. || সে বলল যে সে {1:গান|চা|ফুটবল|ইতিহাস} পছন্দ করে। || likes ; like ; had like || Indirect করো: He said, "I like {1:music|tea|football|history}."
The teacher said that {1:the earth is round|water boils at 100 degrees|light [travels] fast}. || || || SKIP
## B
She said that she would {1:come|leave|start|return} [the next day]. || সে বলল যে সে পরের দিন {1:আসবে|চলে যাবে|শুরু করবে|ফিরবে}। || tomorrow ; yesterday ; the previous day || Indirect করো: She said, "I will {1:come|leave|start|return} tomorrow."
He said that he had {1:come|left|started|returned} [the previous day=the day before]. || সে বলল যে সে আগের দিন {1:এসেছিল|চলে গিয়েছিল|শুরু করেছিল|ফিরেছিল}। || yesterday ; the next day ; tomorrow || Indirect করো: He said, "I {1:came|left|started|returned} yesterday."
They said that they were {1:busy|ready|free|working} [then]. || তারা বলল যে তারা তখন {1:ব্যস্ত|প্রস্তুত|অবসর|কাজে} ছিল। || now ; tomorrow ; ago || Indirect করো: They said, "We are {1:busy|ready|free|working} now."
She said that she was {1:busy|leaving|cooking|travelling} [that day]. || সে বলল যে সে সেদিন {1:ব্যস্ত ছিল|চলে যাচ্ছিল|রান্না করছিল|ভ্রমণ করছিল}। || today ; tomorrow ; ago || Indirect করো: She said, "I am {1:busy|leaving|cooking|travelling} today."
He said that he had {1:met her|sold it|seen it|moved} two {2:days|years|weeks} [before=earlier]. || সে বলল যে সে দুই {2:দিন|বছর|সপ্তাহ} আগে {1:তার সাথে দেখা করেছিল|ওটা বিক্রি করেছিল|ওটা দেখেছিল|বাসা বদলেছিল}। || ago ; since ; after || Indirect করো: He said, "I {1:met her|sold it|saw it|moved} two {2:days|years|weeks} ago."
## C
He asked me [if=whether] I was {1:ready|tired|busy|happy}. || সে জিজ্ঞেস করল আমি {1:প্রস্তুত|ক্লান্ত|ব্যস্ত|খুশি} কি না। || that ; what ; do || Indirect করো: He said to me, "Are you {1:ready|tired|busy|happy}?"
She asked me where I [lived]. || সে জিজ্ঞেস করল আমি কোথায় থাকি। || do live ; did live ; live || Indirect করো: She said to me, "Where do you live?"
They asked me why I [was] {1:late|sad|angry|there|alone}. || তারা জিজ্ঞেস করল আমি কেন {1:দেরি করেছি|দুঃখী|রাগান্বিত|সেখানে|একা}। || am ; is ; were || Indirect করো: They said to me, "Why are you {1:late|sad|angry|here|alone}?"
He asked her if she [liked] {1:tea|music|the film|the food}. || সে তাকে জিজ্ঞেস করল সে {1:চা|গান|ছবিটি|খাবারটি} পছন্দ করে কি না। || likes ; did like ; do like || Indirect করো: He said to her, "Do you like {1:tea|music|the film|the food}?"
Can you tell me where [the {1:bank|station|library|lift|exit} is]? || {1:ব্যাংকটি|স্টেশনটি|গ্রন্থাগারটি|লিফটটি|বের হওয়ার পথটি} কোথায় বলতে পারবেন? || is the {1:bank|station|library|lift|exit} ; does the {1:bank|station|library|lift|exit} ; the {1:bank|station|library|lift|exit} does
## D
The teacher told us [to] {1:sit down|open our books|be quiet|write our names}. || শিক্ষক আমাদের {1:বসতে|বই খুলতে|চুপ থাকতে|নাম লিখতে} বললেন। || for ; that ; must || Indirect করো: The teacher said to us, "{1:Sit down|Open your books|Be quiet|Write your names}."
The guide told us [not to] {1:run|touch it|be late|take photos}. || গাইড আমাদের {1:দৌড়াতে|ওটা ছুঁতে|দেরি করতে|ছবি তুলতে} মানা করলেন। || to don't ; don't to ; not || Indirect করো: The guide said to us, "Do not {1:run|touch it|be late|take photos}."
The doctor advised him [to] {1:rest|drink water|walk every day|eat less salt}. || ডাক্তার তাকে {1:বিশ্রাম নিতে|পানি পান করতে|প্রতিদিন হাঁটতে|কম লবণ খেতে} পরামর্শ দিলেন। || that ; for ; must || Indirect করো: The doctor said to him, "{1:Rest|Drink water|Walk every day|Eat less salt}."
She suggested [going] {1:home|by bus|to the park|there early}. || সে {1:বাড়ি|বাসে|পার্কে|সেখানে আগে} যাওয়ার প্রস্তাব দিল। || to go ; go to ; us go || Indirect করো: She said, "Let us go {1:home|by bus|to the park|there early}."
## E
{1:Many people|Some experts|Most teachers|Critics} [argue that] {2:cars should be banned|homework is useful|cities are too crowded}. || {1:অনেক মানুষ|কিছু বিশেষজ্ঞ|অধিকাংশ শিক্ষক|সমালোচকরা} যুক্তি দেন যে {2:গাড়ি নিষিদ্ধ করা উচিত|বাড়ির কাজ উপকারী|শহরগুলো খুব জনবহুল}। || argue about that ; argues that ; are argue that
[According to] {1:the report|experts|the survey|the writer}, {2:sleep is essential|prices will rise|cities are growing}. || {1:প্রতিবেদন|বিশেষজ্ঞদের|জরিপ|লেখকের} মতে, {2:ঘুম অপরিহার্য|দাম বাড়বে|শহরগুলো বাড়ছে}। || According ; According for ; In according of
The {1:author|scientist|minister|writer} [points out] that {2:forests store carbon|time is short|costs are falling}. || {1:লেখক|বিজ্ঞানী|মন্ত্রী|রচয়িতা} উল্লেখ করেন যে {2:বন কার্বন জমা রাখে|সময় কম|খরচ কমছে}। || point out ; pointing out ; is point out
# cond
## A
If you {1:heat ice|leave butter in the sun|warm chocolate}, it [melts]. || {1:বরফ গরম করলে|মাখন রোদে রাখলে|চকলেট গরম করলে} গলে যায়। || melt ; would melted ; will melting
{1:Plants|Trees|Flowers|Crops} die if they [do not get=don't get] {2:enough water|any light}. || {2:যথেষ্ট পানি|আলো} না পেলে {1:গাছপালা|গাছ|ফুল|ফসল} মরে যায়। || did not got ; will not get ; does not get
If {1:the light is red|the alarm rings|a door opens|the machine is hot}, the {2:system|machine|motor} [stops]. || {1:আলো লাল হলে|অ্যালার্ম বাজলে|দরজা খুললে|যন্ত্র গরম হলে} {2:সিস্টেমটি|যন্ত্রটি|মোটরটি} থেমে যায়। || stop ; stopping ; would stopped
People [get] {1:tired|ill|angry|weak} if they do not {2:sleep|eat} well. || ভালোভাবে না {2:ঘুমালে|খেলে} মানুষ {1:ক্লান্ত|অসুস্থ|রাগান্বিত|দুর্বল} হয়ে যায়। || gets ; getting ; would got
## B
If it [rains], {1:we will stay at home|the match will be cancelled|I will take a taxi|they will not come}. || বৃষ্টি হলে {1:আমরা বাড়িতে থাকব|খেলা বাতিল হবে|আমি ট্যাক্সি নেব|তারা আসবে না}। || will rain ; would rain ; rain
If you {1:work hard|start early|practise daily|listen carefully}, you [will pass] {2:the exam|the test}. || তুমি {1:পরিশ্রম করলে|আগে শুরু করলে|প্রতিদিন অনুশীলন করলে|মন দিয়ে শুনলে} {2:পরীক্ষায়|টেস্টে} পাস করবে। || would passed ; passed ; will passing
If {1:he|she|Rahim|the manager} [comes], I will {2:tell you|be happy|go home}. || {1:সে (ছেলে)|সে (মেয়ে)|রহিম|ব্যবস্থাপক} এলে আমি {2:তোমাকে জানাব|খুশি হব|বাড়ি যাব}। || will come ; come ; would come
If prices rise, people [will buy] {1:less food|fewer cars|cheaper clothes|less meat}. || দাম বাড়লে মানুষ {1:কম খাবার|কম গাড়ি|সস্তা কাপড়|কম মাংস} কিনবে। || would bought ; bought ; will buying
## C
If I [were] {1:you|rich|taller|a teacher}, I would {2:take the job|travel more|help them}. || আমি {1:তুমি|ধনী|আরও লম্বা|শিক্ষক} হলে {2:চাকরিটা নিতাম|আরও ভ্রমণ করতাম|তাদের সাহায্য করতাম}। || am ; will be ; would be
If {1:she|he|Rina} [had] more {2:time|money}, {1:she|he|Rina} would {3:study abroad|buy a house}. || {1:তার (মেয়ে)|তার (ছেলে)|রিনার} আরও {2:সময়|টাকা} থাকলে সে {3:বিদেশে পড়ত|একটি বাড়ি কিনত}। || has ; will have ; would have
If buses were {1:free|faster|cheaper|cleaner}, more people [would use] them. || বাস {1:বিনামূল্যে|আরও দ্রুত|আরও সস্তা|আরও পরিষ্কার} হলে আরও মানুষ ব্যবহার করত। || will use ; would used ; use
What would you do if you [won] {1:a prize|the lottery|a car|the game}? || তুমি {1:পুরস্কার|লটারি|গাড়ি|খেলা} জিতলে কী করতে? || win ; will win ; would win
## D
If {1:he|she|they} [had studied], {1:he|she|they} would have passed the {2:exam|test}. || {1:সে (ছেলে)|সে (মেয়ে)|তারা} পড়লে {2:পরীক্ষায়|টেস্টে} পাস করত। || studied ; has studied ; would have studied
If I had {1:known|seen the sign|left early|had a map}, I [would have come] on time. || আমি {1:জানলে|সাইনটা দেখলে|আগে বের হলে|মানচিত্র পেলে} সময়মতো আসতাম। || would come yesterday ; will have come ; would had come
If they had {1:asked|called|told us|waited}, we [would have helped] {2:them|the family}. || তারা {1:চাইলে|ফোন করলে|আমাদের বললে|অপেক্ষা করলে} আমরা {2:তাদের|পরিবারটিকে} সাহায্য করতাম। || will help ; would have help ; will have helped
If the {1:driver|captain|pilot} had been careful, the accident [would not have happened=wouldn't have happened]. || {1:চালক|ক্যাপ্টেন|পাইলট} সাবধান হলে দুর্ঘটনাটি ঘটত না। || will not happen ; would not have happen ; had not happened
## E
[Unless] you {1:hurry|leave now|run|take a taxi}, you will {2:miss the bus|be late}. || {1:তাড়াতাড়ি না করলে|এখন বের না হলে|না দৌড়ালে|ট্যাক্সি না নিলে} তুমি {2:বাস মিস করবে|দেরি করবে}। || If ; Because ; So that
You can {1:use my car|borrow the book|stay here|join us} [as long as] you {2:are careful|follow the rules}. || তুমি {2:সাবধান থাকলে|নিয়ম মানলে} {1:আমার গাড়ি ব্যবহার করতে|বইটি ধার নিতে|এখানে থাকতে|আমাদের সাথে যোগ দিতে} পারো। || unless ; although ; so that
[Unless] we {1:act now|plant trees|save water|change our habits}, the problem will get worse. || আমরা {1:এখন কাজ না করলে|গাছ না লাগালে|পানি না বাঁচালে|অভ্যাস না বদলালে} সমস্যাটি আরও খারাপ হবে। || If ; As long as ; Provided that
Bring an umbrella [in case] it {1:rains|snows}. || {1:বৃষ্টি হতে পারে|তুষার পড়তে পারে}, তাই ছাতা আনো। || unless ; although ; so
# sent
## A
{1:Many children|Some workers|Most tourists|Few people} {2:walk to the centre|live near the river}. || {1:অনেক শিশু|কিছু শ্রমিক|অধিকাংশ পর্যটক|অল্প মানুষ} {2:হেঁটে কেন্দ্রে যায়|নদীর কাছে থাকে}। || TYPE Simple
{1:The price fell|The shop closed|The road was wide}, {2:but nobody was happy|and people went home}. || {1:দাম কমল|দোকান বন্ধ হলো|রাস্তাটি চওড়া ছিল}, {2:কিন্তু কেউ খুশি ছিল না|আর মানুষ বাড়ি গেল}। || TYPE Compound
{1:We stayed inside|The game stopped|They took a taxi} {2:because it was raining|when the storm began}. || {2:বৃষ্টি হচ্ছিল বলে|ঝড় শুরু হলে} {1:আমরা ভেতরে ছিলাম|খেলা থেমে গেল|তারা ট্যাক্সি নিল}। || TYPE Complex
{1:Although it was late|If the bus is full|After the class ended}, {2:the shop was open|people had to wait}. || {1:যদিও দেরি হয়েছিল|বাস ভরা থাকলে|ক্লাস শেষ হওয়ার পর}, {2:দোকান খোলা ছিল|মানুষকে অপেক্ষা করতে হয়েছিল}। || TYPE Complex
Despite the {1:rain|noise|cold|cost}, {2:the event was a success|many people came}. || {1:বৃষ্টি|শব্দ|ঠান্ডা|খরচ} সত্ত্বেও {2:অনুষ্ঠানটি সফল হয়েছিল|অনেক মানুষ এসেছিল}। || TYPE Simple
{1:You can take the bus|We can meet here|She may call you}, {2:or you can wait|so do not worry}. || {1:বাস নিতে পারো|আমরা এখানে দেখা করতে পারি|সে তোমাকে ফোন করতে পারে}, {2:অথবা অপেক্ষা করতে পারো|তাই চিন্তা কোরো না}। || TYPE Compound
People who {1:exercise|sleep well|eat fruit|read often} {2:feel better|live longer}. || যারা {1:ব্যায়াম করে|ভালো ঘুমায়|ফল খায়|প্রায়ই পড়ে} তারা {2:ভালো বোধ করে|বেশি দিন বাঁচে}। || TYPE Complex
{1:Walking every day|Learning a language|Eating too much sugar|Working at night} {2:changes the body|affects the brain}. || {1:প্রতিদিন হাঁটা|ভাষা শেখা|বেশি চিনি খাওয়া|রাতে কাজ করা} {2:শরীর বদলে দেয়|মস্তিষ্কে প্রভাব ফেলে}। || TYPE Simple
## B
It was {1:cold|late|raining|dark}, [so] we {2:went home|stayed inside}. || {1:ঠান্ডা ছিল|দেরি হয়েছিল|বৃষ্টি হচ্ছিল|অন্ধকার ছিল}, তাই আমরা {2:বাড়ি গেলাম|ভেতরে থাকলাম}। || because ; although ; or
The {1:hotel|room|flat|car} is small, [but] it is {2:comfortable|very clean}. || {1:হোটেলটি|ঘরটি|ফ্ল্যাটটি|গাড়িটি} ছোট, কিন্তু {2:আরামদায়ক|খুব পরিষ্কার}। || or ; because ; so that
{1:Hurry|Study|Run|Start now}, [or] you will {2:be late|fail}. || {1:তাড়াতাড়ি করো|পড়ো|দৌড়াও|এখনই শুরু করো}, নাহলে তুমি {2:দেরি করবে|ব্যর্থ হবে}। || but ; because ; although
Cars are {1:useful|fast|convenient}; [however], they {2:cause pollution|are expensive}. || গাড়ি {1:কাজের|দ্রুত|সুবিধাজনক}; তবে {2:দূষণ ঘটায়|ব্যয়বহুল}। || because ; although ; so that
## C
[Although=Though] {1:he was|she was|they were} {2:tired|ill}, {1:he|she|they} went to work. || {2:ক্লান্ত|অসুস্থ} হলেও {1:সে (ছেলে)|সে (মেয়ে)|তারা} কাজে গিয়েছিল। || Despite ; Because of ; But
[Despite] the {1:rain|cold|noise|traffic}, we {2:arrived on time|enjoyed the day}. || {1:বৃষ্টি|ঠান্ডা|শব্দ|যানজট} সত্ত্বেও আমরা {2:সময়মতো পৌঁছেছি|দিনটা উপভোগ করেছি}। || Although ; Because ; However
We were late [because of] the {1:rain|traffic|accident|storm|strike}. || {1:বৃষ্টির|যানজটের|দুর্ঘটনার|ঝড়ের|ধর্মঘটের} কারণে আমাদের দেরি হয়েছিল। || because ; although ; despite of
The figure for {1:Italy|Japan|tea|men} rose, [while=whereas] the figure for {1:Spain|China|coffee|women} fell. || {1:ইতালির|জাপানের|চায়ের|পুরুষদের} সংখ্যা বেড়েছিল, অন্যদিকে {1:স্পেনের|চীনের|কফির|নারীদের} সংখ্যা কমেছিল। || because of ; despite ; unless
## D
The {1:man|woman|student|doctor} [who=that] {2:called|helped me|came late} is here. || যে {1:লোকটি|মহিলাটি|ছাত্রটি|ডাক্তারটি} {2:ফোন করেছিল|আমাকে সাহায্য করেছিল|দেরিতে এসেছিল} সে এখানে। || which ; where ; whose
The {1:book|phone|car|film} [which=that] I {2:bought|liked|chose} was expensive. || যে {1:বইটি|ফোনটি|গাড়িটি|ছবিটি} আমি {2:কিনেছিলাম|পছন্দ করেছিলাম|বেছে নিয়েছিলাম} সেটি দামি ছিল। || who ; where ; whose
This is the {1:town|school|house|village} [where] {2:I grew up|we met}. || এটি সেই {1:শহর|স্কুল|বাড়ি|গ্রাম} যেখানে {2:আমি বড় হয়েছি|আমাদের দেখা হয়েছিল}। || which ; who ; whose
I met a {1:boy|girl|writer|farmer} [whose] {2:father is a pilot|house was destroyed}. || আমার এমন এক {1:ছেলের|মেয়ের|লেখকের|কৃষকের} সাথে দেখা হলো যার {2:বাবা পাইলট|বাড়ি ধ্বংস হয়েছিল}। || who ; which ; where
## E
He is [so] {1:weak|ill|tired|old} that he cannot {2:walk|work}. || সে এত {1:দুর্বল|অসুস্থ|ক্লান্ত|বৃদ্ধ} যে {2:হাঁটতে|কাজ করতে} পারে না। || too ; very ; such || Complex করো: He is too {1:weak|ill|tired|old} to {2:walk|work}.
[Because of=Due to=Owing to] the {1:flood|storm|fire|strike}, the {2:match|show} was cancelled. || {1:বন্যার|ঝড়ের|আগুনের|ধর্মঘটের} কারণে {2:খেলা|অনুষ্ঠান} বাতিল হয়েছিল। || Because ; Although ; Despite of || Simple করো: There was a {1:flood|storm|fire|strike}, so the {2:match|show} was cancelled.
[Seeing] the {1:police|dog|fire|tiger}, he {2:ran away|shouted}. || {1:পুলিশ|কুকুর|আগুন|বাঘ} দেখে সে {2:পালিয়ে গেল|চিৎকার করল}। || Saw ; See ; He saw || Simple করো: He saw the {1:police|dog|fire|tiger} and {2:ran away|shouted}.
He worked hard [to] {1:win|succeed|earn more|pass the exam}. || সে {1:জিততে|সফল হতে|বেশি আয় করতে|পরীক্ষায় পাস করতে} কঠোর পরিশ্রম করেছিল। || for ; so ; that || Simple করো: He worked hard so that he could {1:win|succeed|earn more|pass the exam}.
[Without] {1:working hard|practice|help|a plan}, you cannot {2:succeed|finish}. || {1:পরিশ্রম|অনুশীলন|সাহায্য|পরিকল্পনা} ছাড়া তুমি {2:সফল হতে|শেষ করতে} পারবে না। || Unless ; Although ; Because
# degree
## A
{1:Trains|Cars|Planes} are [faster] than {2:buses|bicycles|boats}. || {1:ট্রেন|গাড়ি|বিমান} {2:বাসের|সাইকেলের|নৌকার} চেয়ে দ্রুত। || fast ; more faster ; fastest
{1:Health|Education|Safety|Time} is [more important] than {2:money|speed}. || {1:স্বাস্থ্য|শিক্ষা|নিরাপত্তা|সময়} {2:টাকার|গতির} চেয়ে বেশি গুরুত্বপূর্ণ। || importanter ; most important ; important
The {1:hotel|car|ticket|flat} was [much cheaper] than {2:I expected|the others}. || {1:হোটেলটি|গাড়িটি|টিকিটটি|ফ্ল্যাটটি} {2:আমার ধারণার|অন্যগুলোর} চেয়ে অনেক সস্তা ছিল। || very cheaper ; more cheaper ; much cheap
The figure for {1:men|Japan|coffee|2010} was [slightly higher] than that for {1:women|Italy|tea|2005}. || {1:পুরুষদের|জাপানের|কফির|২০১০ এর} সংখ্যা {1:নারীদের|ইতালির|চায়ের|২০০৫ এর} চেয়ে সামান্য বেশি ছিল। || slightly high ; very higher ; slightly highest
## B
This is [the largest] {1:city|lake|park|school} in {2:the country|the region}. || এটি {2:দেশের|অঞ্চলের} সবচেয়ে বড় {1:শহর|হ্রদ|পার্ক|স্কুল}। || the larger ; largest ; the most large
It was the [most expensive] {1:hotel|car|house|ticket} {2:on the list|of all}. || এটি {2:তালিকার|সবগুলোর মধ্যে} সবচেয়ে দামি {1:হোটেল|গাড়ি|বাড়ি|টিকিট} ছিল। || expensivest ; more expensive ; most expensivest
{1:Japan|Italy|Tea|Bus travel} had the [highest] figure in {2:2005|1990}. || {2:২০০৫|১৯৯০} সালে {1:জাপানের|ইতালির|চায়ের|বাস ভ্রমণের} সংখ্যা সবচেয়ে বেশি ছিল। || higher ; most high ; most highest
It is one of the [oldest] {1:cities|bridges|churches|schools} in {2:Europe|Asia}. || এটি {2:ইউরোপের|এশিয়ার} সবচেয়ে পুরোনো {1:শহরগুলোর|সেতুগুলোর|গির্জাগুলোর|স্কুলগুলোর} একটি। || older ; most oldest ; old
## C
{1:Dhaka|This road|The market|The station} is [as busy as] {2:Delhi|before|the city centre}. || {1:ঢাকা|এই রাস্তা|বাজারটি|স্টেশনটি} {2:দিল্লির|আগের|শহরের কেন্দ্রের} মতোই ব্যস্ত। || as busy than ; so busy than ; as busier as
{1:The bus|This hotel|The new phone|The course} is not as {2:expensive|good} [as] the others. || {1:বাসটি|এই হোটেলটি|নতুন ফোনটি|কোর্সটি} অন্যগুলোর মতো {2:দামি|ভালো} নয়। || than ; so ; from
The figure was [twice] as {1:high|large|great} as {2:in 2000|that for men}. || সংখ্যাটি {2:২০০০ সালের|পুরুষদের} তুলনায় দ্বিগুণ {1:উঁচু|বড়|বেশি} ছিল। || two time ; double than ; second
## D
The {1:second|new|last|other} {2:plan|film|answer} was [better] than the first. || {1:দ্বিতীয়|নতুন|শেষ|অন্য} {2:পরিকল্পনাটি|ছবিটি|উত্তরটি} প্রথমটির চেয়ে ভালো ছিল। || gooder ; more better ; best
{1:Traffic|Pollution|The weather|Noise} is [worse] {2:today|this year} than before. || {1:যানজট|দূষণ|আবহাওয়া|শব্দ} {2:আজ|এ বছর} আগের চেয়ে খারাপ। || badder ; more worse ; worst
{1:Men|Teenagers|Workers|Children} spent [less] time {2:on sport|on reading} than women. || {1:পুরুষরা|কিশোররা|শ্রমিকরা|শিশুরা} নারীদের চেয়ে {2:খেলায়|পড়ায়} কম সময় ব্যয় করত। || fewer ; littler ; least
This is the [best] {1:book|film|meal|advice} I have ever {2:had|had}. || এটি আমার পাওয়া সেরা {1:বই|ছবি|খাবার|পরামর্শ}। || better ; goodest ; most good
## E
{1:Rahim|Rina|My cousin} is [taller than] any other {2:student|person} in the {3:class|group}. || {1:রহিম|রিনা|আমার চাচাতো ভাই} {3:ক্লাসের|দলের} অন্য যে কোনো {2:ছাত্রের|মানুষের} চেয়ে লম্বা। || the tallest ; as tall ; tallest than || Comparative করো: {1:Rahim|Rina|My cousin} is the tallest {2:student|person} in the {3:class|group}.
No other {1:city|river|school|building} is [as big as] this one. || আর কোনো {1:শহর|নদী|স্কুল|ভবন} এটির মতো বড় নয়। || bigger as ; as bigger as ; so big than || Positive করো: This is the biggest {1:city|river|school|building}.
The more you {1:read|practise|listen|write}, [the more] you {2:learn|improve}. || যত {1:পড়বে|অনুশীলন করবে|শুনবে|লিখবে}, তত {2:শিখবে|উন্নতি করবে}। || more ; the most ; most
{1:Gold|Silver|Copper} is [one of the most] useful {2:metals|materials}. || {1:সোনা|রুপা|তামা} সবচেয়ে কাজের {2:ধাতুগুলোর|উপাদানগুলোর} একটি। || one of most ; the one most ; one of the more || Superlative করো: Very few {2:metals|materials} are as useful as {1:gold|silver|copper}.
`;
// more rules for each lesson, so that the whole of each topic is covered
const MORE_RULES = `
# base
## A
> প্রশ্ন ও না: am/is/are সামনে আসে, not পরে বসে => Is she busy? She is not busy. => সে কি ব্যস্ত? সে ব্যস্ত নয়।
> অতীতে am/is → was, are → were => They were late. => তারা দেরি করেছিল।
> সময়, দূরত্ব, আবহাওয়া বলতে It is => It is ten o'clock. => এখন দশটা বাজে।
## B
> না বলতে: do not have / does not have => He does not have a car. => তার গাড়ি নেই।
> অতীতে সবার সাথে had => We had a big house. => আমাদের একটি বড় বাড়ি ছিল।
> এর আরেক অর্থ খাওয়া, অভিজ্ঞতা => We had lunch at one. => আমরা একটায় দুপুরের খাবার খেয়েছি।
## C
> শেষে s, sh, ch, x, o থাকলে es => He watches, she goes => দেখে, যায়
> শেষে ব্যঞ্জন + y থাকলে ies => study → studies, but play → plays => পড়ে, খেলে
> usually, often, always, never বসে মূল verb এর আগে, be এর পরে => She often walks. She is never late. => সে প্রায়ই হাঁটে। সে কখনো দেরি করে না।
## D
> অতীতে সবার সাথে did not + V1 => I did not see him. => আমি তাকে দেখিনি।
> ভবিষ্যতে will not (won't) => They will not come. => তারা আসবে না।
> একটা sentence এ দুইবার না নয় => I have no money. / I do not have any money. => আমার কোনো টাকা নেই।
## E
> কে বা কী নিজেই subject হলে do লাগে না => Who lives here? => এখানে কে থাকে?
> How much (গোনা যায় না), How many (গোনা যায়), How long, How often => How often do you read? => তুমি কত ঘন ঘন পড়ো?
> শেষে ছোট প্রশ্ন (tag): হ্যাঁ হলে না-প্রশ্ন, না হলে হ্যাঁ-প্রশ্ন => You like tea, don't you? => তুমি চা পছন্দ করো, তাই না?
## F
> noun এর শেষ: -tion, -ment, -ness, -ity, -ance => education, movement, kindness, ability => শিক্ষা, নড়াচড়া, দয়া, সামর্থ্য
> adjective এর শেষ: -ful, -less, -ous, -ive, -al, -able => useful, careless, dangerous => কাজের, অসাবধান, বিপজ্জনক
> adjective + ly = adverb, তবে fast, hard, late একই থাকে => He works hard. => সে কঠোর পরিশ্রম করে।
> feel, look, seem, become, smell এর পরে adjective => She looks happy. => তাকে খুশি দেখাচ্ছে।
# art
## A
> প্রথমবার বা যেকোনো একটা বোঝালে a/an => I saw a dog. => আমি একটি কুকুর দেখেছি।
> প্রতি বোঝাতেও a/an => twice a week, 50 km an hour => সপ্তাহে দুবার, ঘণ্টায় ৫০ কিমি
> সংক্ষেপে উচ্চারণ দেখো => an MP, an IELTS score, a UN report => একজন এমপি, একটি আইইএলটিএস স্কোর
## B
> নদী, সাগর, পর্বতমালা, মরুভূমি, কিছু দেশের আগে the => the Padma, the Himalayas, the UK, the USA => পদ্মা, হিমালয়
> দেশ, শহর, ভাষা, খেলা, খাবারের আগে the নয় => Bangladesh, English, football, lunch => বাংলাদেশ, ইংরেজি
> the + adjective = একটা শ্রেণির মানুষ => the poor, the elderly => দরিদ্ররা, বয়স্করা
> only, first, last, same এর আগে the => the first time, the same day => প্রথমবার, একই দিন
## C
> নিজে নিজে: myself, yourself, himself, herself, itself, ourselves, themselves => I did it myself. => আমি নিজেই করেছি।
> one / ones আগের noun এর বদলে => I like the red one. => আমার লালটা পছন্দ।
> কে করছে জানা না থাকলে they/their একজনের জন্যও চলে => Someone left their bag. => কেউ তার ব্যাগ ফেলে গেছে।
> each other = পরস্পর => They help each other. => তারা পরস্পরকে সাহায্য করে।
## D
> -s, -sh, -ch, -x হলে es; f/fe → ves => boxes, knives, leaves => বাক্স, ছুরি, পাতা
> অনিয়মিত: foot-feet, tooth-teeth, mouse-mice => two feet => দুই পা
> একই থাকে: sheep, fish, series, species => three species => তিনটি প্রজাতি
> সংখ্যার পরে hundred, million এ s নয় => two million people => বিশ লাখ মানুষ
## E
> a few / a little = কিছু আছে, few / little = প্রায় নেই => I have a few friends. / I have few friends. => আমার কয়েকজন বন্ধু আছে। / প্রায় নেই।
> some হ্যাঁ বাক্যে, any না ও প্রশ্নে => I don't have any money. => আমার কোনো টাকা নেই।
> a lot of দুই ক্ষেত্রেই চলে => a lot of cars, a lot of water => অনেক গাড়ি, অনেক পানি
> number of + গোনা যায়, amount of + গোনা যায় না => the number of cars, the amount of water => গাড়ির সংখ্যা, পানির পরিমাণ
# prep
## A
> ছুটি/ঋতু/দিনের ভাগ: at night, at the weekend, in summer, in the morning => I read at night. => আমি রাতে পড়ি।
> by = এর মধ্যে (শেষ সময়), until = পর্যন্ত চলতে থাকা => Finish by Friday. Wait until Friday. => শুক্রবারের মধ্যে শেষ করো।
> during + noun, while + sentence => during the film / while I was sleeping => ছবির সময় / আমি যখন ঘুমাচ্ছিলাম
> last, next, this, every এর আগে preposition লাগে না => I saw him last Monday. => গত সোমবার তাকে দেখেছি।
## B
> to = কোথায় যাওয়া, into = ভেতরে ঢোকা, from = কোথা থেকে => She went into the room. => সে ঘরে ঢুকল।
> between = দুইয়ের মাঝে, among = অনেকের মাঝে => among the trees => গাছগুলোর মাঝে
> above/below, over/under, behind, in front of, next to, opposite => The lift is behind you. => লিফট তোমার পেছনে।
> home, here, there, abroad এর আগে to নয় => He went home. => সে বাড়ি গেল।
## D
> between ... and, from ... to => between 2000 and 2010 => ২০০০ থেকে ২০১০ এর মধ্যে
> noun এ: an increase of 10% (কতটুকু), an increase in sales (কিসে) => There was a fall of 5% in prices. => দাম ৫% কমেছিল।
> account for, stand at, peak at, reach (preposition ছাড়া) => Coal accounted for 40%. => কয়লা ছিল ৪০%।
## E
> reason for, need for, cause of, advantage of, example of => the cause of the fire => আগুনের কারণ
> attitude to, damage to, access to, answer to => damage to the road => রাস্তার ক্ষতি
> difference between, relationship between => the difference between them => তাদের মধ্যে পার্থক্য
> research on/into, interest in, belief in => research into cancer => ক্যান্সার গবেষণা
## F
> similar to, married to, used to, addicted to => Her bag is similar to mine. => তার ব্যাগ আমারটার মতো।
> afraid of, full of, proud of, capable of => She is afraid of dogs. => সে কুকুর ভয় পায়।
> worried about, angry with (মানুষ), angry about (বিষয়) => I am worried about the test. => আমি পরীক্ষা নিয়ে চিন্তিত।
> preposition এর পরে verb হলে V-ing => She is good at cooking. => সে রান্নায় ভালো।
## G
> listen to, wait for, look for, look after, look at => Look after the child. => শিশুটির যত্ন নাও।
> belong to, contribute to, object to, lead to => This belongs to me. => এটা আমার।
> suffer from, benefit from, prevent ... from + V-ing => Rain prevented us from going. => বৃষ্টি আমাদের যেতে দেয়নি।
> discuss, enter, reach, marry, contact এর পরে preposition নয় => Contact the office. => অফিসে যোগাযোগ করো।
# sva
## A
> I আর you এর সাথে V1, he/she/it এর সাথে V+s => You write. He writes. => তুমি লেখো। সে লেখে।
> modal এর পরে কখনো s নয় => She can swim. => সে সাঁতার কাটতে পারে।
> অতীতে শুধু was/were আলাদা, বাকি verb সবার সাথে একই => He went. They went. => সে গেল। তারা গেল।
## B
> who/which/that এর verb আগের noun অনুযায়ী => The man who lives here / The men who live here => যে লোক এখানে থাকে
> as well as, together with, including subject বদলায় না => The boy, as well as his friends, is late. => ছেলেটি ও তার বন্ধুরা দেরি করেছে।
> V-ing বা what দিয়ে শুরু subject একবচন => Eating fruit is healthy. => ফল খাওয়া স্বাস্থ্যকর।
## C
> either of, neither of, each of, one of + বহুবচন noun + একবচন verb => Each of the boys has a bike. => প্রতিটি ছেলের সাইকেল আছে।
> all, some, most, none, half: of এর পরের noun দেখো => Some of the water is dirty. Some of the shops are closed. => কিছু পানি নোংরা। কিছু দোকান বন্ধ।
> many a + একবচন => Many a student makes this mistake. => অনেক ছাত্রই এই ভুল করে।
## D
> শতাংশ ও ভগ্নাংশে of এর পরের noun দেখো => 30% of the people are old. 30% of the land is dry. => ৩০% মানুষ বয়স্ক।
> the majority of + বহুবচন noun + বহুবচন verb => The majority of workers live nearby. => অধিকাংশ শ্রমিক কাছে থাকে।
> the percentage/proportion of ... + একবচন => The proportion of women is higher. => নারীদের অনুপাত বেশি।
## E
> not only ... but also: কাছের subject => Not only he but also his friends were there. => শুধু সে নয়, তার বন্ধুরাও ছিল।
> একই জিনিস বা মানুষ হলে and থাকলেও একবচন => Bread and butter is my breakfast. => রুটি-মাখন আমার নাস্তা।
> There is/are তে প্রথম noun অনুযায়ী => There is a pen and two books. => একটি কলম ও দুটি বই আছে।
## F
> homework, luggage, furniture, work, money, knowledge একবচন => The furniture is old. => আসবাবপত্র পুরোনো।
> economics, physics, politics, news দেখতে বহুবচন, আসলে একবচন => Economics is hard. => অর্থনীতি কঠিন।
> scissors, trousers, glasses, clothes বহুবচন => My glasses are broken. => আমার চশমা ভাঙা।
> team, family, government: একবচন নিরাপদ => The government has a plan. => সরকারের একটি পরিকল্পনা আছে।
# narr
## A
> must → had to, may → might, shall → should => He said, "I must go." / He said that he had to go. => সে বলল তাকে যেতে হবে।
> would, could, might, should, had + V3 বদলায় না => She said she could come. => সে বলল সে আসতে পারে।
> reporting verb present হলে tense বদলায় না => He says that he is ill. => সে বলে সে অসুস্থ।
> pronoun: I বক্তা অনুযায়ী, you শ্রোতা অনুযায়ী বদলায় => He said to me, "I like you." / He told me that he liked me. => সে বলল সে আমাকে পছন্দ করে।
## B
> this → that, these → those, here → there => He said, "I like this." / He said that he liked that. => সে বলল ওটা তার পছন্দ।
> tonight → that night, last night → the previous night => She said that she had slept badly the previous night. => সে বলল আগের রাতে তার ভালো ঘুম হয়নি।
> next week → the following week => They said they would leave the following week. => তারা বলল পরের সপ্তাহে যাবে।
> কথাটা এখনো সত্য বা একই দিন বলা হলে সময়ের শব্দ না বদলালেও চলে => He said today that he will come tomorrow. => সে আজ বলেছে কাল আসবে।
## C
> প্রশ্ন চিহ্ন উঠে যায়, that বসে না => He asked what I wanted. => সে জিজ্ঞেস করল আমি কী চাই।
> who, what নিজে subject হলে ক্রম বদলায় না => She asked who had come. => সে জিজ্ঞেস করল কে এসেছে।
> I wonder, Do you know, Could you tell me এর পরেও subject আগে => Do you know what time it is? => কয়টা বাজে জানো?
## D
> order, command, request, beg, warn, invite + object + to + V1 => She invited us to stay. => সে আমাদের থাকতে আমন্ত্রণ জানাল।
> warn, tell + not to => He warned me not to swim. => সে আমাকে সাঁতার না কাটতে সতর্ক করল।
> suggest, recommend + V-ing বা that + subject + should => I recommend taking a taxi. => আমি ট্যাক্সি নেওয়ার পরামর্শ দিই।
> বিস্ময়: exclaimed with joy/sorrow that => He exclaimed with joy that they had won. => সে আনন্দে বলল তারা জিতেছে।
## E
> claim (প্রমাণ নেই), state (শুধু বলা), admit (স্বীকার), deny (অস্বীকার), doubt (সন্দেহ) => He denied taking it. => সে নেওয়ার কথা অস্বীকার করল।
> admit, deny + V-ing; agree, refuse, promise, offer + to + V1 => She refused to pay. => সে টাকা দিতে অস্বীকার করল।
> passive reporting: It is said/believed/argued that => It is argued that exams cause stress. => বলা হয় পরীক্ষা চাপ সৃষ্টি করে।
> accuse of, apologise for, thank for, insist on + V-ing => He thanked me for helping. => সে সাহায্যের জন্য ধন্যবাদ দিল।
# cond
## A
> if এর জায়গায় when বসালেও অর্থ একই থাকলে Zero => When you heat ice, it melts. => বরফ গরম করলে গলে।
> If + V1, আদেশও হয় => If you feel ill, call a doctor. => অসুস্থ লাগলে ডাক্তার ডাকো।
## B
> will এর জায়গায় can, may, might, should ও বসে => If you finish early, you can go. => আগে শেষ করলে যেতে পারো।
> If + should + V1 = যদি কখনো ঘটে => If you should need help, call me. => সাহায্য লাগলে ফোন কোরো।
> when, as soon as, until, before এর পাশেও will বসে না => I will call you when I arrive. => পৌঁছে তোমাকে ফোন করব।
## C
> would এর জায়গায় could, might ও বসে => If I had a car, I could drive you. => গাড়ি থাকলে তোমাকে পৌঁছে দিতে পারতাম।
> I wish + V2 = এখন নেই বলে আফসোস => I wish I had more time. => ইস, আমার যদি আরও সময় থাকত।
> If বাদ দিলে Were সামনে আসে => Were I rich, I would travel. => আমি ধনী হলে ভ্রমণ করতাম।
> as if, as though + V2 = যেন => He talks as if he knew everything. => সে এমনভাবে বলে যেন সব জানে।
## D
> I wish + had + V3 = অতীত নিয়ে আফসোস => I wish I had studied more. => ইস, যদি আরও পড়তাম।
> If বাদ দিলে Had সামনে আসে => Had I known, I would have come. => জানলে আসতাম।
> Mixed: অতীতের কারণ, এখনকার ফল => If I had taken the job, I would be rich now. => চাকরিটা নিলে এখন ধনী হতাম।
> would have এর জায়গায় could have, might have => He could have won. => সে জিততে পারত।
## E
> provided that, on condition that, as long as = শর্ত পূরণ হলে => You can go provided that you return early. => আগে ফিরলে যেতে পারো।
> even if = হলেও, only if = কেবল হলে => Even if it rains, we will go. => বৃষ্টি হলেও আমরা যাব।
> otherwise = নাহলে, in case = হতে পারে ভেবে => Take a map in case you get lost. => পথ হারাতে পারো, মানচিত্র নাও।
> But for + noun = না থাকলে => But for your help, I would have failed. => তোমার সাহায্য না পেলে ব্যর্থ হতাম।
# sent
## A
> Phrase এ verb নেই, clause এ subject + verb আছে => in the morning / when he came => সকালে / যখন সে এলো
> সংযোগ শব্দ দেখে চেনো: and/but/or/so/yet = Compound, because/although/if/when/who/that = Complex => I came because you called. => তুমি ডেকেছিলে তাই এসেছি।
> দুটোই থাকলে Compound-Complex => I left because I was ill, but he stayed. => আমি অসুস্থ ছিলাম তাই চলে গেলাম, কিন্তু সে থাকল।
## B
> FANBOYS: for, and, nor, but, or, yet, so; আগে comma => It was late, yet nobody left. => দেরি হয়েছিল, তবু কেউ যায়নি।
> however, therefore, moreover এর আগে full stop বা semicolon, পরে comma => It is cheap; therefore, it sells well. => সস্তা; তাই ভালো বিক্রি হয়।
> both...and, either...or, not only...but also দুই পাশে একই গঠন => He is both kind and clever. => সে দয়ালু ও চালাক।
## C
> because + sentence, because of + noun; as, since = কারণ => Since it was late, we left. => দেরি হওয়ায় চলে গেলাম।
> in spite of = despite + noun/V-ing => In spite of being ill, he came. => অসুস্থ হয়েও সে এলো।
> so that = যাতে, so...that = এত...যে => I wrote it down so that I could remember it. => মনে রাখতে লিখে রেখেছি।
> while, whereas = অন্যদিকে (Task 1 এ তুলনা) => Tea rose, whereas coffee fell. => চা বাড়ল, কফি কমল।
## D
> comma ছাড়া = কোনটা বোঝায়, comma সহ = বাড়তি তথ্য; comma থাকলে that নয় => My brother, who lives in Dhaka, is a doctor. => আমার ভাই, যে ঢাকায় থাকে, ডাক্তার।
> object হলে who/which/that বাদ দেওয়া যায় => The book I bought is good. => যে বইটি কিনেছি তা ভালো।
> whose = যার, when = যে সময়, why = যে কারণে => the day when we met => যেদিন আমাদের দেখা হয়
> ছোট করা: who is living → living, which was built → built => the bridge built in 1900 => ১৯০০ সালে তৈরি সেতু
## E
> although ↔ despite ↔ but => Despite being poor, he is happy. / He is poor, but he is happy. => গরিব হলেও সে সুখী।
> when/after ↔ V-ing / Having + V3 ↔ and => Having finished, he left. => শেষ করে সে চলে গেল।
> if...not ↔ without + V-ing ↔ or => Work, or you will fail. => কাজ করো, নাহলে ব্যর্থ হবে।
> who/which clause ↔ V-ing / with / adjective => a boy who has a hat / a boy with a hat => টুপি পরা ছেলে
# degree
## A
> এক শব্দাংশ: -er; শেষে y: -ier; ছোট স্বর + ব্যঞ্জন: শেষ অক্ষর দুইবার => big → bigger, happy → happier => বড়, সুখী
> পার্থক্য বোঝাতে much, far, a lot, slightly, a little + comparative => far more useful => অনেক বেশি কাজের
> senior, junior, superior, prefer এর পরে to => I prefer tea to coffee. => কফির চেয়ে চা পছন্দ।
> than এর পরে একই noun না লিখে that/those => The price of gold is higher than that of silver. => সোনার দাম রুপার চেয়ে বেশি।
## B
> the লাগে, তবে my, his, their থাকলে লাগে না => my best friend => আমার সেরা বন্ধু
> দল বোঝাতে of, জায়গা বোঝাতে in => the tallest of the three, the tallest in the class => তিনজনের মধ্যে, ক্লাসে
> by far, second + superlative => by far the largest, the second largest => সবচেয়ে বড়, দ্বিতীয় বৃহত্তম
## C
> not so/as ... as = কম => He is not so tall as you. => সে তোমার মতো লম্বা নয়।
> twice, three times, half + as ... as => three times as many people => তিন গুণ মানুষ
> the same ... as => the same price as before => আগের মতো একই দাম
## D
> far → farther/further → farthest/furthest => further information => আরও তথ্য
> old → older/elder → oldest/eldest (পরিবারে elder) => my elder brother => আমার বড় ভাই
> less + গোনা যায় না, fewer + গোনা যায় => less water, fewer cars => কম পানি, কম গাড়ি
## E
> Superlative: the most...  → Comparative: more ... than any other → Positive: No other ... as ... as => No other metal is as costly as gold. => আর কোনো ধাতু সোনার মতো দামি নয়।
> one of the + superlative → more ... than most other → Very few ... as ... as => Very few cities are as big as Dhaka. => খুব কম শহর ঢাকার মতো বড়।
> comparative + and + comparative = ক্রমশ => It is getting hotter and hotter. => ক্রমশ গরম বাড়ছে।
# voice
## A
> by বাদ দাও যখন কর্তা জানা নেই বা গুরুত্বপূর্ণ নয় => English is spoken here. => এখানে ইংরেজি বলা হয়।
> object দুইটা থাকলে যেকোনোটা সামনে আনা যায় => He gives me a book. / I am given a book. / A book is given to me. => আমাকে একটি বই দেওয়া হয়।
> প্রশ্ন ও না: Is it made here? It is not made here. => Is rice grown here? => এখানে কি ধান চাষ হয়?
> happen, occur, arrive, rise, belong, have, resemble এর passive হয় না => It belongs to me. => এটা আমার।
## B
> know, surprise, interest, please, contain এর পরে by নয় => He is known to me. I was surprised at the news. => সে আমার পরিচিত।
> be born সবসময় passive => I was born in 2001. => আমার জন্ম ২০০১ সালে।
> did প্রশ্ন: Was/Were + V3 => Was the letter sent? => চিঠিটি কি পাঠানো হয়েছিল?
## C
> am/is/are being + V3 (এখন), was/were being + V3 (তখন) => The road was being repaired. => রাস্তাটি মেরামত করা হচ্ছিল।
> Perfect Continuous আর Future Continuous এর passive সাধারণত ব্যবহার হয় না => They have been building it. => active ই রাখো।
## D
> had been + V3 = অতীতের আগে => The work had been finished before noon. => দুপুরের আগেই কাজ শেষ করা হয়েছিল।
> will have been + V3 = ভবিষ্যতের আগে => It will have been completed by June. => জুনের মধ্যে শেষ করা হয়ে যাবে।
> আদেশের passive: Let + object + be + V3 => Let the door be closed. => দরজাটি বন্ধ করা হোক।
## E
> অতীতে modal: should have been + V3 => It should have been checked. => এটা যাচাই করা উচিত ছিল।
> to + V1 এর passive: to be + V3 => The work needs to be done. => কাজটা করা দরকার।
> অন্যকে দিয়ে করানো: have/get + জিনিস + V3 => I had my car repaired. => আমি গাড়িটা মেরামত করিয়েছি।
> It is said that... / He is said to... => He is said to be rich. => বলা হয় সে ধনী।
## F
> be বাদ, V3 থেকে সঠিক tense এর active verb => was written → wrote, is being written → is writing => লেখা হয়েছিল → লিখেছিল
> by না থাকলে someone, people, they, we দিয়ে শুরু => The window was broken. / Someone broke the window. => কেউ জানালা ভেঙেছে।
> be এর tense ই active এর tense => has been sent → has sent => পাঠানো হয়েছে → পাঠিয়েছে
# tense
## 1
> চিরসত্য ও বিজ্ঞান => The earth moves round the sun. => পৃথিবী সূর্যের চারদিকে ঘোরে।
> বাস, ট্রেন, ক্লাসের সময়সূচি (ভবিষ্যৎ হলেও) => The train leaves at six tomorrow. => ট্রেন কাল ছয়টায় ছাড়ে।
> know, like, want, need, believe, own এ সাধারণত -ing হয় না => I know him. => আমি তাকে চিনি।
> when, if, before, after এর পাশে ভবিষ্যৎ বোঝাতেও => I will go when he comes. => সে এলে আমি যাব।
## 2
> এই সময়ের পরিবর্তন => Prices are rising. => দাম বাড়ছে।
> আগে থেকে ঠিক করা ভবিষ্যৎ => I am meeting him tomorrow. => কাল তার সাথে দেখা করছি।
> always + -ing = বিরক্তি => He is always complaining. => সে সবসময় অভিযোগ করে।
> বানান: make → making, run → running, lie → lying => He is running. => সে দৌড়াচ্ছে।
## 3
> জীবনের অভিজ্ঞতা: ever, never => Have you ever seen snow? => তুমি কি কখনো তুষার দেখেছ?
> yet না ও প্রশ্নের শেষে, already হ্যাঁ বাক্যে => He has not come yet. => সে এখনো আসেনি।
> been to = গিয়ে ফিরেছে, gone to = গেছে, ফেরেনি => She has gone to London. => সে লন্ডনে গেছে।
> yesterday, ago, in 2010 এর সাথে বসে না => I saw him yesterday. => গতকাল তাকে দেখেছি।
## 4
> since + শুরুর সময়, for + কতক্ষণ => since Monday, for three days => সোমবার থেকে, তিন দিন ধরে
> কাজ থেমেছে, কিন্তু চিহ্ন আছে => You are wet. Have you been swimming? => তুমি ভেজা। সাঁতার কাটছিলে?
> know, have, be এর সাথে Present Perfect Simple => I have known him for years. => বহু বছর ধরে তাকে চিনি।
## 5
> did থাকলে verb V1 => Did he go? He did not go. => সে কি গিয়েছিল?
> আগে করত, এখন করে না: used to + V1 => I used to smoke. => আমি আগে ধূমপান করতাম।
> পরপর ঘটা কাজ => He came, sat down and smiled. => সে এলো, বসল, হাসল।
> Task 1 এ অতীতের সাল থাকলে এটাই মূল tense => The rate fell in 1999. => ১৯৯৯ সালে হার কমেছিল।
## 6
> while + লম্বা কাজ, when + হঠাৎ কাজ => While I was reading, the phone rang. => পড়ার সময় ফোন বাজল।
> একসাথে চলা দুই কাজ => She was cooking while he was reading. => সে রান্না করছিল আর ও পড়ছিল।
> গল্পের পরিবেশ (Speaking Part 2) => The sun was shining. => সূর্য জ্বলজ্বল করছিল।
## 7
> before এর আগের অংশে, after এর পরের অংশে had + V3 => After he had eaten, he slept. => খাওয়ার পর সে ঘুমাল।
> No sooner had ... than, Hardly had ... when => No sooner had I left than it rained. => বের হতেই বৃষ্টি নামল।
> ক্রম পরিষ্কার থাকলে Past Simple ও চলে => He ate before he left. => যাওয়ার আগে খেয়েছিল।
## 8
> অতীতের ফল বা অবস্থার কারণ => He was tired because he had been running. => দৌড়াচ্ছিল বলে সে ক্লান্ত ছিল।
> know, be, have এর সাথে had + V3 => I had known her for years. => তাকে বহু বছর ধরে চিনতাম।
## 9
> আগে থেকে ঠিক করা: be going to + V1 => I am going to buy a car. => আমি গাড়ি কিনতে যাচ্ছি।
> চোখের সামনে প্রমাণ থাকলে going to => Look at the clouds! It is going to rain. => মেঘ দেখো! বৃষ্টি হবে।
> Task 1 এ পূর্বাভাস: is expected/predicted to => It is predicted to rise. => এটা বাড়বে বলে ধারণা।
> be about to = এখনই করবে => The bus is about to leave. => বাস এখনই ছাড়বে।
## 10
> ভদ্রভাবে পরিকল্পনা জিজ্ঞেস করা => Will you be using the car tonight? => আজ রাতে কি গাড়িটা লাগবে?
> ভবিষ্যতের কোনো সময়ে চলমান অবস্থা => In 2050 we will be driving electric cars. => ২০৫০ সালে বিদ্যুৎচালিত গাড়ি চালাব।
## 11
> by + সময়, by the time + present => By the time you arrive, I will have left. => তুমি আসার আগেই আমি চলে যাব।
> অনুমান বোঝাতেও => They will have arrived by now. => এতক্ষণে তারা পৌঁছে গেছে নিশ্চয়।
## 12
> by + সময় + for + কতক্ষণ, দুটোই থাকে => By May I will have been working for a year. => মে মাসে কাজের এক বছর হবে।
> know, be, have এর সাথে will have + V3 => By June I will have known him for ten years. => জুনে তাকে চেনার দশ বছর হবে।
`;
// people and things from IELTS topics: subject, more than one?, V1, he-form, -ing, V2, V3, object, more than one?
const IB = [
  ['The council', 0, 'build', 'builds', 'building', 'built', 'built', 'new homes', 1], ['Researchers', 1, 'study', 'study', 'studying', 'studied', 'studied', 'the effects of noise', 1],
  ['The company', 0, 'produce', 'produces', 'producing', 'produced', 'produced', 'electric cars', 1], ['The museum', 0, 'display', 'displays', 'displaying', 'displayed', 'displayed', 'rare paintings', 1],
  ['Farmers', 1, 'use', 'use', 'using', 'used', 'used', 'less water', 0], ['The university', 0, 'offer', 'offers', 'offering', 'offered', 'offered', 'online courses', 1],
  ['Scientists', 1, 'collect', 'collect', 'collecting', 'collected', 'collected', 'soil samples', 1], ['The government', 0, 'support', 'supports', 'supporting', 'supported', 'supported', 'small businesses', 1],
  ['Volunteers', 1, 'clean', 'clean', 'cleaning', 'cleaned', 'cleaned', 'the beach', 0], ['Engineers', 1, 'test', 'test', 'testing', 'tested', 'tested', 'the new system', 0],
  ['The school', 0, 'organise', 'organises', 'organising', 'organised', 'organised', 'science fairs', 1], ['Local people', 1, 'protect', 'protect', 'protecting', 'protected', 'protected', 'the forest', 0],
  ['The charity', 0, 'provide', 'provides', 'providing', 'provided', 'provided', 'free meals', 1], ['Many families', 1, 'recycle', 'recycle', 'recycling', 'recycled', 'recycled', 'plastic bottles', 1]];
const IT = [['every year', 'each summer', 'on a regular basis'], ['at the moment', 'right now'], ['so far this year', 'since the start of the year'], ['for ten years now', 'for several months now'], ['in 2005', 'two years ago', 'last summer'], ['when the storm began', 'at ten o\'clock last night'], ['before the law changed', 'before the visitors arrived'],
  ['for years before the law changed', 'for a month before the visitors arrived'], ['next year', 'in the near future'], ['at this time next week', 'at this time tomorrow'], ['by the end of next year', 'by 2040'], ['for a decade by 2040', 'for five years by next summer']];
const tidyUp = s => s.replace(/  +/g, ' ').replace(/ ([.,?])/g, '$1').trim();
const phrase = (t, s) => { const [a, m] = AUX[t]([s[0], '', 0, !s[1]], [s[2], s[3], s[4], s[5], s[6]]); return [...a, m].join(' '); };
// one IELTS sentence in tense t: { pre, ans, post, wrong }
function ieltsTense(t) {
  const s = pickOne(IB), time = pickOne(IT[t]), wrong = shuffle(TENSES.map((_, i) => i).filter(i => i !== t && !NEAR[t].includes(i))).map(i => phrase(i, s)).filter((x, i, a) => a.indexOf(x) === i && x !== phrase(t, s)).slice(0, 3);
  return { en: `${s[0]} [${phrase(t, s)}] ${s[7]} ${time}.`, bn: '', wrong, why: whyT(t) };
}
// ---------- after each group of tenses: questions, WH questions, negatives ----------
const TURN_TIME = TIME.map((x, t) => t === 2 ? ['yet', 'এখনো'] : x);
const WH = [['What', 'কী'], ['Why', 'কেন'], ['Where', 'কোথায়'], ['How', 'কীভাবে']];
const capital = x => x[0].toUpperCase() + x.slice(1);
// helper + the rest of the verb in tense t, and ways people get it wrong. v: V1, he-form, -ing, V2, V3
function helped(t, s, v) {
  const [aux, main] = AUX[t](s, v), one = s[3], h = aux.length ? aux[0] : t === 4 ? 'did' : one ? 'does' : 'do', rest = aux.length ? [...aux.slice(1), main] : [v[0]], head = rest.slice(0, -1), be = s[0] === 'I' ? 'am' : one ? 'is' : 'are';
  const bad = t === 0 ? [[one ? 'do' : 'does', [v[0]]], [h, [v[1] === v[0] ? v[2] : one ? v[1] : v[2]]], [be, [v[0]]]] : t === 4 ? [['did', [v[3]]], [one ? 'does' : 'do', [v[3]]], [one ? 'was' : 'were', [v[0]]]]
    : t === 8 ? [['will', [v[3]]], ['will', [v[2]]], ['will', ['to', v[0]]]] : [[h, [...head, v[0]]], [t < 4 ? one ? 'does' : 'do' : t < 8 ? 'did' : one ? 'does' : 'do', rest], [h, [...head, main === v[2] ? v[4] : v[2]]]];
  return { h, rest, bad };
}
const mid = s => /^(I|Rahim|Rina)$/.test(s[0]) ? s[0] : s[0][0].toLowerCase() + s[0].slice(1);
const turnBn = (t, s, v, form, w) => {       // Bangla of the same sentence
  const p = s[2], verb = bnS(t, s, v).split(` ${v[6]} `)[1].replace('।', ''), time = t === 2 && form !== 'neg' ? form === 'wh' ? '' : 'এর মধ্যে' : TURN_TIME[t][1], out = x => x.replace(/  +/g, ' ');
  if (form === 'neg') return `${s[1]} ${time} ${v[6]} ${[2, 4, 6].includes(t) ? (p ? v[7] : v[8]) + 'নি' : verb + ' না'}।`;
  if (form === 'do') return `${s[1]} কি ${time} ${v[6]} ${verb}?`;
  return out(w[0] === 'What' ? `${s[1]} ${time} কী ${verb}?` : `${s[1]} ${w[1]} ${time} ${v[6]} ${verb}?`);
};
// { slot, bad: [slot], tail, bn } : slot + tail is the whole sentence
function turnParts([form, g], t, s, v, time, w) {
  const { h, rest, bad } = helped(t, s, v), q = form !== 'neg', what = form === 'wh' && w[0] === 'What';
  const mk = ([a, r]) => form === 'neg' ? `${a} not ${r.join(' ')}` : `${form === 'wh' ? `${w[0]} ${a}` : capital(a)} ${mid(s)} ${r.join(' ')}`;
  const wrong = bad.map(mk); if (form === 'wh') wrong[2] = `${w[0]} ${mid(s)} ${h} ${rest.join(' ')}`; if (form === 'neg') wrong[2] = `not ${h} ${rest.join(' ')}`;
  return { pre: q ? '' : s[0] + ' ', slot: mk([h, rest]), bad: wrong, tail: `${what ? '' : ' ' + v[5]}${time ? ' ' + time : ''}${q ? '?' : '.'}`, h, rest };
}
const TURN_WHY = { do: t => `প্রশ্নে সাহায্যকারী verb সবার আগে: ${TENSES[t][4]}`, wh: t => `WH শব্দ + ${TENSES[t][4].replace(/^\S+/, x => x.toLowerCase())}`, neg: t => `না বলতে: ${TENSES[t][3]}` };
function turnQ(turn, ie, n) {
  const [form, g] = turn, t = g * 4 + (Math.random() * 4 | 0), w = pickOne(WH), why = TURN_WHY[form](t);
  if (ie) {
    const b = pickOne(IB), s = [b[0], '', 0, !b[1]], v = [...b.slice(2, 7), b[7]], x = turnParts(turn, t, s, v, pickOne(IT[t]), w);
    const slot = form === 'neg' ? `${x.slot}=${x.slot.replace('will not', "won't").replace(/^(\w+) not/, "$1n't")}` : x.slot;
    return writeIt(ask1({ en: `${x.pre}[${slot}]${x.tail}`, bn: '', wrong: x.bad, why }, ['listen', 'choose', 'fix', 'judge'][n % 4]));
  }
  const s = pickOne(form === 'neg' ? DS : DS.slice(1)), v = pickOne(DV.filter(x => x[0] !== 'read')), time = form === 'wh' && t === 2 ? '' : TURN_TIME[t][0], x = turnParts(turn, t, s, v, time, w), full = x.pre + x.slot + x.tail, bn = turnBn(t, s, v, form, w), kind = n % 5;
  const more = form === 'neg' ? [`${capital(time)} ${mid(s)} ${x.slot} ${v[5]}`, ...(t === 2 ? [`${s[0]} ${x.h} not yet ${x.rest.join(' ')} ${v[5]}`] : [])] : t === 2 ? [full.replace(' yet?', ''), full.replace(' yet?', ' already')] : [];
  if (form === 'wh' && kind === 4) {         // questions without a helper, and with when / how long
    const who = ['', 'কে', 0, 1], [a, m] = AUX[t](who, v), y = [0, 4, 8].includes(t) && n % 2 ? [`When ${x.h} ${mid(s)} ${x.rest.join(' ')} ${v[5]}?`, turnBn(t, s, v, 'wh', ['', 'কখন']).replace(` ${TURN_TIME[t][1]}`, '')] : t === 3 ? [`How long ${x.h} ${mid(s)} ${x.rest.join(' ')} ${v[5]}?`, `${s[1]} কতক্ষণ ধরে ${v[6]} ${bnS(3, s, v).split(` ${v[6]} `)[1].replace('।', '?')}`] : [`Who ${[...a, m].join(' ')} ${v[5]}${time ? ' ' + time : ''}?`, turnBn(t, who, v, 'do').replace('কে কি', 'কে').replace(' এর মধ্যে', '')];
    return { k: 'w', q: `English এ লেখো: “${y[1]}”`, a: [y[0], ...(t === 2 ? [y[0].replace(' yet?', '')] : [])], why: /^Who/.test(y[0]) ? 'Who নিজেই subject, তাই do/does/did লাগে না।' : why };
  }
  if (kind === 0 || kind === 4) return { k: 'w', q: `English এ লেখো: “${bn}”`, a: [full, ...more], why };
  if (kind === 1) { const plus = enS(t, s, v, false), y = turnParts(turn, t, s, v, '', w); return { k: 'w', q: form === 'neg' ? `Negative করো: ${plus}` : form === 'do' ? `প্রশ্ন বানাও: ${plus}` : `“${w[0]}” দিয়ে প্রশ্ন করো: ${plus}`, a: [y.pre + y.slot + y.tail], why }; }
  if (kind === 2) return { k: 'm', q: `“${bn}” এর English কোনটি?`, a: [full], opts: [full, ...x.bad.map(b => x.pre + b + x.tail)], why };
  const gap = form === 'neg' ? `${s[0]} ___ ${x.rest.join(' ')}${x.tail}` : `${form === 'wh' ? w[0] + ' ' : ''}___ ${mid(s)} ${x.rest.join(' ')}${x.tail}`;
  return { k: 'g', q: `${gap} (${bn})`, a: form === 'neg' ? [`${x.h} not`, x.h === 'will' ? "won't" : x.h === 'am' ? "'m not" : `${x.h}n't`] : [form === 'wh' ? x.h : capital(x.h)], why };
}

function ieltsVoice(k) {
  const s = pickOne(IB), be = s[8] ? 'are' : 'is', was = s[8] ? 'were' : 'was', has = s[8] ? 'have' : 'has', cap = x => x[0].toUpperCase() + x.slice(1), by = s[0][0].toLowerCase() + s[0].slice(1), [t, h] = pickOne([[[0, [be]]], [[4, [was]]], [[1, [be, 'being']], [5, [was, 'being']]], [[2, [has, 'been']], [6, ['had', 'been']]], [[8, ['will', 'be']], ['should', ['should', 'be']], ['can', ['can', 'be']], ['must', ['must', 'be']]], [[0, [be]], [4, [was]], [1, [be, 'being']], [2, [has, 'been']], [8, ['will', 'be']]]][k]);
  const time = typeof t === 'number' && k !== 5 ? pickOne(IT[t]) : '', act = typeof t === 'number' ? phrase(t, s) : `${t} ${s[2]}`, why = `Passive: ${h.join(' ')} + V3। Active: ${act}।`;
  if (k === 5) return { en: `${s[0]} [${act}] ${s[7]}.`, bn: '', src: `Active করো: ${cap(s[7])} ${h.join(' ')} ${s[6]} by ${by}.`, wrong: [`${h.join(' ')} ${s[6]}`, `${h[0]} ${s[2]}s`, `being ${s[4]}`], why };
  return { en: `${cap(s[7])} [${[...h, s[6]].join(' ')}] by ${by} ${time}.`, bn: '', wrong: [...new Set([`${h.join(' ')} ${s[4]}`, `${h.join(' ')} ${s[2]}`, `being ${s[6]}`, `${h[0]} ${s[2]}ing`])].slice(0, 3), src: '', why };
}
const FR = (() => { const out = {}; let t, u; for (const l of FRAMES_RAW.split('\n')) { if (!l.trim() || l.endsWith('SKIP')) continue; if (l.startsWith('# ')) t = l.slice(2); else if (l.startsWith('## ')) out[t + l.slice(3)] = u = []; else u.push(l.split('||').map(x => x.trim())); } return out; })();
const RULES2 = (() => { const out = {}; let t, u; for (const l of MORE_RULES.split('\n')) { if (!l.trim()) continue; if (l.startsWith('# ')) t = l.slice(2); else if (l.startsWith('## ')) out[t + l.slice(3)] = u = []; else u.push(l.slice(2).split(' => ')); } return out; })();
function fromFrame(f, why) {
  const pick = {}, fill = s => (s || '').replace(/\{(\d):([^}]*)\}/g, (_, n, list) => { const a = list.split('|'); pick[n] = pick[n] ?? (Math.random() * a.length | 0); return a[pick[n] % a.length]; });
  // slot choices are made in the English sentence first
  const en = tidyUp(fill(f[0])), bn = fill(f[1]), wrong = fill(f[2]).split(' ; '), src = fill(f[3]);
  return { en, bn, wrong, src, why };
}
// the kinds of question one sentence can give
function ask1(x, form) {
  if (/^TYPE /.test(x.wrong[0])) { const type = x.wrong[0].slice(5); return { k: 'm', q: form === 'bn' ? `“${x.en}” (${x.bn}) কোন ধরনের sentence?` : `“${x.en}” কোন ধরনের sentence?`, a: [type], opts: ['Simple', 'Compound', 'Complex', 'Compound-complex'], why: { Simple: 'finite verb একটাই, জোড়া লাগানো অংশ নেই।', Compound: 'and, but, or, so দিয়ে দুই স্বাধীন অংশ।', Complex: 'because, when, although, if, who এর মতো শব্দ দিয়ে নির্ভরশীল অংশ।' }[type] }; }
  const m = x.en.match(/^(.*?)\[(.*?)\](.*)$/), alts = m[2].split('='), put = a => tidyUp(m[1] + a + m[3]), right = put(alts[0]), gap = tidyUp(`${m[1]}___${m[3]}`), given = x.src || x.bn, why = x.why || `ঠিক: ${alts[0]}`, ctx = given ? ` (${given})` : '';
  const bad = put(pickOne(x.wrong)), start = right.split(' ')[0];
  if (form === 'full') return { k: 'm', q: x.src ? x.src : `“${x.bn}” এর English কোনটি?`, a: [right], opts: [right, ...x.wrong.map(put)], why };
  if (form === 'tick') return { k: 'm', q: `${gap}${x.bn ? ` (${x.bn})` : ''}`, a: [alts[0]], opts: [alts[0], ...x.wrong], why };
  if (form === 'type') return { k: 'g', q: `${gap} (${given})`, a: alts, why };
  if (form === 'build') return { k: 'b', q: `${x.src || `English করো: ${x.bn}`} (শুরু: ${start})`, a: alts.map(a => put(a).replace(/[.?]$/, '')), why };
  if (form === 'listen') return { k: 'a', q: `Listening: ${gap}`, a: alts, full: right, bn: x.bn, why };
  if (form === 'choose') return { k: 'm', q: `${pickOne(['Reading', 'Writing'])}: ${gap}${x.src ? ctx : ''}`, a: [alts[0]], opts: [alts[0], ...x.wrong], why };
  if (form === 'judge') { const ok = Math.random() < .5; return { k: 'm', q: `Writing: এই sentence টা ঠিক না ভুল? “${ok ? right : bad}”${ctx}`, a: [ok ? 'ঠিক' : 'ভুল'], opts: ['ঠিক', 'ভুল'], why: ok ? why : `ঠিক হবে: ${right} ${why}` }; }
  return { k: 'b', q: `Writing: ভুল ঠিক করো: ${bad}${ctx}`, a: (/^(can|must|should) be /.test(alts[0]) ? [alts[0], ...['can', 'must', 'should'].map(m => alts[0].replace(/^\w+/, m)).filter(a => a !== alts[0])] : alts).map(put), why, fix: bad };
}
const letterOf = (t, k) => (t.id === 'prep' ? 'ABDEFG' : 'ABCDEFG')[k];
const isIelts = q => /^(Listening|Reading|Writing|Text|Speaking)/.test(q.q) || q.k === 'a' || q.k === 't' || /^Listening/.test(q.why);
// test 1 is in Bangla and English, test 2 only in the ways IELTS asks
function unitTest(t, k, part, n) {
  const u = t.units[k], ie = part === 2, out = [], seen = new Set(), add = q => { const key = q.q + q.a[0]; if (!seen.has(key)) { seen.add(key); out.push(q); return true; } };
  shuffle(u.qs.filter(q => isIelts(q) === ie)).slice(0, Math.ceil(n * .4)).forEach(add);
  const frames = FR[t.id + letterOf(t, k)] || [], forms = ie ? ['listen', 'choose', 'fix', 'judge'] : ['full', 'build', 'tick', 'type'];
  const rule = u.rules ? u.rules[0][0] : '', kinds = u.tense !== undefined ? ['bn', 'pick', 'gap', 'neg', 'ask'] : k === 5 ? ['pa'] : ['ap', 'bn', 'gap', 'end'];
  for (let i = 0, tries = 0; out.length < n && tries < 3000; tries++) {
    let q; const more = !ie && tries > 900, set = more ? ['judge', 'fix'] : forms, form = set[(i + (i / Math.max(1, frames.length) | 0)) % set.length];
    if (u.turn) q = turnQ(u.turn, ie, i);
    else if (u.tense !== undefined) q = ie ? ask1(ieltsTense(u.tense), form) : tenseQ(u.tense, kinds[i % 5]);
    else if (t.id === 'voice') q = ie ? ask1(ieltsVoice(k), form) : voiceQ(pickOne(VOICE_OF[k]), kinds[i % kinds.length]);
    else { const x = fromFrame(frames[i % frames.length], rule); q = ask1(x, /^TYPE/.test(x.wrong[0]) ? (ie ? 'en' : 'bn') : form); }
    if (more) q.q = q.q.replace('Writing: ', '');
    if (t.id === 'voice') writeIt(q);
    if (add(q) || tries % 7 === 6) i++;
  }
  return shuffle(out);
}
