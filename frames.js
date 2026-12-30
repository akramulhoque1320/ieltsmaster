// Sentence patterns: from each line many sentences are made, and from each sentence several kinds of question.
// English with the [answer] || বাংলা || wrong ; wrong ; wrong || task it comes from (optional)
// {1:a|b} is a slot; the same choice is used for slot 1 in every column. [a=b] means b is accepted too.
const FRAMES_RAW = `
# base
## A
The {1:library|museum|sports centre|main hall} [is] {2:closed on Sundays|next to the car park|open to the public}. || {1:গ্রন্থাগারটি|জাদুঘরটি|ক্রীড়া কেন্দ্রটি|প্রধান হলটি} {2:রবিবার বন্ধ থাকে|পার্কিং এর পাশে|সবার জন্য খোলা}। || are ; am ; have
{1:Fossil fuels|Private cars|Factories|Power stations} [are] a major source of {2:air pollution|greenhouse gases}. || {1:জীবাশ্ম জ্বালানি|ব্যক্তিগত গাড়ি|কারখানা|বিদ্যুৎকেন্দ্র} {2:বায়ুদূষণের|গ্রিনহাউস গ্যাসের} একটি বড় উৎস। || is ; am ; has
In my free time, I [am] usually {1:busy with my studies|at the gym|in the library|with my family}. || অবসর সময়ে আমি সাধারণত {1:পড়াশোনায় ব্যস্ত থাকি|জিমে থাকি|গ্রন্থাগারে থাকি|পরিবারের সাথে থাকি}। || is ; are ; has
There [are] {1:several|two|many|various} {2:reasons for this trend|solutions to this problem|benefits of online learning}. || {2:এই প্রবণতার|এই সমস্যার|অনলাইন শিক্ষার} {1:কয়েকটি|দুটি|অনেক|বিভিন্ন} {2:কারণ|সমাধান|সুবিধা} আছে। || is ; has ; have
## B
Each {1:flat|bedroom|apartment|cottage} [has] {2:a private bathroom|a small kitchen|a view of the lake}. || প্রতিটি {1:ফ্ল্যাটে|শোবার ঘরে|অ্যাপার্টমেন্টে|কটেজে} {2:নিজস্ব গোসলখানা|একটি ছোট রান্নাঘর|হ্রদের দৃশ্য} আছে। || have ; is ; are
Many {1:developing countries|large cities|rural areas|public schools} [have] a shortage of {2:doctors|clean water|skilled teachers}. || অনেক {1:উন্নয়নশীল দেশে|বড় শহরে|গ্রামীণ এলাকায়|সরকারি স্কুলে} {2:ডাক্তারের|পরিষ্কার পানির|দক্ষ শিক্ষকের} অভাব আছে। || has ; is ; are
{1:Social media|Tourism|Technology|Remote work} [has] both advantages and disadvantages for {2:young people|local communities|families}. || {2:তরুণদের|স্থানীয় সমাজের|পরিবারের} জন্য {1:সামাজিক মাধ্যমের|পর্যটনের|প্রযুক্তির|দূর থেকে কাজের} সুবিধা ও অসুবিধা দুটোই আছে। || have ; is ; are
## C
The {1:line graph|bar chart|table|pie chart} [shows] {2:the number of visitors|changes in energy use|the cost of housing}. || {1:রেখাচিত্রটি|বার চার্টটি|সারণিটি|পাই চার্টটি} {2:দর্শনার্থীর সংখ্যা|শক্তি ব্যবহারের পরিবর্তন|আবাসনের খরচ} দেখায়। || show ; showing ; is show
Many {1:students|employees|parents|commuters} [spend] {2:two hours a day|too much time} on {3:the road|social media}. || অনেক {1:ছাত্র|কর্মচারী|অভিভাবক|নিত্যযাত্রী} {3:রাস্তায়|সামাজিক মাধ্যমে} {2:দিনে দুই ঘণ্টা|খুব বেশি সময়} ব্যয় করে। || spends ; spending ; are spend
The {1:guided tour|yoga class|evening course|boat trip} [starts] at {2:half past nine|ten o'clock|quarter past six}. || {1:গাইডসহ ভ্রমণটি|যোগব্যায়ামের ক্লাসটি|সান্ধ্য কোর্সটি|নৌভ্রমণটি} {2:সাড়ে নয়টায়|দশটায়|সোয়া ছয়টায়} শুরু হয়। || start ; starting ; is start at
## D
The {1:ticket|membership|course fee|room rate} [does not=doesn't] include {2:lunch|parking|insurance}. || {1:টিকিটের|সদস্যপদের|কোর্স ফির|ঘর ভাড়ার} মধ্যে {2:দুপুরের খাবার|পার্কিং|বীমা} নেই। || do not ; is not ; not
Many {1:people|citizens|families|workers} [do not=don't] have access to {2:affordable housing|good health care|the internet}. || অনেক {1:মানুষের|নাগরিকের|পরিবারের|শ্রমিকের} {2:সাশ্রয়ী আবাসনের|ভালো স্বাস্থ্যসেবার|ইন্টারনেটের} সুযোগ নেই। || does not ; are not ; not
This {1:policy|law|approach|plan} [does not=doesn't] solve the {2:traffic problem|housing crisis|real issue}. || এই {1:নীতি|আইন|পদ্ধতি|পরিকল্পনা} {2:যানজট সমস্যার|আবাসন সংকটের|আসল সমস্যার} সমাধান করে না। || do not ; is not ; not
{1:The lift|The swimming pool|The main entrance|The café} [is not=isn't] {2:open today|available this week|in use at the moment}. || {1:লিফটটি|সুইমিং পুলটি|প্রধান প্রবেশপথটি|ক্যাফেটি} {2:আজ খোলা নেই|এ সপ্তাহে পাওয়া যাবে না|এ মুহূর্তে চালু নেই}। || does not ; do not ; are not
## E
[Do] you prefer {1:studying alone|living in a city|reading on paper|working from home}? || তুমি কি {1:একা পড়তে|শহরে থাকতে|কাগজে পড়তে|বাসা থেকে কাজ করতে} বেশি পছন্দ করো? || Does ; Are ; Is
[Does] the {1:price|fee|package|ticket} include {2:breakfast|travel insurance|equipment hire}? || {1:দামের|ফির|প্যাকেজের|টিকিটের} মধ্যে কি {2:সকালের নাস্তা|ভ্রমণ বীমা|সরঞ্জাম ভাড়া} আছে? || Do ; Is ; Are
[Where do] most people in your {1:area|country|town|city} {2:go on holiday|do their shopping}? || তোমার {1:এলাকার|দেশের|শহরতলির|শহরের} অধিকাংশ মানুষ কোথায় {2:ছুটি কাটাতে যায়|কেনাকাটা করে}? || Where ; Where are ; Where does
How often [does] the {1:shuttle bus|airport train|ferry} {2:run|leave}? || {1:শাটল বাসটি|বিমানবন্দরের ট্রেনটি|ফেরিটি} কত সময় পরপর {2:চলে|ছাড়ে}? || do ; is ; are
## F
{1:House prices|Sales|Visitor numbers|Fuel costs} rose [dramatically] {2:in 2010|over the decade}. || {2:২০১০ সালে|দশকজুড়ে} {1:বাড়ির দাম|বিক্রি|দর্শনার্থীর সংখ্যা|জ্বালানির খরচ} নাটকীয়ভাবে বেড়েছিল। || dramatic ; drama ; dramatical
There was a [significant] {1:increase|decrease|rise|drop} in {2:unemployment|water use}. || {2:বেকারত্বে|পানির ব্যবহারে} উল্লেখযোগ্য {1:বৃদ্ধি|হ্রাস|বৃদ্ধি|পতন} হয়েছিল। || significantly ; significance ; signify
The [development] of {1:public transport|renewable energy|rural areas|new vaccines} requires {2:investment|time}. || {1:গণপরিবহনের|নবায়নযোগ্য শক্তির|গ্রামীণ এলাকার|নতুন টিকার} উন্নয়নে {2:বিনিয়োগ|সময়} লাগে। || develop ; developed ; develops
{1:Regular exercise|A balanced diet|Good sleep|Clean air} improves mental and physical [health]. || {1:নিয়মিত ব্যায়াম|সুষম খাবার|ভালো ঘুম|পরিষ্কার বাতাস} মানসিক ও শারীরিক স্বাস্থ্যের উন্নতি করে। || healthy ; healthily ; healthier
Governments should respond [quickly] to {1:climate change|natural disasters|economic problems|public concerns}. || সরকারের {1:জলবায়ু পরিবর্তনে|প্রাকৃতিক দুর্যোগে|অর্থনৈতিক সমস্যায়|জনগণের উদ্বেগে} দ্রুত সাড়া দেওয়া উচিত। || quick ; quickness ; quicker
# art
## A
{1:She works as|He wants to become|My cousin is|The speaker is} [an] {2:environmental scientist|architect|accountant|economist}. || {1:সে কাজ করে|সে হতে চায়|আমার চাচাতো ভাই|বক্তা} একজন {2:পরিবেশবিজ্ঞানী|স্থপতি|হিসাবরক্ষক|অর্থনীতিবিদ}। || a ; the most ; some
The {1:city|college|region|hospital} needs [a] {2:reliable transport system|university campus|modern laboratory|new website}. || {1:শহরটির|কলেজটির|অঞ্চলটির|হাসপাতালটির} একটি {2:নির্ভরযোগ্য পরিবহন ব্যবস্থা|বিশ্ববিদ্যালয় ক্যাম্পাস|আধুনিক গবেষণাগার|নতুন ওয়েবসাইট} দরকার। || an ; many ; much
The {1:tour|interview|lecture|workshop} lasts about [an] hour {2:and a half|in total}. || {1:ভ্রমণটি|সাক্ষাৎকারটি|লেকচারটি|কর্মশালাটি} {2:প্রায় দেড় ঘণ্টা|মোট প্রায় এক ঘণ্টা} চলে। || a ; the most ; some
There was [an] {1:upward|unexpected|overall|obvious} {2:trend|change|increase} in {3:exports|car sales}. || {3:রপ্তানিতে|গাড়ি বিক্রিতে} একটি {1:ঊর্ধ্বমুখী|অপ্রত্যাশিত|সার্বিক|স্পষ্ট} {2:প্রবণতা|পরিবর্তন|বৃদ্ধি} ছিল। || a ; many ; much
## B
{1:Human activity|Industrial waste|Global warming|Deforestation} is damaging [the] {2:environment|atmosphere|ozone layer}. || {1:মানুষের কর্মকাণ্ড|শিল্পবর্জ্য|বৈশ্বিক উষ্ণতা|বন ধ্বংস} {2:পরিবেশের|বায়ুমণ্ডলের|ওজোন স্তরের} ক্ষতি করছে। || a ; an ; some
{1:London|Paris|Dhaka|Tokyo} is [the] {2:capital|largest city} of the country shown in the table. || {1:লন্ডন|প্যারিস|ঢাকা|টোকিও} সারণিতে দেখানো দেশটির {2:রাজধানী|সবচেয়ে বড় শহর}। || a ; an ; some
{1:Coal|Rice|Tourism|Oil} was [the] most important {2:export|source of income} in {3:1980|2005}. || {3:১৯৮০|২০০৫} সালে {1:কয়লা|চাল|পর্যটন|তেল} ছিল সবচেয়ে গুরুত্বপূর্ণ {2:রপ্তানি|আয়ের উৎস}। || a ; an ; some
A {1:survey|study|report|project} was carried out in 2015. [The] {1:survey|study|report|project} {2:involved 500 people|took two years}. || ২০১৫ সালে একটি {1:জরিপ|গবেষণা|প্রতিবেদন|প্রকল্প} করা হয়েছিল। {1:জরিপটিতে|গবেষণাটিতে|প্রতিবেদনটিতে|প্রকল্পটিতে} {2:৫০০ জন অংশ নিয়েছিল|দুই বছর লেগেছিল}। || A ; An ; Some
## C
Every {1:student|applicant|visitor|member} must show [their] {2:identity card|passport|booking form}. || প্রত্যেক {1:ছাত্রকে|আবেদনকারীকে|দর্শনার্থীকে|সদস্যকে} তার {2:পরিচয়পত্র|পাসপোর্ট|বুকিং ফরম} দেখাতে হবে। || them ; they ; themselves
{1:Our tutor|The guide|The librarian|An expert} gave [us] {2:some useful advice|a map of the campus}. || {1:আমাদের শিক্ষক|গাইড|গ্রন্থাগারিক|একজন বিশেষজ্ঞ} আমাদের {2:কিছু কাজের পরামর্শ|ক্যাম্পাসের একটি মানচিত্র} দিয়েছিলেন। || we ; our ; ours
Children should learn to {1:express|organise|protect|motivate} [themselves] {2:from an early age|at school}. || শিশুদের {2:ছোটবেলা থেকেই|স্কুলে} {1:নিজেকে প্রকাশ করতে|নিজেকে গুছিয়ে নিতে|নিজেকে রক্ষা করতে|নিজেকে উৎসাহ দিতে} শেখা উচিত। || them ; their ; they
The {1:company|university|city|museum} changed [its] {2:name|opening hours|recycling policy} last year. || গত বছর {1:কোম্পানিটি|বিশ্ববিদ্যালয়টি|শহরটি|জাদুঘরটি} তার {2:নাম|খোলার সময়|রিসাইক্লিং নীতি} বদলেছে। || it's ; it ; itself
## D
{1:Young|Most|Many|Some} [children] now {2:own a smartphone|spend less time outdoors|learn online}. || {1:ছোট|অধিকাংশ|অনেক|কিছু} শিশু এখন {2:স্মার্টফোনের মালিক|বাইরে কম সময় কাটায়|অনলাইনে শেখে}। || child ; childs ; childrens
The {1:table|chart|graph|report} compares five [countries] in terms of {2:income|energy use}. || {1:সারণিটি|চার্টটি|গ্রাফটি|প্রতিবেদনটি} {2:আয়ের|শক্তি ব্যবহারের} দিক থেকে পাঁচটি দেশের তুলনা করে। || country ; countrys ; countryes
The percentage of [women] in {1:higher education|politics|the workforce|senior positions} {2:has risen|was 40%}. || {1:উচ্চশিক্ষায়|রাজনীতিতে|কর্মক্ষেত্রে|উঁচু পদে} নারীদের হার {2:বেড়েছে|৪০% ছিল}। || woman ; womans ; womens
You can find more [information] about {1:the course|local buses|the exhibition|student housing} {2:online|at reception}. || {2:অনলাইনে|রিসেপশনে} {1:কোর্সটি|স্থানীয় বাস|প্রদর্শনীটি|ছাত্রদের আবাসন} সম্পর্কে আরও তথ্য পাবে। || informations ; an information ; informationes
## E
How [much] {1:electricity|water|time|money} do {2:households|teenagers|people} use each week? || {2:পরিবারগুলো|কিশোররা|মানুষ} প্রতি সপ্তাহে কতটুকু {1:বিদ্যুৎ|পানি|সময়|টাকা} ব্যবহার করে? || many ; few ; a number of
There are too [many] {1:vehicles|tourists|advertisements|high-rise buildings} in {2:city centres|some areas}. || {2:শহরের কেন্দ্রে|কিছু এলাকায়} খুব বেশি {1:যানবাহন|পর্যটক|বিজ্ঞাপন|উঁচু ভবন} আছে। || much ; little ; a lot
{1:Rural schools|Small farms|New businesses|Poor families} receive very [little] {2:financial support|help|attention}. || {1:গ্রামীণ স্কুল|ছোট খামার|নতুন ব্যবসা|দরিদ্র পরিবার} খুব কম {2:আর্থিক সহায়তা|সাহায্য|মনোযোগ} পায়। || few ; many ; a few
[Fewer] {1:passengers|students|workers|families} {2:took part in the survey|used public transport} in 1990 than in 2010. || ২০১০ সালের চেয়ে ১৯৯০ সালে কম {1:যাত্রী|ছাত্র|শ্রমিক|পরিবার} {2:জরিপে অংশ নিয়েছিল|গণপরিবহন ব্যবহার করত}। || Less ; Little ; Much
# prep
## A
The {1:orientation|job interview|open day|field trip} is [on] {2:Monday morning|Friday|5 May}. || {1:পরিচিতি অনুষ্ঠানটি|চাকরির সাক্ষাৎকারটি|উন্মুক্ত দিবসটি|শিক্ষা সফরটি} {2:সোমবার সকালে|শুক্রবার|৫ মে}। || in ; at ; since
The {1:information desk|sports centre|ticket office|art gallery} opens [at] {2:nine|ten|eight thirty}. || {1:তথ্যকেন্দ্রটি|ক্রীড়া কেন্দ্রটি|টিকিট অফিসটি|চিত্রশালাটি} {2:নয়টায়|দশটায়|সাড়ে আটটায়} খোলে। || in ; on ; since
The {1:canal|university|railway|castle} was built [in] {2:1850|1905|the nineteenth century}. || {1:খালটি|বিশ্ববিদ্যালয়টি|রেলপথটি|দুর্গটি} {2:১৮৫০ সালে|১৯০৫ সালে|উনিশ শতকে} নির্মিত হয়েছিল। || on ; at ; since
{1:The population has grown|Scientists have studied the disease|The company has exported tea} [for] {2:ten years|several decades|a long time}. || {2:দশ বছর|কয়েক দশক|অনেক দিন} ধরে {1:জনসংখ্যা বাড়ছে|বিজ্ঞানীরা রোগটি নিয়ে গবেষণা করছেন|কোম্পানিটি চা রপ্তানি করছে}। || since ; from ; at
{1:The population has grown|Scientists have studied the disease|The company has exported tea} [since] {2:2015|1990|last year}. || {2:২০১৫ সাল|১৯৯০ সাল|গত বছর} থেকে {1:জনসংখ্যা বাড়ছে|বিজ্ঞানীরা রোগটি নিয়ে গবেষণা করছেন|কোম্পানিটি চা রপ্তানি করছে}। || for ; in ; at
## B
{1:Most students live|Many families live|Many graduates work} [in] {2:large cities|rural areas|small towns}. || {1:অধিকাংশ ছাত্র থাকে|অনেক পরিবার থাকে|অনেক স্নাতক কাজ করে} {2:বড় শহরে|গ্রামীণ এলাকায়|ছোট শহরে}। || on ; at the ; to
The {1:language lab|staff room|café|computer room} is [on] the {2:first|second|third|top} floor. || {1:ভাষা ল্যাবটি|স্টাফ রুমটি|ক্যাফেটি|কম্পিউটার কক্ষটি} {2:দোতলায়|তিনতলায়|চারতলায়|সবচেয়ে উপরের তলায়}। || since ; to ; of
The {1:gift shop|bus stop|lecture hall|car park} is [between] the {2:café and the lake|library and the main gate}. || {1:উপহারের দোকানটি|বাস স্টপটি|লেকচার হলটি|পার্কিংটি} {2:ক্যাফে ও হ্রদের|গ্রন্থাগার ও প্রধান ফটকের} মাঝখানে। || among ; since ; into
Walk [along] the {1:river|footpath|main road|corridor} until you reach the {2:bridge|reception|car park}. || {2:সেতু|রিসেপশন|পার্কিং} পর্যন্ত {1:নদীর|হাঁটার পথের|প্রধান রাস্তার|বারান্দার} পাশ ধরে হাঁটুন। || between ; since ; among
## D
The {1:unemployment rate|price of oil|number of tourists|birth rate} rose [by] {2:10%|a third|a quarter}. || {1:বেকারত্বের হার|তেলের দাম|পর্যটকের সংখ্যা|জন্মহার} {2:১০%|এক-তৃতীয়াংশ|এক-চতুর্থাংশ} বেড়েছিল। || at ; on ; in
The {1:percentage of smokers|share of coal|figure for men|total cost} fell from {2:50%|80%|60%} [to] 20%. || {1:ধূমপায়ীদের হার|কয়লার অংশ|পুরুষদের সংখ্যা|মোট খরচ} {2:৫০%|৮০%|৬০%} থেকে কমে ২০% হয়েছিল। || by ; at ; on
The {1:unemployment rate|share of coal|figure for men|proportion of women} remained stable [at] {2:30%|45%|60%}. || {1:বেকারত্বের হার|কয়লার অংশ|পুরুষদের সংখ্যা|নারীদের অনুপাত} {2:৩০|৪৫|৬০} শতাংশে স্থির ছিল। || by ; of ; on
{1:Electricity use|Car production|Coffee consumption|Visitor numbers} reached a peak [of] {2:500 units|70 per cent|two million}. || {1:বিদ্যুৎ ব্যবহার|গাড়ি উৎপাদন|কফি পান|দর্শনার্থীর সংখ্যা} সর্বোচ্চ {2:৫০০ এককে|৭০ শতাংশে|বিশ লাখে} পৌঁছেছিল। || by ; on ; since
## E
There was {1:a sharp increase|a steady rise|a slight fall|a sudden drop} [in] {2:house prices|car ownership|the birth rate}. || {2:বাড়ির দামে|গাড়ির মালিকানায়|জন্মহারে} {1:তীব্র বৃদ্ধি|ধীর বৃদ্ধি|সামান্য হ্রাস|হঠাৎ পতন} হয়েছিল। || on ; at ; to
{1:Air pollution|Lack of sleep|Social media|Tourism} has a negative effect [on] {2:mental health|young people|local life}. || {2:মানসিক স্বাস্থ্যের|তরুণদের|স্থানীয় জীবনের} ওপর {1:বায়ুদূষণের|ঘুমের অভাবের|সামাজিক মাধ্যমের|পর্যটনের} নেতিবাচক প্রভাব আছে। || to ; at ; for
There is {1:a high|a growing|little|a strong} demand [for] {2:affordable housing|qualified nurses|renewable energy}. || {2:সাশ্রয়ী আবাসনের|প্রশিক্ষিত নার্সের|নবায়নযোগ্য শক্তির} {1:উচ্চ|ক্রমবর্ধমান|অল্প|প্রবল} চাহিদা আছে। || on ; at ; by
{1:Better education|Public transport|Urban planning|International cooperation} is one solution [to] {2:this problem|the housing crisis|traffic congestion}. || {1:উন্নত শিক্ষা|গণপরিবহন|নগর পরিকল্পনা|আন্তর্জাতিক সহযোগিতা} হলো {2:এই সমস্যার|আবাসন সংকটের|যানজটের} একটি সমাধান। || on ; at ; by
## F
{1:Girls in the survey were|Young learners are|Some students are} better [at] {2:languages|mathematics|problem solving}. || {1:জরিপের মেয়েরা ছিল|ছোট শিক্ষার্থীরা|কিছু ছাত্র} {2:ভাষায়|গণিতে|সমস্যা সমাধানে} বেশি ভালো। || in ; on ; of
{1:Many tourists are|Our visitors are|Some teenagers are} interested [in] {2:local history|modern art|marine life|wildlife}. || {1:অনেক পর্যটক|আমাদের দর্শনার্থীরা|কিছু কিশোর} {2:স্থানীয় ইতিহাসে|আধুনিক শিল্পে|সামুদ্রিক জীবনে|বন্যপ্রাণীতে} আগ্রহী। || on ; at ; about to
{1:The course leader|The local council|Each parent} is responsible [for] {2:student safety|waste collection|children's education}. || {1:কোর্স প্রধান|স্থানীয় পরিষদ|প্রত্যেক অভিভাবক} {2:ছাত্রদের নিরাপত্তার|বর্জ্য সংগ্রহের|শিশুদের শিক্ষার} দায়িত্বে আছেন। || of ; on ; at
{1:The region|This coastal town|The island} is famous [for] its {2:traditional food|sandy beaches|historic buildings}. || {1:অঞ্চলটি|এই উপকূলীয় শহরটি|দ্বীপটি} তার {2:ঐতিহ্যবাহী খাবারের|বালুময় সৈকতের|ঐতিহাসিক ভবনের} জন্য বিখ্যাত। || of ; at ; on
{1:Many consumers|Some parents|Few teenagers} are aware [of] the {2:risks of online shopping|dangers of sugar|new rules}. || {1:অনেক ভোক্তা|কিছু অভিভাবক|অল্প কিশোর} {2:অনলাইন কেনাকাটার ঝুঁকি|চিনির বিপদ|নতুন নিয়ম} সম্পর্কে সচেতন। || on ; at ; for
## G
{1:Academic success|Economic growth|The price of food} depends [on] {2:many factors|the climate|government policy}. || {1:পড়াশোনায় সাফল্য|অর্থনৈতিক প্রবৃদ্ধি|খাবারের দাম} {2:অনেক বিষয়ের|জলবায়ুর|সরকারি নীতির} ওপর নির্ভর করে। || of ; from ; in
{1:An unhealthy diet|Stress at work|Lack of exercise} can lead [to] {2:heart disease|serious health problems|obesity}. || {1:অস্বাস্থ্যকর খাবার|কাজের চাপ|ব্যায়ামের অভাব} {2:হৃদরোগের|গুরুতর স্বাস্থ্য সমস্যার|স্থূলতার} কারণ হতে পারে। || for ; on ; at
{1:Many graduates applied|Local artists applied|Several schools applied} [for] {2:the grant|financial support|the award}. || {1:অনেক স্নাতক|স্থানীয় শিল্পীরা|কয়েকটি স্কুল} {2:অনুদানের|আর্থিক সহায়তার|পুরস্কারের} জন্য আবেদন করেছিল। || on ; at ; of
{1:The course|The final exam|The report} consists [of] {2:four modules|three sections|ten units}. || {1:কোর্সটি|চূড়ান্ত পরীক্ষাটি|প্রতিবেদনটি} {2:চারটি মডিউল|তিনটি অংশ|দশটি ইউনিট} নিয়ে গঠিত। || on ; from ; with
Governments should spend more money [on] {1:public transport|health care|scientific research|primary education|affordable housing}. || সরকারের {1:গণপরিবহনে|স্বাস্থ্যসেবায়|বৈজ্ঞানিক গবেষণায়|প্রাথমিক শিক্ষায়|সাশ্রয়ী আবাসনে} আরও অর্থ ব্যয় করা উচিত। || for ; at ; to
# sva
## A
Most {1:students|employees|farmers|city residents} [want] {2:more flexible hours|better public transport|higher incomes}. || অধিকাংশ {1:ছাত্র|কর্মচারী|কৃষক|শহরবাসী} {2:আরও নমনীয় সময়|ভালো গণপরিবহন|বেশি আয়} চায়। || wants ; is wanting ; has wanted
The {1:chart|graph|table|diagram} [illustrates] {2:how glass is recycled|changes in population|spending in four cities}. || {1:চার্টটি|গ্রাফটি|সারণিটি|চিত্রটি} {2:কীভাবে কাচ রিসাইকেল হয় তা|জনসংখ্যার পরিবর্তন|চারটি শহরের ব্যয়} দেখায়। || illustrate ; are illustrating ; have illustrated
There [are] {1:many|several|two|some} {2:arguments against this view|causes of climate change|benefits of studying abroad}. || {2:এই মতের বিপক্ষে|জলবায়ু পরিবর্তনের|বিদেশে পড়ার} {1:অনেক|কয়েকটি|দুটি|কিছু} {2:যুক্তি|কারণ|সুবিধা} আছে। || is ; has ; was
Our {1:planet|climate|population|economy} [faces] {2:serious challenges|an uncertain future|major changes}. || আমাদের {1:গ্রহ|জলবায়ু|জনসংখ্যা|অর্থনীতি} {2:গুরুতর চ্যালেঞ্জের|অনিশ্চিত ভবিষ্যতের|বড় পরিবর্তনের} মুখোমুখি। || face ; are facing ; have faced
## B
The quality of {1:school meals|public services|hospital buildings|city roads} [is] {2:very high|quite poor|a common concern}. || {1:স্কুলের খাবারের|সরকারি সেবার|হাসপাতাল ভবনের|শহরের রাস্তার} মান {2:খুব উঁচু|বেশ খারাপ|একটি সাধারণ উদ্বেগ}। || are ; were ; have
The {1:causes|effects|consequences|dangers} of {2:air pollution|global warming|rapid urban growth} [are] well known. || {2:বায়ুদূষণের|বৈশ্বিক উষ্ণতার|দ্রুত নগর বৃদ্ধির} {1:কারণগুলো|প্রভাবগুলো|পরিণতিগুলো|বিপদগুলো} সবার জানা। || is ; has ; was
The {1:professor|curator|head teacher|researcher}, along with {2:two assistants|several students|her colleagues}, [is] giving a talk today. || {2:দুই সহকারীর|কয়েকজন ছাত্রের|সহকর্মীদের} সাথে {1:অধ্যাপক|সংগ্রহশালার তত্ত্বাবধায়ক|প্রধান শিক্ষক|গবেষক} আজ বক্তব্য দিচ্ছেন। || are ; were ; have
The {1:price|size|number|popularity} of {2:electric cars|city apartments|smartphones} [has] changed considerably. || {2:বিদ্যুৎচালিত গাড়ির|শহরের অ্যাপার্টমেন্টের|স্মার্টফোনের} {1:দাম|আকার|সংখ্যা|জনপ্রিয়তা} যথেষ্ট বদলেছে। || have ; are ; were
## C
{1:Every|Each} {2:applicant|participant|new member|student} [needs] {3:a passport photo|a valid email address}. || {1:প্রত্যেক|প্রতিটি} {2:আবেদনকারীর|অংশগ্রহণকারীর|নতুন সদস্যের|ছাত্রের} {3:একটি পাসপোর্ট ছবি|একটি বৈধ ইমেইল ঠিকানা} দরকার। || need ; are needing ; have needed
{1:Everyone|Everybody|No one|Nobody} [has] the right to {2:free education|clean air|basic health care}. || {1:সবারই|প্রত্যেকেরই|কারোরই|কারোরই} {2:বিনামূল্যে শিক্ষার|পরিষ্কার বাতাসের|মৌলিক স্বাস্থ্যসেবার} অধিকার {1:আছে|আছে|নেই|নেই}। || have ; are ; were
One of the main {1:problems|causes|challenges|concerns} [is] {2:traffic congestion|a lack of funding|water shortage}. || প্রধান {1:সমস্যাগুলোর|কারণগুলোর|চ্যালেঞ্জগুলোর|উদ্বেগগুলোর} একটি হলো {2:যানজট|অর্থের অভাব|পানির সংকট}। || are ; were ; have
## D
The number of {1:private cars|international students|overseas visitors|online shoppers} [has] {2:increased|fallen|doubled} since 2010. || ২০১০ সাল থেকে {1:ব্যক্তিগত গাড়ির|আন্তর্জাতিক ছাত্রের|বিদেশি দর্শনার্থীর|অনলাইন ক্রেতার} সংখ্যা {2:বেড়েছে|কমেছে|দ্বিগুণ হয়েছে}। || have ; are ; were
A number of {1:studies|surveys|experiments|reports} [have] {2:supported this theory|shown similar results|questioned this idea}. || বেশ কিছু {1:গবেষণা|জরিপ|পরীক্ষা|প্রতিবেদন} {2:এই তত্ত্বকে সমর্থন করেছে|একই ফল দেখিয়েছে|এই ধারণা নিয়ে প্রশ্ন তুলেছে}। || has ; is ; was
{1:Two hours|Fifty dollars|Ten kilometres|Three weeks} [is] {2:enough|too much|a reasonable limit} for {3:beginners|most people}. || {3:নতুনদের|অধিকাংশ মানুষের} জন্য {1:দুই ঘণ্টা|পঞ্চাশ ডলার|দশ কিলোমিটার|তিন সপ্তাহ} {2:যথেষ্ট|খুব বেশি|একটি যুক্তিসঙ্গত সীমা}। || are ; were ; have
The amount of {1:household waste|water|electricity|carbon dioxide} produced each year [is] {2:growing|falling}. || প্রতি বছর উৎপাদিত {1:গৃহস্থালি বর্জ্যের|পানির|বিদ্যুতের|কার্বন ডাই-অক্সাইডের} পরিমাণ {2:বাড়ছে|কমছে}। || are ; were ; have
## E
{1:Coal and gas|Tea and coffee|Buses and trains|Wind and solar power} [are] {2:widely used|becoming cheaper} in this country. || এই দেশে {1:কয়লা ও গ্যাস|চা ও কফি|বাস ও ট্রেন|বায়ু ও সৌরশক্তি} {2:ব্যাপকভাবে ব্যবহৃত হয়|সস্তা হচ্ছে}। || is ; has ; was
Neither the {1:government|company|school} nor the {2:residents|scientists|experts} [know] the exact cause. || {1:সরকার|কোম্পানি|স্কুল} বা {2:বাসিন্দারা|বিজ্ঞানীরা|বিশেষজ্ঞরা} কেউই সঠিক কারণ জানে না। || knows ; is knowing ; has known
Either the {1:tutors|parents|local residents} or the {2:college|council|manager} [has] to pay for the {3:damage|repairs}. || {1:শিক্ষকদের|অভিভাবকদের|স্থানীয় বাসিন্দাদের} অথবা {2:কলেজকে|পরিষদকে|ব্যবস্থাপককে} {3:ক্ষতির|মেরামতের} খরচ দিতে হবে। || have ; are ; were
Both {1:rich and poor countries|urban and rural areas|adults and children} [need] {2:clean energy|good health care|reliable transport}. || {1:ধনী ও দরিদ্র দেশ|শহর ও গ্রাম|বড় ও ছোট} উভয়েরই {2:পরিষ্কার শক্তি|ভালো স্বাস্থ্যসেবা|নির্ভরযোগ্য পরিবহন} দরকার। || needs ; is needing ; has needed
## F
The {1:information|advice|evidence|equipment} provided by the {2:university|centre} [is] {3:very useful|out of date|easy to access}. || {2:বিশ্ববিদ্যালয়ের|কেন্দ্রের} দেওয়া {1:তথ্য|পরামর্শ|প্রমাণ|সরঞ্জাম} {3:খুব কাজের|পুরোনো|সহজে পাওয়া যায়}। || are ; were ; have
{1:Elderly people|The police|Young people|Most people} [want] {2:safer streets|more support|stricter laws}. || {1:বয়স্ক মানুষ|পুলিশ|তরুণরা|অধিকাংশ মানুষ} {2:আরও নিরাপদ রাস্তা|আরও সহায়তা|আরও কঠোর আইন} চায়। || wants ; is wanting ; has wanted
{1:Road traffic|Medical research|Air pollution|Digital technology} [has] {2:increased|developed} rapidly in recent years. || সাম্প্রতিক বছরে {1:সড়কের যানবাহন|চিকিৎসা গবেষণা|বায়ুদূষণ|ডিজিটাল প্রযুক্তি} দ্রুত {2:বেড়েছে|বিকশিত হয়েছে}। || have ; are ; were
# narr
## A
The {1:professor|spokesperson|researcher|manager} said that the {2:project|situation|new policy} [was] {3:difficult|under review|unusual}. || {1:অধ্যাপক|মুখপাত্র|গবেষক|ব্যবস্থাপক} বললেন যে {2:প্রকল্পটি|পরিস্থিতিটি|নতুন নীতিটি} {3:কঠিন|পর্যালোচনাধীন|অস্বাভাবিক}। || is ; has ; were || Indirect করো: The {1:professor|spokesperson|researcher|manager} said, "The {2:project|situation|new policy} is {3:difficult|under review|unusual}."
The minister said that the government [would] {1:build more homes|reduce taxes|ban plastic bags|support local farmers}. || মন্ত্রী বললেন যে সরকার {1:আরও বাড়ি তৈরি করবে|কর কমাবে|প্লাস্টিক ব্যাগ নিষিদ্ধ করবে|স্থানীয় কৃষকদের সহায়তা করবে}। || will ; is ; has || Indirect করো: The minister said, "The government will {1:build more homes|reduce taxes|ban plastic bags|support local farmers}."
The scientists said that they [had finished] the {1:experiment|survey|field study|first stage}. || বিজ্ঞানীরা বললেন যে তারা {1:পরীক্ষাটি|জরিপটি|মাঠ গবেষণাটি|প্রথম ধাপটি} শেষ করেছেন। || have finished ; has finished ; had finish || Indirect করো: The scientists said, "We have finished the {1:experiment|survey|field study|first stage}."
The receptionist said that guests [could] {1:park for free|use the gym|leave their luggage there|pay by card}. || অভ্যর্থনাকারী বললেন যে অতিথিরা {1:বিনামূল্যে গাড়ি রাখতে|জিম ব্যবহার করতে|সেখানে লাগেজ রাখতে|কার্ডে টাকা দিতে} পারবেন। || can ; can to ; is can || Indirect করো: The receptionist said, "Guests can {1:park for free|use the gym|leave their luggage here|pay by card}."
The {1:student|speaker|tourist} said that she [preferred] {2:studying online|public transport|living in a city}. || {1:ছাত্রীটি|বক্তা|পর্যটকটি} বলল যে সে {2:অনলাইনে পড়া|গণপরিবহন|শহরে থাকা} বেশি পছন্দ করে। || prefers ; prefer ; had prefer || Indirect করো: The {1:student|speaker|tourist} said, "I prefer {2:studying online|public transport|living in a city}."
## B
The {1:tutor|guide} said that the {2:lecture|tour|workshop|exam} would take place [the next day=the following day]. || {1:শিক্ষক|গাইড} বললেন যে {2:লেকচারটি|ভ্রমণটি|কর্মশালাটি|পরীক্ষাটি} পরের দিন হবে। || tomorrow ; yesterday ; the previous day || Indirect করো: The {1:tutor|guide} said, "The {2:lecture|tour|workshop|exam} will take place tomorrow."
The {1:student|assistant} said that he had {2:submitted the essay|booked the room|returned the books|paid the fee} [the previous day=the day before]. || {1:ছাত্রটি|সহকারী} বলল যে সে আগের দিন {2:রচনাটি জমা দিয়েছিল|ঘরটি বুক করেছিল|বইগুলো ফেরত দিয়েছিল|ফি দিয়েছিল}। || yesterday ; the next day ; tomorrow || Indirect করো: The {1:student|assistant} said, "I {2:submitted the essay|booked the room|returned the books|paid the fee} yesterday."
The engineers said that they were {1:testing the system|repairing the bridge|checking the data|working on the design} [then]. || প্রকৌশলীরা বললেন যে তারা তখন {1:সিস্টেমটি পরীক্ষা করছিলেন|সেতুটি মেরামত করছিলেন|তথ্য যাচাই করছিলেন|নকশার কাজ করছিলেন}। || now ; tomorrow ; ago || Indirect করো: The engineers said, "We are {1:testing the system|repairing the bridge|checking the data|working on the design} now."
The librarian said that the {1:building|study room|café|main hall} was {2:closed|fully booked} [that day]. || গ্রন্থাগারিক বললেন যে {1:ভবনটি|পড়ার ঘরটি|ক্যাফেটি|প্রধান হলটি} সেদিন {2:বন্ধ|পুরোপুরি বুক করা} ছিল। || today ; tomorrow ; ago || Indirect করো: The librarian said, "The {1:building|study room|café|main hall} is {2:closed|fully booked} today."
The {1:researcher|manager} said that he had {2:started the project|published the report|moved to London|changed the plan} two {3:years|months} [before=earlier]. || {1:গবেষক|ব্যবস্থাপক} বললেন যে তিনি দুই {3:বছর|মাস} আগে {2:প্রকল্পটি শুরু করেছিলেন|প্রতিবেদনটি প্রকাশ করেছিলেন|লন্ডনে চলে গিয়েছিলেন|পরিকল্পনাটি বদলেছিলেন}। || ago ; since ; after || Indirect করো: The {1:researcher|manager} said, "I {2:started the project|published the report|moved to London|changed the plan} two {3:years|months} ago."
## C
The {1:examiner|interviewer} asked me [if=whether] I was {2:working or studying|ready to begin|interested in science|nervous}. || {1:পরীক্ষক|সাক্ষাৎকার গ্রহণকারী} জিজ্ঞেস করলেন আমি {2:কাজ করি না পড়ি|শুরু করতে প্রস্তুত কি না|বিজ্ঞানে আগ্রহী কি না|ভয় পাচ্ছি কি না}। || that ; what ; do || Indirect করো: The {1:examiner|interviewer} said to me, "Are you {2:working or studying|ready to begin|interested in science|nervous}?"
The {1:examiner|tutor|receptionist|landlord} asked me where I [lived]. || {1:পরীক্ষক|শিক্ষক|অভ্যর্থনাকারী|বাড়িওয়ালা} আমাকে জিজ্ঞেস করলেন আমি কোথায় থাকি। || do live ; did live ; live || Indirect করো: The {1:examiner|tutor|receptionist|landlord} said to me, "Where do you live?"
The {1:reporter|student|visitor} asked why the {2:museum|road|factory|train service} [was] closed. || {1:সাংবাদিক|ছাত্রটি|দর্শনার্থী} জিজ্ঞেস করল {2:জাদুঘরটি|রাস্তাটি|কারখানাটি|ট্রেন চলাচল} কেন বন্ধ। || is ; were ; did || Indirect করো: The {1:reporter|student|visitor} said, "Why is the {2:museum|road|factory|train service} closed?"
The {1:interviewer|examiner} asked her if she [enjoyed] {2:travelling|working in a team|learning languages|city life}. || {1:সাক্ষাৎকার গ্রহণকারী|পরীক্ষক} তাকে জিজ্ঞেস করলেন সে {2:ভ্রমণ|দলে কাজ করা|ভাষা শেখা|শহরের জীবন} উপভোগ করে কি না। || enjoys ; did enjoy ; do enjoy || Indirect করো: The {1:interviewer|examiner} said to her, "Do you enjoy {2:travelling|working in a team|learning languages|city life}?"
Could you tell me where [the {1:registration desk|lecture hall|student office|bus station|art gallery} is]? || {1:নিবন্ধন ডেস্কটি|লেকচার হলটি|ছাত্র অফিসটি|বাস স্টেশনটি|চিত্রশালাটি} কোথায় বলতে পারবেন? || is the {1:registration desk|lecture hall|student office|bus station|art gallery} ; does the {1:registration desk|lecture hall|student office|bus station|art gallery} ; the {1:registration desk|lecture hall|student office|bus station|art gallery} does
## D
The tutor told us [to] {1:check our references|submit our essays online|work in pairs|take notes}. || শিক্ষক আমাদের {1:তথ্যসূত্র যাচাই করতে|রচনা অনলাইনে জমা দিতে|জোড়ায় কাজ করতে|নোট নিতে} বললেন। || for ; that ; must || Indirect করো: The tutor said to us, "{1:Check your references|Submit your essays online|Work in pairs|Take notes}."
The guide told visitors [not to] {1:touch the exhibits|feed the animals|take photographs|leave the path}. || গাইড দর্শনার্থীদের {1:প্রদর্শনীর জিনিস ছুঁতে|প্রাণীদের খাওয়াতে|ছবি তুলতে|পথ ছাড়তে} মানা করলেন। || to don't ; don't to ; not || Indirect করো: The guide said to the visitors, "Do not {1:touch the exhibits|feed the animals|take photographs|leave the path}."
The doctor advised {1:the patients|elderly people} [to] {2:exercise regularly|eat less sugar|sleep eight hours a night|drink more water}. || ডাক্তার {1:রোগীদের|বয়স্কদের} {2:নিয়মিত ব্যায়াম করতে|কম চিনি খেতে|রাতে আট ঘণ্টা ঘুমাতে|বেশি পানি পান করতে} পরামর্শ দিলেন। || that ; for ; must || Indirect করো: The doctor said to {1:the patients|elderly people}, "{2:Exercise regularly|Eat less sugar|Sleep eight hours a night|Drink more water}."
The {1:student|speaker} suggested [using] {2:recycled paper|public transport|solar energy|online resources}. || {1:ছাত্রটি|বক্তা} {2:পুনর্ব্যবহৃত কাগজ|গণপরিবহন|সৌরশক্তি|অনলাইন উপকরণ} ব্যবহারের প্রস্তাব দিল। || to use ; use to ; us use || Indirect করো: The {1:student|speaker} said, "Let us use {2:recycled paper|public transport|solar energy|online resources}."
## E
{1:Many people|Some experts|Most economists|Critics} [argue that] {2:cars should be banned from city centres|university education should be free|zoos are unnecessary}. || {1:অনেক মানুষ|কিছু বিশেষজ্ঞ|অধিকাংশ অর্থনীতিবিদ|সমালোচকরা} যুক্তি দেন যে {2:শহরের কেন্দ্রে গাড়ি নিষিদ্ধ করা উচিত|বিশ্ববিদ্যালয় শিক্ষা বিনামূল্যে হওয়া উচিত|চিড়িয়াখানা অপ্রয়োজনীয়}। || argue about that ; argues that ; are argue that
[According to] {1:the report|health experts|a recent survey|the writer}, {2:sleep improves memory|sea levels are rising|fewer people read newspapers}. || {1:প্রতিবেদন|স্বাস্থ্য বিশেষজ্ঞদের|সাম্প্রতিক জরিপ|লেখকের} মতে, {2:ঘুম স্মৃতিশক্তি বাড়ায়|সমুদ্রের উচ্চতা বাড়ছে|কম মানুষ খবরের কাগজ পড়ে}। || According ; According for ; In according of
The {1:author|scientist|historian|writer} [points out] that {2:forests store carbon|early humans used tools|bees support agriculture}. || {1:লেখক|বিজ্ঞানী|ইতিহাসবিদ|রচয়িতা} উল্লেখ করেন যে {2:বন কার্বন জমা রাখে|আদি মানুষ হাতিয়ার ব্যবহার করত|মৌমাছি কৃষিকে সহায়তা করে}। || point out ; pointing out ; is point out
# cond
## A
If {1:ice|glass|metal|plastic} is heated {2:enough|to a high temperature}, it [melts]. || {1:বরফ|কাচ|ধাতু|প্লাস্টিক} {2:যথেষ্ট|উঁচু তাপমাত্রায়} গরম করলে গলে যায়। || melt ; would melted ; will melting
{1:Crops|Plants|Young trees|Coral reefs} die if they [do not get=don't get] enough {2:sunlight|oxygen}. || যথেষ্ট {2:সূর্যের আলো|অক্সিজেন} না পেলে {1:ফসল|গাছপালা|ছোট গাছ|প্রবাল প্রাচীর} মরে যায়। || did not got ; will not get ; does not get
If {1:the temperature falls|the pressure rises|a fault occurs|the tank is full}, the {2:machine|pump|system} [stops]. || {1:তাপমাত্রা কমলে|চাপ বাড়লে|ত্রুটি হলে|ট্যাংক ভরে গেলে} {2:যন্ত্রটি|পাম্পটি|সিস্টেমটি} থেমে যায়। || stop ; stopping ; would stopped
People [become] {1:less productive|more stressed|ill more often|less creative} if they do not {2:sleep enough|take breaks}. || মানুষ {2:যথেষ্ট না ঘুমালে|বিরতি না নিলে} {1:কম উৎপাদনশীল হয়ে যায়|বেশি চাপে পড়ে|ঘন ঘন অসুস্থ হয়|কম সৃজনশীল হয়ে যায়}। || becomes ; becoming ; would became
## B
If it [rains], {1:the outdoor event will be cancelled|the tour will start indoors|the match will take place on Sunday|the walk will be shorter}. || বৃষ্টি হলে {1:বাইরের অনুষ্ঠানটি বাতিল হবে|ভ্রমণটি ভেতরে শুরু হবে|খেলাটি রবিবার হবে|হাঁটাটি ছোট হবে}। || will rain ; would rain ; rain
If you {1:book online|register early|show your student card|join as a member}, you [will receive] {2:a ten per cent discount|a free guidebook}. || {1:অনলাইনে বুক করলে|আগে নিবন্ধন করলে|ছাত্র কার্ড দেখালে|সদস্য হলে} তুমি {2:দশ শতাংশ ছাড়|একটি বিনামূল্যের গাইডবই} পাবে। || would received ; received ; will receiving
If the government [invests] in {1:public transport|renewable energy|primary schools|health care}, {2:people will benefit|the economy will grow}. || সরকার {1:গণপরিবহনে|নবায়নযোগ্য শক্তিতে|প্রাথমিক বিদ্যালয়ে|স্বাস্থ্যসেবায়} বিনিয়োগ করলে {2:মানুষ উপকৃত হবে|অর্থনীতি বাড়বে}। || will invest ; invest ; would invest
If fuel prices rise, more people [will use] {1:public transport|bicycles|electric cars|trains}. || জ্বালানির দাম বাড়লে আরও মানুষ {1:গণপরিবহন|সাইকেল|বিদ্যুৎচালিত গাড়ি|ট্রেন} ব্যবহার করবে। || would used ; used ; will using
## C
If I [were] {1:the minister of education|the mayor of my city|a head teacher|a scientist}, I would {2:invest in schools|support young people|change the system}. || আমি {1:শিক্ষামন্ত্রী|আমার শহরের মেয়র|প্রধান শিক্ষক|বিজ্ঞানী} হলে {2:স্কুলে বিনিয়োগ করতাম|তরুণদের সহায়তা করতাম|ব্যবস্থাটি বদলাতাম}। || am ; will be ; would be
If {1:schools|hospitals|small companies|local councils} [had] more {2:funding|staff}, they would {3:offer better services|solve many problems}. || {1:স্কুলগুলোর|হাসপাতালগুলোর|ছোট কোম্পানিগুলোর|স্থানীয় পরিষদগুলোর} আরও {2:অর্থ|কর্মী} থাকলে তারা {3:ভালো সেবা দিত|অনেক সমস্যার সমাধান করত}। || has ; will have ; would have
If public transport were {1:free|faster|cheaper|more reliable}, more people [would use] it. || গণপরিবহন {1:বিনামূল্যে|আরও দ্রুত|আরও সস্তা|আরও নির্ভরযোগ্য} হলে আরও মানুষ ব্যবহার করত। || will use ; would used ; use
What would happen to {1:the economy|farmers|wildlife|our health} if {2:water|energy|food} [became] scarce? || {2:পানি|শক্তি|খাবার} দুর্লভ হলে {1:অর্থনীতির|কৃষকদের|বন্যপ্রাণীর|আমাদের স্বাস্থ্যের} কী হতো? || becomes ; will become ; would become
## D
If the {1:council|company|government} [had acted] earlier, it would have avoided the {2:crisis|flood damage|extra costs}. || {1:পরিষদ|কোম্পানি|সরকার} আগে ব্যবস্থা নিলে {2:সংকট|বন্যার ক্ষতি|বাড়তি খরচ} এড়াতে পারত। || acted ; has acted ; would have acted
If scientists had {1:known the risks|received more funding|found the cause|tested the drug}, they [would have changed] {2:the plan|their approach}. || বিজ্ঞানীরা {1:ঝুঁকি জানলে|আরও অর্থ পেলে|কারণ খুঁজে পেলে|ওষুধটি পরীক্ষা করলে} {2:পরিকল্পনা|পদ্ধতি} বদলাতেন। || would change yesterday ; will have changed ; would had changed
If the {1:villagers|farmers|sailors} had been warned, they [would have left] {2:the area|the coast} in time. || {1:গ্রামবাসীদের|কৃষকদের|নাবিকদের} সতর্ক করা হলে তারা সময়মতো {2:এলাকাটি|উপকূল} ছেড়ে যেত। || will leave ; would have leave ; will have left
If the {1:driver|captain|pilot|operator} had followed the rules, the accident [would not have happened=wouldn't have happened]. || {1:চালক|ক্যাপ্টেন|পাইলট|অপারেটর} নিয়ম মানলে দুর্ঘটনাটি ঘটত না। || will not happen ; would not have happen ; had not happened
## E
[Unless] governments {1:act now|reduce emissions|protect forests|invest in clean energy}, {2:temperatures will continue to rise|the climate will change further}. || সরকার {1:এখন ব্যবস্থা না নিলে|নির্গমন না কমালে|বন রক্ষা না করলে|পরিষ্কার শক্তিতে বিনিয়োগ না করলে} {2:তাপমাত্রা বাড়তেই থাকবে|জলবায়ু আরও বদলাবে}। || If ; Because ; So that
Students can {1:borrow laptops|use the study rooms|extend the deadline|join the trip} [as long as] they {2:book in advance|follow the rules}. || ছাত্ররা {2:আগে বুক করলে|নিয়ম মানলে} {1:ল্যাপটপ ধার নিতে|পড়ার ঘর ব্যবহার করতে|সময়সীমা বাড়াতে|ভ্রমণে যোগ দিতে} পারবে। || unless ; although ; so that
[Unless] you {1:pay the deposit|confirm by email|bring a passport|sign the form}, we cannot {2:keep your room|accept your application}. || তুমি {1:অগ্রিম না দিলে|ইমেইলে নিশ্চিত না করলে|পাসপোর্ট না আনলে|ফরমে সই না করলে} আমরা {2:তোমার ঘর রাখতে|তোমার আবেদন নিতে} পারব না। || If ; As long as ; Provided that
Bring {1:warm clothes|a raincoat|strong boots} [in case] {2:the weather changes|it rains during the tour}. || {2:আবহাওয়া বদলাতে পারে|ভ্রমণের সময় বৃষ্টি হতে পারে}, তাই {1:গরম কাপড়|রেইনকোট|শক্ত জুতা} আনো। || unless ; although ; so
# degree
## A
{1:Online shopping|Electric transport|High-speed rail|Digital communication} is [faster] than {2:traditional methods|the older system}. || {1:অনলাইন কেনাকাটা|বিদ্যুৎচালিত পরিবহন|দ্রুতগতির রেল|ডিজিটাল যোগাযোগ} {2:প্রচলিত পদ্ধতির|পুরোনো ব্যবস্থার} চেয়ে দ্রুত। || fast ; more faster ; fastest
{1:Public health|Primary education|Road safety|Clean water} is [more important] than {2:economic profit|new technology}. || {1:জনস্বাস্থ্য|প্রাথমিক শিক্ষা|সড়ক নিরাপত্তা|পরিষ্কার পানি} {2:অর্থনৈতিক লাভের|নতুন প্রযুক্তির} চেয়ে বেশি গুরুত্বপূর্ণ। || importanter ; most important ; important
{1:Renting a flat|The evening course|Travelling by coach|The older model} is [much cheaper] than {2:most people expect|the other options}. || {1:ফ্ল্যাট ভাড়া নেওয়া|সান্ধ্য কোর্সটি|কোচে ভ্রমণ|পুরোনো মডেলটি} {2:অধিকাংশ মানুষের ধারণার|অন্য বিকল্পগুলোর} চেয়ে অনেক সস্তা। || very cheaper ; more cheaper ; much cheap
The figure for {1:men|Japan|coffee|2010} was [slightly higher] than that for {1:women|Italy|tea|2005}. || {1:পুরুষদের|জাপানের|কফির|২০১০ এর} সংখ্যা {1:নারীদের|ইতালির|চায়ের|২০০৫ এর} চেয়ে সামান্য বেশি ছিল। || slightly high ; very higher ; slightly highest
## B
{1:Housing|Transport|Food|Education} accounted for [the largest] {2:share|proportion|part} of household spending. || পরিবারের ব্যয়ের সবচেয়ে বড় {2:অংশ|অনুপাত|ভাগ} ছিল {1:আবাসন|পরিবহন|খাবার|শিক্ষা}। || the larger ; largest ; the most large
{1:Air travel|Solar power|City housing|Private education} was the [most expensive] option {2:in the survey|in all four countries}. || {2:জরিপে|চারটি দেশেই} {1:বিমান ভ্রমণ|সৌরশক্তি|শহরের আবাসন|বেসরকারি শিক্ষা} ছিল সবচেয়ে ব্যয়বহুল বিকল্প। || expensivest ; more expensive ; most expensivest
{1:Japan|Italy|Tea|Bus travel} had the [highest] figure in {2:2005|1990}. || {2:২০০৫|১৯৯০} সালে {1:জাপানের|ইতালির|চায়ের|বাস ভ্রমণের} সংখ্যা সবচেয়ে বেশি ছিল। || higher ; most high ; most highest
It is one of the [oldest] {1:universities|settlements|bridges|libraries} in {2:Europe|Asia}. || এটি {2:ইউরোপের|এশিয়ার} সবচেয়ে পুরোনো {1:বিশ্ববিদ্যালয়গুলোর|বসতিগুলোর|সেতুগুলোর|গ্রন্থাগারগুলোর} একটি। || older ; most oldest ; old
## C
{1:Online learning|Regular walking|Solar energy|A short course} can be [as effective as] {2:traditional teaching|more expensive options|older methods}. || {1:অনলাইন শিক্ষা|নিয়মিত হাঁটা|সৌরশক্তি|একটি ছোট কোর্স} {2:প্রচলিত শিক্ষাদানের|বেশি দামি বিকল্পের|পুরোনো পদ্ধতির} মতোই কার্যকর হতে পারে। || as effective than ; so effective than ; as more effective as
{1:The second proposal|The new museum|Rail travel|Printed news} is not as {2:popular|expensive} [as] it was {3:in 2000|ten years ago}. || {1:দ্বিতীয় প্রস্তাবটি|নতুন জাদুঘরটি|রেল ভ্রমণ|ছাপা খবর} {3:২০০০ সালের|দশ বছর আগের} মতো {2:জনপ্রিয়|ব্যয়বহুল} নয়। || than ; so ; from
The figure was [twice] as {1:high|large|great} as {2:in 2000|that for men}. || সংখ্যাটি {2:২০০০ সালের|পুরুষদের} তুলনায় দ্বিগুণ {1:উঁচু|বড়|বেশি} ছিল। || two time ; double than ; second
## D
Students {1:who slept well|who worked in groups|from small classes|with regular feedback} achieved [better] {2:results|grades} than others. || {1:যারা ভালো ঘুমাত|যারা দলে কাজ করত|ছোট ক্লাসের|নিয়মিত মতামত পাওয়া} ছাত্ররা অন্যদের চেয়ে ভালো {2:ফল|গ্রেড} করেছিল। || gooder ; more better ; best
{1:Traffic congestion|Air pollution|The housing shortage|Water scarcity} is [worse] {2:in large cities|this year} than {3:experts expected|the report suggests}. || {1:যানজট|বায়ুদূষণ|আবাসন সংকট|পানির অভাব} {3:বিশেষজ্ঞদের ধারণার|প্রতিবেদনে যা বলা তার} চেয়ে {2:বড় শহরে|এ বছর} বেশি খারাপ। || badder ; more worse ; worst
{1:Men|Teenagers|Office workers|Children} spent [less] time {2:on physical activity|on reading} than {3:women|retired people}. || {1:পুরুষরা|কিশোররা|অফিস কর্মীরা|শিশুরা} {3:নারীদের|অবসরপ্রাপ্তদের} চেয়ে {2:শারীরিক কর্মকাণ্ডে|পড়ায়} কম সময় ব্যয় করত। || fewer ; littler ; least
{1:Public transport|Early education|A healthy diet|International cooperation} is the [best] {2:way to solve this problem|long-term solution}. || {1:গণপরিবহন|প্রাথমিক বয়সের শিক্ষা|স্বাস্থ্যকর খাবার|আন্তর্জাতিক সহযোগিতা} হলো {2:এই সমস্যা সমাধানের সেরা উপায়|সেরা দীর্ঘমেয়াদি সমাধান}। || better ; goodest ; most good
## E
{1:China|Brazil|Japan} produced [more] {2:coffee|steel|energy} than any other country in the {3:survey|table}. || {3:জরিপের|সারণির} অন্য যে কোনো দেশের চেয়ে {1:চীন|ব্রাজিল|জাপান} বেশি {2:কফি|ইস্পাত|শক্তি} উৎপাদন করত। || the most ; most ; many || Comparative করো: {1:China|Brazil|Japan} produced the most {2:coffee|steel|energy} of all the countries in the {3:survey|table}.
No other {1:city|industry|region|age group} was [as large as] this one in {2:1990|2015}. || {2:১৯৯০|২০১৫} সালে আর কোনো {1:শহর|শিল্প|অঞ্চল|বয়সের দল} এটির মতো বড় ছিল না। || larger as ; as larger as ; so large than || Positive করো: This was the largest {1:city|industry|region|age group} in {2:1990|2015}.
The more {1:people exercise|students read|workers rest|children play}, [the more] they {2:improve|benefit}. || {1:মানুষ যত ব্যায়াম করে|ছাত্ররা যত পড়ে|কর্মীরা যত বিশ্রাম নেয়|শিশুরা যত খেলে}, তত {2:উন্নতি করে|উপকৃত হয়}। || more ; the most ; most
{1:Bamboo|Copper|Steel} is [one of the most] useful {2:materials|natural resources} {3:in construction|in industry}. || {3:নির্মাণে|শিল্পে} {1:বাঁশ|তামা|ইস্পাত} সবচেয়ে কাজের {2:উপাদানগুলোর|প্রাকৃতিক সম্পদগুলোর} একটি। || one of most ; the one most ; one of the more || Superlative করো: Very few {2:materials|natural resources} {3:in construction|in industry} are as useful as {1:bamboo|copper|steel}.
# nom
## A
The [construction] of {1:new roads|the dam|more houses|the railway} {2:took five years|created many jobs}. || {1:নতুন রাস্তা|বাঁধটি|আরও বাড়ি|রেলপথটি} নির্মাণে {2:পাঁচ বছর লেগেছিল|অনেক চাকরি তৈরি হয়েছিল}। || construct ; constructed ; constructive
There was a [reduction] in {1:traffic|water use|crime|air pollution} after the new {2:law|policy} was introduced. || নতুন {2:আইন|নীতি} চালুর পর {1:যানজট|পানির ব্যবহার|অপরাধ|বায়ুদূষণ} কমেছিল। || reduce ; reduced ; reducing
The government's [decision] to {1:raise taxes|close the school|ban plastic bags|build a dam} {2:caused protests|surprised many experts}. || {1:কর বাড়ানোর|স্কুলটি বন্ধের|প্লাস্টিক ব্যাগ নিষিদ্ধের|বাঁধ বানানোর} সরকারি সিদ্ধান্ত {2:প্রতিবাদের কারণ হয়েছিল|অনেক বিশেষজ্ঞকে অবাক করেছিল}। || decide ; decided ; decisive
The [destruction] of {1:forests|wetlands|coral reefs|natural habitats} threatens {2:many species|local communities}. || {1:বন|জলাভূমি|প্রবাল প্রাচীর|প্রাকৃতিক আবাস} ধ্বংস {2:অনেক প্রজাতিকে|স্থানীয় সমাজকে} হুমকিতে ফেলে। || destroy ; destroyed ; destructive
The [growth] of {1:cities|online shopping|tourism|the population} has {2:changed society|created new problems}. || {1:শহরের|অনলাইন কেনাকাটার|পর্যটনের|জনসংখ্যার} বৃদ্ধি {2:সমাজ বদলেছে|নতুন সমস্যা তৈরি করেছে}। || grow ; grew ; grown
## B
The [importance] of {1:clean water|good sleep|early education|teamwork} {2:is often ignored|cannot be denied}. || {1:পরিষ্কার পানির|ভালো ঘুমের|প্রাথমিক বয়সের শিক্ষার|দলগত কাজের} গুরুত্ব {2:প্রায়ই উপেক্ষা করা হয়|অস্বীকার করা যায় না}। || important ; importantly ; more important
[Poverty] is a major cause of {1:child labour|poor health|crime|hunger} in {2:many countries|some regions}. || {2:অনেক দেশে|কিছু অঞ্চলে} দারিদ্র্য {1:শিশুশ্রমের|দুর্বল স্বাস্থ্যের|অপরাধের|ক্ষুধার} একটি বড় কারণ। || Poor ; Poorly ; Poorer
Road [safety] has {1:improved|become a priority} in {2:large cities|most countries|recent years}. || {2:বড় শহরে|অধিকাংশ দেশে|সাম্প্রতিক বছরে} সড়ক নিরাপত্তা {1:উন্নত হয়েছে|অগ্রাধিকার পেয়েছে}। || safe ; safely ; safer
The [ability] to {1:solve problems|work in a team|speak two languages|learn quickly} is useful {2:at work|at university}. || {1:সমস্যা সমাধানের|দলে কাজ করার|দুই ভাষায় কথা বলার|দ্রুত শেখার} সামর্থ্য {2:কর্মক্ষেত্রে|বিশ্ববিদ্যালয়ে} কাজে লাগে। || able ; ably ; enable
Public [awareness] of {1:climate change|healthy eating|online risks|recycling} {2:has grown|remains low}. || {1:জলবায়ু পরিবর্তন|স্বাস্থ্যকর খাবার|অনলাইন ঝুঁকি|রিসাইক্লিং} নিয়ে জনসচেতনতা {2:বেড়েছে|এখনো কম}। || aware ; awarely ; awared
## C
There was [a sharp rise] in {1:sales|prices|exports|unemployment} in {2:2005|2010|1990}. || {2:২০০৫|২০১০|১৯৯০} সালে {1:বিক্রিতে|দামে|রপ্তানিতে|বেকারত্বে} তীব্র বৃদ্ধি হয়েছিল। || a sharply rise ; a sharp rose ; sharply a rise || Noun দিয়ে লেখো: {1:Sales|Prices|Exports|Unemployment} rose sharply in {2:2005|2010|1990}.
There was [a gradual decline] in {1:the birth rate|coal production|newspaper sales|rural population} {2:after 1980|over the period}. || {2:১৯৮০ এর পর|ওই সময়ে} {1:জন্মহারে|কয়লা উৎপাদনে|খবরের কাগজ বিক্রিতে|গ্রামীণ জনসংখ্যায়} ধীর হ্রাস হয়েছিল। || a gradually decline ; a gradual declined ; gradually a decline || Noun দিয়ে লেখো: {1:The birth rate|Coal production|Newspaper sales|Rural population} declined gradually {2:after 1980|over the period}.
{1:Car ownership|Energy use|The literacy rate|Life expectancy} saw [a slight increase] between {2:1990 and 2000|2005 and 2015}. || {2:১৯৯০ থেকে ২০০০|২০০৫ থেকে ২০১৫} এর মধ্যে {1:গাড়ির মালিকানা|শক্তির ব্যবহার|সাক্ষরতার হার|গড় আয়ু} সামান্য বেড়েছিল। || a slightly increase ; a slight increased ; slightly an increase || Noun দিয়ে লেখো: {1:Car ownership|Energy use|The literacy rate|Life expectancy} increased slightly between {2:1990 and 2000|2005 and 2015}.
There was [a dramatic fall] in the number of {1:tourists|farmers|smokers|new cars} {2:in 2009|after the crisis}. || {2:২০০৯ সালে|সংকটের পরে} {1:পর্যটকের|কৃষকের|ধূমপায়ীর|নতুন গাড়ির} সংখ্যায় নাটকীয় পতন হয়েছিল। || a dramatically fall ; a dramatic fell ; dramatically a fall || Noun দিয়ে লেখো: The number of {1:tourists|farmers|smokers|new cars} fell dramatically {2:in 2009|after the crisis}.
## D
[The rise in] {1:fuel prices|rents|food prices|taxes} forced many people to {2:spend less|move house}. || {1:জ্বালানির দাম|ভাড়া|খাবারের দাম|কর} বৃদ্ধি অনেককে {2:কম খরচ করতে|বাসা বদলাতে} বাধ্য করেছিল। || The rose in ; The rise by ; The risen of || Noun দিয়ে লেখো: {1:Fuel prices|Rents|Food prices|Taxes} rose, so many people had to {2:spend less|move house}.
[Despite the improvement in] {1:roads|hospitals|schools|public transport}, {2:serious problems remained|many people complained}. || {1:রাস্তার|হাসপাতালের|স্কুলের|গণপরিবহনের} উন্নতি সত্ত্বেও {2:গুরুতর সমস্যা রয়ে গিয়েছিল|অনেকে অভিযোগ করেছিল}। || Despite improved in ; Despite the improve in ; Although the improvement in || Noun দিয়ে লেখো: Although {1:roads|hospitals|schools|public transport} improved, {2:serious problems remained|many people complained}.
[The lack of] {1:clean water|funding|green space|medical equipment} {2:worries local residents|is a serious problem}. || {1:পরিষ্কার পানির|অর্থের|সবুজ জায়গার|চিকিৎসা সরঞ্জামের} অভাব {2:স্থানীয় বাসিন্দাদের চিন্তায় ফেলে|একটি গুরুতর সমস্যা}। || The lack for ; The lacked of ; The lacking || Noun দিয়ে লেখো: There is not enough {1:clean water|funding|green space|medical equipment}, and this {2:worries local residents|is a serious problem}.
[The discovery of] {1:oil|gold|natural gas|the ancient city} {2:changed the region|attracted investors}. || {1:তেল|সোনা|প্রাকৃতিক গ্যাস|প্রাচীন শহরটি} আবিষ্কার {2:অঞ্চলটি বদলে দিয়েছিল|বিনিয়োগকারী টেনেছিল}। || The discover of ; The discovered of ; Discovery the || Noun দিয়ে লেখো: {1:Oil|Gold|Natural gas|The ancient city} was discovered, and this {2:changed the region|attracted investors}.
## E
{1:Governments|Local councils|Large companies|Schools} must [take] action to {2:reduce waste|protect children|improve safety}. || {2:বর্জ্য কমাতে|শিশুদের রক্ষা করতে|নিরাপত্তা বাড়াতে} {1:সরকারকে|স্থানীয় পরিষদকে|বড় কোম্পানিকে|স্কুলকে} ব্যবস্থা নিতে হবে। || make ; do ; give
{1:The new law|Regular exercise|Social media|Tourism} has [had] a positive effect on {2:local communities|public health|young people}. || {2:স্থানীয় সমাজে|জনস্বাস্থ্যে|তরুণদের মধ্যে} {1:নতুন আইনটির|নিয়মিত ব্যায়ামের|সামাজিক মাধ্যমের|পর্যটনের} ইতিবাচক প্রভাব পড়েছে। || made ; done ; taken
{1:Parents|Students|The council|The committee} had to [make] a decision about the {2:school|budget|new building}. || {1:অভিভাবকদের|ছাত্রদের|পরিষদকে|কমিটিকে} {2:স্কুলটি|বাজেট|নতুন ভবনটি} নিয়ে সিদ্ধান্ত নিতে হয়েছিল। || do ; give ; bring
The {1:writer|report|professor|article} [gives=provides] an explanation for the {2:change|decline|results}. || {1:লেখক|প্রতিবেদনটি|অধ্যাপক|নিবন্ধটি} {2:পরিবর্তনের|হ্রাসের|ফলাফলের} একটি ব্যাখ্যা দেয়। || makes ; does ; takes
{1:Scientists|Volunteers|Universities|Women} [made] an important contribution to {2:the project|medical research|the local economy}. || {2:প্রকল্পে|চিকিৎসা গবেষণায়|স্থানীয় অর্থনীতিতে} {1:বিজ্ঞানীরা|স্বেচ্ছাসেবকরা|বিশ্ববিদ্যালয়গুলো|নারীরা} গুরুত্বপূর্ণ অবদান রেখেছিল। || did ; took ; had
# para
## A
{1:Many students|Most tourists|Young people} enjoy {2:walking, swimming|reading, painting|shopping, cooking} and [travelling]. || {1:অনেক ছাত্র|অধিকাংশ পর্যটক|তরুণরা} {2:হাঁটা, সাঁতার|পড়া, ছবি আঁকা|কেনাকাটা, রান্না} ও ভ্রমণ উপভোগ করে। || to travel ; travel ; travelled
The {1:city|campus|hotel|apartment} is {2:clean, quiet|modern, spacious|central, affordable} and [safe]. || {1:শহরটি|ক্যাম্পাসটি|হোটেলটি|অ্যাপার্টমেন্টটি} {2:পরিচ্ছন্ন, শান্ত|আধুনিক, প্রশস্ত|কেন্দ্রে, সাশ্রয়ী} ও নিরাপদ। || safety ; safely ; safeness
The {1:course|programme|workshop} helps students to {2:read, write|plan, research|think, listen} and [communicate] {3:clearly|with confidence}. || {1:কোর্সটি|প্রোগ্রামটি|কর্মশালাটি} ছাত্রদের {2:পড়তে, লিখতে|পরিকল্পনা, গবেষণা করতে|ভাবতে, শুনতে} ও {3:স্পষ্টভাবে|আত্মবিশ্বাসের সাথে} যোগাযোগ করতে সাহায্য করে। || communicating ; communication ; communicates
{1:The project|Good health care|A successful business|Space research} requires {2:money, time|planning, funding} and [cooperation]. || {1:প্রকল্পটিতে|ভালো স্বাস্থ্যসেবায়|সফল ব্যবসায়|মহাকাশ গবেষণায়} {2:টাকা, সময়|পরিকল্পনা, অর্থ} ও সহযোগিতা লাগে। || cooperate ; cooperative ; to cooperate
## B
{1:Online learning|Solar energy|The new system|Public transport} is not only {2:cheap|fast|convenient} but also [effective]. || {1:অনলাইন শিক্ষা|সৌরশক্তি|নতুন ব্যবস্থাটি|গণপরিবহন} শুধু {2:সস্তা|দ্রুত|সুবিধাজনক} নয়, কার্যকরও। || effectively ; effectiveness ; it is effect
{1:Large cities|Rural areas|Local communities} need both {2:better roads|cheaper housing|more doctors} and [cleaner air]. || {1:বড় শহরগুলোর|গ্রামীণ এলাকার|স্থানীয় সমাজের} {2:ভালো রাস্তা|সস্তা আবাসন|আরও ডাক্তার} ও পরিষ্কার বাতাস দুটোই দরকার। || to clean the air ; cleaning the air ; the air is cleaner
{1:Students|Applicants|Participants} can either {2:take an exam|join a group|give a talk} or [write a report]. || {1:ছাত্ররা|আবেদনকারীরা|অংশগ্রহণকারীরা} হয় {2:পরীক্ষা দিতে|দলে যোগ দিতে|বক্তব্য দিতে} নয়তো একটি প্রতিবেদন লিখতে পারে। || writing a report ; to writing a report ; wrote a report
The {1:plan|campaign|policy|experiment} was neither {2:cheap|popular|practical} nor [successful]. || {1:পরিকল্পনাটি|প্রচারণাটি|নীতিটি|পরীক্ষাটি} {2:সস্তাও|জনপ্রিয়ও|বাস্তবসম্মতও} ছিল না, সফলও ছিল না। || success ; successfully ; succeed
## C
[Living] in a {1:city|large house|foreign country} is more {2:expensive|stressful|exciting} than living in a {3:village|small flat}. || {1:শহরে|বড় বাড়িতে|বিদেশে} থাকা {3:গ্রামে|ছোট ফ্ল্যাটে} থাকার চেয়ে বেশি {2:ব্যয়বহুল|চাপের|রোমাঞ্চকর}। || To live ; Live ; Lived
The {1:population|area|economy|climate} of {2:Brazil|China|India} is different from [that of] {3:Japan|Italy|Norway}. || {2:ব্রাজিলের|চীনের|ভারতের} {1:জনসংখ্যা|আয়তন|অর্থনীতি|জলবায়ু} {3:জাপানের|ইতালির|নরওয়ের} থেকে আলাদা। || those of ; it of ; this for
It is {1:cheaper|better for the environment|easier} to {2:repair|reuse|share} a product than [to buy] a new one. || নতুন একটি কেনার চেয়ে পণ্য {2:মেরামত করা|আবার ব্যবহার করা|ভাগ করে ব্যবহার করা} {1:সস্তা|পরিবেশের জন্য ভালো|সহজ}। || buying ; bought ; for buy
{1:Many employees|Some parents|Most young workers} prefer {2:working from home|living near the office|having flexible hours} to [commuting] every day. || {1:অনেক কর্মচারী|কিছু অভিভাবক|অধিকাংশ তরুণ কর্মী} প্রতিদিন যাতায়াতের চেয়ে {2:বাসা থেকে কাজ|অফিসের কাছে থাকা|নমনীয় সময়} পছন্দ করে। || commute ; commuted ; be commute
## D
First, the {1:bottles|cans|newspapers|clothes} are {2:collected|washed|transported} and then [sorted] by {3:type|machine|size}. || প্রথমে {1:বোতলগুলো|ক্যানগুলো|খবরের কাগজগুলো|কাপড়গুলো} {2:সংগ্রহ করা|ধোয়া|পরিবহন করা} হয়, তারপর {3:ধরন অনুযায়ী|মেশিনে|আকার অনুযায়ী} বাছাই করা হয়। || sorting ; sort ; to sort
In {1:2005|2010|1998}, {2:exports|sales|car prices} rose while {3:imports|costs|profits} [fell]. || {1:২০০৫|২০১০|১৯৯৮} সালে {2:রপ্তানি|বিক্রি|গাড়ির দাম} বেড়েছিল আর {3:আমদানি|খরচ|লাভ} কমেছিল। || falling ; falls ; to fall
The {1:council|city|charity|company} {2:repaired the old bridge|closed the car park|opened a sports centre} and [planted] trees nearby. || {1:পরিষদ|শহরটি|দাতব্য সংস্থাটি|কোম্পানিটি} {2:পুরোনো সেতুটি মেরামত করেছিল|পার্কিংটি বন্ধ করেছিল|একটি ক্রীড়া কেন্দ্র খুলেছিল} এবং পাশে গাছ লাগিয়েছিল। || planting ; plants ; to plant
The {1:report|writer|survey|article} suggests that {2:prices are rising|cities are growing|costs are increasing} and [that wages are falling]. || {1:প্রতিবেদনটি|লেখক|জরিপটি|নিবন্ধটি} ইঙ্গিত দেয় যে {2:দাম বাড়ছে|শহর বড় হচ্ছে|খরচ বাড়ছে} এবং মজুরি কমছে। || falling wages ; the wages to fall ; to fall wages
## E
{1:Governments|Cities|Large companies} can reduce {2:pollution|traffic|waste} by {3:raising taxes|educating people|changing the law} and [investing] in new technology. || {1:সরকার|শহরগুলো|বড় কোম্পানি} {3:কর বাড়িয়ে|মানুষকে শিখিয়ে|আইন বদলে} ও নতুন প্রযুক্তিতে বিনিয়োগ করে {2:দূষণ|যানজট|বর্জ্য} কমাতে পারে। || invest ; to invest ; investment
The main {1:aims|goals|objectives} are to {2:create jobs|reduce poverty|protect nature} and [to improve] {3:public health|education|living standards}. || প্রধান {1:লক্ষ্য|উদ্দেশ্য|লক্ষ্যগুলো} হলো {2:চাকরি তৈরি করা|দারিদ্র্য কমানো|প্রকৃতি রক্ষা করা} এবং {3:জনস্বাস্থ্য|শিক্ষা|জীবনযাত্রার মান} উন্নত করা। || improving ; improvement ; improved
Some people believe that {1:homework|tourism|television|advertising} is useful, while others argue that it is [harmful] {2:to children|to society}. || কেউ মনে করে {1:বাড়ির কাজ|পর্যটন|টেলিভিশন|বিজ্ঞাপন} উপকারী, আবার কেউ যুক্তি দেয় এটি {2:শিশুদের|সমাজের} জন্য ক্ষতিকর। || harm ; harmfully ; to harm
{1:Education|Technology|International trade|Tourism} {2:creates jobs|reduces poverty|saves time} and [connects] people around the world. || {1:শিক্ষা|প্রযুক্তি|আন্তর্জাতিক বাণিজ্য|পর্যটন} {2:চাকরি তৈরি করে|দারিদ্র্য কমায়|সময় বাঁচায়} এবং বিশ্বের মানুষকে যুক্ত করে। || connecting ; connect ; to connect
`;
// more rules for each lesson, so that the whole of each topic is covered
const MORE_RULES = `
# base
## A
> প্রশ্ন ও না: am/is/are সামনে আসে, not পরে বসে => Is the museum free? It is not free. => জাদুঘরটি কি বিনামূল্যে? এটি বিনামূল্যে নয়।
> অতীতে am/is → was, are → were => The results were surprising. => ফলাফলগুলো বিস্ময়কর ছিল।
> সময়, দূরত্ব, আবহাওয়া বলতে It is => It is ten kilometres from the airport. => বিমানবন্দর থেকে দশ কিলোমিটার।
## B
> না বলতে: do not have / does not have => The flat does not have a balcony. => ফ্ল্যাটটির বারান্দা নেই।
> অতীতে সবার সাথে had => The village had only one school in 1950. => ১৯৫০ সালে গ্রামটিতে মাত্র একটি স্কুল ছিল।
> এর আরেক অর্থ খাওয়া, অভিজ্ঞতা => The visitors had lunch at the café. => দর্শনার্থীরা ক্যাফেতে দুপুরের খাবার খেয়েছিল।
## C
> শেষে s, sh, ch, x, o থাকলে es => He watches, she goes => দেখে, যায়
> শেষে ব্যঞ্জন + y থাকলে ies => study → studies, but play → plays => পড়ে, খেলে
> usually, often, always, never বসে মূল verb এর আগে, be এর পরে => Children often learn faster. The café is never empty. => শিশুরা প্রায়ই দ্রুত শেখে। ক্যাফেটি কখনো খালি থাকে না।
## D
> অতীতে সবার সাথে did not + V1 => The plan did not work. => পরিকল্পনাটি কাজ করেনি।
> ভবিষ্যতে will not (won't) => Prices will not fall. => দাম কমবে না।
> একটা sentence এ দুইবার না নয় => There is no evidence. / There is not any evidence. => কোনো প্রমাণ নেই।
## E
> কে বা কী নিজেই subject হলে do লাগে না => Who pays for the course? => কোর্সের খরচ কে দেয়?
> How much (গোনা যায় না), How many (গোনা যায়), How long, How often => How often do you use public transport? => তুমি কত ঘন ঘন গণপরিবহন ব্যবহার করো?
> শেষে ছোট প্রশ্ন (tag): হ্যাঁ হলে না-প্রশ্ন, না হলে হ্যাঁ-প্রশ্ন => The tour starts at ten, doesn't it? => ভ্রমণটি দশটায় শুরু হয়, তাই না?
## F
> noun এর শেষ: -tion, -ment, -ness, -ity, -ance => education, movement, kindness, ability => শিক্ষা, নড়াচড়া, দয়া, সামর্থ্য
> adjective এর শেষ: -ful, -less, -ous, -ive, -al, -able => useful, careless, dangerous => কাজের, অসাবধান, বিপজ্জনক
> adjective + ly = adverb, তবে fast, hard, late একই থাকে => Farmers work hard. => কৃষকেরা কঠোর পরিশ্রম করে।
> feel, look, seem, become, smell এর পরে adjective => The plan looks expensive. => পরিকল্পনাটি ব্যয়বহুল মনে হয়।
# art
## A
> প্রথমবার বা যেকোনো একটা বোঝালে a/an => The company built a factory. => কোম্পানিটি একটি কারখানা বানিয়েছিল।
> প্রতি বোঝাতেও a/an => twice a week, 50 km an hour => সপ্তাহে দুবার, ঘণ্টায় ৫০ কিমি
> সংক্ষেপে উচ্চারণ দেখো => an MP, an IELTS score, a UN report => একজন এমপি, একটি আইইএলটিএস স্কোর
## B
> নদী, সাগর, পর্বতমালা, মরুভূমি, কিছু দেশের আগে the => the Padma, the Himalayas, the UK, the USA => পদ্মা, হিমালয়
> দেশ, শহর, ভাষা, খেলা, খাবারের আগে the নয় => Bangladesh, English, football, lunch => বাংলাদেশ, ইংরেজি
> the + adjective = একটা শ্রেণির মানুষ => the poor, the elderly => দরিদ্ররা, বয়স্করা
> only, first, last, same এর আগে the => the first time, the same day => প্রথমবার, একই দিন
## C
> নিজে নিজে: myself, yourself, himself, herself, itself, ourselves, themselves => The students designed it themselves. => ছাত্ররা নিজেরাই এটির নকশা করেছে।
> one / ones আগের noun এর বদলে => The new system is faster than the old one. => নতুন ব্যবস্থাটি পুরোনোটির চেয়ে দ্রুত।
> কে করছে জানা না থাকলে they/their একজনের জন্যও চলে => Every student should check their email. => প্রত্যেক ছাত্রের নিজের ইমেইল দেখা উচিত।
> each other = পরস্পর => Students help each other in groups. => দলে ছাত্ররা পরস্পরকে সাহায্য করে।
## D
> -s, -sh, -ch, -x হলে es; f/fe → ves => boxes, knives, leaves => বাক্স, ছুরি, পাতা
> অনিয়মিত: foot-feet, tooth-teeth, mouse-mice => two metres and six feet => দুই মিটার ও ছয় ফুট
> একই থাকে: sheep, fish, series, species => three species => তিনটি প্রজাতি
> সংখ্যার পরে hundred, million এ s নয় => two million people => বিশ লাখ মানুষ
## E
> a few / a little = কিছু আছে, few / little = প্রায় নেই => A few countries agreed. / Few countries agreed. => কয়েকটি দেশ রাজি হয়েছিল। / প্রায় কোনো দেশই রাজি হয়নি।
> some হ্যাঁ বাক্যে, any না ও প্রশ্নে => The report does not give any figures. => প্রতিবেদনটি কোনো সংখ্যা দেয় না।
> a lot of দুই ক্ষেত্রেই চলে => a lot of cars, a lot of water => অনেক গাড়ি, অনেক পানি
> number of + গোনা যায়, amount of + গোনা যায় না => the number of cars, the amount of water => গাড়ির সংখ্যা, পানির পরিমাণ
# prep
## A
> ছুটি/ঋতু/দিনের ভাগ: at night, at the weekend, in summer, in the morning => The library is quiet at night. => রাতে গ্রন্থাগার শান্ত থাকে।
> by = এর মধ্যে (শেষ সময়), until = পর্যন্ত চলতে থাকা => Apply by Friday. The office is closed until Monday. => শুক্রবারের মধ্যে আবেদন করো। অফিস সোমবার পর্যন্ত বন্ধ।
> during + noun, while + sentence => during the lecture / while the guide was speaking => লেকচারের সময় / গাইড যখন কথা বলছিলেন
> last, next, this, every এর আগে preposition লাগে না => The course started last Monday. => কোর্সটি গত সোমবার শুরু হয়েছে।
## B
> to = কোথায় যাওয়া, into = ভেতরে ঢোকা, from = কোথা থেকে => Waste flows into the river. => বর্জ্য নদীতে গিয়ে পড়ে।
> between = দুইয়ের মাঝে, among = অনেকের মাঝে => among young people => তরুণদের মাঝে
> above/below, over/under, behind, in front of, next to, opposite => The car park is behind the library. => পার্কিং গ্রন্থাগারের পেছনে।
> home, here, there, abroad এর আগে to নয় => Many students go abroad. => অনেক ছাত্র বিদেশে যায়।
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
> similar to, married to, used to, addicted to => The figure for Italy is similar to that for Spain. => ইতালির সংখ্যা স্পেনের মতো।
> afraid of, full of, proud of, capable of => The team is proud of the results. => দলটি ফলাফল নিয়ে গর্বিত।
> worried about, angry with (মানুষ), angry about (বিষয়) => Many people are worried about climate change. => অনেক মানুষ জলবায়ু পরিবর্তন নিয়ে চিন্তিত।
> preposition এর পরে verb হলে V-ing => Children are good at learning languages. => শিশুরা ভাষা শেখায় ভালো।
## G
> listen to, wait for, look for, look after, look at => Nurses look after elderly patients. => নার্সরা বয়স্ক রোগীদের যত্ন নেন।
> belong to, contribute to, object to, lead to => This land belongs to the state. => এই জমি রাষ্ট্রের।
> suffer from, benefit from, prevent ... from + V-ing => The law prevents companies from polluting rivers. => আইনটি কোম্পানিকে নদী দূষণ করতে বাধা দেয়।
> discuss, enter, reach, marry, contact এর পরে preposition নয় => Contact the office. => অফিসে যোগাযোগ করো।
# sva
## A
> I আর you এর সাথে V1, he/she/it এর সাথে V+s => Graphs show data. A graph shows data. => গ্রাফগুলো তথ্য দেখায়। একটি গ্রাফ তথ্য দেখায়।
> modal এর পরে কখনো s নয় => Exercise can reduce stress. => ব্যায়াম মানসিক চাপ কমাতে পারে।
> অতীতে শুধু was/were আলাদা, বাকি verb সবার সাথে একই => The rate fell. The rates fell. => হারটি কমল। হারগুলো কমল।
## B
> who/which/that এর verb আগের noun অনুযায়ী => a student who works / students who work => যে ছাত্র কাজ করে / যেসব ছাত্র কাজ করে
> as well as, together with, including subject বদলায় না => The teacher, as well as the students, benefits. => শিক্ষক ও ছাত্ররা উপকৃত হয়।
> V-ing বা what দিয়ে শুরু subject একবচন => Learning languages improves memory. => ভাষা শেখা স্মৃতিশক্তি বাড়ায়।
## C
> either of, neither of, each of, one of + বহুবচন noun + একবচন verb => Each of the rooms has a view of the sea. => প্রতিটি ঘর থেকে সমুদ্র দেখা যায়।
> all, some, most, none, half: of এর পরের noun দেখো => Some of the water is polluted. Some of the rivers are polluted. => কিছু পানি দূষিত। কিছু নদী দূষিত।
> many a + একবচন => Many a company makes this mistake. => অনেক কোম্পানিই এই ভুল করে।
## D
> শতাংশ ও ভগ্নাংশে of এর পরের noun দেখো => 30% of the people are old. 30% of the land is dry. => ৩০% মানুষ বয়স্ক।
> the majority of + বহুবচন noun + বহুবচন verb => The majority of workers live nearby. => অধিকাংশ শ্রমিক কাছে থাকে।
> the percentage/proportion of ... + একবচন => The proportion of women is higher. => নারীদের অনুপাত বেশি।
## E
> not only ... but also: কাছের subject => Not only the cost but also the risks are high. => শুধু খরচ নয়, ঝুঁকিও বেশি।
> একই জিনিস বা মানুষ হলে and থাকলেও একবচন => Research and development is expensive. => গবেষণা ও উন্নয়ন ব্যয়বহুল।
> There is/are তে প্রথম noun অনুযায়ী => There is a café and two shops. => একটি ক্যাফে ও দুটি দোকান আছে।
## F
> homework, luggage, furniture, work, money, knowledge একবচন => The furniture is old. => আসবাবপত্র পুরোনো।
> economics, physics, politics, news দেখতে বহুবচন, আসলে একবচন => Economics is a popular subject. => অর্থনীতি একটি জনপ্রিয় বিষয়।
> scissors, trousers, glasses, clothes বহুবচন => Safety glasses are provided. => নিরাপত্তা চশমা দেওয়া হয়।
> team, family, government: একবচন নিরাপদ => The government has a plan. => সরকারের একটি পরিকল্পনা আছে।
# narr
## A
> must → had to, may → might, shall → should => The minister said, "We must act." / The minister said that they had to act. => মন্ত্রী বললেন তাদের ব্যবস্থা নিতে হবে।
> would, could, might, should, had + V3 বদলায় না => The expert said it could happen again. => বিশেষজ্ঞ বললেন এটা আবার ঘটতে পারে।
> reporting verb present হলে tense বদলায় না => The writer says that forests are vital. => লেখক বলেন বন অপরিহার্য।
> pronoun: I বক্তা অনুযায়ী, you শ্রোতা অনুযায়ী বদলায় => The tutor said to me, "I like your essay." / The tutor told me that he liked my essay. => শিক্ষক বললেন আমার রচনা তাঁর ভালো লেগেছে।
## B
> this → that, these → those, here → there => She said, "I support this plan." / She said that she supported that plan. => সে বলল সে ওই পরিকল্পনা সমর্থন করে।
> tonight → that night, last night → the previous night => The guide said that it had rained the previous night. => গাইড বললেন আগের রাতে বৃষ্টি হয়েছিল।
> next week → the following week => The tutor said the results would come out the following week. => শিক্ষক বললেন পরের সপ্তাহে ফল বের হবে।
> কথাটা এখনো সত্য বা একই দিন বলা হলে সময়ের শব্দ না বদলালেও চলে => The minister said today that taxes will fall. => মন্ত্রী আজ বলেছেন কর কমবে।
## C
> প্রশ্ন চিহ্ন উঠে যায়, that বসে না => The examiner asked what I studied. => পরীক্ষক জিজ্ঞেস করলেন আমি কী পড়ি।
> who, what নিজে subject হলে ক্রম বদলায় না => The reporter asked who had paid for the project. => সাংবাদিক জিজ্ঞেস করলেন প্রকল্পের টাকা কে দিয়েছে।
> I wonder, Do you know, Could you tell me এর পরেও subject আগে => Do you know what time the library closes? => গ্রন্থাগার কয়টায় বন্ধ হয় জানো?
## D
> order, command, request, beg, warn, invite + object + to + V1 => The museum invited schools to visit. => জাদুঘরটি স্কুলগুলোকে আসতে আমন্ত্রণ জানাল।
> warn, tell + not to => The sign warned visitors not to swim. => সাইনটি দর্শনার্থীদের সাঁতার না কাটতে সতর্ক করল।
> suggest, recommend + V-ing বা that + subject + should => The guide recommended booking early. => গাইড আগে বুক করার পরামর্শ দিলেন।
> বিস্ময়: exclaimed with joy/sorrow that => The scientist exclaimed with joy that the test had worked. => বিজ্ঞানী আনন্দে বললেন পরীক্ষাটি সফল হয়েছে।
## E
> claim (প্রমাণ নেই), state (শুধু বলা), admit (স্বীকার), deny (অস্বীকার), doubt (সন্দেহ) => The company denied polluting the river. => কোম্পানিটি নদী দূষণের কথা অস্বীকার করল।
> admit, deny + V-ing; agree, refuse, promise, offer + to + V1 => The council refused to pay. => পরিষদ টাকা দিতে অস্বীকার করল।
> passive reporting: It is said/believed/argued that => It is argued that exams cause stress. => বলা হয় পরীক্ষা চাপ সৃষ্টি করে।
> accuse of, apologise for, thank for, insist on + V-ing => The author thanked the team for helping. => লেখক সাহায্যের জন্য দলকে ধন্যবাদ দিলেন।
# cond
## A
> if এর জায়গায় when বসালেও অর্থ একই থাকলে Zero => When water freezes, it expands. => পানি জমলে আয়তনে বাড়ে।
> If + V1, আদেশও হয় => If you lose your card, contact reception. => কার্ড হারালে রিসেপশনে যোগাযোগ করো।
## B
> will এর জায়গায় can, may, might, should ও বসে => If students apply early, they can get a grant. => আগে আবেদন করলে ছাত্ররা অনুদান পেতে পারে।
> If + should + V1 = যদি কখনো ঘটে => If you should need help, ask at the front desk. => সাহায্য লাগলে সামনের ডেস্কে জিজ্ঞেস করো।
> when, as soon as, until, before এর পাশেও will বসে না => The tour will start when everyone arrives. => সবাই এলে ভ্রমণ শুরু হবে।
## C
> would এর জায়গায় could, might ও বসে => If cities had more trees, they could stay cooler. => শহরে আরও গাছ থাকলে তা ঠান্ডা থাকতে পারত।
> I wish + V2 = এখন নেই বলে আফসোস => I wish my city had more parks. => ইস, আমার শহরে যদি আরও পার্ক থাকত।
> If বাদ দিলে Were সামনে আসে => Were the course cheaper, more people would join. => কোর্সটি সস্তা হলে আরও মানুষ যোগ দিত।
> as if, as though + V2 = যেন => Some people act as if resources were unlimited. => কেউ কেউ এমন আচরণ করে যেন সম্পদ অসীম।
## D
> I wish + had + V3 = অতীত নিয়ে আফসোস => I wish I had started learning English earlier. => ইস, যদি আরও আগে English শেখা শুরু করতাম।
> If বাদ দিলে Had সামনে আসে => Had they known the risks, they would have stopped. => ঝুঁকি জানলে তারা থেমে যেত।
> Mixed: অতীতের কারণ, এখনকার ফল => If the forest had been protected, it would be healthy now. => বনটি রক্ষা করা হলে এখন ভালো থাকত।
> would have এর জায়গায় could have, might have => The council could have prevented the flood. => পরিষদ বন্যাটি ঠেকাতে পারত।
## E
> provided that, on condition that, as long as = শর্ত পূরণ হলে => You can join provided that you are over sixteen. => ষোলোর বেশি বয়স হলে যোগ দিতে পারো।
> even if = হলেও, only if = কেবল হলে => Even if it rains, the tour will continue. => বৃষ্টি হলেও ভ্রমণ চলবে।
> otherwise = নাহলে, in case = হতে পারে ভেবে => Take a map in case the signal is weak. => সিগন্যাল দুর্বল হতে পারে, মানচিত্র নাও।
> But for + noun = না থাকলে => But for government support, the project would have failed. => সরকারি সহায়তা না পেলে প্রকল্পটি ব্যর্থ হতো।
# degree
## A
> এক শব্দাংশ: -er; শেষে y: -ier; ছোট স্বর + ব্যঞ্জন: শেষ অক্ষর দুইবার => big → bigger, happy → happier => বড়, সুখী
> পার্থক্য বোঝাতে much, far, a lot, slightly, a little + comparative => far more useful => অনেক বেশি কাজের
> senior, junior, superior, prefer এর পরে to => Many students prefer online classes to lectures. => অনেক ছাত্র লেকচারের চেয়ে অনলাইন ক্লাস পছন্দ করে।
> than এর পরে একই noun না লিখে that/those => The price of gold is higher than that of silver. => সোনার দাম রুপার চেয়ে বেশি।
## B
> the লাগে, তবে my, his, their থাকলে লাগে না => their greatest achievement => তাদের সবচেয়ে বড় অর্জন
> দল বোঝাতে of, জায়গা বোঝাতে in => the cheapest of the three, the largest in the region => তিনটির মধ্যে সবচেয়ে সস্তা, অঞ্চলের সবচেয়ে বড়
> by far, second + superlative => by far the largest, the second largest => সবচেয়ে বড়, দ্বিতীয় বৃহত্তম
## C
> not so/as ... as = কম => Rail travel is not so popular as car travel. => রেল ভ্রমণ গাড়ি ভ্রমণের মতো জনপ্রিয় নয়।
> twice, three times, half + as ... as => three times as many people => তিন গুণ মানুষ
> the same ... as => the same price as before => আগের মতো একই দাম
## D
> far → farther/further → farthest/furthest => further information => আরও তথ্য
> old → older/elder → oldest/eldest (পরিবারে elder) => the elder of the two scientists => দুই বিজ্ঞানীর মধ্যে বড়জন
> less + গোনা যায় না, fewer + গোনা যায় => less water, fewer cars => কম পানি, কম গাড়ি
## E
> Superlative: the most...  → Comparative: more ... than any other → Positive: No other ... as ... as => No other metal is as costly as gold. => আর কোনো ধাতু সোনার মতো দামি নয়।
> one of the + superlative → more ... than most other → Very few ... as ... as => Very few cities are as big as Dhaka. => খুব কম শহর ঢাকার মতো বড়।
> comparative + and + comparative = ক্রমশ => Housing is becoming more and more expensive. => আবাসন ক্রমশ ব্যয়বহুল হচ্ছে।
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
> know, like, want, need, believe, own এ সাধারণত -ing হয় না => Many experts know the risks. => অনেক বিশেষজ্ঞ ঝুঁকিটা জানেন।
> when, if, before, after এর পাশে ভবিষ্যৎ বোঝাতেও => The tour will start when the guide comes. => গাইড এলে ভ্রমণ শুরু হবে।
## 2
> এই সময়ের পরিবর্তন => Prices are rising. => দাম বাড়ছে।
> আগে থেকে ঠিক করা ভবিষ্যৎ => The council is meeting tomorrow. => পরিষদ কাল বৈঠকে বসছে।
> always + -ing = বিরক্তি => Residents are always complaining about noise. => বাসিন্দারা সবসময় শব্দ নিয়ে অভিযোগ করে।
> বানান: make → making, run → running, lie → lying => The city is running a new scheme. => শহরটি একটি নতুন প্রকল্প চালাচ্ছে।
## 3
> জীবনের অভিজ্ঞতা: ever, never => Have you ever seen snow? => তুমি কি কখনো তুষার দেখেছ?
> yet না ও প্রশ্নের শেষে, already হ্যাঁ বাক্যে => The results have not arrived yet. => ফলাফল এখনো আসেনি।
> been to = গিয়ে ফিরেছে, gone to = গেছে, ফেরেনি => The professor has gone to London. => অধ্যাপক লন্ডনে গেছেন।
> yesterday, ago, in 2010 এর সাথে বসে না => The council approved the plan yesterday. => পরিষদ গতকাল পরিকল্পনা অনুমোদন করেছে।
## 4
> since + শুরুর সময়, for + কতক্ষণ => since Monday, for three days => সোমবার থেকে, তিন দিন ধরে
> কাজ থেমেছে, কিন্তু চিহ্ন আছে => The river is brown because it has been raining. => বৃষ্টি হচ্ছিল বলে নদীর পানি ঘোলা।
> know, have, be এর সাথে Present Perfect Simple => Scientists have known this for years. => বিজ্ঞানীরা বহু বছর ধরে এটা জানেন।
## 5
> did থাকলে verb V1 => Did the plan work? It did not work. => পরিকল্পনাটি কি কাজ করেছিল?
> আগে করত, এখন করে না: used to + V1 => People used to write letters. => মানুষ আগে চিঠি লিখত।
> পরপর ঘটা কাজ => The team collected, sorted and tested the samples. => দলটি নমুনা সংগ্রহ, বাছাই ও পরীক্ষা করল।
> Task 1 এ অতীতের সাল থাকলে এটাই মূল tense => The rate fell in 1999. => ১৯৯৯ সালে হার কমেছিল।
## 6
> while + লম্বা কাজ, when + হঠাৎ কাজ => While they were testing it, the machine stopped. => পরীক্ষা করার সময় যন্ত্রটি থেমে গেল।
> একসাথে চলা দুই কাজ => Exports were rising while imports were falling. => রপ্তানি বাড়ছিল আর আমদানি কমছিল।
> গল্পের পরিবেশ (Speaking Part 2) => The sun was shining. => সূর্য জ্বলজ্বল করছিল।
## 7
> before এর আগের অংশে, after এর পরের অংশে had + V3 => After the scientists had tested it, they published the results. => পরীক্ষার পর বিজ্ঞানীরা ফল প্রকাশ করলেন।
> No sooner had ... than, Hardly had ... when => No sooner had the shop opened than it closed. => দোকানটি খুলতেই বন্ধ হয়ে গেল।
> ক্রম পরিষ্কার থাকলে Past Simple ও চলে => The team planned the study before they collected data. => তথ্য সংগ্রহের আগে দলটি গবেষণার পরিকল্পনা করেছিল।
## 8
> অতীতের ফল বা অবস্থার কারণ => The ground was wet because it had been raining. => বৃষ্টি হচ্ছিল বলে মাটি ভেজা ছিল।
> know, be, have এর সাথে had + V3 => They had known about the problem for years. => তারা বহু বছর ধরে সমস্যাটি জানত।
## 9
> আগে থেকে ঠিক করা: be going to + V1 => The city is going to build a metro. => শহরটি মেট্রো বানাতে যাচ্ছে।
> চোখের সামনে প্রমাণ থাকলে going to => Look at the clouds! It is going to rain. => মেঘ দেখো! বৃষ্টি হবে।
> Task 1 এ পূর্বাভাস: is expected/predicted to => It is predicted to rise. => এটা বাড়বে বলে ধারণা।
> be about to = এখনই করবে => The lecture is about to begin. => লেকচার এখনই শুরু হবে।
## 10
> ভদ্রভাবে পরিকল্পনা জিজ্ঞেস করা => Will you be using the study room tonight? => আজ রাতে কি পড়ার ঘরটা লাগবে?
> ভবিষ্যতের কোনো সময়ে চলমান অবস্থা => In 2050 we will be driving electric cars. => ২০৫০ সালে বিদ্যুৎচালিত গাড়ি চালাব।
## 11
> by + সময়, by the time + present => By the time you arrive, the tour will have started. => তুমি আসার আগেই ভ্রমণ শুরু হয়ে যাবে।
> অনুমান বোঝাতেও => They will have arrived by now. => এতক্ষণে তারা পৌঁছে গেছে নিশ্চয়।
## 12
> by + সময় + for + কতক্ষণ, দুটোই থাকে => By May the shop will have been trading for a year. => মে মাসে দোকানটির ব্যবসার এক বছর হবে।
> know, be, have এর সাথে will have + V3 => By June the museum will have been open for ten years. => জুনে জাদুঘর খোলার দশ বছর হবে।
# nom
## A
> -tion / -sion: reduce-reduction, produce-production, decide-decision, expand-expansion => The production of cars has fallen. => গাড়ির উৎপাদন কমেছে।
> -ment: improve-improvement, invest-investment, employ-employment => Investment in schools is vital. => স্কুলে বিনিয়োগ অপরিহার্য।
> -al, -ance, -ure: arrive-arrival, perform-performance, fail-failure, close-closure => The failure of the plan was costly. => পরিকল্পনাটির ব্যর্থতা ব্যয়বহুল ছিল।
> একই শব্দ verb ও noun: rise, fall, increase, change, use, need, demand => The use of phones has changed. => ফোনের ব্যবহার বদলেছে।
## B
> -ity: able-ability, popular-popularity, similar-similarity, diverse-diversity => the diversity of species => প্রজাতির বৈচিত্র্য
> -ness: aware-awareness, happy-happiness, ill-illness, weak-weakness => Loneliness affects old people. => একাকিত্ব বয়স্কদের ওপর প্রভাব ফেলে।
> -ance / -ence / -cy: important-importance, independent-independence, efficient-efficiency => energy efficiency => শক্তির দক্ষ ব্যবহার
> আলাদা রূপ: poor-poverty, true-truth, strong-strength, long-length, high-height => the strength of the economy => অর্থনীতির শক্তি
## C
> শক্তি বোঝাতে adjective: sharp, dramatic, significant, steady, gradual, slight, sudden => a steady growth in tourism => পর্যটনে স্থির বৃদ্ধি
> কোথায়: in, কতটুকু: of => a fall of 10% in prices => দামে ১০% পতন
> শুরু করার চার উপায়: There was, saw, experienced, showed => The country experienced a sudden rise in exports. => দেশটিতে রপ্তানিতে হঠাৎ বৃদ্ধি হয়েছিল।
## D
> because + sentence → because of / due to + noun => Due to the shortage of water, crops failed. => পানির অভাবে ফসল নষ্ট হয়েছিল।
> although + sentence → despite + noun => Despite the high cost, demand grew. => বেশি খরচ সত্ত্বেও চাহিদা বেড়েছিল।
> when + sentence → on / after / during + noun => After the closure of the mine, people left. => খনি বন্ধের পর মানুষ চলে গেল।
> আগের sentence এর verb কে পরেরটায় this + noun => Prices doubled. This increase hurt families. => দাম দ্বিগুণ হলো। এই বৃদ্ধি পরিবারের ক্ষতি করল।
## E
> make: a decision, a choice, progress, an effort, a contribution => Women made great progress. => নারীরা অনেক এগিয়েছিল।
> take: action, responsibility, part, measures => Many schools took part. => অনেক স্কুল অংশ নিয়েছিল।
> have: an effect, an impact, access, difficulty => Tourism has an impact on nature. => প্রকৃতির ওপর পর্যটনের প্রভাব আছে।
> give / provide: advice, support, an explanation, evidence => The study provides evidence. => গবেষণাটি প্রমাণ দেয়।
# para
## A
> তালিকার শেষে and, মাঝে comma => The report covers cost, time and quality. => প্রতিবেদনে খরচ, সময় ও মান আছে।
> to একবার লিখলে পরেরগুলোতে V1, অথবা সবগুলোতে to => to read, write and speak / to read, to write and to speak => দুটোই ঠিক
> adverb এর সাথে adverb => The team worked quickly and carefully. => দলটি দ্রুত ও সাবধানে কাজ করেছিল।
## B
> not only আর but also এর ঠিক পরের শব্দ একই রকম => It affects not only adults but also children. => এটি শুধু বড়দের নয়, শিশুদেরও প্রভাবিত করে।
> both এর সাথে and, or নয় => both men and women => নারী ও পুরুষ উভয়ই
> preposition দুই পাশেই বা দুই পাশের আগে একবার => in both cities and villages / both in cities and in villages => শহর ও গ্রাম দুই জায়গায়
## C
> not A but B, rather than => Students should think rather than memorise. => মুখস্থ না করে ছাত্রদের ভাবা উচিত।
> the more ..., the more ... দুই পাশে একই গঠন => The more we recycle, the less we waste. => যত রিসাইকেল করি তত কম নষ্ট করি।
> Task 1 এ সাল বা দেশের আগে একই preposition => higher in Japan than in Italy => ইতালির চেয়ে জাপানে বেশি
## D
> which/who/that অংশও মিলিয়ে => a city that is safe and that welcomes visitors => যে শহর নিরাপদ এবং দর্শনার্থীদের স্বাগত জানায়
> Process এ is/are একবার লিখলেই চলে => The milk is heated, cooled and bottled. => দুধ গরম, ঠান্ডা ও বোতলজাত করা হয়।
> কর্তা না বদলালে ধরনও বদলাবে না => The team planned and completed the study. => দলটি গবেষণার পরিকল্পনা ও সমাপ্তি করেছিল।
## E
> Thesis এ দুই কারণ একই গঠনে => because it saves money and because it protects nature => কারণ এটি টাকা বাঁচায় এবং প্রকৃতি রক্ষা করে
> first, second, finally এর পরের sentence একই ধরনে => First, it creates jobs. Second, it attracts tourists. => প্রথমত চাকরি তৈরি করে, দ্বিতীয়ত পর্যটক টানে।
> Speaking এও কাজে লাগে => I like cooking, reading and meeting friends. => আমি রান্না, পড়া ও বন্ধুদের সাথে দেখা পছন্দ করি।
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
  if (t.say) return sayTest(t, k, part, n);
  if (t.id === 'sent') return sentTest(k, part, n);
  if (t.units[k].vk !== undefined) return voiceMoreTest(t.units[k].vk, part, n);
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
