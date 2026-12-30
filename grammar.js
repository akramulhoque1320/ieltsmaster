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
g | Look at the chart: at the moment, demand ___ (rise) faster than supply. | is rising = 's rising | at the moment = এখন ঘটছে, তাই is + V-ing।
a | Scientists [have discovered] a new species of frog. | বিজ্ঞানীরা একটি নতুন প্রজাতির ব্যাঙ আবিষ্কার করেছেন। | সময় বলা নেই, ফলটা এখন গুরুত্বপূর্ণ, তাই Present Perfect।
b | English করো: তারা দশ বছর ধরে এখানে বাস করছে। | They have been living here for ten years = for ten years they have been living here | "ধরে" মানে have been + V-ing + for।
m | কোন sentence টা ঠিক? | He does not understand the question. | He do not understand the question. ; He is not understand the question. ; He does not understands the question. | does not এর পরে সবসময় V1।
g | The teacher usually ___ (give) feedback on Fridays. | gives | usually = অভ্যাস, teacher একবচন, তাই gives।
## 2 | Past
m | In 1995, the company _____ its first factory in Asia. | opened | has opened ; opens ; had been opening | নির্দিষ্ট অতীত সাল (in 1995) থাকলে Past Simple।
g | The museum ___ (close) two years ago. | closed | ago থাকলে Past Simple।
b | English করো: আমরা গতকাল সংগ্রহশালাটি দেখতে গিয়েছিলাম। | We visited the museum yesterday = yesterday we visited the museum | yesterday, তাই V2।
m | "ঝড় শুরু হওয়ার সময় গবেষকেরা তথ্য সংগ্রহ করছিলেন।" এর English কোনটি? | The researchers were collecting data when the storm began. | The researchers collected data when the storm was beginning. ; The researchers are collecting data when the storm began. ; The researchers have collected data when the storm began. | চলমান কাজ were + V-ing, মাঝখানের ছোট কাজ V2।
a | The population [increased] from two million to five million. | জনসংখ্যা বিশ লাখ থেকে বেড়ে পঞ্চাশ লাখ হয়েছিল। | অতীতের তথ্য, তাই V2।
g | While the engineers ___ (test) the device, it suddenly stopped. | were testing | While এর সাথে চলমান অতীত: were + V-ing।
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
m | "গাইড এলে ভ্রমণ শুরু হবে।" এর English কোনটি? | The tour will begin when the guide arrives. | The tour will begin when the guide will arrive. ; The tour begins when the guide will arrive. ; The tour will begin when the guide arrived. | when/if/before এর পরে ভবিষ্যৎ বোঝাতেও Present Simple।
g | The graph shows that sales ___ (rise) steadily between 2000 and 2005. | rose | graph shows বর্তমান, কিন্তু ২০০০-২০০৫ অতীত, তাই V2।
b | English করো: সে (মেয়ে) বিদেশে পড়তে যাচ্ছে। | She is going to study abroad | পরিকল্পনা: be going to + V1।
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
b | Passive করো: "Someone has changed the opening hours." | The opening hours have been changed | hours বহুবচন: have been + V3। someone বাদ দেওয়া যায়।
m | Passive করো: "Who wrote this report?" | By whom was this report written? | Who was written this report? ; By whom this report was written? ; By whom is this report written? | Who → By whom + was + subject + V3।
g | People speak English in many countries. → English ___ in many countries. | is spoken | is + V3। speak এর V3 spoken।
b | Passive করো: "The guide was showing the map." | The map was being shown by the guide | was being + V3।
m | Passive করো: "Do not touch the button." | Let the button not be touched. | Let not the button touch. ; The button is not touched. ; Let the button be touched. | Imperative passive: Let + object + not be + V3।
g | You must return the books by Monday. → The books ___ by Monday. | must be returned | must be + V3।
## 2 | Passive → Active
m | Active করো: "The prize was won by a young scientist." | A young scientist won the prize. | A young scientist wins the prize. ; A young scientist was won the prize. ; A young scientist has won the prize. | was won = Past Simple, তাই active এ won।
b | Active করো: "The report was written by two experts." | Two experts wrote the report | was written → wrote।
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
m | "নোটিশটি দেয়ালে আছে।" এর English কোনটি? | The notice is on the wall. | The notice is at the wall. ; The notice is over the wall. ; The notice is to the wall. | উপরিতলে স্পর্শ করে থাকলে on।
b | English করো: চিত্রশালাটি গ্রন্থাগারের বিপরীতে। | The art gallery is opposite the library | opposite এর পরে to/of লাগে না এখানে।
g | The shop is ___ the bank and the post office. | between | দুইটার মাঝখানে between।
m | We arrived _____ the airport two hours early. | at | to ; in to ; on | arrive at + জায়গা, arrive in + শহর/দেশ।
a | Turn left and walk [along the river] until you see the bridge. | বাঁয়ে ঘুরে সেতু না দেখা পর্যন্ত নদীর পাশ দিয়ে হাঁটো। | along = পাশ ধরে। Listening এর map প্রশ্নে আসে।
g | The assignment must be submitted ___ Friday, not later. | by = before | শেষ সময়সীমা বোঝাতে by।
b | English করো: অনেক নার্স রাতে কাজ করেন। | Many nurses work at night = at night many nurses work | at night, কিন্তু in the morning।
m | কোন sentence টা ঠিক? | She entered the room quietly. | She entered into the room quietly. ; She entered to the room quietly. ; She entered in the room quietly. | ঘরে ঢোকা বোঝাতে enter এর পরে preposition লাগে না।
## 2 | Verb, noun, adjective এর সাথে
m | Success depends _____ hard work. | on | of ; in ; from | depend on।
g | Smoking can lead ___ serious illness. | to | lead to = কারণ হওয়া।
m | He is responsible _____ training new staff. | for | of ; to ; on | responsible for।
b | English করো: সে গণিতে ভালো। | She is good at mathematics | good at।
a | Many people [suffer from] stress at work. | অনেক মানুষ কাজের চাপে ভোগে। | suffer from।
g | The team consists ___ five members. | of | consist of। passive হয় না।
m | "আমি এই মতের সাথে একমত।" এর English কোনটি? | I agree with this view. | I agree to this view. ; I am agree with this view. ; I agree on this view. | মতের সাথে agree with। agree নিজেই verb, am বসে না।
g | There is a strong demand ___ skilled workers. | for | demand for।
b | English করো: দূষণ স্বাস্থ্যের ওপর প্রভাব ফেলে। | Pollution has an effect on health | effect on।
m | This method is different _____ the old one. | from | of ; by ; with | different from।
g | Parents should be aware ___ the dangers of social media. | of | aware of।
m | What is the solution _____ this problem? | to | of ; on ; at | solution to।
a | She [applied for] a job at the university. | সে বিশ্ববিদ্যালয়ে একটি চাকরির জন্য আবেদন করেছিল। | apply for + চাকরি।
b | English করো: অনেক পর্যটক স্থানীয় ইতিহাসে আগ্রহী। | Many tourists are interested in local history | interested in।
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
> একবচন subject + একবচন verb (is, has, V+s), বহুবচন + বহুবচন verb => The graph shows a rise. / The graphs show a rise. => গ্রাফটি বৃদ্ধি দেখায়। / গ্রাফগুলো বৃদ্ধি দেখায়।
> of, with, along with এর পরের noun ধরবে না, আসল subject দেখো => The quality of the products is high. => পণ্যগুলোর মান উঁচু।
> each, every, everyone, nobody, either, neither: একবচন => Everyone needs clean water. => সবার পরিষ্কার পানি দরকার।
> the number of: একবচন, a number of: বহুবচন => The number of tourists is rising. / A number of studies are available. => পর্যটকের সংখ্যা বাড়ছে। / বেশ কিছু গবেষণা পাওয়া যায়।
> either...or, neither...nor: কাছের subject অনুযায়ী => Neither the government nor the companies are responsible. => সরকার বা কোম্পানিগুলো কেউই দায়ী নয়।
> information, advice, news, equipment, research, traffic: সবসময় একবচন => The information is useful. => তথ্যটি কাজের।
> people, police, children: সবসময় বহুবচন => People want change. => মানুষ পরিবর্তন চায়।
> সময়, টাকা, দূরত্ব একসাথে ধরলে একবচন => Two hours is enough for the tour. => ভ্রমণের জন্য দুই ঘণ্টাই যথেষ্ট।
## 1 | মূল নিয়ম
m | International students _____ a large part of the university. | are | is ; has ; was | students বহুবচন।
m | Everyone _____ to live in a safe city. | wants | want ; are wanting ; have wanted | everyone একবচন, তাই wants।
g | Diet and exercise ___ (be) both important for good health. | are | and দিয়ে দুটি = বহুবচন।
b | English করো: প্রতিটি ছাত্রের একটি পরিচয়পত্র আছে। | Every student has an identity card | every + একবচন noun + has।
a | The news [is] good for local farmers. | খবরটি স্থানীয় কৃষকদের জন্য ভালো। | news দেখতে বহুবচন, আসলে একবচন।
m | The information on this website _____ out of date. | is | are ; were ; have been | information গণনা করা যায় না, একবচন।
g | People ___ (need) clean water. | need | people বহুবচন, তাই s বসবে না।
m | "মানুষ মনে করে যে শিক্ষা গুরুত্বপূর্ণ।" এর English কোনটি? | People think that education is important. | People thinks that education is important. ; People think that education are important. ; People is think that education is important. | people বহুবচন, education একবচন।
b | English করো: পুলিশ চোরটিকে খুঁজছে। | The police are looking for the thief | police সবসময় বহুবচন।
g | Economics ___ (be) a popular subject at university these days. | is | বিষয়ের নাম একবচন।
m | There _____ many reasons for this change. | are | is ; has ; was | There এর পরের noun (reasons) বহুবচন।
a | Each room [has] a desk and a lamp. | প্রতিটি ঘরে একটি ডেস্ক ও একটি বাতি আছে। | each + একবচন verb।
g | Neither of the answers ___ (be) correct, so try again. | is | neither of + বহুবচন noun + একবচন verb।
b | English করো: বিশেষজ্ঞদের পরামর্শ সবসময় কাজে লাগে। | Expert advice is always useful | advice একবচন।
m | কোন sentence টা ঠিক? | This policy doesn't solve the problem. | This policy don't solve the problem. ; This policy doesn't solves the problem. ; This policy not solve the problem. | policy একবচন: doesn't + V1।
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
> Direct থেকে Indirect এ reporting verb past হলে tense এক ধাপ পেছায় => He said, "The results are surprising." / He said that the results were surprising. => তিনি বললেন ফলাফল বিস্ময়কর।
> V1 → V2, is → was, have → had, V2 → had + V3, will → would, can → could => She said, "Prices will fall." / She said that prices would fall. => তিনি বললেন দাম কমবে।
> চিরসত্য হলে tense বদলায় না => He said that the earth moves round the sun. => সে বলল যে পৃথিবী সূর্যের চারদিকে ঘোরে।
> now → then, today → that day, tomorrow → the next day, yesterday → the previous day, here → there => The guide said that the museum was closed that day. => গাইড বললেন জাদুঘর সেদিন বন্ধ ছিল।
> হ্যাঁ/না প্রশ্ন: asked + if/whether + subject + verb => The examiner asked if I was a student. => পরীক্ষক জিজ্ঞেস করলেন আমি ছাত্র কি না।
> Wh প্রশ্ন: asked + wh-word + subject + verb => The examiner asked where I lived. => পরীক্ষক জিজ্ঞেস করলেন আমি কোথায় থাকি।
> আদেশ/অনুরোধ: told/asked/advised + object + to + V1, না বললে not to + V1 => The guide told us not to touch the exhibits. => গাইড আমাদের প্রদর্শনীর জিনিস ছুঁতে মানা করলেন।
> IELTS Writing/Reading এ: claim, argue, suggest, state, point out + that => Experts argue that sugar is harmful. => বিশেষজ্ঞরা যুক্তি দেন যে চিনি ক্ষতিকর।
## 1 | Statement
m | The professor said, "The project is difficult." → Indirect কোনটি? | The professor said that the project was difficult. | The professor said that the project were difficult. ; The professor said that the project is being difficult. ; The professor said that the project had difficult. | is → was।
g | She said, "I prefer public transport." → She said that she ___ public transport. | preferred | V1 → V2।
b | Indirect করো: The tutor said, "I will check your essay." (আমাকে বলেছেন, He) | The tutor said that he would check my essay | will → would, your → my।
m | "We have finished the survey," they said. → Indirect কোনটি? | They said that they had finished the survey. | They said that they have finish the survey. ; They said that we finished survey before. ; They said that they were finished the survey. | have + V3 → had + V3।
g | The receptionist said, "Guests can use the gym." → She said that guests ___ use the gym. | could | can → could।
a | The manager said that the shop [would open] at nine. | ব্যবস্থাপক বললেন যে দোকান নয়টায় খুলবে। | will → would।
m | The teacher said, "Water freezes at zero degrees." → Indirect কোনটি? | The teacher said that water freezes at zero degrees. | The teacher said that water had frozen at zero degrees. ; The teacher said that water would freeze at zero degrees. ; The teacher said that water is freezing at zero degrees. | চিরসত্য, tense বদলায় না।
b | English করো: মন্ত্রী বললেন যে পরিকল্পনাটি ব্যয়বহুল ছিল। | The minister said that the plan was expensive | said that + was।
g | The company said, "We opened a new factory last year." → The company said that it ___ a new factory the previous year. | had opened | V2 → had + V3।
m | "The results will be published tomorrow," he said. → Indirect কোনটি? | He said that the results would be published the next day. | He said that the results would be published tomorrow day. ; He said that the results will be published the next day. ; He said that the results would published the next day. | will → would, tomorrow → the next day।
g | The engineer said, "We are testing the system now." → The engineer said that they were testing the system ___. | then | now → then।
b | Direct করো: She said that she was interested in science. | She said I am interested in science | that she was → "I am"।
a | He told us that he [had never visited] Europe. | সে আমাদের বলল যে সে কখনো ইউরোপে যায়নি। | have never → had never + V3।
m | কোন sentence টা ঠিক? | The guide told us that the castle was closed. | The guide said us that the castle was closed. ; The guide told to us that the castle was closed. ; The guide told that the castle was closed to us. | tell + ব্যক্তি, say + to + ব্যক্তি।
m | "তিনি বললেন যে লেকচারটি পরের দিন হবে।" এর English কোনটি? | He said that the lecture would take place the next day. | He said that the lecture will take place the next day. ; He says that the lecture took place the next day. ; He said that the lecture had take place the next day. | past reporting verb, তাই will → would।
## 2 | Question, order, request
m | The examiner said to me, "Are you a student?" → Indirect কোনটি? | The examiner asked me if I was a student. | The examiner asked me if was I a student. ; The examiner asked me that I was a student. ; The examiner asked me are you a student. | হ্যাঁ/না প্রশ্ন: if + subject + verb।
g | She said, "Where do you live?" → She asked me where I ___. | lived | do + live → lived। প্রশ্নের গঠন থাকে না।
b | Indirect করো: The tutor said to us, "Submit your essays online." | The tutor told us to submit our essays online | আদেশ: told + to + V1, your → our।
m | The doctor said, "Do not smoke." → Indirect কোনটি? | The doctor advised him not to smoke. | The doctor advised him to not smoking. ; The doctor advised him don't smoke. ; The doctor advised him do not to smoke. | না-সূচক আদেশ: not to + V1।
g | He said, "What is your booking number?" → He asked me what my booking number ___. | was | what + subject + verb, শেষে was।
a | The officer asked me [where I was going]. | কর্মকর্তা আমাকে জিজ্ঞেস করলেন আমি কোথায় যাচ্ছি। | where + subject + was + V-ing।
b | Indirect করো: She said to him, "Please help me." | She requested him to help her | please = requested, me → her।
m | "তিনি জানতে চাইলেন আমি ভ্রমণ পছন্দ করি কি না।" এর English কোনটি? | She asked whether I liked travelling. | She asked that I liked travelling. ; She asked whether did I like travelling. ; She asked do I like travelling. | "কি না" = whether/if।
g | "Have you read the report?" he asked. → He asked if I ___ the report. | had read | have + V3 → had + V3।
m | The speaker said, "Let us use solar energy." → Indirect কোনটি? | The speaker suggested that they should use solar energy. | The speaker suggested them to use solar energy. ; The speaker told that let us use solar energy. ; The speaker suggested to them use solar energy. | Let us = প্রস্তাব, suggested that ... should।
b | Direct করো: The reporter asked her why she was protesting. | The reporter said to her why are you protesting | she was → are you, প্রশ্নের গঠন ফিরে আসে।
g | "Don't touch the exhibits," the guide told us. → The guide told us ___ touch the exhibits. | not to | Don't → not to।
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
> Zero (সবসময় সত্য): If + V1, V1 => If the temperature rises, ice melts. => তাপমাত্রা বাড়লে বরফ গলে।
> First (সম্ভব): If + V1, will + V1 => If prices rise, people will spend less. => দাম বাড়লে মানুষ কম খরচ করবে।
> Second (কাল্পনিক, এখন সত্য নয়): If + V2, would + V1 => If transport were free, more people would use it. => পরিবহন বিনামূল্যে হলে আরও মানুষ ব্যবহার করত।
> Third (অতীতে হয়নি): If + had + V3, would have + V3 => If the city had planned better, it would have avoided the flood. => শহরটি ভালো পরিকল্পনা করলে বন্যা এড়াতে পারত।
> Second এ সবার সাথে were চলে => If I were the mayor, I would build more parks. => আমি মেয়র হলে আরও পার্ক বানাতাম।
> unless = if not => Unless we act now, temperatures will rise. => এখন ব্যবস্থা না নিলে তাপমাত্রা বাড়বে।
> provided that, as long as = যদি শর্ত পূরণ হয় => Visitors may take photos as long as they do not use a flash. => ফ্ল্যাশ ব্যবহার না করলে দর্শনার্থীরা ছবি তুলতে পারে।
> If অংশ আগে থাকলে মাঝে comma বসে, পরে থাকলে বসে না => Pollution will fall if people drive less. => মানুষ কম গাড়ি চালালে দূষণ কমবে।
## 1 | Zero ও First
m | If you heat metal, it _____. | expands | will expanded ; expanded ; would expand | বৈজ্ঞানিক সত্য, দুই পাশেই Present Simple।
m | If it _____ tomorrow, the outdoor event will be cancelled. | rains | will rain ; rained ; would rain | If এর পাশে will বসে না।
g | If the city builds more cycle lanes, fewer people ___ (drive) to work. | will drive | First conditional: will + V1।
b | English করো: অনলাইনে বুক করলে তুমি ছাড় পাবে। | You will get a discount if you book online = if you book online you will get a discount | If + V1, will + V1।
a | If you lose your card, [you must report] it immediately. | কার্ড হারালে সঙ্গে সঙ্গে জানাতে হবে। | If + V1, must + V1।
m | Unless we act now, the situation _____ worse. | will become | became ; becomes would ; would have become | unless + V1, will + V1।
g | Plants die if they ___ (not get) enough water. | do not get = don't get | সাধারণ সত্য, plants বহুবচন: do not।
m | "আগে নিবন্ধন না করলে তুমি জায়গা পাবে না।" এর English কোনটি? | Unless you register early, you will not get a place. | Unless you don't register early, you will not get a place. ; Unless you will register early, you do not get a place. ; If you register early, you will not get a place. | unless = if not, তাই পাশে আবার not নয়।
b | English করো: বরফ গরম করলে গলে যায়। | Ice melts if you heat it = if you heat ice it melts | সত্য ঘটনা, দুই পাশে V1।
g | If the government ___ (invest) in trains, fewer people will drive. | invests | If পাশে V1, government একবচন ধরে invests।
m | I will lend you the book _____ you return it on Friday. | as long as | unless ; although ; so that | as long as = এই শর্তে যে।
a | If the weather is bad, the trip [will be cancelled]. | আবহাওয়া খারাপ হলে ভ্রমণ বাতিল করা হবে। | If + V1, will be + V3।
g | If you mix blue and yellow, you ___ (get) green. | get | সবসময় সত্য, তাই Zero: V1।
b | English করো: কোনো সমস্যা হলে অফিসে যোগাযোগ করো। | Contact the office if there is a problem = if there is a problem contact the office | If + V1, আদেশ।
m | কোন sentence টা ঠিক? | If demand rises, prices will increase. | If demand will rise, prices will increase. ; If demand rise, prices will increase. ; If demand rises, prices would increased. | If পাশে will নয়, demand এর সাথে rises।
## 2 | Second ও Third
m | If I _____ the minister of education, I would hire more teachers. | were | am ; will be ; have been | কাল্পনিক, তাই were।
g | If schools had more money, they ___ (buy) better equipment. | would buy = 'd buy | Second: If + V2, would + V1।
m | If they had left earlier, they _____ the train. | would have caught | would catch ; will catch ; had caught | Third: would have + V3।
b | English করো: গণপরিবহন সস্তা হলে আরও মানুষ তা ব্যবহার করত। (এখনকার কল্পনা) | If public transport were cheaper more people would use it = more people would use public transport if it were cheaper | এখন সত্য নয়, তাই Second।
g | If the company ___ (invest) in training, it would have kept its workers. | had invested | would have + V3 আছে, তাই If পাশে had + V3।
a | If I lived closer, [I would walk] to work. | কাছে থাকলে আমি হেঁটে কাজে যেতাম। | If + V2, would + V1।
m | "সরকার আগে ব্যবস্থা নিলে বন্যার ক্ষতি কম হতো।" (অতীতে) এর English কোনটি? | If the government had acted earlier, the flood would have caused less damage. | If the government acts earlier, the flood will cause less damage. ; If the government had acted earlier, the flood will cause less damage. ; If the government would act earlier, the flood had caused less damage. | অতীতে হয়নি, তাই Third।
g | What would you do if you ___ (win) a scholarship? | won | would আছে, তাই If পাশে V2। win এর V2 won।
b | English করো: আমি মেয়র হলে আরও পার্ক বানাতাম। | If I were the mayor I would build more parks = I would build more parks if I were the mayor | কল্পনা, তাই If I were।
m | She would be healthier if she _____ smoking. | stopped | stops ; will stop ; has stop | would + V1 এর সাথে If + V2।
g | If the bridge had been stronger, it ___ (not collapse). | would not have collapsed = wouldn't have collapsed | Third: would not have + V3।
m | _____ scientists known the risks, they would have stopped the experiment. | Had | If ; Have ; Did | If বাদ দিলে Had সামনে আসে: Had they known = If they had known।
a | If they had checked the map, they [would not have got] lost. | মানচিত্র দেখলে তারা পথ হারাত না। | would not have + V3।
b | English করো: আরও গাছ থাকলে শহরটি ঠান্ডা থাকত। (এখনকার কল্পনা) | If there were more trees the city would be cooler = the city would be cooler if there were more trees | এখনকার কল্পনা, তাই Second।
m | কোন sentence টা ঠিক? | If they had known the danger, they would have left. | If they would have known the danger, they would have left. ; If they had knew the danger, they would have left. ; If they had known the danger, they would had left. | If পাশে would have বসে না।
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
> Simple: finite verb একটাই, sentence যত লম্বাই হোক => Despite strict environmental laws, several factories continue to pollute nearby rivers. => কড়া পরিবেশ আইন সত্ত্বেও কয়েকটি কারখানা নদী দূষিত করেই চলেছে।
> Compound: দুই স্বাধীন অংশ, মাঝে but, so, or, and, yet => Environmental laws are strict, but several factories continue to pollute nearby rivers. => আইন কড়া, কিন্তু কয়েকটি কারখানা নদী দূষিত করেই চলেছে।
> Complex: মূল অংশ + although, because, unless, which দিয়ে নির্ভরশীল অংশ => Although environmental laws are strict, several factories continue to pollute nearby rivers. => আইন কড়া হলেও কয়েকটি কারখানা নদী দূষিত করেই চলেছে।
> কারণ: due to + noun (simple), so (compound), since + sentence (complex) => Since the cost of living is rising, many parents have to work longer hours. => জীবনযাত্রার খরচ বাড়ছে বলে অনেক বাবা-মাকে বেশি সময় কাজ করতে হয়।
> too … to (simple) ↔ very …, so (compound) ↔ so … that (complex) => The manuscript was so fragile that the researchers could not examine it by hand. => পাণ্ডুলিপিটি এত নাজুক ছিল যে গবেষকেরা হাতে নিয়ে পরীক্ষা করতে পারেননি।
> Having + V3 (simple) ↔ and then (compound) ↔ After + had + V3 (complex) => Having analysed the samples, the researchers published their findings. => নমুনা বিশ্লেষণ করে গবেষকেরা ফলাফল প্রকাশ করেছিলেন।
> although আর but, because আর so একসাথে বসে না => Although the scheme was costly, it proved remarkably effective. => প্রকল্পটি ব্যয়বহুল হলেও দারুণ কার্যকর প্রমাণিত হয়েছিল।
> Writing এ তিন ধরনই মিশিয়ে লেখো, শুধু complex নয় => Tourism creates jobs, but it can also damage the places that visitors come to see. => পর্যটন চাকরি তৈরি করে, কিন্তু মানুষ যা দেখতে আসে তার ক্ষতিও করতে পারে।
## 1 | চেনা
## 2 | রূপান্তর
## 3 | IELTS mixed
# degree | 📊 | Degree
> Positive: as + adjective + as => Rail travel is as safe as air travel. => রেল ভ্রমণ বিমান ভ্রমণের মতোই নিরাপদ।
> Comparative (দুইয়ের তুলনা): -er/more + than => Electric cars are cleaner than petrol cars. => বিদ্যুৎচালিত গাড়ি পেট্রোল গাড়ির চেয়ে পরিচ্ছন্ন।
> Superlative (সবার মধ্যে): the + -est/most => Coal had the highest figure in 1990. => ১৯৯০ সালে কয়লার সংখ্যা সবচেয়ে বেশি ছিল।
> বড় শব্দে more/most, ছোট শব্দে -er/-est, দুইটা একসাথে নয় => more important, happier => বেশি গুরুত্বপূর্ণ, বেশি সুখী
> অনিয়মিত: good-better-best, bad-worse-worst, many/much-more-most, little-less-least => Education is the best solution. => শিক্ষাই সেরা সমাধান।
> Superlative ↔ Comparative ↔ Positive => China is the largest producer. / China is larger than any other producer. / No other producer is as large as China. => চীন সবচেয়ে বড় উৎপাদক।
> much, far, slightly, twice দিয়ে পার্থক্য বোঝাও => It was slightly higher than in 2005. => এটা ২০০৫ এর চেয়ে সামান্য বেশি ছিল।
> The + comparative, the + comparative => The more people exercise, the healthier they become. => মানুষ যত ব্যায়াম করে তত সুস্থ হয়।
## 1 | মূল নিয়ম
m | Trains are _____ than buses. | faster | fast ; more faster ; fastest | than আছে, তাই comparative। more আর -er একসাথে নয়।
m | Mount Everest is _____ mountain in the world. | the highest | higher ; the higher ; most high | সবার মধ্যে, তাই the + -est।
g | Finding information is ___ (easy) today than it was in the past. | easier | y → ier।
b | English করো: ট্রেন ভ্রমণ বিমান ভ্রমণের চেয়ে সস্তা। | Train travel is cheaper than air travel | চেয়ে = than।
a | The second hotel was [much cheaper] than the first. | দ্বিতীয় হোটেলটি প্রথমটির চেয়ে অনেক সস্তা ছিল। | much + comparative।
m | Health is _____ than wealth. | more important | importanter ; most important ; more importanter | বড় শব্দে more।
g | Regular exercise is the ___ (good) way to stay healthy. | best | good → better → best।
m | "ঢাকা বাংলাদেশের সবচেয়ে বড় শহর।" এর English কোনটি? | Dhaka is the largest city in Bangladesh. | Dhaka is larger city in Bangladesh. ; Dhaka is largest city of all Bangladesh cities than. ; Dhaka is the most largest city in Bangladesh. | the + -est, most আর -est একসাথে নয়।
b | English করো: স্বাস্থ্য শিক্ষার মতোই গুরুত্বপূর্ণ। | Health is as important as education | as + adjective + as।
g | Air quality in 2015 was ___ (bad) than in 2000. | worse | bad → worse → worst।
m | Village life is not as expensive _____ city life. | as | than ; so ; like | as...as জোড়া।
a | It is one of [the oldest universities] in Europe. | এটি ইউরোপের সবচেয়ে পুরোনো বিশ্ববিদ্যালয়গুলোর একটি। | one of the + superlative + বহুবচন noun।
g | Young children learn languages ___ (quickly) than adults. | more quickly | -ly adverb এ more।
b | English করো: এটাই সবচেয়ে কার্যকর সমাধান। | This is the most effective solution | the most + বড় adjective।
m | কোন sentence টা ঠিক? | Public transport is better for the environment than private cars. | Public transport is more better for the environment than private cars. ; Public transport is good for the environment than private cars. ; Public transport is best for the environment than private cars. | better নিজেই comparative।
## 2 | রূপান্তর
m | Comparative করো: "China is the largest producer of rice." | China is larger than any other producer of rice. | China is larger than any producers of rice other. ; China is as large as any other producer of rice. ; China is the larger producer of rice than. | superlative → comparative + than any other + একবচন noun।
g | Positive করো: "Gold is the most precious metal." → No other metal is ___ precious as gold. | as = so | No other + noun + is as...as।
b | Superlative করো: "No other city is as big as Tokyo." | Tokyo is the biggest city | as big as → the biggest।
m | Positive করো: "Iron is heavier than wood." | Wood is not as heavy as iron. | Iron is not as heavy as wood. ; Wood is as heavy as iron. ; Wood is heavier than iron. | উল্টে দিয়ে not as...as।
g | Comparative করো: "This is not as expensive as that." → That is ___ expensive than this. | more | not as...as → অন্যটা more...than।
a | No other planet is [as large as] Jupiter. | আর কোনো গ্রহ বৃহস্পতির মতো বড় নয়। | No other ... as...as = positive।
b | Comparative করো: "It is the best solution in the report." | It is better than any other solution in the report | best → better than any other।
m | Superlative করো: "Very few cities are as crowded as Dhaka." | Dhaka is one of the most crowded cities. | Dhaka is the most crowded city. ; Dhaka is more crowded than all cities. ; Dhaka is crowded as few cities. | Very few...as...as → one of the + superlative।
g | Superlative করো: "Reading is more useful than any other hobby." → Reading is the ___ useful hobby. | most | more...than any other → the most।
b | Positive করো: "Silver is cheaper than gold." | Gold is not as cheap as silver | উল্টে দিয়ে not as...as।
m | Comparative করো: "Very few countries are as rich as Norway." | Norway is richer than most other countries. | Norway is richer than any other country. ; Norway is the richest country. ; Norway is as rich as most countries. | Very few → than most other।
g | The ___ (much) you practise, the better you become. | more | The + comparative, the + comparative।
a | The older people get, [the less] they sleep. | মানুষের বয়স যত বাড়ে তারা তত কম ঘুমায়। | the + comparative দুইবার।
b | English করো: কর যত বেশি, খরচ তত কম। | The higher the taxes the lower the spending | the + comparative, the + comparative।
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
# nom | 🏛️ | Nominalisation
> Nominalisation = verb বা adjective কে noun বানিয়ে লেখা। এতে লেখা academic শোনায় => People consume more energy. / Energy consumption has risen. => মানুষ বেশি শক্তি খরচ করে। / শক্তির ব্যবহার বেড়েছে।
> Verb → noun: -tion, -ment, -al, -ance, -ure, বা একই শব্দ => reduce → reduction, develop → development, arrive → arrival, increase → increase => হ্রাস, উন্নয়ন, আগমন, বৃদ্ধি
> Adjective → noun: -ity, -ness, -ce, -y, -th => able → ability, aware → awareness, important → importance, poor → poverty => সামর্থ্য, সচেতনতা, গুরুত্ব, দারিদ্র্য
> Task 1: verb + adverb → adjective + noun => Sales rose sharply. / There was a sharp rise in sales. => বিক্রি তীব্রভাবে বেড়েছিল। / বিক্রিতে তীব্র বৃদ্ধি হয়েছিল।
> পুরো অংশকে noun phrase: the + noun + of/in + বাকিটা => Because prices rose, demand fell. / The rise in prices reduced demand. => দাম বাড়ায় চাহিদা কমেছিল।
> Noun এর সাথে ঠিক verb: make a decision, take action, conduct research, have an effect, give an explanation => Governments must take action. => সরকারকে ব্যবস্থা নিতে হবে।
> এক sentence এ ১ থেকে ২টা নামই যথেষ্ট, বেশি হলে পড়া কঠিন। Speaking এ verb দিয়ে বলো => The city plans to reduce traffic. => শহরটি যানজট কমানোর পরিকল্পনা করছে।
## 1 | Verb ও adjective থেকে noun
m | The _____ of the new bridge took five years. | construction | construct ; constructed ; constructive | the ... of এর মাঝে noun: construction।
g | The ___ (develop) of rural areas requires money. | development | the ... of: noun, -ment।
m | "pollute" এর noun কোনটি? | pollution | polluted ; polluting ; pollutes | -tion দিয়ে noun।
b | English করো: সরকারের সিদ্ধান্তটি বিতর্কিত ছিল। | The government's decision was controversial = the decision of the government was controversial | decide → decision।
a | The [arrival] of cheap flights changed tourism. | সস্তা বিমান ভ্রমণের আগমন পর্যটন বদলে দিয়েছিল। | arrive → arrival।
m | Reading: "The company expanded rapidly." একই অর্থ কোনটি? | The expansion of the company was rapid. | The company was too expensive. ; The company planned to expand. ; The expansion of the company was slow. | expand → expansion, rapidly → rapid।
g | We need a better ___ (explain) of these results. | explanation | explain → explanation, বানানে i নেই।
b | Noun দিয়ে লেখো: Forests are destroyed, and this harms wildlife. (শুরু: The destruction) | The destruction of forests harms wildlife | destroy → destruction, পরে of।
m | "important" এর noun কোনটি? | importance | importantly ; import ; importancy | -ant → -ance।
g | ___ (poor) forces many children to leave school. | Poverty | poor → poverty।
m | Public _____ of climate change has grown. | awareness | aware ; awared ; awarely | aware → awareness।
a | The [safety] of workers is a legal requirement. | শ্রমিকদের নিরাপত্তা একটি আইনি বাধ্যবাধকতা। | safe → safety।
b | English করো: শিক্ষার গুরুত্ব স্পষ্ট। | The importance of education is clear = the importance of education is obvious | important → importance।
g | The ___ (able) to work in a team is valuable. | ability | able → ability।
m | কোন sentence টা ঠিক? | The popularity of online shopping is growing. | The popular of online shopping is growing. ; The popularly of online shopping is growing. ; The popularity online shopping is growing. | the + noun + of।
## 2 | Task 1 ও পুরো sentence
m | "Sales rose sharply." noun দিয়ে কোনটি? | There was a sharp rise in sales. | There was a sharply rise in sales. ; There was a sharp rose in sales. ; There were sharp rise of sales. | rose sharply → a sharp rise in।
g | Noun দিয়ে লেখো: The price fell slightly. → There was a slight ___ in the price. | fall = drop = decrease | fell → a fall।
b | Noun দিয়ে লেখো: Unemployment increased gradually. (শুরু: There was) | There was a gradual increase in unemployment | gradually → gradual, noun এর পরে in।
m | The graph shows a _____ in the birth rate. | steady decline | steadily decline ; steady declined ; steadily declined | a + adjective + noun।
a | There was [a dramatic increase] in the number of visitors. | দর্শনার্থীর সংখ্যায় নাটকীয় বৃদ্ধি হয়েছিল। | increased dramatically → a dramatic increase।
g | Exports grew by 10%. → There was a ___ of 10% in exports. | growth = rise = increase | grew → growth, কতটুকু বোঝাতে of।
m | "The rate changed significantly." noun দিয়ে কোনটি? | There was a significant change in the rate. | There was a significantly change in the rate. ; There was a significant changed in the rate. ; There was significant to change in the rate. | adverb → adjective, verb → noun।
b | English করো: তেলের দামে হঠাৎ পতন হয়েছিল। | There was a sudden fall in the price of oil = there was a sudden drop in the price of oil = there was a sudden fall in oil prices | suddenly fell → a sudden fall।
m | "Because the population grew, more houses were needed." noun দিয়ে কোনটি? | Population growth created a need for more houses. | Population grew a need for more houses. ; The growing population because more houses. ; Population growth because needed houses. | grew → growth, were needed → a need for।
g | Although technology improved, costs rose. → Despite the ___ in technology, costs rose. | improvement = improvements | despite এর পরে noun।
b | Noun দিয়ে লেখো: Scientists discovered the virus, and this saved lives. (শুরু: The discovery) | The discovery of the virus saved lives | discovered → the discovery of।
m | The _____ plastic bags reduced waste. | ban on | banned ; banning ; ban to | noun ban + on।
a | [The lack of] clean water is a serious problem. | পরিষ্কার পানির অভাব একটি গুরুতর সমস্যা। | there is not enough → the lack of।
g | People travel by car because it is convenient. → People travel by car because of its ___. | convenience | because of এর পরে noun।
m | Reading: "The closure of the factory led to job losses." একই অর্থ কোনটি? | People lost their jobs because the factory closed. | The factory closed because people lost interest. ; The factory created more jobs. ; People closed the factory to find jobs. | closure = closed, job losses = lost jobs।
## 3 | ঠিক verb + noun, IELTS mixed
m | Governments must _____ action to reduce pollution. | take | make ; do ; give | take action।
g | The university will ___ research into sleep. (পরিচালনা করা) | conduct = carry out = do | conduct research।
m | The new law has _____ a positive effect on road safety. | had | made ; done ; taken | have an effect on।
b | English করো: পরিষদকে একটি সিদ্ধান্ত নিতে হবে। | The council must make a decision = the council has to make a decision | make a decision।
a | The writer [gives an explanation] for the change. | লেখক পরিবর্তনটির একটি ব্যাখ্যা দেন। | explain = give an explanation।
m | Students should _____ a contribution to the discussion. | make | do ; take ; have made to | make a contribution to।
g | Tourism makes a major ___ (contribute) to the economy. | contribution | contribute → contribution, make a contribution to।
m | Task 2: "People use cars too much." academic করে কোনটি? | The excessive use of cars is a problem. | Cars use excessive is a problem. ; The excessively use of cars is a problem. ; People too much use of cars. | use (verb) → the use of, too much → excessive।
b | Noun দিয়ে লেখো: Cities are growing rapidly, and this causes pollution. (শুরু: The rapid) | The rapid growth of cities causes pollution | growing rapidly → rapid growth।
m | Reading: "There was strong opposition to the plan." একই অর্থ কোনটি? | Many people opposed the plan. | Many people supported the plan. ; The plan was easy to follow. ; Nobody knew about the plan. | oppose → opposition।
g | The invention of the internet = the internet was ___. (verb এ ফেরাও) | invented | invention → invent, V3 invented।
a | There has been [a reduction in] traffic accidents. | সড়ক দুর্ঘটনা কমেছে। | reduce → a reduction in।
m | The report makes a _____ between two cities. | comparison | compare ; comparing ; comparative | compare → comparison, make a comparison।
b | English করো: ব্যায়ামের অভাব স্থূলতার একটি কারণ। | Lack of exercise is a cause of obesity = the lack of exercise is a cause of obesity = a lack of exercise is a cause of obesity | lack of, cause of।
m | কোন sentence টা ঠিক? | The closure of the library upset local residents. | The close of library upset local residents by. ; The closed of the library upset local residents. ; The closure the library upset local residents. | close → closure, পরে of।
# para | ⚖️ | Parallelism
> Parallelism = and, or, but এর দুই পাশে একই রকম রূপ। noun হলে noun, V-ing হলে V-ing => The city is clean, quiet and safe. => শহরটি পরিচ্ছন্ন, শান্ত ও নিরাপদ।
> তালিকায় V-ing আর to + V1 মেশাবে না => Many people enjoy reading, cooking and travelling. => অনেকে পড়া, রান্না ও ভ্রমণ উপভোগ করে।
> জোড়া শব্দের পরে একই রূপ: both...and, either...or, neither...nor, not only...but also => The plan is not only cheap but also effective. => পরিকল্পনাটি শুধু সস্তা নয়, কার্যকরও।
> তুলনায় দুই পাশ একই রকম: than, as, prefer ... to => Living in a city is more expensive than living in a village. => শহরে থাকা গ্রামে থাকার চেয়ে ব্যয়বহুল।
> জিনিসের সাথে জিনিস তুলনা: that of (একবচন), those of (বহুবচন) => The population of China is larger than that of Japan. => চীনের জনসংখ্যা জাপানের চেয়ে বেশি।
> একই sentence এ tense ও voice এক রাখো => The glass is collected, sorted and melted. => কাচ সংগ্রহ, বাছাই ও গলানো হয়।
> Task 2 এ by + V-ing, by + V-ing বা to + V1, to + V1 => We can cut pollution by using buses and planting trees. => বাস ব্যবহার ও গাছ লাগিয়ে আমরা দূষণ কমাতে পারি।
## 1 | তালিকা ও জোড়া শব্দ
m | Many people enjoy reading, cooking and _____. | travelling | to travel ; travel ; they travel | enjoy এর পরে সব V-ing।
m | The hotel is clean, comfortable and _____. | affordable | affordably ; it affords ; to afford | তিনটিই adjective।
g | The course teaches students to read, write and ___ (speak) English. | speak | to এর পরে সব V1।
b | English করো: শহরটি আধুনিক, পরিচ্ছন্ন ও নিরাপদ। | The city is modern, clean and safe | তিনটি adjective।
a | Visitors can walk, cycle or [take the bus] to the castle. | দর্শনার্থীরা হেঁটে, সাইকেলে বা বাসে দুর্গে যেতে পারে। | can এর পরে সব V1।
m | The job requires patience, creativity and _____. | confidence | confident ; confidently ; to be confident | তিনটিই noun।
g | Exercise improves health, reduces stress and ___ (increase) energy. | increases | তিনটি verb ই V + s।
m | কোন sentence টা ঠিক? | She likes painting, dancing and singing. | She likes painting, dancing and to sing. ; She likes to paint, dancing and singing. ; She likes painting, dance and singing. | সব V-ing।
m | The scheme is not only cheap but also _____. | effective | effectively ; effectiveness ; it has effect | cheap adjective, তাই effective।
g | Neither the teachers nor the ___ (student) were consulted. | students | দুই পাশেই বহুবচন noun।
b | English করো: পরিকল্পনাটি সহজ ও কার্যকর দুটোই। | The plan is both simple and effective = the plan is both easy and effective | both + adjective + and + adjective।
m | Students can either write a report or _____ a presentation. | give | giving ; to giving ; gave | either + V1 + or + V1।
a | The museum is [both educational and entertaining]. | জাদুঘরটি শিক্ষামূলক ও আনন্দদায়ক দুটোই। | both + adjective + and + adjective।
g | The government should invest not only in roads but also ___ schools. | in | not only in ... but also in।
m | কোন sentence টা ঠিক? | He is neither rich nor famous. | He is neither rich nor fame. ; He is neither rich nor he is famous. ; He neither is rich nor fame. | neither + adjective + nor + adjective।
## 2 | তুলনা, tense ও voice
m | _____ in a village is cheaper than living in a city. | Living | To live ; Live ; Lived | than এর পরে living, তাই আগেও Living।
m | The population of India is larger than _____ Japan. | that of | those of ; of ; it of | population একবচন: that of।
g | The prices in London are higher than ___ in Dhaka. (that / those) | those | prices বহুবচন: those।
b | English করো: অনেকে গাড়ি চালানোর চেয়ে হাঁটা পছন্দ করে। | Many people prefer walking to driving | prefer + V-ing + to + V-ing।
a | It is better to prevent a disease than [to treat] it. | রোগের চিকিৎসার চেয়ে প্রতিরোধ ভালো। | to prevent ... than to treat।
m | Reading online is as useful as _____ printed books. | reading | to read ; read ; the read | reading ... as reading।
g | It is cheaper to repair a machine than ___ (buy) a new one. | to buy | to repair ... than to buy।
m | কোন sentence টা ঠিক? | The climate of Spain is warmer than that of Norway. | The climate of Spain is warmer than Norway. ; The climate of Spain is warmer than those of Norway. ; The climate of Spain is warmer than of Norway. | climate এর সাথে climate এর তুলনা: that of।
m | Process: The glass is collected, washed and _____. | melted | melting ; melts ; is melt | is + V3, V3, V3।
g | In 2010, exports rose while imports ___ (fall). | fell | দুটোই Past Simple।
b | English করো: নমুনাগুলো সংগ্রহ, পরীক্ষা ও সংরক্ষণ করা হয়েছিল। | The samples were collected, tested and stored | were + V3, V3, V3।
m | The council repaired the road and _____ new trees. | planted | planting ; plants ; to plant | repaired ... planted।
a | The leaves are picked, [dried and packed] in boxes. | পাতাগুলো তোলা, শুকানো ও বাক্সে ভরা হয়। | are + V3, V3, V3।
g | The writer claims that prices are rising and ___ wages are falling. | that | that ... and that।
m | কোন sentence টা ঠিক? | The report was written, checked and published. | The report was written, checked and they published it. ; The report was written, checking and published. ; The report was wrote, checked and published. | was + V3, V3, V3।
## 3 | Task 2 ও IELTS mixed
m | We can reduce pollution by using public transport and _____ trees. | planting | plant ; to plant ; planted | by using ... and planting।
g | The aims are to create jobs, to reduce poverty and ___ (improve) health. | to improve | to create, to reduce, to improve।
b | English করো: সরকার কর বাড়িয়ে ও গাড়ি নিষিদ্ধ করে দূষণ কমাতে পারে। | The government can reduce pollution by raising taxes and banning cars | by + V-ing ... and + V-ing।
m | There are three main causes: high rents, low wages and _____. | poor planning | planning poorly ; they plan poorly ; to plan poor | adjective + noun তিনবার।
a | Zoos educate the public and [protect rare animals]. | চিড়িয়াখানা মানুষকে শেখায় ও বিরল প্রাণী রক্ষা করে। | educate ... protect।
m | Some people think that homework is useful, while others believe that it is _____. | harmful | harm ; harmfully ; to harm | useful adjective, তাই harmful।
g | Technology saves time, creates jobs and ___ (connect) people. | connects | saves, creates, connects।
b | English করো: শিশুরা খেলে, পড়ে ও প্রশ্ন করে শেখে। | Children learn by playing, reading and asking questions | by + V-ing তিনবার।
m | কোনটি ভালো? | Smoking damages health, wastes money and harms others. | Smoking damages health, wasting of money and harm others. ; Smoking damages health, money is wasted and harms others. ; Smoking is damaging health, wastes money and to harm others. | damages, wastes, harms।
g | Remote work is flexible, cheap and ___ (convenience). | convenient | flexible, cheap, convenient: তিনটিই adjective।
m | The best way to learn a language is to listen, to speak and _____. | to read | reading ; read it ; you read | to + V1 তিনবার।
a | The tour includes lunch, a boat trip and [a guided walk]. | ভ্রমণে দুপুরের খাবার, নৌভ্রমণ ও গাইডসহ হাঁটা আছে। | তিনটিই noun।
b | ঠিক করে লেখো: The job is interesting, challenging and pays well. (শেষটা well paid) | The job is interesting, challenging and well paid | তিনটি adjective।
g | Doctors advise people to eat less sugar and ___ (sleep) more. | sleep = to sleep | to eat ... and sleep।
m | কোন sentence টা ঠিক? | Education gives people knowledge, skills and confidence. | Education gives people knowledge, skills and confident. ; Education gives people knowledge, skilled and confidence. ; Education gives people to know, skills and confidence. | তিনটিই noun।
`;
