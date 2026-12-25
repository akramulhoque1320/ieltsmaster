// IELTS grammar practice. The sentences are written for this site in IELTS style, not copied from any book.
// "# id | icon | name" starts a topic, "> rule => English => বাংলা" is a lesson line, "## 1 | title" starts a part of 15 questions.
// m | question | answer | wrong ; wrong ; wrong | why      tick the right option
// g | sentence with ___ | answer = other answer | why       write the missing words
// b | task | answer = same words in another order | why     put the words in order
// a | sentence with [missing words] | বাংলা | why           listen and write the missing words
const GRAMMAR_RAW = `
# tense | ⏰ | Tense
> চিরসত্য, অভ্যাস, সাধারণ তথ্য: V1 (he/she/it হলে s/es) => Many students work part-time. => অনেক ছাত্র খণ্ডকালীন কাজ করে।
> এখন চলছে: am/is/are + V-ing => The population is growing rapidly. => জনসংখ্যা দ্রুত বাড়ছে।
> অতীতে শুরু, এখনো প্রভাব আছে (since, for, recently, already): have/has + V3 => Prices have risen since 2010. => ২০১০ সাল থেকে দাম বেড়েছে।
> অতীতে শেষ হয়ে গেছে (in 2005, yesterday, ago): V2 => The figure fell in 2005. => ২০০৫ সালে সংখ্যাটা কমেছিল।
> অতীতে চলছিল: was/were + V-ing => They were waiting for the bus. => তারা বাসের জন্য অপেক্ষা করছিল।
> অতীতের দুই কাজের মধ্যে আগেরটা: had + V3 => The train had left before we arrived. => আমরা পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।
> ভবিষ্যৎ: will + V1, আগের পরিকল্পনা: be going to + V1 => The number will reach 9 billion. => সংখ্যাটা ৯ বিলিয়নে পৌঁছাবে।
> Writing Task 1 এ graph এর সাল অতীতের হলে Past Simple, "since/over the last ten years" হলে Present Perfect => Sales rose sharply in 1999. => ১৯৯৯ সালে বিক্রি দ্রুত বেড়েছিল।
## 1 | Present
m | Water _____ at 100 degrees Celsius. | boils | boil ; is boiling ; has boiled | চিরসত্য, তাই Present Simple। water একবচন, তাই boils।
m | "সে এখন লাইব্রেরিতে পড়ছে।" এর English কোনটি? | She is studying in the library now. | She studies in the library now. ; She has studied in the library now. ; She studied in the library now. | এখন চলছে, তাই is + V-ing।
g | Most museums ___ (open) at nine every morning. | open | প্রতিদিনের নিয়ম, subject বহুবচন, তাই V1।
b | English করো: আমি প্রতিদিন ইংরেজি অনুশীলন করি। | I practise English every day = every day I practise English | অভ্যাস বোঝাতে Present Simple।
a | The course [starts] in September and lasts ten weeks. | কোর্সটি সেপ্টেম্বরে শুরু হয় এবং দশ সপ্তাহ চলে। | নির্দিষ্ট সময়সূচি, তাই Present Simple।
m | The city _____ rapidly at the moment. | is growing | grows ; has grown ; grew | at the moment মানে এখন চলছে।
g | She ___ (live) in Dhaka since 2015. | has lived = has been living | since 2015: অতীতে শুরু, এখনো চলছে, তাই Present Perfect।
b | English করো: সরকার ইতিমধ্যে তিনটি হাসপাতাল তৈরি করেছে। | The government has already built three hospitals | already থাকলে has + V3।
m | "He has just finished his assignment." এর বাংলা কোনটি? | সে এইমাত্র তার অ্যাসাইনমেন্ট শেষ করেছে। | সে তার অ্যাসাইনমেন্ট শেষ করছে। ; সে তার অ্যাসাইনমেন্ট শেষ করবে। ; সে তার অ্যাসাইনমেন্ট শেষ করছিল। | has just + V3 = এইমাত্র করেছে।
m | I _____ this film three times. | have seen | saw since ; am seeing ; have saw | কতবার করেছি বোঝাতে have + V3। see এর V3 seen।
g | Look! It ___ (rain) outside. | is raining = 's raining | Look! বললে এখন ঘটছে, তাই is + V-ing।
a | Scientists [have discovered] a new species of frog. | বিজ্ঞানীরা একটি নতুন প্রজাতির ব্যাঙ আবিষ্কার করেছেন। | সময় বলা নেই, ফলটা এখন গুরুত্বপূর্ণ, তাই Present Perfect।
b | English করো: তারা দশ বছর ধরে এখানে বাস করছে। | They have been living here for ten years = for ten years they have been living here | "ধরে" মানে have been + V-ing + for।
m | কোন sentence টা ঠিক? | He does not understand the question. | He do not understand the question. ; He is not understand the question. ; He does not understands the question. | does not এর পরে সবসময় V1।
g | The teacher usually ___ (give) feedback on Fridays. | gives | usually = অভ্যাস, teacher একবচন, তাই gives।
## 2 | Past
m | In 1995, the company _____ its first factory in Asia. | opened | has opened ; opens ; had been opening | নির্দিষ্ট অতীত সাল (in 1995) থাকলে Past Simple।
g | The museum ___ (close) two years ago. | closed | ago থাকলে Past Simple।
b | English করো: আমরা গতকাল সংগ্রহশালাটি দেখতে গিয়েছিলাম। | We visited the museum yesterday = yesterday we visited the museum | yesterday, তাই V2।
m | "আমি যখন ফোন করলাম, সে রান্না করছিল।" এর English কোনটি? | She was cooking when I called. | She cooked when I was calling. ; She is cooking when I called. ; She has cooked when I called. | চলমান কাজ was + V-ing, মাঝখানের ছোট কাজ V2।
a | The population [increased] from two million to five million. | জনসংখ্যা বিশ লাখ থেকে বেড়ে পঞ্চাশ লাখ হয়েছিল। | অতীতের তথ্য, তাই V2।
g | While I ___ (walk) home, it started to rain. | was walking | While এর সাথে চলমান অতীত: was + V-ing।
m | By the time the police arrived, the thief _____. | had escaped | has escaped ; escapes ; was escape | দুই অতীতের আগেরটা had + V3।
b | English করো: ট্রেনটি ছেড়ে যাওয়ার আগে আমরা টিকিট কিনেছিলাম। | We had bought tickets before the train left = before the train left we had bought tickets | আগের কাজ had + V3, পরের কাজ V2।
g | They ___ (not finish) the project last week. | did not finish = didn't finish | last week, তাই did not + V1।
m | "He used to work in a bank." এর বাংলা কোনটি? | সে আগে একটি ব্যাংকে কাজ করত। | সে একটি ব্যাংকে কাজ করছে। ; সে ব্যাংকে কাজ করতে অভ্যস্ত। ; সে একটি ব্যাংকে কাজ করবে। | used to + V1 = আগে করত, এখন করে না।
a | The bridge [was built] in the nineteenth century. | সেতুটি উনিশ শতকে নির্মিত হয়েছিল। | শতাব্দী অতীতের, তাই was + V3।
m | কোন sentence টা ঠিক? | Did you see the documentary? | Did you saw the documentary? ; Do you saw the documentary? ; Did you seen the documentary? | Did এর পরে V1 বসে।
g | When she reached the station, the bus ___ (already, leave). | had already left | সে পৌঁছানোর আগেই ছেড়েছে, তাই had already + V3।
b | English করো: তারা সারা রাত কাজ করছিল। | They were working all night = all night they were working | অতীতে চলছিল: were + V-ing।
m | Shakespeare _____ more than thirty plays. | wrote | has written ; writes ; has been writing | মৃত ব্যক্তির কাজ, তাই Past Simple।
## 3 | Future + IELTS mixed
m | It is predicted that the figure _____ to 9 billion by 2050. | will rise | rose ; has risen ; is rise | ভবিষ্যতের পূর্বাভাস, তাই will + V1।
g | The number of tourists ___ (fall) sharply in 2009. | fell | Task 1: অতীতের সাল, তাই V2। fall এর V2 fell।
g | Over the last twenty years, the internet ___ (change) the way we live. | has changed | Over the last twenty years = এখন পর্যন্ত, তাই Present Perfect।
b | English করো: আমরা আগামী বছর একটি নতুন স্কুল নির্মাণ করব। | We will build a new school next year = next year we will build a new school | ভবিষ্যৎ: will + V1।
a | The tour [will begin] at half past ten. | ভ্রমণটি সাড়ে দশটায় শুরু হবে। | ভবিষ্যৎ: will + V1।
m | By the end of this year, she _____ her degree. | will have completed | will complete since ; has completed ; completed | By the end of (ভবিষ্যৎ) = will have + V3।
m | "আমি তোমাকে জানাব যখন সে আসবে।" এর English কোনটি? | I will tell you when he comes. | I will tell you when he will come. ; I tell you when he will come. ; I will tell you when he came. | when/if/before এর পরে ভবিষ্যৎ বোঝাতেও Present Simple।
g | The graph shows that sales ___ (rise) steadily between 2000 and 2005. | rose | graph shows বর্তমান, কিন্তু ২০০০-২০০৫ অতীত, তাই V2।
b | English করো: সে ডাক্তার হতে যাচ্ছে। | She is going to be a doctor | পরিকল্পনা: be going to + V1।
m | This time tomorrow, we _____ over the Atlantic. | will be flying | will flying ; fly ; have flown | ভবিষ্যতের নির্দিষ্ট সময়ে চলবে: will be + V-ing।
g | Since 1990, car ownership ___ (double) in many cities. | has doubled | Since 1990, তাই has + V3।
a | Many companies [are now offering] flexible working hours. | অনেক কোম্পানি এখন নমনীয় কর্মঘণ্টা দিচ্ছে। | now, তাই are + V-ing।
m | কোন sentence টা ঠিক? | The rate has remained stable since 2012. | The rate remained stable since 2012. ; The rate is remaining stable since 2012. ; The rate remains stable since 2012. | since থাকলে Present Perfect।
b | English করো: দূষণ একটি বড় সমস্যা হয়ে উঠেছে। | Pollution has become a major problem | ফল এখনো আছে, তাই has + V3। become এর V3 become।
g | If current trends continue, demand ___ (increase) in the future. | will increase | ভবিষ্যৎ, তাই will + V1।
# voice | 🔄 | Voice
> Active: কর্তা কাজ করে। Passive: object সামনে আসে, be + V3, দরকার হলে by + কর্তা => The company employs 500 people. / 500 people are employed by the company. => কোম্পানিটি ৫০০ জনকে নিয়োগ দেয়।
> Present Simple: am/is/are + V3 => Tea is grown in Sylhet. => সিলেটে চা উৎপাদন করা হয়।
> Continuous: am/is/are/was/were + being + V3 => A new bridge is being built. => একটি নতুন সেতু নির্মাণ করা হচ্ছে।
> Perfect: have/has/had + been + V3 => The results have been published. => ফলাফল প্রকাশ করা হয়েছে।
> Past Simple: was/were + V3 => The school was opened in 1980. => স্কুলটি ১৯৮০ সালে খোলা হয়েছিল।
> will, can, should, must: modal + be + V3 => Plastic should be banned. => প্লাস্টিক নিষিদ্ধ করা উচিত।
> Passive থেকে Active: by এর পরের জন subject হয়, by না থাকলে people/they/someone => The law was passed by parliament. / Parliament passed the law. => সংসদ আইনটি পাস করেছিল।
> Writing Task 1 এর process diagram এ passive লাগে => The beans are dried in the sun. => বিনগুলো রোদে শুকানো হয়।
## 1 | Active → Passive
m | Passive করো: "Farmers grow rice in this region." | Rice is grown in this region by farmers. | Rice was grown in this region by farmers. ; Rice is growing in this region by farmers. ; Rice has grown in this region by farmers. | Present Simple passive: is + V3।
b | Passive করো: "The government built this hospital." | This hospital was built by the government | Past Simple passive: was + V3।
g | They have published the results. → The results ___ published. | have been | Present Perfect passive: have been + V3। results বহুবচন।
m | "ছাত্ররা প্রশ্নগুলোর উত্তর দিয়েছিল।" এর passive English কোনটি? | The questions were answered by the students. | The questions are answered by the students. ; The students were answered the questions. ; The questions answered by the students. | questions বহুবচন ও অতীত, তাই were + V3।
g | Workers are repairing the road. → The road ___ by workers. | is being repaired | Continuous passive: is being + V3।
b | Passive করো: "We should protect wild animals." | Wild animals should be protected | modal + be + V3। we বলার দরকার নেই।
a | The letters [are sorted] by machine every morning. | চিঠিগুলো প্রতিদিন সকালে মেশিনে বাছাই করা হয়। | are + V3।
m | Passive করো: "The committee will announce the winner." | The winner will be announced by the committee. | The winner will announced by the committee. ; The winner is announced by the committee. ; The winner will be announce by the committee. | will be + V3।
g | A storm destroyed many houses. → Many houses ___ by a storm. | were destroyed | houses বহুবচন, অতীত: were + V3।
b | Passive করো: "Someone has stolen my bag." | My bag has been stolen | has been + V3। someone বাদ দেওয়া যায়।
m | Passive করো: "Who wrote this report?" | By whom was this report written? | Who was written this report? ; By whom this report was written? ; By whom is this report written? | Who → By whom + was + subject + V3।
g | People speak English in many countries. → English ___ in many countries. | is spoken | is + V3। speak এর V3 spoken।
b | Passive করো: "The guide was showing the map." | The map was being shown by the guide | was being + V3।
m | Passive করো: "Do not touch the button." | Let the button not be touched. | Let not the button touch. ; The button is not touched. ; Let the button be touched. | Imperative passive: Let + object + not be + V3।
g | You must return the books by Monday. → The books ___ by Monday. | must be returned | must be + V3।
## 2 | Passive → Active
m | Active করো: "The match was won by our team." | Our team won the match. | Our team wins the match. ; Our team was won the match. ; Our team has won the match. | was won = Past Simple, তাই active এ won।
b | Active করো: "The letter was written by my father." | My father wrote the letter | was written → wrote।
g | The forest is being destroyed by fire. → Fire ___ the forest. | is destroying | is being + V3 → is + V-ing।
m | Active করো: "The room has been cleaned by the staff." | The staff have cleaned the room. | The staff cleaned the room. ; The staff are cleaning the room. ; The staff had cleaned the room. | has been + V3 → have/has + V3।
b | Active করো: "Fresh water is needed by all living things." | All living things need fresh water | is needed → need (things বহুবচন)।
g | The new system will be tested by engineers. → Engineers ___ the new system. | will test | will be + V3 → will + V1।
a | The school was designed by a famous architect, so a famous architect [designed] the school. | একজন বিখ্যাত স্থপতি স্কুলটির নকশা করেছিলেন। | was designed → designed।
m | "গবেষণাটি একটি বিশ্ববিদ্যালয় দ্বারা পরিচালিত হয়েছিল।" এর active English কোনটি? | A university conducted the research. | A university was conducted the research. ; The research conducted a university. ; A university conducts the research. | কর্তা university সামনে, V2 conducted।
g | Mistakes can be corrected by teachers. → Teachers ___ mistakes. | can correct | can be + V3 → can + V1।
b | Active করো: "The children were taught by a volunteer." | A volunteer taught the children | were taught → taught।
m | Active করো: "The city had been captured by the army." | The army had captured the city. | The army captured the city. ; The army has captured the city. ; The army was capturing the city. | had been + V3 → had + V3।
g | The machine was being used by two workers. → Two workers ___ the machine. | were using | was being + V3 → were + V-ing (workers বহুবচন)।
b | Active করো: "The decision must be made by parents." | Parents must make the decision | must be + V3 → must + V1।
m | Active করো: "Let the door be opened." | Open the door. | Opened the door. ; The door opens. ; Let open the door. | Let + object + be + V3 → আদেশ, V1 দিয়ে শুরু।
g | Millions of people are affected by air pollution. → Air pollution ___ millions of people. | affects | are affected → affects (pollution একবচন)।
## 3 | বাংলা-English + IELTS mixed
m | Process diagram: First, the glass _____ and then sorted by colour. | is collected | collects ; is collecting ; collected | process এ কে করছে তা গুরুত্বপূর্ণ নয়, তাই Present passive।
b | Passive এ English করো: বর্জ্য কারখানায় পাঠানো হয়। | The waste is sent to a factory | "পাঠানো হয়" = is sent।
g | In the final stage, the bottles ___ (deliver) to shops. | are delivered | process, bottles বহুবচন: are + V3।
m | "It is believed that exercise reduces stress." এর বাংলা কোনটি? | বিশ্বাস করা হয় যে ব্যায়াম মানসিক চাপ কমায়। | আমি বিশ্বাস করি যে চাপ ব্যায়াম কমায়। ; ব্যায়াম মানসিক চাপ কমিয়েছিল। ; ব্যায়ামকে মানসিক চাপ কমায়। | It is believed that = বিশ্বাস করা হয় যে। Task 2 এ খুব কাজে লাগে।
a | All bags [must be left] at the front desk. | সব ব্যাগ সামনের ডেস্কে রেখে যেতে হবে। | must be + V3।
b | Passive এ English করো: একটি নতুন বিমানবন্দর নির্মাণ করা হচ্ছে। | A new airport is being built | "করা হচ্ছে" = is being + V3।
g | Active করো: Smoking has been banned by many restaurants. → Many restaurants ___ smoking. | have banned | restaurants বহুবচন: have + V3।
m | "শিশুদের আরও স্বাধীনতা দেওয়া উচিত।" এর English কোনটি? | Children should be given more freedom. | Children should give more freedom. ; Children should be gave more freedom. ; Children should given more freedom. | should be + V3। give এর V3 given।
g | The old theatre ___ (turn) into a museum in 1998. | was turned | in 1998, কেউ করেছে, তাই was + V3।
b | Active এ English করো: প্রযুক্তি আমাদের জীবন বদলে দিয়েছে। | Technology has changed our lives | কর্তা প্রযুক্তি নিজেই কাজ করেছে, তাই active।
m | Reading: "The disease is caused by a virus." একই অর্থ কোনটি? | A virus causes the disease. | The disease causes a virus. ; A virus caused the disease. ; A virus is caused by the disease. | is caused → causes। Reading এ এভাবে paraphrase আসে।
a | Lunch [is included] in the price of the ticket. | টিকিটের দামের মধ্যে দুপুরের খাবার অন্তর্ভুক্ত। | is + V3।
g | More money should ___ (spend) on public transport. | be spent | should be + V3। spend এর V3 spent।
b | Passive এ English করো: আইনটি সবার মেনে চলা উচিত। | The law should be obeyed by everyone | should be + V3 + by everyone।
m | কোন sentence টা ঠিক? | The accident happened last night. | The accident was happened last night. ; The accident has been happened last night. ; The accident is happened last night. | happen, occur, rise, fall এগুলোর passive হয় না।
# prep | 📍 | Preposition
> সময়: at + ঘড়ির সময়, on + দিন/তারিখ, in + মাস/সাল/শতাব্দী => The lecture is at 9 a.m. on Monday. => লেকচারটি সোমবার সকাল ৯টায়।
> জায়গা: at + নির্দিষ্ট বিন্দু, on + উপরিতল/রাস্তা, in + ভেতরে/শহর/দেশ => She lives in London. => সে লন্ডনে থাকে।
> since + শুরুর সময়, for + কতক্ষণ ধরে => since 2010 / for ten years => ২০১০ থেকে / দশ বছর ধরে
> Task 1: rise/fall by + কতটুকু, to + শেষ সংখ্যা, at + স্থির সংখ্যা => It rose by 10% to 50%. => ১০% বেড়ে ৫০% হয়েছিল।
> noun এর পরে: increase in, reason for, effect on, solution to, demand for, access to => There was an increase in sales. => বিক্রি বেড়েছিল।
> adjective এর পরে: responsible for, good at, interested in, different from, aware of => He is responsible for the project. => সে প্রকল্পটির দায়িত্বে আছে।
> verb এর পরে: depend on, consist of, lead to, suffer from, contribute to => It depends on the weather. => এটা আবহাওয়ার ওপর নির্ভর করে।
> discuss, enter, reach, marry এর পরে preposition লাগে না => We discussed the problem. => আমরা সমস্যাটি নিয়ে আলোচনা করেছি।
## 1 | সময় ও জায়গা
m | The library opens _____ 8 a.m. | at | on ; in ; by the | ঘড়ির সময়ের আগে at।
m | The interview is _____ Monday morning. | on | in ; at ; by | নির্দিষ্ট দিনের সকাল হলে on।
g | The university was founded ___ 1921. | in | সালের আগে in।
b | English করো: সভাটি ৫ই মে অনুষ্ঠিত হবে। | The meeting will be held on 5 May | তারিখের আগে on।
a | The café is [on the second floor] of the main building. | ক্যাফেটি মূল ভবনের তৃতীয় তলায়। | তলার আগে on the।
m | He has lived in Canada _____ 2012. | since | for ; from ; during | শুরুর সময় (2012), তাই since।
g | They have been waiting ___ three hours. | for | কতক্ষণ ধরে, তাই for।
m | "সে সোফায় বসে আছে।" এর English কোনটি? | She is sitting on the sofa. | She is sitting at the sofa. ; She is sitting over the sofa. ; She is sitting to the sofa. | উপরিতলে স্পর্শ করে থাকলে on।
b | English করো: ব্যাংকটি স্টেশনের বিপরীতে। | The bank is opposite the station | opposite এর পরে to/of লাগে না এখানে।
g | The shop is ___ the bank and the post office. | between | দুইটার মাঝখানে between।
m | We arrived _____ the airport two hours early. | at | to ; in to ; on | arrive at + জায়গা, arrive in + শহর/দেশ।
a | Turn left and walk [along the river] until you see the bridge. | বাঁয়ে ঘুরে সেতু না দেখা পর্যন্ত নদীর পাশ দিয়ে হাঁটো। | along = পাশ ধরে। Listening এর map প্রশ্নে আসে।
g | The assignment must be submitted ___ Friday, not later. | by = before | শেষ সময়সীমা বোঝাতে by।
b | English করো: আমি রাতে কাজ করি। | I work at night = at night I work | at night, কিন্তু in the morning।
m | কোন sentence টা ঠিক? | She entered the room quietly. | She entered into the room quietly. ; She entered to the room quietly. ; She entered in the room quietly. | ঘরে ঢোকা বোঝাতে enter এর পরে preposition লাগে না।
## 2 | Verb, noun, adjective এর সাথে
m | Success depends _____ hard work. | on | of ; in ; from | depend on।
g | Smoking can lead ___ serious illness. | to | lead to = কারণ হওয়া।
m | He is responsible _____ training new staff. | for | of ; to ; on | responsible for।
b | English করো: সে গণিতে ভালো। | She is good at mathematics | good at।
a | Many people [suffer from] stress at work. | অনেক মানুষ কাজের চাপে ভোগে। | suffer from।
g | The team consists ___ five members. | of | consist of। passive হয় না।
m | "আমি তোমার সাথে একমত।" এর English কোনটি? | I agree with you. | I agree to you. ; I am agree with you. ; I agree on you. | ব্যক্তির সাথে agree with। agree নিজেই verb, am বসে না।
g | There is a strong demand ___ skilled workers. | for | demand for।
b | English করো: দূষণ স্বাস্থ্যের ওপর প্রভাব ফেলে। | Pollution has an effect on health | effect on।
m | This method is different _____ the old one. | from | of ; by ; with | different from।
g | Parents should be aware ___ the dangers of social media. | of | aware of।
m | What is the solution _____ this problem? | to | of ; on ; at | solution to।
a | She [applied for] a job at the university. | সে বিশ্ববিদ্যালয়ে একটি চাকরির জন্য আবেদন করেছিল। | apply for + চাকরি।
b | English করো: তারা সংগীতে আগ্রহী। | They are interested in music | interested in।
m | কোন sentence টা ঠিক? | We discussed the issue. | We discussed about the issue. ; We discussed on the issue. ; We discussed of the issue. | discuss এর পরে about লাগে না। Task 2 এর খুব সাধারণ ভুল।
## 3 | IELTS Task 1/2 mixed
m | Sales increased _____ 20%, from 100 to 120 units. | by | to ; at ; in | কতটুকু বেড়েছে, তাই by।
m | The rate rose from 30% _____ 45%. | to | by ; at ; on | শেষ সংখ্যা, তাই to।
g | There was a sharp fall ___ the number of visitors. | in | fall/rise/increase (noun) + in।
b | English করো: সংখ্যাটি ৪০% এ স্থির ছিল। | The figure remained stable at 40% = the figure remained at 40% stable | স্থির সংখ্যার আগে at।
a | Unemployment reached a peak [of twelve per cent] in 1985. | ১৯৮৫ সালে বেকারত্ব সর্বোচ্চ বারো শতাংশে পৌঁছেছিল। | a peak of + সংখ্যা।
g | The chart compares four countries ___ terms of energy use. | in | in terms of = দিক থেকে।
m | "শিক্ষার জন্য সরকারের আরও অর্থ ব্যয় করা উচিত।" এর English কোনটি? | The government should spend more money on education. | The government should spend more money for education. ; The government should spend more money in education. ; The government should spend more money to education. | spend money on।
g | Children who live in cities often lack access ___ green spaces. | to | access to।
b | English করো: গাড়ি বায়ুদূষণে অবদান রাখে। | Cars contribute to air pollution | contribute to।
m | _____ contrast, the figure for Japan fell. | In | On ; By ; At | In contrast = বিপরীতে। Task 1 এর linking phrase।
g | ___ the other hand, some people prefer to work at home. | On | On the other hand।
a | The museum is closed [on public holidays]. | সরকারি ছুটির দিনে জাদুঘর বন্ধ থাকে। | দিনের আগে on।
m | The period _____ 1990 and 2000 saw rapid growth. | between | from ; during ; since | between ... and, from ... to।
b | English করো: এই সমস্যার প্রধান কারণ দারিদ্র্য। | The main cause of this problem is poverty | cause of, কিন্তু reason for।
m | কোন sentence টা ঠিক? | Despite the rain, the event was successful. | Despite of the rain, the event was successful. ; In spite the rain, the event was successful. ; Despite it rained, the event was successful. | despite + noun, অথবা in spite of + noun।
# sva | 🤝 | Subject-Verb Agreement
> একবচন subject + একবচন verb (is, has, V+s), বহুবচন + বহুবচন verb => The student writes. / The students write. => ছাত্রটি লেখে। / ছাত্ররা লেখে।
> of, with, along with এর পরের noun ধরবে না, আসল subject দেখো => The quality of the products is high. => পণ্যগুলোর মান উঁচু।
> each, every, everyone, nobody, either, neither: একবচন => Everyone has a phone. => সবার ফোন আছে।
> the number of: একবচন, a number of: বহুবচন => The number of cars is rising. / A number of cars are old. => গাড়ির সংখ্যা বাড়ছে। / বেশ কিছু গাড়ি পুরোনো।
> either...or, neither...nor: কাছের subject অনুযায়ী => Neither the teacher nor the students are here. => শিক্ষক বা ছাত্ররা কেউই এখানে নেই।
> information, advice, news, equipment, research, traffic: সবসময় একবচন => The information is useful. => তথ্যটি কাজের।
> people, police, children: সবসময় বহুবচন => People want change. => মানুষ পরিবর্তন চায়।
> সময়, টাকা, দূরত্ব একসাথে ধরলে একবচন => Ten dollars is enough. => দশ ডলারই যথেষ্ট।
## 1 | মূল নিয়ম
m | The students _____ ready for the exam. | are | is ; has ; was | students বহুবচন।
m | Everyone _____ to pass the test. | wants | want ; are wanting ; have wanted | everyone একবচন, তাই wants।
g | My brother and I ___ (be) going to the same college now. | are | and দিয়ে দুজন = বহুবচন।
b | English করো: প্রতিটি ছাত্রের একটি বই আছে। | Every student has a book | every + একবচন noun + has।
a | The news [is] good for local farmers. | খবরটি স্থানীয় কৃষকদের জন্য ভালো। | news দেখতে বহুবচন, আসলে একবচন।
m | The information on this website _____ out of date. | is | are ; were ; have been | information গণনা করা যায় না, একবচন।
g | People ___ (need) clean water. | need | people বহুবচন, তাই s বসবে না।
m | "মানুষ মনে করে যে শিক্ষা গুরুত্বপূর্ণ।" এর English কোনটি? | People think that education is important. | People thinks that education is important. ; People think that education are important. ; People is think that education is important. | people বহুবচন, education একবচন।
b | English করো: পুলিশ চোরটিকে খুঁজছে। | The police are looking for the thief | police সবসময় বহুবচন।
g | Mathematics ___ (be) my favourite subject at school these days. | is | বিষয়ের নাম একবচন।
m | There _____ many reasons for this change. | are | is ; has ; was | There এর পরের noun (reasons) বহুবচন।
a | Each room [has] a desk and a lamp. | প্রতিটি ঘরে একটি ডেস্ক ও একটি বাতি আছে। | each + একবচন verb।
g | Neither of the answers ___ (be) correct, so try again. | is | neither of + বহুবচন noun + একবচন verb।
b | English করো: তার পরামর্শ সবসময় কাজে লাগে। | His advice is always useful | advice একবচন।
m | কোন sentence টা ঠিক? | She doesn't like coffee. | She don't like coffee. ; She doesn't likes coffee. ; She not like coffee. | she + doesn't + V1।
## 2 | কঠিন ক্ষেত্র
m | The quality of these products _____ improved. | has | have ; are ; were | আসল subject quality, products নয়।
m | The number of private cars _____ every year. | increases | increase ; are increasing ; have increased | the number of = একবচন।
g | A number of studies ___ (have) shown this result. | have | a number of = অনেক, বহুবচন।
b | English করো: শিক্ষার্থীদের একজন অনুপস্থিত। | One of the students is absent | one of + বহুবচন noun + একবচন verb।
a | The manager, along with his assistants, [is attending] the conference. | ব্যবস্থাপক তার সহকারীদের সঙ্গে সম্মেলনে যোগ দিচ্ছেন। | along with বাদ দিয়ে subject manager।
m | Neither the teacher nor the students _____ the answer. | know | knows ; is knowing ; has known | nor এর কাছের subject students।
g | Either the parents or the school ___ (be) responsible today. | is | or এর কাছের subject school, একবচন।
m | Fifty kilometres _____ a long way to walk. | is | are ; were ; have been | দূরত্ব একসাথে একটা পরিমাণ।
b | English করো: জনসংখ্যার অধিকাংশ শহরে বাস করে। | Most of the population lives in cities = in cities lives most of the population | population একবচন, তাই lives।
g | Two thirds of the students ___ (come) from abroad every year. | come | of এর পরে students, তাই বহুবচন।
m | "সরঞ্জামগুলো ব্যয়বহুল।" এর English কোনটি? | The equipment is expensive. | The equipments are expensive. ; The equipment are expensive. ; The equipments is expensive. | equipment এর বহুবচন হয় না।
a | Physics and chemistry [are taught] in the new building. | পদার্থবিজ্ঞান ও রসায়ন নতুন ভবনে পড়ানো হয়। | and দিয়ে দুই বিষয়, বহুবচন।
g | Not only the workers but also the owner ___ (agree) with the plan. | agrees | but also এর কাছের subject owner।
b | English করো: যারা ধূমপান করে তারা ঝুঁকিতে আছে। | People who smoke are at risk | who এর verb people অনুযায়ী: smoke।
m | কোন sentence টা ঠিক? | One of the main problems is traffic. | One of the main problem is traffic. ; One of the main problems are traffic. ; One of main problems is traffic. | one of the + বহুবচন noun + is।
## 3 | IELTS mixed
m | The chart _____ the percentage of people who own a car. | shows | show ; are showing ; have shown | chart একবচন। Task 1 এর প্রথম লাইন।
g | The two graphs ___ (illustrate) changes in energy use. | illustrate | graphs বহুবচন, s বসবে না।
m | The amount of money spent on books _____ in 2010. | was highest | were highest ; are highest ; have been highest | amount একবচন, in 2010 অতীত।
b | English করো: শহরগুলোতে বাস করা মানুষের সংখ্যা বেড়েছে। | The number of people living in cities has increased | the number of + has।
a | There [are several advantages] to studying abroad. | বিদেশে পড়াশোনার কয়েকটি সুবিধা আছে। | advantages বহুবচন, তাই are।
g | Research ___ (suggest) that sleep improves memory. | suggests | research একবচন।
m | Both men and women _____ longer than before. | live | lives ; is living ; has lived | both = বহুবচন।
m | "প্রযুক্তির ব্যবহার আমাদের জীবনকে সহজ করেছে।" এর English কোনটি? | The use of technology has made our lives easier. | The use of technology have made our lives easier. ; The uses of technology has made our lives easier. ; The use of technology are made our lives easier. | আসল subject use, একবচন।
g | Learning new languages ___ (be) beneficial for the brain. | is | V-ing দিয়ে শুরু subject একবচন।
b | English করো: সরকারের কিছু নীতি কার্যকর নয়। | Some government policies are not effective | policies বহুবচন।
a | Every student [needs to bring] a passport photo. | প্রত্যেক ছাত্রকে পাসপোর্ট সাইজের ছবি আনতে হবে। | every + needs।
m | The majority of employees _____ to work from home. | prefer | prefers ; is preferring ; has preferred | majority of + বহুবচন noun = বহুবচন।
g | Traffic in large cities ___ (cause) serious air pollution. | causes | traffic একবচন, cities দেখে ভুল কোরো না।
b | English করো: ব্যায়াম ও ঘুম গুরুত্বপূর্ণ। | Exercise and sleep are important = sleep and exercise are important | and = বহুবচন।
m | কোন sentence টা ঠিক? | What children learn at school affects their future. | What children learn at school affect their future. ; What children learns at school affects their future. ; What children learn at school are affecting their future. | পুরো "What children learn..." একটা একবচন subject।
# narr | 💬 | Narration
> Direct থেকে Indirect এ reporting verb past হলে tense এক ধাপ পেছায় => He said, "I am tired." / He said that he was tired. => সে বলল যে সে ক্লান্ত।
> V1 → V2, is → was, have → had, V2 → had + V3, will → would, can → could => She said, "I will come." / She said that she would come. => সে বলল যে সে আসবে।
> চিরসত্য হলে tense বদলায় না => He said that the earth moves round the sun. => সে বলল যে পৃথিবী সূর্যের চারদিকে ঘোরে।
> now → then, today → that day, tomorrow → the next day, yesterday → the previous day, here → there => She said that she was busy then. => সে বলল যে সে তখন ব্যস্ত ছিল।
> হ্যাঁ/না প্রশ্ন: asked + if/whether + subject + verb => He asked if I was ready. => সে জিজ্ঞেস করল আমি প্রস্তুত কি না।
> Wh প্রশ্ন: asked + wh-word + subject + verb => She asked where I lived. => সে জিজ্ঞেস করল আমি কোথায় থাকি।
> আদেশ/অনুরোধ: told/asked/advised + object + to + V1, না বললে not to + V1 => The doctor advised him to rest. => ডাক্তার তাকে বিশ্রাম নিতে পরামর্শ দিলেন।
> IELTS Writing/Reading এ: claim, argue, suggest, state, point out + that => Experts argue that sugar is harmful. => বিশেষজ্ঞরা যুক্তি দেন যে চিনি ক্ষতিকর।
## 1 | Statement
m | He said, "I am busy." → Indirect কোনটি? | He said that he was busy. | He said that I was busy. ; He said that he is busy now. ; He said that he had busy. | am → was, I → he।
g | She said, "I like music." → She said that she ___ music. | liked | V1 → V2।
b | Indirect করো: He said, "I will help you." (আমাকে বলেছে) | He said that he would help me | will → would, you → me।
m | "They have finished the work," she said. → Indirect কোনটি? | She said that they had finished the work. | She said that they have finish the work. ; She said that they finished work before. ; She said that they were finished the work. | have + V3 → had + V3।
g | He said, "I can swim." → He said that he ___ swim. | could | can → could।
a | The manager said that the shop [would open] at nine. | ব্যবস্থাপক বললেন যে দোকান নয়টায় খুলবে। | will → would।
m | The teacher said, "Water freezes at zero degrees." → Indirect কোনটি? | The teacher said that water freezes at zero degrees. | The teacher said that water had frozen at zero degrees. ; The teacher said that water would freeze at zero degrees. ; The teacher said that water is freezing at zero degrees. | চিরসত্য, tense বদলায় না।
b | English করো: সে বলল যে সে অসুস্থ ছিল। | She said that she was ill | said that + was।
g | Rina said, "I bought a car yesterday." → Rina said that she ___ a car the previous day. | had bought | V2 → had + V3।
m | "I will come tomorrow," he said. → Indirect কোনটি? | He said that he would come the next day. | He said that he would come tomorrow day. ; He said that he will come the next day. ; He said that I would come the next day. | will → would, tomorrow → the next day।
g | He said, "I am leaving now." → He said that he was leaving ___. | then | now → then।
b | Direct করো: She said that she was hungry. | She said I am hungry | that she was → "I am"।
a | He told us that he [had never visited] Europe. | সে আমাদের বলল যে সে কখনো ইউরোপে যায়নি। | have never → had never + V3।
m | কোন sentence টা ঠিক? | He told me that he was late. | He said me that he was late. ; He told to me that he was late. ; He told that he was late to me. | tell + ব্যক্তি, say + to + ব্যক্তি।
m | "সে বলল যে সে পরের দিন আসবে।" এর English কোনটি? | He said that he would come the next day. | He said that he will come the next day. ; He says that he came the next day. ; He said that he had come the next day. | past reporting verb, তাই would।
## 2 | Question, order, request
m | He said to me, "Are you ready?" → Indirect কোনটি? | He asked me if I was ready. | He asked me if was I ready. ; He asked me that I was ready. ; He asked me are you ready. | হ্যাঁ/না প্রশ্ন: if + subject + verb।
g | She said, "Where do you live?" → She asked me where I ___. | lived | do + live → lived। প্রশ্নের গঠন থাকে না।
b | Indirect করো: The teacher said to us, "Open your books." | The teacher told us to open our books | আদেশ: told + to + V1, your → our।
m | The doctor said, "Do not smoke." → Indirect কোনটি? | The doctor advised him not to smoke. | The doctor advised him to not smoking. ; The doctor advised him don't smoke. ; The doctor advised him do not to smoke. | না-সূচক আদেশ: not to + V1।
g | He said, "What is your name?" → He asked me what my name ___. | was | what + subject + verb, শেষে was।
a | The officer asked me [where I was going]. | কর্মকর্তা আমাকে জিজ্ঞেস করলেন আমি কোথায় যাচ্ছি। | where + subject + was + V-ing।
b | Indirect করো: She said to him, "Please help me." | She requested him to help her | please = requested, me → her।
m | "সে জানতে চাইল আমি চা পছন্দ করি কি না।" এর English কোনটি? | She asked whether I liked tea. | She asked that I liked tea. ; She asked whether did I like tea. ; She asked do I like tea. | "কি না" = whether/if।
g | "Have you seen the film?" he asked. → He asked if I ___ the film. | had seen | have + V3 → had + V3।
m | He said, "Let us go home." → Indirect কোনটি? | He suggested that they should go home. | He suggested them to go home. ; He told that let us go home. ; He suggested to them go home. | Let us = প্রস্তাব, suggested that ... should।
b | Direct করো: He asked her why she was crying. | He said to her why are you crying | she was → are you, প্রশ্নের গঠন ফিরে আসে।
g | "Don't touch the wire," he told me. → He told me ___ touch the wire. | not to | Don't → not to।
a | The interviewer wanted to know [how long] I had worked there. | সাক্ষাৎকার গ্রহণকারী জানতে চাইলেন আমি সেখানে কতদিন কাজ করেছি। | how long + subject + had + V3।
m | কোন sentence টা ঠিক? | Can you tell me where the station is? | Can you tell me where is the station? ; Can you tell me where does the station? ; Can you tell me the station where is? | পরোক্ষ প্রশ্নে subject আগে, verb পরে। Speaking এ কাজে লাগে।
m | She said, "What a beautiful place!" → Indirect কোনটি? | She exclaimed that it was a very beautiful place. | She exclaimed what a beautiful place is. ; She said that what a beautiful place. ; She asked that it was a beautiful place. | বিস্ময়: exclaimed that + it was a very...
## 3 | IELTS mixed
m | Reading: "Dr Khan said, 'The results are surprising.'" একই অর্থ কোনটি? | Dr Khan stated that the results were surprising. | Dr Khan denied that the results were surprising. ; Dr Khan asked if the results were surprising. ; Dr Khan hoped the results would be surprising. | said → stated that, are → were।
b | English করো: অনেকে যুক্তি দেন যে গাড়ি নিষিদ্ধ করা উচিত। | Many people argue that cars should be banned | argue that + পুরো sentence। Task 2 এ খুব কাজে লাগে।
g | The author ___ out that forests store carbon. (point) | points = pointed | point out that = উল্লেখ করা।
m | "Some people believe that money brings happiness." এর বাংলা কোনটি? | কিছু মানুষ বিশ্বাস করে যে টাকা সুখ আনে। | কিছু মানুষ জিজ্ঞেস করে টাকা সুখ আনে কি না। ; কিছু মানুষ বিশ্বাস করত টাকা সুখ আনবে। ; মানুষের বিশ্বাস টাকা এনে দেয়। | believe that = বিশ্বাস করে যে।
a | The guide explained that the castle [had been damaged] by fire. | গাইড ব্যাখ্যা করলেন যে দুর্গটি আগুনে ক্ষতিগ্রস্ত হয়েছিল। | was damaged → had been damaged।
g | The minister promised that taxes ___ (not rise) the following year. | would not rise = wouldn't rise | will not → would not।
b | Indirect করো: The tutor said to me, "Check your spelling." | The tutor told me to check my spelling | told + to + V1, your → my।
m | "I didn't take the money," he said. → কোনটি ঠিক? | He denied taking the money. | He denied to take the money. ; He refused taking the money. ; He denied that take the money. | deny + V-ing।
m | "I'm sorry I'm late," she said. → কোনটি ঠিক? | She apologised for being late. | She apologised to be late. ; She apologised that late. ; She apologised of being late. | apologise for + V-ing।
g | The report suggests that young people ___ (spend) too much time online nowadays. | spend | reporting verb present, তাই tense বদলায় না।
b | English করো: গবেষকরা দাবি করেন যে কফি নিরাপদ। | Researchers claim that coffee is safe | claim that।
a | The receptionist asked us [to wait] in the lobby. | অভ্যর্থনাকারী আমাদের লবিতে অপেক্ষা করতে বললেন। | asked + object + to + V1।
m | "Why don't you take the train?" he said. → কোনটি ঠিক? | He suggested taking the train. | He suggested to take the train. ; He suggested me take the train. ; He suggested for taking the train. | suggest + V-ing অথবা suggest that।
g | The professor said, "We carried out the study in 2010." → He said that they ___ out the study in 2010. | had carried = carried | V2 → had + V3। নির্দিষ্ট সাল থাকলে carried ও চলে।
m | কোন sentence টা ঠিক? | According to experts, sleep is essential. | According to experts say, sleep is essential. ; According experts, sleep is essential. ; According to experts that sleep is essential. | According to + noun, তারপর পুরো sentence।
# cond | 🔀 | Conditional
> Zero (সবসময় সত্য): If + V1, V1 => If you heat ice, it melts. => বরফ গরম করলে গলে যায়।
> First (সম্ভব): If + V1, will + V1 => If it rains, we will stay at home. => বৃষ্টি হলে আমরা বাসায় থাকব।
> Second (কাল্পনিক, এখন সত্য নয়): If + V2, would + V1 => If I were rich, I would travel. => আমি ধনী হলে ভ্রমণ করতাম।
> Third (অতীতে হয়নি): If + had + V3, would have + V3 => If he had studied, he would have passed. => সে পড়লে পাস করত।
> Second এ সবার সাথে were চলে => If I were you, I would apply. => তোমার জায়গায় হলে আমি আবেদন করতাম।
> unless = if not => Unless you hurry, you will be late. => তাড়াতাড়ি না করলে তোমার দেরি হবে।
> provided that, as long as = যদি শর্ত পূরণ হয় => You can borrow it as long as you return it. => ফেরত দিলে তুমি এটা ধার নিতে পারো।
> If অংশ আগে থাকলে মাঝে comma বসে, পরে থাকলে বসে না => We will win if we work hard. => পরিশ্রম করলে আমরা জিতব।
## 1 | Zero ও First
m | If you heat metal, it _____. | expands | will expanded ; expanded ; would expand | বৈজ্ঞানিক সত্য, দুই পাশেই Present Simple।
m | If it _____ tomorrow, the match will be cancelled. | rains | will rain ; rained ; would rain | If এর পাশে will বসে না।
g | If she studies hard, she ___ (pass) the exam. | will pass | First conditional: will + V1।
b | English করো: তুমি যদি আসো, আমি খুশি হব। | I will be happy if you come = if you come I will be happy | If + V1, will + V1।
a | If you lose your card, [you must report] it immediately. | কার্ড হারালে সঙ্গে সঙ্গে জানাতে হবে। | If + V1, must + V1।
m | Unless we act now, the situation _____ worse. | will become | became ; becomes would ; would have become | unless + V1, will + V1।
g | Plants die if they ___ (not get) enough water. | do not get = don't get | সাধারণ সত্য, plants বহুবচন: do not।
m | "তাড়াতাড়ি না করলে তুমি বাস মিস করবে।" এর English কোনটি? | Unless you hurry, you will miss the bus. | Unless you don't hurry, you will miss the bus. ; Unless you will hurry, you miss the bus. ; If you hurry, you will miss the bus. | unless এর মধ্যেই "না" আছে, তাই আবার not বসে না।
b | English করো: বরফ গরম করলে গলে যায়। | Ice melts if you heat it = if you heat ice it melts | সত্য ঘটনা, দুই পাশে V1।
g | If the government ___ (invest) in trains, fewer people will drive. | invests | If পাশে V1, government একবচন ধরে invests।
m | I will lend you the book _____ you return it on Friday. | as long as | unless ; although ; so that | as long as = এই শর্তে যে।
a | If the weather is bad, the trip [will be cancelled]. | আবহাওয়া খারাপ হলে ভ্রমণ বাতিল করা হবে। | If + V1, will be + V3।
g | If you mix blue and yellow, you ___ (get) green. | get | সবসময় সত্য, তাই Zero: V1।
b | English করো: সে যদি ফোন করে, আমাকে জানিও। | Let me know if he calls = if he calls let me know | If + V1, আদেশ।
m | কোন sentence টা ঠিক? | If he comes, I will tell him. | If he will come, I will tell him. ; If he come, I will tell him. ; If he comes, I would told him. | If পাশে will নয়, he এর সাথে comes।
## 2 | Second ও Third
m | If I _____ you, I would accept the offer. | were | am ; will be ; have been | কাল্পনিক, তাই were।
g | If I had more time, I ___ (learn) another language. | would learn = 'd learn | Second: If + V2, would + V1।
m | If they had left earlier, they _____ the train. | would have caught | would catch ; will catch ; had caught | Third: would have + V3।
b | English করো: আমি যদি ধনী হতাম, আমি ভ্রমণ করতাম। | If I were rich I would travel = I would travel if I were rich | এখন সত্য নয়, তাই Second।
g | If he ___ (study) harder, he would have passed. | had studied | would have + V3 আছে, তাই If পাশে had + V3।
a | If I lived closer, [I would walk] to work. | কাছে থাকলে আমি হেঁটে কাজে যেতাম। | If + V2, would + V1।
m | "সে যদি সত্যি বলত, আমি তাকে ক্ষমা করতাম।" (অতীতে) এর English কোনটি? | If he had told the truth, I would have forgiven him. | If he tells the truth, I will forgive him. ; If he had told the truth, I will forgive him. ; If he would tell the truth, I had forgiven him. | অতীতে ঘটেনি, তাই Third।
g | What would you do if you ___ (win) the lottery? | won | would আছে, তাই If পাশে V2। win এর V2 won।
b | English করো: তোমার জায়গায় হলে আমি আবেদন করতাম। | If I were you I would apply = I would apply if I were you | উপদেশ দিতে If I were you।
m | She would be healthier if she _____ smoking. | stopped | stops ; will stop ; has stop | would + V1 এর সাথে If + V2।
g | If the bridge had been stronger, it ___ (not collapse). | would not have collapsed = wouldn't have collapsed | Third: would not have + V3।
m | _____ I known about the meeting, I would have come. | Had | If ; Have ; Did | If বাদ দিলে Had সামনে আসে: Had I known = If I had known।
a | If they had checked the map, they [would not have got] lost. | মানচিত্র দেখলে তারা পথ হারাত না। | would not have + V3।
b | English করো: সে যদি এখানে থাকত, সে সাহায্য করত। (এখন) | If she were here she would help = she would help if she were here | এখনকার কল্পনা, তাই Second।
m | কোন sentence টা ঠিক? | If I had seen him, I would have told you. | If I would have seen him, I would have told you. ; If I had saw him, I would have told you. ; If I had seen him, I would had told you. | If পাশে would have বসে না।
## 3 | IELTS mixed
m | Task 2: If governments _____ public transport cheaper, more people would use it. | made | make ; will make ; had make | would use আছে, তাই If + V2।
b | English করো: আমরা গাছ না লাগালে তাপমাত্রা বাড়বে। | Temperatures will rise if we do not plant trees = if we do not plant trees temperatures will rise | First conditional।
g | If schools taught cooking, children ___ (eat) more healthily. | would eat = 'd eat | taught = V2, তাই would + V1।
m | "Provided that you have a ticket, you may enter." এর বাংলা কোনটি? | টিকিট থাকলে তুমি ঢুকতে পারো। | টিকিট না থাকলেও তুমি ঢুকতে পারো। ; টিকিট দেওয়া হলে তুমি ঢুকেছিলে। ; তোমার টিকিট আছে তাই ঢুকো না। | provided that = এই শর্তে যে।
a | You can get a discount [if you book] online. | অনলাইনে বুক করলে ছাড় পাওয়া যাবে। | can + if + V1।
g | Unless action ___ (take) soon, many species will disappear. | is taken | action এর ওপর কাজ হয়, তাই passive: is + V3।
m | If the internet had not been invented, our lives _____ very different today. | would be | will be ; are ; had been | কারণ অতীতে, ফল এখন: mixed conditional, would + V1।
b | English করো: কর বাড়ালে মানুষ কম খরচ করবে। | People will spend less if taxes increase = if taxes increase people will spend less | If + V1, will + V1।
g | If more people worked from home, there ___ (be) less traffic. | would be = 'd be | worked = V2, তাই would be।
m | Reading: "Without bees, many crops would fail." একই অর্থ কোনটি? | If there were no bees, many crops would fail. | If there are bees, many crops will fail. ; Unless there were no bees, crops would fail. ; Bees made many crops fail. | Without = If there were no।
a | If you have any questions, [please contact] the main office. | কোনো প্রশ্ন থাকলে প্রধান অফিসে যোগাযোগ করুন। | If + V1, please + V1।
g | Students should not take this course unless they ___ (have) basic maths skills. | have | unless + V1, they এর সাথে have।
b | English করো: আমি আরও টাকা পেলে বাড়ি কিনতাম। (কল্পনা) | If I had more money I would buy a house = I would buy a house if I had more money | Second: If + V2, would + V1।
m | The city should act now; _____, pollution will get worse. | otherwise | therefore ; moreover ; similarly | otherwise = নাহলে।
m | কোন sentence টা ঠিক? | If people exercised more, they would be healthier. | If people exercised more, they will be healthier. ; If people would exercise more, they were healthier. ; If people exercise more, they would healthier. | V2 এর সাথে would + V1।
# sent | 🧩 | Simple, Complex, Compound
> Simple: একটাই finite verb => Despite the rain, we went out. => বৃষ্টি সত্ত্বেও আমরা বাইরে গিয়েছিলাম।
> Compound: দুই স্বাধীন অংশ, মাঝে and, but, or, so, yet => It was raining, but we went out. => বৃষ্টি হচ্ছিল, কিন্তু আমরা বাইরে গিয়েছিলাম।
> Complex: একটা মূল অংশ + because, although, when, if, who, which দিয়ে নির্ভরশীল অংশ => Although it was raining, we went out. => যদিও বৃষ্টি হচ্ছিল, আমরা বাইরে গিয়েছিলাম।
> কারণ: because of + noun (simple), because + sentence (complex), so (compound) => He failed because he was lazy. => সে অলস ছিল বলে ফেল করেছে।
> too...to (simple) ↔ so...that...not (complex) => He is too weak to walk. / He is so weak that he cannot walk. => সে এত দুর্বল যে হাঁটতে পারে না।
> V-ing/Having + V3 (simple) ↔ When/After (complex) ↔ and (compound) => Having eaten, he left. / After he had eaten, he left. => খাওয়ার পর সে চলে গেল।
> although আর but একসাথে বসে না => Although he is rich, he is unhappy. => সে ধনী হলেও অসুখী।
> IELTS Writing এ Band 7 এর জন্য complex sentence এর মিশ্রণ দরকার => People who exercise live longer. => যারা ব্যায়াম করে তারা বেশি দিন বাঁচে।
## 1 | চেনা ও জোড়া লাগানো
m | "She was tired, but she kept working." কোন ধরনের sentence? | Compound | Simple ; Complex ; Compound-complex | but দিয়ে দুই স্বাধীন অংশ জোড়া।
m | "Because it was late, we took a taxi." কোন ধরনের sentence? | Complex | Simple ; Compound ; Compound-complex | because দিয়ে নির্ভরশীল অংশ।
m | "In spite of his illness, he attended the class." কোন ধরনের sentence? | Simple | Complex ; Compound ; Compound-complex | finite verb একটাই: attended।
g | ___ he is young, he is very wise. (যদিও) | Although = though = even though | যদিও = Although/Though।
b | English করো: আমি ক্লান্ত ছিলাম, তাই আমি ঘুমাতে গেলাম। | I was tired so I went to bed | তাই = so, compound।
a | The hotel is small, [but it is] very comfortable. | হোটেলটি ছোট, কিন্তু খুব আরামদায়ক। | but দিয়ে compound।
m | He missed the bus, _____ he was late for work. | so | because ; although ; or | ফল বোঝাতে so।
g | This is the man ___ helped me yesterday. | who = that | মানুষ বোঝাতে who/that।
b | English করো: যে মেয়েটি গান গাইছে সে আমার বোন। | The girl who is singing is my sister | who দিয়ে complex।
m | "ধনী হলেও সে সুখী নয়।" এর English কোনটি? | Although he is rich, he is not happy. | Although he is rich, but he is not happy. ; Despite he is rich, he is not happy. ; Because he is rich, he is not happy. | although এর সাথে but বসে না।
g | Work hard, ___ you will fail. (নাহলে) | or = otherwise = or else | নাহলে = or, compound।
m | The book _____ I bought last week is excellent. | which | who ; whose ; where | বস্তু বোঝাতে which/that।
b | English করো: সে যখন এলো, আমি পড়ছিলাম। | I was studying when he came = when he came I was studying | when দিয়ে complex।
a | The town [where I grew up] has changed a lot. | যে শহরে আমি বড় হয়েছি তা অনেক বদলে গেছে। | জায়গার জন্য where।
m | কোন sentence টা ঠিক? | It was cold, so we stayed inside. | It was cold, we stayed inside. ; Because it was cold, so we stayed inside. ; It was cold so that we stay inside yesterday. | দুই sentence শুধু comma দিয়ে জোড়া যায় না, because আর so একসাথে বসে না।
## 2 | রূপান্তর
m | Complex করো: "He is too young to drive." | He is so young that he cannot drive. | He is very young and cannot drive. ; He is so young to drive. ; He is too young that he can drive. | too...to → so...that...cannot।
g | Simple করো: Because it rained, the match stopped. → ___ the rain, the match stopped. | Because of = due to = owing to | Because of + noun = simple।
b | Compound করো: "Although he was poor, he was honest." | He was poor but he was honest | although → but।
m | Compound করো: "Finishing his work, he went home." | He finished his work and went home. | When he finished his work, he went home. ; After finishing his work, he went home. ; He finished his work, went home. | V-ing → V2 + and।
g | Complex করো: "Despite the traffic, we arrived on time." → ___ there was traffic, we arrived on time. | Although = though = even though | Despite + noun → Although + sentence।
b | Simple করো: "When he saw the police, he ran away." | Seeing the police he ran away = he ran away seeing the police | When + subject + V → V-ing।
m | Simple করো: "If you do not work hard, you cannot succeed." | Without working hard, you cannot succeed. | Work hard, or you cannot succeed. ; Unless you work hard, you cannot succeed. ; You do not work hard and cannot succeed. | If...not → Without + V-ing।
g | Complex করো: "I know his name." → I know ___ his name is. | what | noun → what + clause।
a | [After we had checked] the data, we wrote the report. | তথ্য যাচাই করার পর আমরা প্রতিবেদন লিখেছিলাম। | After + had + V3, complex।
b | Complex করো: "A drowning man needs help." | A man who is drowning needs help | adjective → who clause।
m | Compound করো: "Unless you hurry, you will be late." | Hurry, or you will be late. | If you hurry, you will be late. ; Hurry and you will be late. ; Without hurrying, you will be late. | Unless → আদেশ + or।
g | The box is so heavy ___ I cannot lift it. | that | so + adjective + that।
b | Simple করো: "The boy who has a red cap is my cousin." | The boy with a red cap is my cousin | who has → with।
m | Complex করো: "He admitted his mistake." | He admitted that he had made a mistake. | He admitted his mistake and left. ; He admitted to his own mistake. ; Admitting his mistake, he left. | noun → that clause।
m | Simple করো: "He worked hard so that he could win." | He worked hard to win. | He worked hard and won. ; He worked hard because he could win. ; He worked hard, so he won. | so that...could → to + V1।
## 3 | IELTS mixed
m | Task 1: The figure for Italy rose, _____ the figure for Spain fell. | while | because ; so ; if | দুই বিপরীত তথ্য তুলনায় while/whereas।
b | English করো: যারা শহরে থাকে তারা দূষণে ভোগে। | People who live in cities suffer from pollution | who clause = complex।
g | Many people move to cities ___ they want better jobs. (কারণ) | because = as = since | কারণ = because।
m | "Not only does exercise improve health, but it also reduces stress." এর বাংলা কোনটি? | ব্যায়াম শুধু স্বাস্থ্যই ভালো করে না, মানসিক চাপও কমায়। | ব্যায়াম স্বাস্থ্য বা চাপ কোনোটাই কমায় না। ; ব্যায়াম শুধু মানসিক চাপ কমায়। ; ব্যায়াম না করলে স্বাস্থ্য ভালো হয়। | not only ... but also = শুধু... নয়, ...ও।
a | The museum, [which was opened] in 1920, attracts many visitors. | জাদুঘরটি, যা ১৯২০ সালে খোলা হয়েছিল, অনেক দর্শনার্থী টানে। | বাড়তি তথ্য: comma + which।
g | Cars are convenient; ___, they cause pollution. (তবে) | however = nevertheless | however = তবে। আগে semicolon বা full stop, পরে comma।
b | English করো: যদিও এটা ব্যয়বহুল, এটা কার্যকর। | Although it is expensive it is effective = it is effective although it is expensive | although দিয়ে complex।
m | কোনটি complex sentence? | Students who read widely write better essays. | Students read widely and write better essays. ; Reading widely improves essays. ; Students read widely, so they write better essays. | who read widely = নির্ভরশীল অংশ।
m | Some people prefer online classes, _____ others like face-to-face teaching. | whereas | therefore ; because ; unless | whereas = অন্যদিকে।
g | The reason ___ many students study abroad is better education. | why = that | the reason why।
b | English করো: বিদ্যুৎ চলে গেলেও ক্লাস চলছিল। | The class continued although the power went out = although the power went out the class continued | although + পুরো sentence।
a | Parents work long hours, [and as a result], children spend more time alone. | বাবা-মা দীর্ঘ সময় কাজ করেন, ফলে শিশুরা বেশি সময় একা কাটায়। | as a result = ফলে।
m | _____ the high cost, many families choose private schools. | Despite | Although ; Because ; However | noun (cost) আছে, তাই Despite।
g | Zoos protect animals ___ are in danger. | that = which | প্রাণী বোঝাতে that/which।
m | কোন sentence টা ঠিক? | Although technology is useful, it has some drawbacks. | Although technology is useful, but it has some drawbacks. ; Technology is useful, it has some drawbacks. ; Despite technology is useful, it has some drawbacks. | although একাই যথেষ্ট, despite এর পরে noun লাগে।
# degree | 📊 | Degree
> Positive: as + adjective + as => Dhaka is as busy as Delhi. => ঢাকা দিল্লির মতোই ব্যস্ত।
> Comparative (দুইয়ের তুলনা): -er/more + than => Trains are faster than buses. => ট্রেন বাসের চেয়ে দ্রুত।
> Superlative (সবার মধ্যে): the + -est/most => It is the largest city in the country. => এটি দেশের সবচেয়ে বড় শহর।
> বড় শব্দে more/most, ছোট শব্দে -er/-est, দুইটা একসাথে নয় => more important, happier => বেশি গুরুত্বপূর্ণ, বেশি সুখী
> অনিয়মিত: good-better-best, bad-worse-worst, many/much-more-most, little-less-least => This is the best option. => এটাই সেরা বিকল্প।
> Superlative ↔ Comparative ↔ Positive => He is the tallest boy. / He is taller than any other boy. / No other boy is as tall as he is. => সে সবচেয়ে লম্বা ছেলে।
> much, far, slightly, twice দিয়ে পার্থক্য বোঝাও => It was slightly higher than in 2005. => এটা ২০০৫ এর চেয়ে সামান্য বেশি ছিল।
> The + comparative, the + comparative => The more you read, the more you learn. => যত পড়বে তত শিখবে।
## 1 | মূল নিয়ম
m | Trains are _____ than buses. | faster | fast ; more faster ; fastest | than আছে, তাই comparative। more আর -er একসাথে নয়।
m | Mount Everest is _____ mountain in the world. | the highest | higher ; the higher ; most high | সবার মধ্যে, তাই the + -est।
g | This exercise is ___ (easy) than the last one. | easier | y → ier।
b | English করো: সে তার ভাইয়ের চেয়ে লম্বা। | He is taller than his brother | চেয়ে = than।
a | The second hotel was [much cheaper] than the first. | দ্বিতীয় হোটেলটি প্রথমটির চেয়ে অনেক সস্তা ছিল। | much + comparative।
m | Health is _____ than wealth. | more important | importanter ; most important ; more importanter | বড় শব্দে more।
g | This is the ___ (good) book I have ever read. | best | good → better → best।
m | "ঢাকা বাংলাদেশের সবচেয়ে বড় শহর।" এর English কোনটি? | Dhaka is the largest city in Bangladesh. | Dhaka is larger city in Bangladesh. ; Dhaka is largest city of all Bangladesh cities than. ; Dhaka is the most largest city in Bangladesh. | the + -est, most আর -est একসাথে নয়।
b | English করো: সে আমার মতোই ব্যস্ত। | She is as busy as I am | as + adjective + as।
g | The weather today is ___ (bad) than yesterday. | worse | bad → worse → worst।
m | My bag is not as heavy _____ yours. | as | than ; so ; like | as...as জোড়া।
a | It is one of [the oldest universities] in Europe. | এটি ইউরোপের সবচেয়ে পুরোনো বিশ্ববিদ্যালয়গুলোর একটি। | one of the + superlative + বহুবচন noun।
g | She speaks English ___ (fluently) than her classmates. | more fluently | -ly adverb এ more।
b | English করো: এটাই সবচেয়ে সহজ উপায়। | This is the easiest way | the + -est।
m | কোন sentence টা ঠিক? | He is better than me at chess. | He is more better than me at chess. ; He is good than me at chess. ; He is best than me at chess. | better নিজেই comparative।
## 2 | রূপান্তর
m | Comparative করো: "Rahim is the tallest boy in the class." | Rahim is taller than any other boy in the class. | Rahim is taller than any boys in the class other. ; Rahim is as tall as any other boy in the class. ; Rahim is the taller boy in the class than. | superlative → comparative + than any other + একবচন।
g | Positive করো: "Gold is the most precious metal." → No other metal is ___ precious as gold. | as = so | No other + noun + is as...as।
b | Superlative করো: "No other city is as big as Tokyo." | Tokyo is the biggest city | as big as → the biggest।
m | Positive করো: "Iron is heavier than wood." | Wood is not as heavy as iron. | Iron is not as heavy as wood. ; Wood is as heavy as iron. ; Wood is heavier than iron. | উল্টে দিয়ে not as...as।
g | Comparative করো: "This is not as expensive as that." → That is ___ expensive than this. | more | not as...as → অন্যটা more...than।
a | No other planet is [as large as] Jupiter. | আর কোনো গ্রহ বৃহস্পতির মতো বড় নয়। | No other ... as...as = positive।
b | Comparative করো: "She is the best student in the group." | She is better than any other student in the group | best → better than any other।
m | Superlative করো: "Very few cities are as crowded as Dhaka." | Dhaka is one of the most crowded cities. | Dhaka is the most crowded city. ; Dhaka is more crowded than all cities. ; Dhaka is crowded as few cities. | Very few...as...as → one of the + superlative।
g | Superlative করো: "Reading is more useful than any other hobby." → Reading is the ___ useful hobby. | most | more...than any other → the most।
b | Positive করো: "Silver is cheaper than gold." | Gold is not as cheap as silver | উল্টে দিয়ে not as...as।
m | Comparative করো: "Very few countries are as rich as Norway." | Norway is richer than most other countries. | Norway is richer than any other country. ; Norway is the richest country. ; Norway is as rich as most countries. | Very few → than most other।
g | The ___ (much) you practise, the better you become. | more | The + comparative, the + comparative।
a | The older he got, [the quieter] he became. | তার বয়স যত বাড়ল সে তত চুপচাপ হয়ে গেল। | the + comparative দুইবার।
b | English করো: যত তাড়াতাড়ি তত ভালো। | The sooner the better | the + comparative, the + comparative।
m | কোন sentence টা ঠিক? | China is larger than any other country in Asia. | China is larger than any country in Asia. ; China is larger than any other countries in Asia. ; China is largest than any other country in Asia. | নিজের দলের সাথে তুলনায় any other + একবচন noun।
## 3 | IELTS mixed
m | Task 1: The figure for China was _____ that for India. | twice as high as | twice higher as ; two times high than ; as twice high as | দ্বিগুণ: twice as + adjective + as।
g | Coal was the ___ (popular) source of energy in 1980. | most popular | the + most + adjective।
b | English করো: ২০১০ সালে বিক্রি সর্বোচ্চ ছিল। | Sales were highest in 2010 = in 2010 sales were highest | সর্বোচ্চ = highest।
m | The percentage of women was _____ higher than that of men. | slightly | very ; more ; so | comparative এর আগে very বসে না; slightly, much, far বসে।
a | Fast food is [far less healthy] than home cooking. | ফাস্ট ফুড ঘরের রান্নার চেয়ে অনেক কম স্বাস্থ্যকর। | far + less + adjective + than।
g | Fewer people used trains in 2015 ___ in 2005. | than | fewer comparative, তাই than।
m | "শহরের জীবন গ্রামের জীবনের চেয়ে বেশি ব্যয়বহুল।" এর English কোনটি? | City life is more expensive than village life. | City life is expensive than village life. ; City life is more expensive from village life. ; City life is the most expensive than village life. | more + adjective + than।
b | English করো: শিক্ষা সবচেয়ে শক্তিশালী অস্ত্র। | Education is the most powerful weapon | the most + adjective।
g | The ___ (low) figure was recorded in 1995. | lowest | the...recorded in: সবচেয়ে কম, তাই lowest।
m | Reading: "No other animal is as intelligent as the chimpanzee." একই অর্থ কোনটি? | The chimpanzee is the most intelligent animal. | The chimpanzee is less intelligent than other animals. ; Other animals are as intelligent as the chimpanzee. ; The chimpanzee is an intelligent animal among few. | No other...as...as = the most।
a | The new library is [three times larger than] the old one. | নতুন গ্রন্থাগারটি পুরোনোটির চেয়ে তিন গুণ বড়। | three times + comparative + than।
g | Men spent ___ (little) time on housework than women. | less | little → less → least।
b | English করো: পানি তেলের চেয়ে বেশি গুরুত্বপূর্ণ। | Water is more important than oil | more...than।
m | The cost of living in London is higher than _____ in Dhaka. | that | it ; those ; this one | cost এর বদলে that। শুধু "than in Dhaka" ও চলে, তবে options এ that ই ঠিক।
m | কোন sentence টা ঠিক? | Cycling is one of the healthiest forms of transport. | Cycling is one of the healthiest form of transport. ; Cycling is one of the most healthiest forms of transport. ; Cycling is one of healthiest forms of transport. | one of the + superlative + বহুবচন noun।
`;
