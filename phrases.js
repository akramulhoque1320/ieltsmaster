// ---------- Phrasal verbs and fixed phrases. Same shape as in idioms.js. Examples written for this site ----------
const PHRASE_RAW = `
## Basic | রোজকার phrasal verb
wake up | ঘুম থেকে জাগা | SDL | I usually [wake up] at six on weekdays. | সপ্তাহের কাজের দিনে আমি সাধারণত ছয়টায় ঘুম থেকে জাগি।
look for | খোঁজা | SDL | I am [looking for] a part-time job near the campus. | আমি ক্যাম্পাসের কাছে একটা খণ্ডকালীন কাজ খুঁজছি।
look after | দেখাশোনা করা | SDLW | My aunt [looks after] my children while I am at work. | আমি কাজে থাকলে খালা আমার বাচ্চাদের দেখাশোনা করেন।
turn on | চালু করা | DL | Please [turn on] the lights before the guests arrive. | অতিথিরা আসার আগে বাতিগুলো চালু করুন।
turn down | কমানো, প্রত্যাখ্যান করা | SDL | She [turned down] the job because the pay was low. | বেতন কম বলে সে চাকরিটা প্রত্যাখ্যান করেছিল।
put on | পরা | DL | Visitors must [put on] a helmet in this area. | এই এলাকায় দর্শনার্থীদের হেলমেট পরতে হবে।
take off | খুলে ফেলা, বিমান ওড়া | DL | The plane [took off] forty minutes late. | বিমানটি চল্লিশ মিনিট দেরিতে উড়েছিল।
give up | ছেড়ে দেওয়া, হাল ছাড়া | SDW | My father [gave up] smoking five years ago. | আমার বাবা পাঁচ বছর আগে ধূমপান ছেড়েছেন।
find out | জানতে পারা, খুঁজে জানা | SDLR | We need to [find out] when the library closes. | গ্রন্থাগার কখন বন্ধ হয় তা আমাদের জানতে হবে।
get up | বিছানা ছেড়ে ওঠা | SDL | It is hard to [get up] early in winter. | শীতে ভোরে বিছানা ছেড়ে ওঠা কঠিন।
throw away | ফেলে দেওয়া | SDW | Supermarkets [throw away] tonnes of fresh food every day. | সুপারমার্কেটগুলো প্রতিদিন টন টন তাজা খাবার ফেলে দেয়।
come back | ফিরে আসা | SDL | My brother will [come back] from Canada in June. | আমার ভাই জুনে কানাডা থেকে ফিরে আসবে।
run out of | শেষ হয়ে যাওয়া | SDLW | We [ran out of] petrol on the way home. | বাড়ি ফেরার পথে আমাদের পেট্রোল শেষ হয়ে গিয়েছিল।
hurry up | তাড়াতাড়ি করা | DL | [Hurry up], or we will miss the last bus. | তাড়াতাড়ি করো, নাহলে শেষ বাসটা পাব না।
grow up | বড় হওয়া | SDW | I [grew up] in a quiet village near the river. | আমি নদীর কাছে একটা শান্ত গ্রামে বড় হয়েছি।
## Basic | বাসা ও ভ্রমণ
check in | হোটেল বা বিমানে নাম লেখানো | DL | Guests can [check in] after two o'clock. | অতিথিরা দুইটার পর হোটেলে উঠতে পারেন।
check out | হোটেল ছেড়ে যাওয়া | DL | We have to [check out] before eleven tomorrow. | আগামীকাল এগারোটার আগে হোটেল ছাড়তে হবে।
set off | রওনা দেওয়া | SDL | We [set off] before sunrise to avoid the traffic. | যানজট এড়াতে আমরা সূর্য ওঠার আগে রওনা দিয়েছিলাম।
pick up | তুলে নেওয়া, আনতে যাওয়া | SDL | A driver will [pick you up] from the airport. | একজন চালক বিমানবন্দর থেকে তোমাকে তুলে নেবে।
drop off | নামিয়ে দেওয়া | DL | The taxi [dropped us off] outside the museum. | ট্যাক্সিটা আমাদের জাদুঘরের বাইরে নামিয়ে দিয়েছিল।
get on | বাসে বা ট্রেনে ওঠা | DL | Buy your ticket before you [get on] the bus. | বাসে ওঠার আগে টিকিট কিনুন।
get off | বাস বা ট্রেন থেকে নামা | DL | You should [get off] at the third stop. | তৃতীয় স্টপে নামতে হবে।
break down | নষ্ট হয়ে যাওয়া | SDL | Our car [broke down] in the middle of nowhere. | জনমানবহীন জায়গায় আমাদের গাড়ি নষ্ট হয়ে গিয়েছিল।
settle down | থিতু হওয়া | SDW | After years abroad, he [settled down] in his home town. | বহু বছর বিদেশে থেকে সে নিজের শহরে থিতু হয়েছে।
move in | নতুন বাসায় ওঠা | DL | The new tenants will [move in] next Saturday. | নতুন ভাড়াটেরা আগামী শনিবার উঠবে।
clean up | পরিষ্কার করা | SDW | Volunteers [clean up] the beach every month. | স্বেচ্ছাসেবকেরা প্রতি মাসে সৈকত পরিষ্কার করে।
see someone off | কাউকে বিদায় দিতে যাওয়া | SD | My whole family came to [see me off] at the airport. | আমাকে বিদায় দিতে পুরো পরিবার বিমানবন্দরে এসেছিল।
eat out | বাইরে খাওয়া | SDL | We [eat out] once or twice a month. | আমরা মাসে এক-দুইবার বাইরে খাই।
get around | এক জায়গা থেকে আরেক জায়গায় চলাফেরা করা | SDL | The easiest way to [get around] the city is by metro. | শহরে চলাফেরার সবচেয়ে সহজ উপায় মেট্রো।
look forward to | আগ্রহ নিয়ে অপেক্ষা করা | SDWL | I [look forward to] meeting you next week. | আগামী সপ্তাহে তোমার সাথে দেখা করার অপেক্ষায় আছি।
## Basic | ভদ্রভাবে কথা বলা
would you mind | কিছু মনে না করলে (অনুরোধ) | SDL | [Would you mind] opening the window, please? | কিছু মনে না করলে জানালাটা একটু খুলবেন?
I'm afraid | দুঃখের সাথে বলছি | SDL | [I'm afraid] the doctor is not available today. | দুঃখের সাথে বলছি, ডাক্তার আজ নেই।
hold on | একটু অপেক্ষা করা (ফোনে) | DL | Please [hold on] while I check your booking. | আপনার বুকিং দেখা পর্যন্ত একটু অপেক্ষা করুন।
put someone through to | ফোনে কারও সাথে সংযোগ দেওয়া | DL | I will [put you through to] the accounts department. | আমি আপনাকে হিসাব বিভাগের সাথে সংযোগ দিচ্ছি।
call back | আবার ফোন করা | DL | Can you [call back] in half an hour? | আধ ঘণ্টা পর আবার ফোন করতে পারবেন?
no worries | কোনো সমস্যা নেই | DL | [No worries], you can pay when you arrive. | কোনো সমস্যা নেই, এসে টাকা দিলেই হবে।
it's up to you | তোমার ইচ্ছা, তুমি ঠিক করো | SDL | We can walk or take a taxi, [it's up to you]. | হাঁটতে পারি বা ট্যাক্সি নিতে পারি, তুমি ঠিক করো।
make sense | বোঝা যাওয়া, যুক্তিসঙ্গত হওয়া | SDLW | The instructions did not [make sense] to me. | নির্দেশনাগুলো আমি বুঝতে পারিনি।
as far as I know | আমি যতদূর জানি | SDL | [As far as I know], the course starts in September. | আমি যতদূর জানি, কোর্সটা সেপ্টেম্বরে শুরু।
to be honest | সত্যি বলতে | SD | [To be honest], I am not very keen on football. | সত্যি বলতে, ফুটবল আমার তেমন পছন্দ নয়।
by the way | কথায় কথায়, ভালো কথা | SDL | [By the way], did you return the library book? | ভালো কথা, গ্রন্থাগারের বইটা ফেরত দিয়েছ?
never mind | বাদ দাও, সমস্যা নেই | DL | [Never mind], we can try again tomorrow. | বাদ দাও, কাল আবার চেষ্টা করা যাবে।
that's fine with me | আমার আপত্তি নেই | DL | Thursday morning? [That's fine with me]. | বৃহস্পতিবার সকালে? আমার আপত্তি নেই।
do me a favour | আমার একটা উপকার করা | DL | Could you [do me a favour] and post this letter? | আমার একটা উপকার করে চিঠিটা ডাকে দেবে?
sorry to bother you | বিরক্ত করার জন্য দুঃখিত | DL | [Sorry to bother you], but is this seat free? | বিরক্ত করার জন্য দুঃখিত, এই আসনটা কি খালি?
## মাঝারি | কাজ ও পড়াশোনার phrasal verb
hand in | জমা দেওয়া | SDL | Students must [hand in] their essays by Friday. | শুক্রবারের মধ্যে শিক্ষার্থীদের রচনা জমা দিতে হবে।
fill in | ফরম পূরণ করা | DL | You need to [fill in] this form in capital letters. | ফরমটা বড় হাতের অক্ষরে পূরণ করতে হবে।
catch up with | পিছিয়ে থেকে ধরে ফেলা | SDW | I missed a week and had to [catch up with] the class. | এক সপ্তাহ না গিয়ে আমাকে ক্লাসের সমান হতে খাটতে হয়েছিল।
drop out of | পড়া মাঝপথে ছেড়ে দেওয়া | SWR | Some students [drop out of] university for financial reasons. | কিছু শিক্ষার্থী টাকার অভাবে বিশ্ববিদ্যালয় ছেড়ে দেয়।
sign up for | নাম লেখানো | SDL | I [signed up for] an evening photography course. | আমি একটা সান্ধ্য ফটোগ্রাফি কোর্সে নাম লিখিয়েছি।
take over | দায়িত্ব নেওয়া | SRW | Her son will [take over] the business next year. | আগামী বছর তাঁর ছেলে ব্যবসার দায়িত্ব নেবে।
carry out | পরিচালনা করা, সম্পন্ন করা | WRL | Scientists [carried out] the survey in twelve countries. | বিজ্ঞানীরা বারোটি দেশে জরিপটি পরিচালনা করেছিলেন।
work out | হিসাব করে বের করা | SDL | We need to [work out] the total cost of the trip. | ভ্রমণের মোট খরচ হিসাব করে বের করতে হবে।
put off | পিছিয়ে দেওয়া | SDL | The meeting was [put off] until next month. | সভাটা আগামী মাস পর্যন্ত পিছিয়ে দেওয়া হয়েছে।
go over | আবার খুঁটিয়ে দেখা | SDL | Let's [go over] your answers before you submit them. | জমা দেওয়ার আগে তোমার উত্তরগুলো আবার দেখে নিই।
take on | নতুন দায়িত্ব বা কর্মী নেওয়া | SWL | The company plans to [take on] fifty new workers. | কোম্পানিটি পঞ্চাশজন নতুন কর্মী নেওয়ার পরিকল্পনা করছে।
set up | প্রতিষ্ঠা করা, চালু করা | SWRL | Two friends [set up] the website in 2010. | দুই বন্ধু ২০১০ সালে ওয়েবসাইটটি চালু করে।
note down | লিখে রাখা | SDL | Please [note down] the reference number. | রেফারেন্স নম্বরটা লিখে রাখুন।
major in | কোনো বিষয়ে মূল পড়া | SD | My cousin is [majoring in] computer science. | আমার চাচাতো ভাইয়ের মূল বিষয় কম্পিউটার বিজ্ঞান।
brush up on | পুরোনো দক্ষতা ঝালিয়ে নেওয়া | SD | I want to [brush up on] my French before the trip. | ভ্রমণের আগে আমার ফরাসি ভাষাটা ঝালিয়ে নিতে চাই।
## মাঝারি | মানুষ ও সম্পর্কের phrasal verb
get on well with | কারও সাথে ভালো সম্পর্ক থাকা | SDL | I [get on well with] all my colleagues. | সব সহকর্মীর সাথে আমার ভালো সম্পর্ক।
bring up | লালন-পালন করা | SDW | It is expensive to [bring up] children in a big city. | বড় শহরে সন্তান লালন-পালন ব্যয়বহুল।
fall out with | ঝগড়া করে সম্পর্ক খারাপ হওয়া | SD | He [fell out with] his roommate over the rent. | ভাড়া নিয়ে রুমমেটের সাথে তার ঝগড়া হয়েছিল।
make up with | ঝগড়া মিটিয়ে নেওয়া | SD | She [made up with] her sister after a week. | এক সপ্তাহ পর সে বোনের সাথে মিটমাট করে নেয়।
let someone down | কাউকে হতাশ করা, কথা না রাখা | SD | I trusted him, but he [let me down]. | তাকে বিশ্বাস করেছিলাম, কিন্তু সে আমাকে হতাশ করেছে।
rely on | নির্ভর করা | SWR | Elderly people often [rely on] their neighbours for help. | বয়স্ক মানুষ প্রায়ই সাহায্যের জন্য প্রতিবেশীর উপর নির্ভর করেন।
take after | দেখতে বা স্বভাবে কারও মতো হওয়া | SD | Everyone says I [take after] my grandfather. | সবাই বলে আমি দাদার মতো হয়েছি।
hang out with | কারও সাথে সময় কাটানো | SD | At weekends I [hang out with] my old school friends. | ছুটির দিনে আমি স্কুলের পুরোনো বন্ধুদের সাথে সময় কাটাই।
stand up for | কারও পক্ষে দাঁড়ানো | SW | Parents should teach children to [stand up for] others. | বাবা-মায়ের উচিত সন্তানকে অন্যের পক্ষে দাঁড়াতে শেখানো।
put up with | সহ্য করা | SDW | City residents have to [put up with] constant noise. | শহরের বাসিন্দাদের সারাক্ষণ শব্দ সহ্য করতে হয়।
look down on | ছোট চোখে দেখা | SW | Nobody should [look down on] manual workers. | কায়িক শ্রমিকদের কারও ছোট চোখে দেখা উচিত নয়।
cheer someone up | কারও মন ভালো করা | SD | A phone call from my mother always [cheers me up]. | মায়ের ফোন সবসময় আমার মন ভালো করে দেয়।
open up to | কারও কাছে মন খুলে বলা | SD | Teenagers rarely [open up to] their teachers. | কিশোরেরা শিক্ষকদের কাছে খুব কমই মন খুলে বলে।
fit in with | কোনো দলে মানিয়ে নেওয়া | SW | New students want to [fit in with] their classmates. | নতুন ছাত্ররা সহপাঠীদের সাথে মানিয়ে নিতে চায়।
count on | কারও উপর ভরসা রাখা | SD | You can always [count on] me in an emergency. | জরুরি সময়ে তুমি সবসময় আমার উপর ভরসা রাখতে পারো।
## মাঝারি | পরিবর্তন ও সমস্যার phrasal verb
cut down on | কমিয়ে দেওয়া | SWD | People should [cut down on] fast food. | মানুষের ফাস্ট ফুড কমিয়ে দেওয়া উচিত।
deal with | সামলানো, মোকাবিলা করা | WSRL | Governments must [deal with] the problem of plastic waste. | সরকারগুলোকে প্লাস্টিক বর্জ্যের সমস্যা মোকাবিলা করতে হবে।
come up with | নতুন ভাবনা বা উপায় বের করা | SWRL | The students [came up with] a clever solution. | শিক্ষার্থীরা একটা চমৎকার সমাধান বের করেছিল।
bring about | ঘটানো, আনা | WR | The internet has [brought about] huge changes in education. | ইন্টারনেট শিক্ষায় বিশাল পরিবর্তন এনেছে।
get rid of | দূর করা, ফেলে দেওয়া | SDW | We should [get rid of] unnecessary plastic packaging. | অপ্রয়োজনীয় প্লাস্টিকের মোড়ক আমাদের বাদ দেওয়া উচিত।
go through | কঠিন সময় পার করা | SDR | The country is [going through] an economic crisis. | দেশটি অর্থনৈতিক সংকটের মধ্য দিয়ে যাচ্ছে।
die out | বিলুপ্ত হয়ে যাওয়া | WR | Hundreds of languages may [die out] this century. | এই শতাব্দীতে শত শত ভাষা বিলুপ্ত হতে পারে।
turn into | রূপান্তরিত হওয়া বা করা | WRSL | The old factory was [turned into] an art gallery. | পুরোনো কারখানাটিকে আর্ট গ্যালারিতে পরিণত করা হয়েছিল।
keep up with | তাল মিলিয়ে চলা | SWR | Small shops cannot [keep up with] online stores. | ছোট দোকানগুলো অনলাইন দোকানের সাথে তাল মেলাতে পারে না।
end up | শেষ পর্যন্ত কোনো অবস্থায় পৌঁছানো | SDW | Most of this rubbish [ends up] in the ocean. | এই আবর্জনার বেশিরভাগ শেষ পর্যন্ত সমুদ্রে গিয়ে পড়ে।
break out | হঠাৎ শুরু হওয়া (আগুন, যুদ্ধ, রোগ) | WRL | A fire [broke out] in the kitchen last night. | গত রাতে রান্নাঘরে হঠাৎ আগুন লেগেছিল।
phase out | ধীরে ধীরে বন্ধ করে দেওয়া | WR | Many countries plan to [phase out] petrol cars. | অনেক দেশ ধীরে ধীরে পেট্রোলের গাড়ি বন্ধ করার পরিকল্পনা করছে।
use up | পুরোটা খরচ করে ফেলা | SWD | We are [using up] natural resources too quickly. | আমরা প্রাকৃতিক সম্পদ খুব দ্রুত শেষ করে ফেলছি।
adapt to | মানিয়ে নেওয়া | WSR | Animals must [adapt to] a changing climate. | প্রাণীদের বদলে যাওয়া জলবায়ুর সাথে মানিয়ে নিতে হবে।
wipe out | সম্পূর্ণ ধ্বংস করা | WR | The disease almost [wiped out] the local cattle. | রোগটি স্থানীয় গবাদি পশু প্রায় নিশ্চিহ্ন করে দিয়েছিল।
## Speaking | মত দেওয়া ও সময় নেওয়া
in my view | আমার মতে | SW | [In my view], homework should be limited. | আমার মতে, বাড়ির কাজ সীমিত হওয়া উচিত।
let me think for a second | একটু ভেবে বলি | S | [Let me think for a second], it was probably in 2015. | একটু ভেবে বলি, সম্ভবত ২০১৫ সালে ছিল।
that's an interesting question | প্রশ্নটা বেশ মজার (ভাবার সময় নিতে) | S | [That's an interesting question], and I have never considered it before. | প্রশ্নটা বেশ মজার, আগে কখনো ভাবিনি।
I'm really into | আমার খুব পছন্দ | SD | [I'm really into] cooking, especially Italian food. | রান্না আমার খুব পছন্দ, বিশেষ করে ইতালীয় খাবার।
I'm not a big fan of | আমার তেমন পছন্দ নয় | SD | [I'm not a big fan of] horror films. | ভয়ের ছবি আমার তেমন পছন্দ নয়।
if I remember correctly | ঠিক মনে থাকলে | S | [If I remember correctly], we visited the fort in spring. | ঠিক মনে থাকলে, আমরা বসন্তে দুর্গটা দেখতে গিয়েছিলাম।
it depends on | এটা নির্ভর করে | SDW | [It depends on] the weather and how busy I am. | এটা নির্ভর করে আবহাওয়া আর আমার ব্যস্ততার উপর।
I'd say that | আমি বলব যে | S | [I'd say that] most young people prefer streaming to television. | আমি বলব, বেশিরভাগ তরুণ টেলিভিশনের চেয়ে স্ট্রিমিং পছন্দ করে।
what I mean is | আমি যা বোঝাতে চাইছি তা হলো | SL | [What I mean is] that rules alone are not enough. | আমি বোঝাতে চাইছি, শুধু নিয়ম যথেষ্ট নয়।
off the top of my head | না ভেবে তাৎক্ষণিক বলতে গেলে | SD | [Off the top of my head], I can name three reasons. | তাৎক্ষণিক বলতে গেলে আমি তিনটা কারণ বলতে পারি।
the thing I like most about | যেটা আমার সবচেয়ে ভালো লাগে | S | [The thing I like most about] my town is its river. | আমার শহরের যেটা সবচেয়ে ভালো লাগে তা হলো নদীটা।
as I mentioned before | যেমন আগে বলেছি | SL | [As I mentioned before], my family is quite large. | যেমন আগে বলেছি, আমার পরিবার বেশ বড়।
I couldn't agree more | আমি পুরোপুরি একমত | SL | [I couldn't agree more], because public parks are essential. | আমি পুরোপুরি একমত, কারণ পার্ক খুব দরকারি।
it slipped my mind | আমার একদম মনে ছিল না | SD | I meant to phone you, but [it slipped my mind]. | তোমাকে ফোন করতে চেয়েছিলাম, কিন্তু একদম মনে ছিল না।
I could go on forever about | এটা নিয়ে আমি অনেকক্ষণ বলতে পারি | S | [I could go on forever about] my grandmother's cooking. | দাদির রান্না নিয়ে আমি অনেকক্ষণ বলতে পারি।
## Listening | বুকিং, ভাড়া ও ক্যাম্পাস
make a reservation | আগে থেকে আসন বা ঘর নেওয়া | LD | I would like to [make a reservation] for four people. | আমি চারজনের জন্য আসন নিতে চাই।
free of charge | বিনামূল্যে | LDW | Parking is [free of charge] after six in the evening. | সন্ধ্যা ছয়টার পর পার্কিং বিনামূল্যে।
in advance | আগে থেকে | LDW | You must book the tour two days [in advance]. | ভ্রমণটা দুই দিন আগে থেকে বুক করতে হবে।
date of birth | জন্ম তারিখ | LD | Could you tell me your [date of birth], please? | আপনার জন্ম তারিখটা বলবেন?
on foot | পায়ে হেঁটে | LDS | The gallery is only five minutes away [on foot]. | গ্যালারিটা পায়ে হেঁটে মাত্র পাঁচ মিনিট।
opposite the entrance | প্রবেশপথের উল্টো দিকে | L | The ticket office is [opposite the entrance]. | টিকিট অফিসটা প্রবেশপথের উল্টো দিকে।
pay a deposit | অগ্রিম জামানত দেওয়া | LD | Tenants have to [pay a deposit] of two hundred pounds. | ভাড়াটেদের দুইশ পাউন্ড জামানত দিতে হয়।
fully booked | সব আসন ভরা | LD | I'm sorry, the hotel is [fully booked] this weekend. | দুঃখিত, এই সপ্তাহান্তে হোটেলের সব ঘর ভরা।
out of order | বিকল | LD | The lift is [out of order], so please use the stairs. | লিফট বিকল, তাই সিঁড়ি ব্যবহার করুন।
at the latest | সবচেয়ে দেরি হলে | LD | Return the books by Monday [at the latest]. | সবচেয়ে দেরি হলে সোমবারের মধ্যে বইগুলো ফেরত দিন।
be due on | জমা বা হওয়ার তারিখ থাকা | L | The first assignment [is due on] the tenth of May. | প্রথম অ্যাসাইনমেন্ট জমার তারিখ দশই মে।
within walking distance | হেঁটে যাওয়া যায় এমন দূরত্বে | LSD | The campus is [within walking distance] of the station. | ক্যাম্পাসটা স্টেশন থেকে হেঁটে যাওয়ার দূরত্বে।
proof of identity | পরিচয়ের প্রমাণ | L | Bring [proof of identity] when you collect the card. | কার্ড নিতে আসার সময় পরিচয়ের প্রমাণ আনুন।
feel free to | নির্দ্বিধায় কিছু করা | LDS | Please [feel free to] ask questions during the tour. | ভ্রমণের সময় নির্দ্বিধায় প্রশ্ন করুন।
subject to availability | খালি থাকলে তবেই | LR | All rooms are [subject to availability]. | খালি থাকলে তবেই ঘর পাওয়া যাবে।
## সব module | জোড়া শব্দ (fixed phrases)
on purpose | ইচ্ছা করে | SDR | I am sure he did not break the glass [on purpose]. | আমি নিশ্চিত সে ইচ্ছা করে গ্লাসটা ভাঙেনি।
by accident | হঠাৎ, অনিচ্ছায় | SDR | Penicillin was discovered [by accident]. | পেনিসিলিন হঠাৎ আবিষ্কৃত হয়েছিল।
in charge of | দায়িত্বে | SLR | Mrs Khan is [in charge of] student accommodation. | মিসেস খান ছাত্রদের থাকার ব্যবস্থার দায়িত্বে আছেন।
on behalf of | কারও পক্ষ থেকে | WSL | I am writing [on behalf of] all the residents. | আমি সব বাসিন্দার পক্ষ থেকে লিখছি।
in terms of | কোনো দিক দিয়ে বিচার করলে | WSR | The two cities are similar [in terms of] size. | আকারের দিক দিয়ে শহর দুটি প্রায় একই।
regardless of | যা-ই হোক, বিবেচনা না করে | WR | Education should be free [regardless of] income. | আয় যা-ই হোক, শিক্ষা বিনামূল্যে হওয়া উচিত।
at risk | ঝুঁকিতে | WSR | Thousands of coastal homes are [at risk]. | উপকূলের হাজার হাজার বাড়ি ঝুঁকিতে আছে।
in the meantime | এর মধ্যে, ততক্ষণ | SDL | The room will be ready soon, so have some tea [in the meantime]. | ঘর শিগগির তৈরি হবে, ততক্ষণ একটু চা খান।
in person | সশরীরে | SDL | You must collect the certificate [in person]. | সনদটা সশরীরে এসে নিতে হবে।
instead of | বদলে | WSDL | More people are cycling [instead of] driving. | গাড়ি চালানোর বদলে আরও মানুষ সাইকেল চালাচ্ছে।
in favour of | পক্ষে | WS | Most residents voted [in favour of] the new park. | বেশিরভাগ বাসিন্দা নতুন পার্কের পক্ষে ভোট দিয়েছেন।
on average | গড়ে | WRL | [On average], adults sleep seven hours a night. | গড়ে বড়রা রাতে সাত ঘণ্টা ঘুমান।
in danger of | কোনো বিপদের আশঙ্কায় | WR | Many species are [in danger of] extinction. | অনেক প্রজাতি বিলুপ্তির আশঙ্কায় আছে।
up to date | হালনাগাদ, সর্বশেষ | SLW | Please keep your contact details [up to date]. | আপনার যোগাযোগের তথ্য হালনাগাদ রাখুন।
under pressure | চাপের মধ্যে | SWR | Some people work better [under pressure]. | কিছু মানুষ চাপের মধ্যে ভালো কাজ করে।
## Writing Task 1 | চার্ট ও প্রক্রিয়া
a steady increase in | কোনো কিছুর ধারাবাহিক বৃদ্ধি | W | The graph shows [a steady increase in] car ownership. | গ্রাফটি গাড়ির মালিকানার ধারাবাহিক বৃদ্ধি দেখায়।
a sharp decline in | কোনো কিছুর দ্রুত পতন | WR | There was [a sharp decline in] sales after 2008. | ২০০৮ সালের পর বিক্রি দ্রুত কমে যায়।
reach a peak of | সর্বোচ্চ কোনো সংখ্যায় পৌঁছানো | W | Tourist numbers [reached a peak of] two million in July. | জুলাইয়ে পর্যটকের সংখ্যা সর্বোচ্চ বিশ লাখে পৌঁছায়।
remain stable at | কোনো সংখ্যায় স্থির থাকা | W | The figure [remained stable at] around 30 per cent. | সংখ্যাটি প্রায় ৩০ শতাংশে স্থির ছিল।
account for | মোটের কোনো অংশ হওয়া | WR | Coal [accounted for] half of all electricity in 1990. | ১৯৯০ সালে মোট বিদ্যুতের অর্ধেক ছিল কয়লা থেকে।
the vast majority of | সিংহভাগ | WSR | [The vast majority of] visitors came from Europe. | দর্শনার্থীদের সিংহভাগ এসেছিল ইউরোপ থেকে।
by contrast | বিপরীতে | WR | [By contrast], the number of small farms fell. | বিপরীতে, ছোট খামারের সংখ্যা কমেছে।
as can be seen from | যেমন দেখা যাচ্ছে | W | [As can be seen from] the table, rents doubled. | সারণি থেকে যেমন দেখা যাচ্ছে, ভাড়া দ্বিগুণ হয়েছে।
fluctuate between | দুই সংখ্যার মধ্যে ওঠানামা করা | W | Prices [fluctuated between] ten and fifteen dollars. | দাম দশ থেকে পনেরো ডলারের মধ্যে ওঠানামা করেছে।
over the period | পুরো সময় জুড়ে | W | Spending on health rose slightly [over the period]. | পুরো সময় জুড়ে স্বাস্থ্যে খরচ সামান্য বেড়েছে।
twice as many | দ্বিগুণ সংখ্যক | W | In the 1990s, [twice as many] women worked part-time as men. | ১৯৯০ এর দশকে পুরুষের দ্বিগুণ সংখ্যক নারী খণ্ডকালীন কাজ করতেন।
followed by | এর পরেই আছে | WL | Tea was the most popular drink, [followed by] coffee. | চা ছিল সবচেয়ে জনপ্রিয় পানীয়, এর পরেই কফি।
at the final stage | শেষ ধাপে | W | [At the final stage], the bottles are labelled and packed. | শেষ ধাপে বোতলে লেবেল লাগিয়ে প্যাকেট করা হয়।
be made up of | কোনো কিছু দিয়ে গঠিত হওয়া | WR | The process [is made up of] five main stages. | প্রক্রিয়াটি পাঁচটি প্রধান ধাপ নিয়ে গঠিত।
overtake | ছাড়িয়ে যাওয়া | W | In 2012 online sales [overtook] shop sales. | ২০১২ সালে অনলাইন বিক্রি দোকানের বিক্রিকে ছাড়িয়ে যায়।
## Writing Task 2 | মত ও যুক্তি
it is often argued that | প্রায়ই যুক্তি দেওয়া হয় যে | WR | [It is often argued that] zoos are cruel to animals. | প্রায়ই যুক্তি দেওয়া হয় যে চিড়িয়াখানা প্রাণীদের প্রতি নিষ্ঠুর।
there is no doubt that | কোনো সন্দেহ নেই যে | WS | [There is no doubt that] exercise improves health. | কোনো সন্দেহ নেই যে ব্যায়াম স্বাস্থ্য ভালো করে।
on the one hand | একদিকে | W | [On the one hand], tourism creates thousands of jobs. | একদিকে পর্যটন হাজার হাজার চাকরি তৈরি করে।
on the other hand | অন্যদিকে | WS | [On the other hand], it can damage local traditions. | অন্যদিকে এটা স্থানীয় ঐতিহ্যের ক্ষতি করতে পারে।
to a certain extent | কিছুটা পর্যন্ত | WS | I agree with this statement [to a certain extent]. | আমি এই বক্তব্যের সাথে কিছুটা পর্যন্ত একমত।
play a vital role in | গুরুত্বপূর্ণ ভূমিকা রাখা | WSR | Parents [play a vital role in] a child's education. | সন্তানের শিক্ষায় বাবা-মা গুরুত্বপূর্ণ ভূমিকা রাখেন।
the drawbacks outweigh the benefits | সুবিধার চেয়ে অসুবিধা বেশি | W | I believe [the drawbacks outweigh the benefits]. | আমার মনে হয়, সুবিধার চেয়ে অসুবিধা বেশি।
from my perspective | আমার দৃষ্টিকোণ থেকে | WS | [From my perspective], free museums benefit everyone. | আমার দৃষ্টিকোণ থেকে, বিনামূল্যের জাদুঘরে সবার উপকার।
a case in point is | এর একটা ভালো উদাহরণ হলো | WS | [A case in point is] Singapore, where water is recycled. | এর ভালো উদাহরণ সিঙ্গাপুর, যেখানে পানি পুনর্ব্যবহার হয়।
not to mention | এছাড়া তো আছেই | WS | Cars cause pollution, [not to mention] traffic jams. | গাড়ি দূষণ ঘটায়, যানজট তো আছেই।
it goes without saying that | বলাই বাহুল্য যে | WS | [It goes without saying that] children need love. | বলাই বাহুল্য যে শিশুদের ভালোবাসা দরকার।
with regard to | কোনো বিষয়ে | WR | [With regard to] safety, the new rules are clear. | নিরাপত্তার বিষয়ে নতুন নিয়মগুলো স্পষ্ট।
all things considered | সব দিক বিবেচনা করে | WS | [All things considered], city life suits me better. | সব দিক বিবেচনা করে শহুরে জীবনই আমার জন্য ভালো।
hold the view that | এই মত পোষণ করা যে | W | Some educators [hold the view that] exams are outdated. | কিছু শিক্ষাবিদ এই মত পোষণ করেন যে পরীক্ষা সেকেলে।
to sum up | সংক্ষেপে বলতে গেলে | W | [To sum up], both methods have clear advantages. | সংক্ষেপে বলতে গেলে, দুই পদ্ধতিরই স্পষ্ট সুবিধা আছে।
## Writing Task 2 | কারণ, ফল ও সমাধান
lead to | ফলে কিছু ঘটা | WSRL | Lack of sleep can [lead to] serious accidents. | ঘুমের অভাবে গুরুতর দুর্ঘটনা ঘটতে পারে।
result from | কোনো কারণে ঘটা | WR | Many health problems [result from] a poor diet. | অনেক স্বাস্থ্য সমস্যা খারাপ খাদ্যাভ্যাসের কারণে হয়।
as a consequence of | কোনো কিছুর ফলে | WR | Prices rose [as a consequence of] the drought. | খরার ফলে দাম বেড়ে যায়।
take measures to | ব্যবস্থা নেওয়া | WR | Governments should [take measures to] reduce traffic. | যানজট কমাতে সরকারের ব্যবস্থা নেওয়া উচিত।
raise awareness of | সচেতনতা বাড়ানো | WS | Schools can [raise awareness of] healthy eating. | স্কুল স্বাস্থ্যকর খাবার নিয়ে সচেতনতা বাড়াতে পারে।
tackle the root cause of | মূল কারণ মোকাবিলা করা | WS | We must [tackle the root cause of] youth crime. | তরুণদের অপরাধের মূল কারণ মোকাবিলা করতে হবে।
have an adverse effect on | কোনো কিছুর উপর ক্ষতিকর প্রভাব ফেলা | WR | Stress can [have an adverse effect on] the heart. | মানসিক চাপ হৃদ্‌যন্ত্রের ক্ষতি করতে পারে।
put pressure on | চাপ সৃষ্টি করা | WSR | An ageing population [puts pressure on] hospitals. | বয়স্ক জনসংখ্যা হাসপাতালের উপর চাপ সৃষ্টি করে।
invest heavily in | কোনো কিছুতে প্রচুর বিনিয়োগ করা | WR | The state should [invest heavily in] public transport. | রাষ্ট্রের উচিত গণপরিবহনে প্রচুর বিনিয়োগ করা।
be responsible for | কোনো কিছুর জন্য দায়ী বা দায়িত্বে থাকা | WSLR | Factories [are responsible for] most of the pollution. | দূষণের বেশিরভাগের জন্য কারখানাগুলো দায়ী।
impose a ban on | নিষেধাজ্ঞা দেওয়া | WR | Several cities have [imposed a ban on] plastic bags. | কয়েকটি শহর প্লাস্টিকের ব্যাগে নিষেধাজ্ঞা দিয়েছে।
bridge the gap between | দুইয়ের মধ্যে ব্যবধান কমানো | WS | Scholarships can [bridge the gap between] rich and poor students. | বৃত্তি ধনী ও গরিব শিক্ষার্থীর ব্যবধান কমাতে পারে।
a viable solution to | কোনো সমস্যার কার্যকর সমাধান | W | Solar energy is [a viable solution to] power shortages. | সৌরশক্তি বিদ্যুৎ সংকটের কার্যকর সমাধান।
be to blame for | কোনো কিছুর জন্য দোষী হওয়া | WSR | Advertising [is to blame for] many bad eating habits. | অনেক খারাপ খাদ্যাভ্যাসের জন্য বিজ্ঞাপন দায়ী।
in an attempt to | কোনো কিছুর চেষ্টায় | WR | The city widened the road [in an attempt to] cut delays. | দেরি কমানোর চেষ্টায় শহরটি রাস্তা চওড়া করেছিল।
## Reading | Passage এ যা বারবার আসে
give rise to | জন্ম দেওয়া, সৃষ্টি করা | RW | The discovery [gave rise to] a new branch of science. | আবিষ্কারটি বিজ্ঞানের একটি নতুন শাখার জন্ম দেয়।
be derived from | কোনো কিছু থেকে আসা | RW | Many medicines [are derived from] tropical plants. | অনেক ওষুধ গ্রীষ্মমণ্ডলীয় গাছ থেকে আসে।
date back to | কোনো সময়কার হওয়া | RL | The oldest houses [date back to] the twelfth century. | সবচেয়ে পুরোনো বাড়িগুলো দ্বাদশ শতাব্দীর।
be attributed to | কোনো কারণের ফল বলে ধরা | RW | The success [was attributed to] careful planning. | সাফল্যটা সতর্ক পরিকল্পনার ফল বলে ধরা হয়।
shed light on | কোনো বিষয় স্পষ্ট করা | RW | New fossils [shed light on] the origin of birds. | নতুন জীবাশ্ম পাখির উৎপত্তি স্পষ্ট করে।
in the absence of | কোনো কিছু না থাকায় | RW | [In the absence of] predators, the birds stopped flying. | শিকারি না থাকায় পাখিগুলো ওড়া বন্ধ করে দেয়।
be confined to | কোনো সীমার মধ্যে আটকে থাকা | RW | The species [is confined to] two small islands. | প্রজাতিটি দুটি ছোট দ্বীপে সীমাবদ্ধ।
rule out | সম্ভাবনা বাদ দেওয়া | RS | Scientists have not [ruled out] a second eruption. | বিজ্ঞানীরা দ্বিতীয় অগ্ন্যুৎপাতের সম্ভাবনা বাদ দেননি।
to date | আজ পর্যন্ত | RW | It is the largest study of its kind [to date]. | এটি আজ পর্যন্ত এ ধরনের সবচেয়ে বড় গবেষণা।
at the expense of | কোনো কিছুর ক্ষতি করে | RW | Profits grew [at the expense of] workers' safety. | কর্মীদের নিরাপত্তার ক্ষতি করে মুনাফা বেড়েছে।
be prone to | কোনো কিছুর ঝুঁকি বা প্রবণতা থাকা | RW | Coastal areas [are prone to] flooding. | উপকূলীয় এলাকায় বন্যার ঝুঁকি বেশি।
call into question | সন্দেহ তোলা | RW | The results [call into question] earlier theories. | ফলাফলগুলো আগের তত্ত্ব নিয়ে সন্দেহ তোলে।
in the vicinity of | আশেপাশে | RL | No other ruins were found [in the vicinity of] the temple. | মন্দিরের আশেপাশে আর কোনো ধ্বংসাবশেষ পাওয়া যায়নি।
be on the verge of | কোনো কিছুর দ্বারপ্রান্তে থাকা | RW | The river dolphin [is on the verge of] extinction. | নদীর ডলফিন বিলুপ্তির দ্বারপ্রান্তে।
to a large extent | অনেকাংশে | RW | Success depends [to a large extent] on motivation. | সাফল্য অনেকাংশে প্রেরণার উপর নির্ভর করে।
## Advanced | Band 7+ এর জন্য
come to terms with | কঠিন সত্য মেনে নেওয়া | SRW | It took him years to [come to terms with] the loss. | ক্ষতিটা মেনে নিতে তার বহু বছর লেগেছে।
keep abreast of | সর্বশেষ খবর রাখা | WR | Doctors must [keep abreast of] medical research. | ডাক্তারদের চিকিৎসা গবেষণার সর্বশেষ খবর রাখতে হয়।
boil down to | মূল কথায় দাঁড়ানো | SW | The whole debate [boils down to] money. | পুরো বিতর্কটা শেষে টাকার প্রশ্নেই দাঁড়ায়।
be conducive to | কোনো কিছুর জন্য সহায়ক হওয়া | WR | A quiet room [is conducive to] learning. | শান্ত ঘর শেখার জন্য সহায়ক।
take into account | হিসাবে ধরা, বিবেচনা করা | WSR | The report fails to [take into account] rural areas. | প্রতিবেদনটি গ্রামীণ এলাকাকে হিসাবে ধরেনি।
go hand in hand with | একসাথে চলা | WS | Economic growth often [goes hand in hand with] pollution. | অর্থনৈতিক উন্নতি প্রায়ই দূষণের সাথে একসাথে চলে।
be at odds with | কোনো কিছুর সাথে না মেলা | RW | This finding [is at odds with] common belief. | এই তথ্য প্রচলিত বিশ্বাসের সাথে মেলে না।
lay the foundation for | কোনো কিছুর ভিত্তি গড়া | WR | Primary school [lays the foundation for] later learning. | প্রাথমিক বিদ্যালয় পরের শিক্ষার ভিত্তি গড়ে।
turn a profit | লাভ করা | RS | It took the airline six years to [turn a profit]. | লাভ করতে বিমান সংস্থাটির ছয় বছর লেগেছিল।
be second to none | সবার সেরা হওয়া | SW | The service at this hospital [is second to none]. | এই হাসপাতালের সেবা সবার সেরা।
pose a threat to | কোনো কিছুর জন্য হুমকি হওয়া | WR | Plastic waste [poses a threat to] marine life. | প্লাস্টিক বর্জ্য সামুদ্রিক প্রাণীর জন্য হুমকি।
make a concerted effort to | সবাই মিলে জোর চেষ্টা করা | WR | Nations must [make a concerted effort to] save forests. | বন বাঁচাতে দেশগুলোকে মিলে জোর চেষ্টা করতে হবে।
be in line with | কোনো কিছুর সাথে মিল থাকা | WR | The results [are in line with] earlier studies. | ফলাফলগুলো আগের গবেষণার সাথে মেলে।
beyond the reach of | নাগালের বাইরে | WR | Private schools are [beyond the reach of] most families. | বেসরকারি স্কুল বেশিরভাগ পরিবারের নাগালের বাইরে।
for the foreseeable future | নিকট ভবিষ্যতে যতদূর দেখা যায় | WSR | Oil will remain important [for the foreseeable future]. | নিকট ভবিষ্যতে তেল গুরুত্বপূর্ণই থাকবে।
`;

// ---------- two topics more in Grammar: every lesson has fifteen, first the list, then two tests of thirty ----------
const USE = { S: ['🗣️', 'Speaking'], W: ['📝', 'Writing'], R: ['📖', 'Reading'], L: ['🎧', 'Listening'], D: ['🏠', 'বাস্তব জীবন'] };
const SAY_N = 30;
function sayTopic(id, icon, name, one, raw) {
  const t = { id, icon, name, one, say: true, rules: [], parts: [], units: [] }; let u;
  for (const l of raw.split('\n')) {
    if (!l.trim()) continue;
    if (l.startsWith('## ')) { const [level, nm] = l.slice(3).split(' | '); t.units.push(u = { name: nm, sub: `${level} · ১৫টা`, level, items: [], qs: [], n: SAY_N, tests: ['Test ১: অর্থ চেনা', 'Test ২: নিজে লেখা ও শোনা'] }); continue; }
    const [p, bn, use, en, ebn] = l.split(' | '), form = en.match(/\[(.*?)\]/)[1];
    u.items.push({ id: `${id}.${t.units.length}.${u.items.length}`, p, bn, use, form, full: en.replace(/[[\]]/g, ''), gap: en.replace(/\[.*?\]/, '___'), ebn });
  }
  t.units.forEach(u => u.items.forEach(x => Object.defineProperty(BY_ID, x.id, { get: () => sayQ(t, u, x, 'mean'), enumerable: true })));   // for the notebook of mistakes
  return t;
}
const firstLetters = s => s.split(' ').map(w => w[0] + '…').join(' ');
const cap1 = s => s[0].toUpperCase() + s.slice(1);
function sayQ(t, u, x, form) {
  const others = f => shuffle(u.items.filter(y => y !== x)).slice(0, 3).map(f), why = `${x.p} = ${x.bn}। ${x.full}`, fit = y => x.gap.startsWith('___') ? cap1(y.form) : /^I\b/.test(y.form) ? y.form : y.form[0].toLowerCase() + y.form.slice(1), base = { id: x.id, why };
  if (form === 'mean') return { ...base, k: 'm', q: `“${x.p}” মানে কী?`, a: [x.bn], opts: [x.bn, ...others(y => y.bn)] };
  if (form === 'name') return { ...base, k: 'm', q: `“${x.bn}” English এ কোনটি?`, a: [x.p], opts: [x.p, ...others(y => y.p)] };
  if (form === 'fit') return { ...base, k: 'm', q: `${x.gap} (${x.ebn})`, a: [x.form], opts: [x.form, ...others(fit)] };
  if (form === 'inside') return { ...base, k: 'm', q: `“${x.full}” এখানে “${x.form}” মানে কী?`, a: [x.bn], opts: [x.bn, ...others(y => y.bn)] };
  if (form === 'listen') return { ...base, k: 'a', q: `Listening: ${x.gap}`, a: [x.form], full: x.full, bn: x.ebn, why: `${x.p} = ${x.bn}` };
  if (form === 'type') return { ...base, k: 'g', q: `${x.gap} (${x.ebn} প্রথম অক্ষর: ${firstLetters(x.form)})`, a: [x.form] };
  const help = helpWords(x.gap.replace('___', ''));
  return { ...base, k: 'w', q: `English এ লেখো: “${x.ebn}” (${t.one}: ${x.p}${help ? `; শব্দ: ${help}` : ''})`, a: [x.full], must: [x.form], soft: .75 };
}
// thirty questions: every one of the fifteen twice, in two different ways
function sayTest(t, k, part, n) {
  if (t.own) return t.own.test(t, k, part, n);   // forms.js
  const u = t.units[k], forms = part === 1 ? ['mean', 'fit', 'name', 'inside'] : ['type', 'write', 'listen'], a = shuffle(u.items), out = [];
  for (let r = 0; r < 2; r++) out.push(...shuffle(a.map((x, i) => sayQ(t, u, x, forms[(i + r) % forms.length]))));
  return out.slice(0, n);
}
const sayMix = (t, n) => t.own ? t.own.mix(t, n) : shuffle(t.units.flatMap(u => shuffle(u.items).slice(0, Math.ceil(n / t.units.length)).map((x, i) => sayQ(t, u, x, ['fit', 'name', 'type', 'mean', 'listen'][Math.random() * 5 | 0])))).slice(0, n);
const useHTML = x => `<div class="uses bn">${[...x.use].map(c => `<span>${USE[c][0]} ${USE[c][1]}</span>`).join('')}</div>`;
const sayRow = (x, n) => `<div class="row"><span class="sl">${n}.</span><div><div class="w">${esc(x.p)}</div><div class="bn"><b>${esc(x.bn)}</b></div>${useHTML(x)}<div>${esc(x.gap).replace('___', `<mark>${esc(x.form)}</mark>`)}</div><div class="mut bn">${esc(x.ebn)}</div></div><button class="spk" data-say="${esc(`${x.p}. ${x.full}`)}" aria-label="শোনো">🔊</button></div>`;
const sayTip = t => t.id === 'idiom' ? '<div class="card bn endcard"><b>কোথায় ব্যবহার করবে</b><br>Idiom সবচেয়ে মানায় Speaking এ আর রোজকার কথায়। Writing এ শুধু যেগুলোর পাশে 📝 আছে সেগুলো নাও।<br>এক উত্তরে একটার বেশি idiom নয়, আর অর্থ না মিললে ব্যবহার করো না।</div>' : '<div class="card bn endcard"><b>কোথায় ব্যবহার করবে</b><br>পাশের চিহ্ন দেখো: 🗣️ Speaking · 📝 Writing · 📖 Reading · 🎧 Listening · 🏠 বাস্তব জীবন<br>শেষের preposition সহ পুরো দলটা একসাথে মুখস্থ করো।</div>';
const sayLesson = (t, k) => t.own ? t.own.lesson(t, k) : `${sayTip(t)}<h2 class="bn">এই lesson এর ১৫টা</h2><div class="list">${t.units[k].items.map((x, i) => sayRow(x, i + 1)).join('')}</div>`;
// everything on one page, with a search and the place of use
function sayAll(t) {
  if (t.own) return t.own.all(t);
  const all = t.units.flatMap(u => u.items), back = `#/r/${t.id}`; let use = '';
  $app.innerHTML = `<a href="${back}" class="bn">← ${t.name}</a><h1 class="bn">📖 সব ${all.length}টা ${t.one}</h1>${sayTip(t)}
    <input type="search" id="sq" placeholder="English বা বাংলা দিয়ে খোঁজো" aria-label="খোঁজো" style="margin-top:12px"><div class="btns bn" id="su">${['', ...'SWRLD'].map(c => `<button data-u="${c}" aria-pressed="${!c}">${c ? `${USE[c][0]} ${USE[c][1]}` : 'সব'}</button>`).join('')}</div><div id="sl"></div>`;
  const el = x => document.getElementById(x), show = () => { const w = el('sq').value.trim().toLowerCase(); let n = 0;
    el('sl').innerHTML = t.units.map((u, k) => { const a = u.items.filter(x => (!use || x.use.includes(use)) && (!w || `${x.p} ${x.bn} ${x.full} ${x.ebn}`.toLowerCase().includes(w))); return a.length ? `<h2 class="bn">${k + 1}. ${esc(u.name)} <span class="pill">${u.level}</span></h2><div class="list">${a.map(x => sayRow(x, ++n)).join('')}</div><div class="btns"><a class="btn bn" href="${back}/u${k + 1}/t">✏️ এই lesson এর quiz →</a></div>` : ''; }).join('') || '<p class="bn mut">কিছু পাওয়া যায়নি।</p>';
    el('sl').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say)); };
  el('sq').oninput = show; el('su').querySelectorAll('button').forEach(b => b.onclick = () => { use = b.dataset.u; el('su').querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); show(); }); show();
}
GRAMMAR.push(sayTopic('idiom', '🎭', 'Idioms', 'idiom', IDIOM_RAW), sayTopic('phrase', '🔗', 'Phrases', 'phrase', PHRASE_RAW));
