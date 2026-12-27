// One easy sentence for every IELTS vocab word, in the order of data.js.  sentence with [the word] | বাংলা
const VOCAB_EX_RAW = `
Our school has an [annual] sports day. | আমাদের স্কুলে বার্ষিক ক্রীড়া দিবস হয়।
There was [a rise] in the price of rice. | চালের দাম বেড়েছে (একটা বৃদ্ধি হয়েছে)।
There was [a decrease] in the number of students. | ছাত্রছাত্রীর সংখ্যা কমেছে (একটা হ্রাস হয়েছে)।
I have [already] finished my homework. | আমি ইতিমধ্যে হোমওয়ার্ক শেষ করেছি।
He bought [a pair of] shoes. | সে এক জোড়া জুতা কিনল।
This app will [allow] you to learn faster. | এই অ্যাপ তোমাকে দ্রুত শিখতে সক্ষম করবে।
Try to [avoid] junk food. | জাঙ্ক ফুড এড়িয়ে চলার চেষ্টা করো।
She knows [all] the answers. | সে সব উত্তর জানে।
We spent [a great deal of] money on the house. | আমরা বাড়িটার পেছনে প্রচুর টাকা খরচ করেছি।
Players are grouped [according to] their age. | খেলোয়াড়দের বয়স অনুযায়ী ভাগ করা হয়।
Many [areas] of the city have no park. | শহরের অনেক এলাকায় কোনো পার্ক নেই।
Too much sugar can [affect] your health. | বেশি চিনি তোমার স্বাস্থ্যে প্রভাব ফেলতে পারে।
We [anticipate] a problem with the new road. | আমরা নতুন রাস্তা নিয়ে একটা সমস্যা আগে থেকেই আঁচ করছি।
The flood victims need food and [aid]. | বন্যার্তদের খাবার ও সাহায্য দরকার।
The [audience] clapped after the show. | অনুষ্ঠানের পর দর্শকরা হাততালি দিল।
Snow in April is [abnormal] here. | এখানে এপ্রিলে তুষারপাত অস্বাভাবিক।
The [actor] played the role of a king. | অভিনেতা রাজার চরিত্রে অভিনয় করলেন।
The dog tried to [attack] the thief. | কুকুরটা চোরকে আক্রমণ করার চেষ্টা করল।
Do not judge people by their [appearance]. | চেহারা দেখে মানুষকে বিচার কোরো না।
He told us an [amusing] story and we laughed. | সে আমাদের একটা মজার গল্প বলল আর আমরা হাসলাম।
Technology has changed many [aspects of life]. | প্রযুক্তি জীবনের অনেক দিক বদলে দিয়েছে।
Man does not live by bread [alone]. | মানুষ কেবল রুটি খেয়ে বাঁচে না।
Exams cause a lot of [anxiety]. | পরীক্ষা অনেক উদ্বেগ তৈরি করে।
Good teachers help children and [assist their learning]. | ভালো শিক্ষকরা বাচ্চাদের পাশে থাকেন ও তাদের শেখায় সাহায্য করেন।
He has saved [a considerable amount] of money. | সে যথেষ্ট পরিমাণ টাকা জমিয়েছে।
There is [a strong connection] between sleep and health. | ঘুম আর স্বাস্থ্যের মধ্যে দৃঢ় সম্পর্ক আছে।
The baker has a young [assistant]. | রুটির কারিগরের একজন কমবয়সী সহকারী আছে।
Leaves turn yellow in [autumn]. | শরৎকালে পাতা হলুদ হয়ে যায়।
Nobody lives in that [abandoned] house. | ওই পরিত্যক্ত বাড়িতে কেউ থাকে না।
The boat was pushed back by [a prevailing wind]. | প্রবহমান বাতাসে নৌকাটা পেছনে সরে গেল।
The [average] temperature here is 25 degrees. | এখানকার গড় তাপমাত্রা ২৫ ডিগ্রি।
The farmer keeps cows and other [animals]. | কৃষক গরু ও অন্যান্য পশু পালেন।
I [accidentally] broke the glass. | আমি দুর্ঘটনাক্রমে গ্লাসটা ভেঙে ফেলেছি।
Two government [agencies] are working on the case. | দুটি সরকারি সংস্থা বিষয়টি নিয়ে কাজ করছে।
The shop sells [a variety of] fruits. | দোকানটায় বিভিন্ন ধরনের ফল বিক্রি হয়।
I cannot [accept] this kind of behaviour. | আমি এ ধরনের আচরণ মেনে নিতে পারি না।
Good students [actively notice] new words. | ভালো ছাত্ররা নতুন শব্দ মন দিয়ে খেয়াল করে।
She helps her parents out of [a sense of duty]. | সে কর্তব্যবোধ থেকে বাবা-মাকে সাহায্য করে।
The museum shows the bones of [ancient creatures]. | জাদুঘরে প্রাচীন প্রাণীদের হাড় দেখানো হয়।
Doctors from ten countries formed [a global team]. | দশ দেশের ডাক্তাররা একটা আন্তর্জাতিক দল গড়লেন।
Tigers are [at risk] because forests are shrinking. | বন কমে যাওয়ায় বাঘ ঝুঁকিতে আছে।
Loud music can cause [auditory problems]. | জোরে গান শুনলে শোনার সমস্যা হতে পারে।
Winning the prize was a great [achievement]. | পুরস্কারটা জেতা ছিল একটা বড় সাফল্য।
Long stress can lead to [a psychological illness]. | দীর্ঘদিনের চাপ থেকে মানসিক রোগ হতে পারে।
Friends can [affect] the way you think. | বন্ধুরা তোমার চিন্তাকে প্রভাবিত করতে পারে।
Violent games may cause [aggressive behavior]. | মারামারির গেম আক্রমণাত্মক আচরণ তৈরি করতে পারে।
They live in an [average-sized] house. | তারা একটা মাঝারি আকারের বাড়িতে থাকে।
We could not [agree on] a price. | আমরা দামের ব্যাপারে একমত হতে পারিনি।
We had to [alter] our travel plan. | আমাদের ভ্রমণ পরিকল্পনা বদলাতে হলো।
This bridge is more than [a century] old. | এই সেতু এক শতাব্দীর বেশি পুরোনো।
Smoking is [associated with] lung disease. | ধূমপান ফুসফুসের রোগের সাথে সম্পর্কিত।
A university degree is a proud [achievement]. | বিশ্ববিদ্যালয়ের ডিগ্রি একটা গর্বের অর্জন।
He did not [admit] his mistake. | সে তার ভুল স্বীকার করেনি।
She passed the test on her first [attempt]. | সে প্রথম চেষ্টাতেই পরীক্ষায় পাস করল।
Plastic bags badly [affect the environment]. | প্লাস্টিকের ব্যাগ পরিবেশের খুব ক্ষতি করে।
The bad news caused [a sharp decrease] in share prices. | খারাপ খবরে শেয়ারের দাম হঠাৎ অনেক কমে গেল।
The guard did not [allow] us to go in. | প্রহরী আমাদের ভেতরে যাওয়ার অনুমতি দিল না।
An [aggressive] salesman kept pushing us to buy. | একজন নাছোড়বান্দা বিক্রেতা আমাদের কিনতে চাপ দিতেই থাকল।
A dictionary can [aid] you in learning words. | অভিধান শব্দ শেখায় তোমাকে সাহায্য করতে পারে।
We arrived at the station [at the same time]. | আমরা একই সময়ে স্টেশনে পৌঁছালাম।
Only [a few] people came to the meeting. | সভায় মাত্র কয়েকজন লোক এসেছিল।
Set a small and [achievable] goal. | একটা ছোট ও অর্জনযোগ্য লক্ষ্য ঠিক করো।
Heart disease is often [associated with] poor food. | হৃদরোগ প্রায়ই খারাপ খাবারের সাথে সম্পর্কিত।
The twins dress in [a similar way to] each other. | যমজ দুজন একে অপরের মতো করেই পোশাক পরে।
The [ambitious] girl wants to be a pilot. | উচ্চাকাঙ্ক্ষী মেয়েটা পাইলট হতে চায়।
Do not [antagonize] the dog; it may bite. | কুকুরটাকে খেপিয়ো না, কামড়াতে পারে।
We went home [after] the film. | সিনেমার পরে আমরা বাড়ি গেলাম।
The little boy is [afraid] of the dark. | ছোট ছেলেটা অন্ধকারকে ভয় পায়।
I will [always] love my mother. | আমি সবসময় আমার মাকে ভালোবাসব।
It was [apparent] that he was lying. | সে যে মিথ্যা বলছিল তা স্পষ্ট ছিল।
Children must be [accompanied by] an adult. | বাচ্চাদের সাথে একজন বড় মানুষ থাকতে হবে।
She has the [ability] to learn languages fast. | তার দ্রুত ভাষা শেখার ক্ষমতা আছে।
This clock gives the [accurate] time. | এই ঘড়ি নির্ভুল সময় দেয়।
The food was so [awful] that nobody ate it. | খাবারটা এত জঘন্য ছিল যে কেউ খায়নি।
He is an [awkward] dancer and often falls. | সে আনাড়ি নাচিয়ে, প্রায়ই পড়ে যায়।
The boss will [approve] the plan tomorrow. | বস কাল পরিকল্পনাটা অনুমোদন করবেন।
The train will [arrive] at six. | ট্রেন ছয়টায় পৌঁছাবে।
A plane flew [above] our house. | একটা বিমান আমাদের বাড়ির উপর দিয়ে উড়ে গেল।
They do not [allow] smoking in the hospital. | তারা হাসপাতালে ধূমপানের অনুমতি দেয় না।
Work hard to [achieve] your goal. | লক্ষ্য অর্জন করতে কঠোর পরিশ্রম করো।
These are [artificial] flowers made of plastic. | এগুলো প্লাস্টিকের তৈরি কৃত্রিম ফুল।
The view from the hill was [amazing]. | পাহাড় থেকে দৃশ্যটা ছিল চমৎকার।
Father was [angry] because I came home late. | দেরিতে বাড়ি ফেরায় বাবা রেগে ছিলেন।
My grandfather is still [active] at eighty. | আমার দাদা আশি বছরেও কর্মচঞ্চল।
We have [adequate] food for ten people. | আমাদের দশজনের জন্য যথেষ্ট খাবার আছে।
If you do not know, [ask] the teacher. | না জানলে শিক্ষককে জিজ্ঞেস করো।
The judge decided to [adjourn] the meeting until Monday. | বিচারক সভা সোমবার পর্যন্ত মুলতবি করার সিদ্ধান্ত নিলেন।
Children are more [active] in the morning. | বাচ্চারা সকালে বেশি সক্রিয় থাকে।
Please [answer] my question. | দয়া করে আমার প্রশ্নের উত্তর দাও।
Can I [ask] you for a favour? | আমি কি তোমার কাছে একটা সাহায্য চাইতে পারি?
A ticket for an [adult] costs ten dollars. | একজন প্রাপ্তবয়স্কের টিকিটের দাম দশ ডলার।
He is an [average] student, not the best one. | সে সাধারণ মানের ছাত্র, সেরা নয়।
The Eiffel Tower is a big tourist [attraction]. | আইফেল টাওয়ার পর্যটকদের বড় আকর্ষণ।
Many doctors [advocate] daily exercise. | অনেক ডাক্তার প্রতিদিন ব্যায়ামের পক্ষে মত দেন।
The [arrogant] man never listens to others. | অহংকারী লোকটা কখনো অন্যের কথা শোনে না।
The dog ran [after] the cat. | কুকুরটা বিড়ালের পেছনে দৌড়াল।
The weather was [awful], so we stayed home. | আবহাওয়া খুব খারাপ ছিল, তাই আমরা বাড়িতে ছিলাম।
Many small [businesses] closed last year. | গত বছর অনেক ছোট ব্যবসা প্রতিষ্ঠান বন্ধ হয়ে গেছে।
The cat is sleeping [beneath] the table. | বিড়ালটা টেবিলের নিচে ঘুমাচ্ছে।
He gave a [brief] speech of two minutes. | সে দুই মিনিটের একটা সংক্ষিপ্ত বক্তৃতা দিল।
The river is very [broad] here. | নদীটা এখানে খুব চওড়া।
She wore a [beautiful] red dress. | সে একটা সুন্দর লাল পোশাক পরেছিল।
The class will [begin] at nine. | ক্লাস নয়টায় শুরু হবে।
The film is [based on] a true story. | সিনেমাটা একটা সত্য ঘটনার উপর ভিত্তি করে তৈরি।
The [brave] boy saved a child from the river. | সাহসী ছেলেটা নদী থেকে একটা বাচ্চাকে বাঁচাল।
I sent the letter [by] email. | আমি ইমেইলের মাধ্যমে চিঠিটা পাঠালাম।
I cannot talk now; I am [busy]. | এখন কথা বলতে পারছি না, আমি ব্যস্ত।
They will [build] a new school here. | তারা এখানে একটা নতুন স্কুল বানাবে।
An elephant is a [big] animal. | হাতি একটা বড় প্রাণী।
The [bright] student solved it in a minute. | মেধাবী ছাত্রটা এক মিনিটে এটা সমাধান করল।
I want to [buy] a new phone. | আমি একটা নতুন ফোন কিনতে চাই।
This is the [best] restaurant in town. | এটা শহরের সেরা রেস্টুরেন্ট।
[Blend] the milk and the banana together. | দুধ আর কলা একসাথে মেশাও।
The new team will [be put together] from five countries. | নতুন দলটা পাঁচ দেশের লোক নিয়ে গঠিত হবে।
Members will [be allowed] to use the pool. | সদস্যরা পুল ব্যবহারের অনুমতি পাবে।
We enjoyed the [beautiful] view of the lake. | আমরা হ্রদের মনোরম দৃশ্য উপভোগ করলাম।
The [beautiful] actress smiled at her fans. | সুন্দরী অভিনেত্রী ভক্তদের দেখে হাসলেন।
The [base] of the statue is made of stone. | মূর্তিটার ভিত্তি পাথরের তৈরি।
The [brave] soldier did not run away. | সাহসী সৈনিকটা পালিয়ে যায়নি।
Sales can [be predicted to] rise in winter. | শীতে বিক্রি বাড়বে বলে ধারণা করা যায়।
It would [be impossible] to live without water. | পানি ছাড়া বাঁচা অসম্ভব হবে।
The hospital is the tallest [building] here. | হাসপাতালটা এখানকার সবচেয়ে উঁচু ভবন।
Wash your hands [before] dinner. | রাতের খাবারের আগে হাত ধোও।
I stayed home [because] it was raining. | বৃষ্টি হচ্ছিল বলে আমি বাড়িতে ছিলাম।
Old people should [be given priority] on the bus. | বাসে বয়স্কদের অগ্রাধিকার দেওয়া উচিত।
I [believe] what you say. | তুমি যা বলো আমি তা বিশ্বাস করি।
You must work hard to [be successful]. | সফল হতে হলে কঠোর পরিশ্রম করতে হবে।
Nothing grows on this [barren] land. | এই অনুর্বর জমিতে কিছু জন্মায় না।
The temperature fell [below] zero. | তাপমাত্রা শূন্যের নিচে নেমে গেল।
Walking is [beneficial] for your heart. | হাঁটা তোমার হৃদপিণ্ডের জন্য উপকারী।
Phone calls can [become troublesome] when you study. | পড়ার সময় ফোন কল ঝামেলা হয়ে উঠতে পারে।
Read the question [before] you answer. | উত্তর দেওয়ার আগে প্রশ্নটা পড়ো।
The [brain] controls the whole body. | মস্তিষ্ক পুরো শরীর নিয়ন্ত্রণ করে।
One day you will [be able] to speak English well. | একদিন তুমি ভালো ইংরেজি বলতে সক্ষম হবে।
The government will [ban] plastic bags. | সরকার প্লাস্টিকের ব্যাগ নিষিদ্ধ করবে।
I had seen him [before] that day. | ওই দিনের আগে আমি তাকে দেখেছিলাম।
The [beginning] of the story is boring. | গল্পের শুরুটা একঘেয়ে।
The flag will [be raised] in the morning. | সকালে পতাকা তোলা হবে।
People should [become aware of] the danger. | মানুষের বিপদ সম্পর্কে সচেতন হওয়া উচিত।
The river marks the [boundaries] of two countries. | নদীটা দুই দেশের সীমানা চিহ্নিত করে।
His [body language] showed that he was nervous. | তার অঙ্গভঙ্গি দেখে বোঝা গেল সে ঘাবড়ে আছে।
What a [beautiful] garden you have! | কী সুন্দর একটা বাগান তোমার!
Roses [bloom] in this garden every winter. | প্রতি শীতে এই বাগানে গোলাপ ফোটে।
They found old [bones] under the ground. | তারা মাটির নিচে পুরোনো হাড় খুঁজে পেল।
The ship sailed [beyond the point where land is visible]. | জাহাজটা এত দূরে গেল যে আর ডাঙা দেখা যায় না।
[Birds in temperate climates] lay more eggs. | নাতিশীতোষ্ণ অঞ্চলের পাখিরা বেশি ডিম পাড়ে।
The hotel is [located] near the beach. | হোটেলটা সৈকতের কাছে অবস্থিত।
We must reduce our [consumption] of electricity. | আমাদের বিদ্যুতের ব্যবহার কমাতে হবে।
The company had to [cut] its costs. | কোম্পানিকে খরচ কমাতে হলো।
Many people move from villages to [cities]. | অনেক মানুষ গ্রাম থেকে শহরে চলে যায়।
Rice and wheat are important [crops]. | ধান ও গম গুরুত্বপূর্ণ ফসল।
A computer has many small [components]. | কম্পিউটারে অনেক ছোট ছোট অংশ থাকে।
The [conscientious] nurse checked everything twice. | যত্নশীল নার্স সবকিছু দুইবার দেখলেন।
Rain is [common] in July. | জুলাই মাসে বৃষ্টি সাধারণ ব্যাপার।
Water and cold air [create] ice. | পানি ও ঠান্ডা বাতাস বরফ তৈরি করে।
They plan to [change the direction of] the river. | তারা নদীর দিক পরিবর্তন করার পরিকল্পনা করছে।
A mother's love [cannot be replaced]. | মায়ের ভালোবাসার কোনো বিকল্প নেই।
The [complexity] of the problem surprised us. | সমস্যাটার জটিলতা আমাদের অবাক করল।
She is [currently] living in London. | সে বর্তমানে লন্ডনে থাকে।
The books are divided into three [categories]. | বইগুলো তিনটি শ্রেণিতে ভাগ করা।
We want to [create] a new website. | আমরা একটা নতুন ওয়েবসাইট তৈরি করতে চাই।
His story is [consistent with] the facts. | তার কথা ঘটনার সাথে মেলে।
The shop is [charging] too much for water. | দোকানটা পানির জন্য বেশি দাম নিচ্ছে।
Her [commitment to] the job is amazing. | কাজের প্রতি তার নিষ্ঠা দারুণ।
My [colleague] helped me at the office. | আমার সহকর্মী অফিসে আমাকে সাহায্য করল।
They stayed in a [charming] little village. | তারা একটা মনোমুগ্ধকর ছোট গ্রামে ছিল।
It is [chilly] this morning, so take a jacket. | আজ সকালে বেশ ঠান্ডা, তাই জ্যাকেট নাও।
Plants need the right [conditions] to grow. | গাছ বেড়ে উঠতে সঠিক অবস্থা দরকার।
This painting is only a [copy]. | এই ছবিটা শুধু একটা নকল।
The room is painted in bright [colours]. | ঘরটা উজ্জ্বল রঙে রাঙানো।
I am [certain] that he will come. | আমি নিশ্চিত যে সে আসবে।
The police tried to [capture] the thief. | পুলিশ চোরটাকে ধরার চেষ্টা করল।
She [consulted] a doctor about her headache. | সে মাথাব্যথা নিয়ে ডাক্তারের পরামর্শ নিল।
My brother likes to [collect] old coins. | আমার ভাই পুরোনো মুদ্রা জমাতে পছন্দ করে।
Cars [contribute to] air pollution. | গাড়ি বায়ু দূষণে ভূমিকা রাখে।
Babies need a lot of [care]. | শিশুদের অনেক যত্ন দরকার।
Be [careful] when you cross the road. | রাস্তা পার হওয়ার সময় সাবধান থেকো।
The water is too [cold] for swimming. | সাঁতারের জন্য পানি বেশি ঠান্ডা।
I could not [comprehend] his accent. | আমি তার উচ্চারণ বুঝতে পারিনি।
People often [confuse] these two words. | মানুষ প্রায়ই এই দুটো শব্দ গুলিয়ে ফেলে।
Our meeting at the airport was [coincidental]. | বিমানবন্দরে আমাদের দেখা হওয়াটা ছিল কাকতালীয়।
Roads and parks are run by [civil] offices. | রাস্তা ও পার্ক নাগরিক দপ্তরগুলো চালায়।
Please [close] the door. | দয়া করে দরজাটা বন্ধ করো।
Our house is [close] to the school. | আমাদের বাড়ি স্কুলের কাছে।
From these facts we can [conclude] that he is right. | এসব তথ্য থেকে আমরা সিদ্ধান্তে আসতে পারি যে সে ঠিক।
There was a [change] in public opinion. | জনমতে একটা পরিবর্তন এসেছিল।
The sea is [calm] today. | সাগর আজ শান্ত।
You must [complete] the form today. | তোমাকে আজই ফর্মটা সম্পূর্ণ করতে হবে।
The human body is very [complex]. | মানুষের শরীর খুব জটিল।
We finished early thanks to your [cooperation]. | তোমাদের সহযোগিতায় আমরা আগেই শেষ করেছি।
The [construction] of the bridge took two years. | সেতুর নির্মাণে দুই বছর লেগেছে।
[City life] is busy and noisy. | শহরের জীবন ব্যস্ত ও কোলাহলপূর্ণ।
The rules of this game are [complex]. | এই খেলার নিয়মগুলো জটিল।
We need a [competent] driver for this job. | এই কাজের জন্য আমাদের একজন দক্ষ চালক দরকার।
Researchers [collect information] from many schools. | গবেষকরা অনেক স্কুল থেকে তথ্য সংগ্রহ করেন।
The storm had a [catastrophic] effect on the village. | ঝড়টা গ্রামের উপর ভয়াবহ প্রভাব ফেলেছিল।
This machine can [compress] waste into small blocks. | এই মেশিন বর্জ্যকে চেপে ছোট ব্লক বানাতে পারে।
The police have no [concrete] proof. | পুলিশের কাছে কোনো নিরেট প্রমাণ নেই।
Most experts [concur] with this idea. | বেশিরভাগ বিশেষজ্ঞ এই ধারণার সাথে একমত।
The two reports [conflict] with each other. | দুটি প্রতিবেদন একে অপরের বিপরীত।
It rained for five [consecutive] days. | টানা পাঁচ দিন বৃষ্টি হয়েছে।
He is [conservative] with money and takes no risks. | সে টাকার ব্যাপারে সংযমী, কোনো ঝুঁকি নেয় না।
A [conscientious] worker never cheats. | বিবেকবান কর্মী কখনো ঠকায় না।
The [careless] driver hit a tree. | অসাবধানী চালক একটা গাছে ধাক্কা দিল।
The [conflict] between the two countries lasted ten years. | দুই দেশের সংঘাত দশ বছর চলেছিল।
The noise will [cease] at midnight. | মাঝরাতে শব্দটা থেমে যাবে।
It was [courageous] of her to tell the truth. | সত্য বলাটা তার জন্য সাহসের কাজ ছিল।
Read the contract [carefully] before you sign. | সই করার আগে চুক্তিটা মনোযোগ দিয়ে পড়ো।
Artists [channel their feelings] into their work. | শিল্পীরা তাদের অনুভূতি কাজে লাগান।
My grandfather is buried in this [cemetery]. | আমার দাদাকে এই কবরস্থানে দাফন করা হয়েছে।
[Current teaching methods] use a lot of technology. | বর্তমান শিক্ষাদান পদ্ধতিতে অনেক প্রযুক্তি ব্যবহার হয়।
Kindness is one of her best [characteristics]. | দয়া তার সেরা বৈশিষ্ট্যগুলোর একটা।
The [citizens] voted for a new mayor. | নাগরিকরা নতুন মেয়রের জন্য ভোট দিল।
Puzzles improve a child's [cognitive] skills. | ধাঁধা শিশুর জ্ঞানীয় দক্ষতা বাড়ায়।
You should [cut down on] sugar. | তোমার চিনি খাওয়া কমানো উচিত।
Dhaka is a crowded [city]. | ঢাকা একটা জনবহুল শহর।
[Conserving energy] helps the planet. | শক্তি সাশ্রয় করা পৃথিবীর উপকার করে।
All drivers must [comply with] the traffic rules. | সব চালককে ট্রাফিক নিয়ম মেনে চলতে হবে।
She is [cheerful] even on bad days. | খারাপ দিনেও সে হাসিখুশি থাকে।
The [cheap] toy broke in one day. | সস্তা খেলনাটা এক দিনেই ভেঙে গেল।
The [courageous] firefighter entered the burning house. | সাহসী দমকলকর্মী জ্বলন্ত বাড়িতে ঢুকলেন।
The [cowardly] man ran away and left his friend. | ভীরু লোকটা বন্ধুকে ফেলে পালিয়ে গেল।
Everyone [contributed to] the success of the project. | প্রকল্পের সাফল্যে সবাই অবদান রেখেছে।
Factory waste can [contaminate] the river. | কারখানার বর্জ্য নদীকে দূষিত করতে পারে।
He is [contented] with his simple life. | সে তার সাদামাটা জীবন নিয়ে সন্তুষ্ট।
The test was [comparatively] easy. | পরীক্ষাটা তুলনামূলকভাবে সহজ ছিল।
Winter will [come] soon. | শীঘ্রই শীত আসবে।
Keep the medicine in a [cool] place. | ওষুধটা ঠান্ডা জায়গায় রাখো।
All students must [conform] to the school rules. | সব ছাত্রকে স্কুলের নিয়ম মানতে হবে।
She tried to [conceal] her tears. | সে তার চোখের পানি লুকানোর চেষ্টা করল।
We sat in a [cozy] room by the fire. | আমরা আগুনের পাশে একটা আরামদায়ক ঘরে বসলাম।
The roads are [congested] in the morning. | সকালে রাস্তাগুলোতে প্রচণ্ড ভিড় থাকে।
[Continue] working until you finish. | শেষ না হওয়া পর্যন্ত কাজ চালিয়ে যাও।
Can you [clarify] this point for me? | এই বিষয়টা আমাকে একটু পরিষ্কার করে বলবে?
This bridge will [connect] the two towns. | এই সেতু দুই শহরকে যুক্ত করবে।
I was [conscious] of someone behind me. | আমার পেছনে যে কেউ আছে, সে ব্যাপারে আমি সচেতন ছিলাম।
The staff were [courteous] to every guest. | কর্মীরা প্রত্যেক অতিথির সাথে ভদ্র ছিল।
It was [considerate] of you to call me. | আমাকে ফোন করে তুমি বিবেচকের কাজ করেছ।
The baby cried [constantly] all night. | বাচ্চাটা সারা রাত ক্রমাগত কাঁদল।
Online shopping is very [convenient]. | অনলাইনে কেনাকাটা খুব সুবিধাজনক।
They had a [conventional] wedding. | তাদের বিয়ে হয়েছিল প্রচলিত রীতিতে।
Tick the [correct] answer. | সঠিক উত্তরে টিক দাও।
I heard someone [cry] for help. | আমি কাউকে সাহায্যের জন্য চিৎকার করতে শুনলাম।
[Cut] the wood into small pieces. | কাঠটা ছোট ছোট টুকরো করে কাটো।
You are [crazy] to swim in this storm. | এই ঝড়ে সাঁতার কাটা তোমার পাগলামি।
It is [cruel] to beat animals. | পশুকে মারা নিষ্ঠুর কাজ।
A [careless] mistake cost him the job. | একটা অসতর্ক ভুলে তার চাকরি গেল।
Teenagers love [chatting on the internet]. | কিশোররা ইন্টারনেটে গল্প করতে ভালোবাসে।
The police caught two [criminals] last night. | পুলিশ গত রাতে দুই অপরাধীকে ধরেছে।
The [distance] from my home to school is two miles. | আমার বাড়ি থেকে স্কুলের দূরত্ব দুই মাইল।
The main [disadvantage] of this car is its price. | এই গাড়ির প্রধান অসুবিধা এর দাম।
He went [directly] to his room. | সে সরাসরি তার ঘরে গেল।
Bad leaders caused the [decline] of the empire. | খারাপ নেতারা সাম্রাজ্যের পতন ঘটিয়েছিল।
The speech was [dull] and full of old ideas. | বক্তৃতাটা ছিল নীরস আর পুরোনো কথায় ভরা।
Her [dominant] brother makes every decision. | তার কর্তৃত্বপরায়ণ ভাই সব সিদ্ধান্ত নেয়।
The [death rate] fell after the new medicine. | নতুন ওষুধের পর মৃত্যুহার কমে গেল।
Cooking and cleaning are [domestic] jobs. | রান্না ও পরিষ্কার করা ঘরের কাজ।
Can you [define] this word? | তুমি কি এই শব্দটার সংজ্ঞা দিতে পারো?
We got lost in the [dense] forest. | আমরা ঘন বনে হারিয়ে গেলাম।
The school runs under the [direction] of the board. | স্কুলটা বোর্ডের নির্দেশনায় চলে।
A good leader stays calm in [difficult situations]. | ভালো নেতা কঠিন পরিস্থিতিতে শান্ত থাকেন।
Soldiers must not [disobey] orders. | সৈনিকদের আদেশ অমান্য করা চলবে না।
Scientists [discovered] a new planet. | বিজ্ঞানীরা একটা নতুন গ্রহ আবিষ্কার করলেন।
Too much sun can [damage] your skin. | বেশি রোদ তোমার ত্বকের ক্ষতি করতে পারে।
The class was [divided] into two groups. | ক্লাসকে দুই দলে ভাগ করা হলো।
I tried to [dissuade] him from smoking. | আমি তাকে ধূমপান থেকে বিরত করার চেষ্টা করলাম।
There were many [disputes] about the land. | জমি নিয়ে অনেক বিবাদ হয়েছিল।
New students face many [difficulties]. | নতুন ছাত্ররা অনেক অসুবিধার মুখে পড়ে।
The bus will [depart] at noon. | বাস দুপুরে ছেড়ে যাবে।
The plane crash was a terrible [disaster]. | বিমান দুর্ঘটনাটা ছিল ভয়াবহ বিপর্যয়।
Many villages [do not have] clean water. | অনেক গ্রামে পরিষ্কার পানি নেই।
Women often do most of the [domestic] work. | মেয়েরা প্রায়ই সংসারের বেশিরভাগ কাজ করে।
Dark glasses caused [difficulty in recognizing] the man. | কালো চশমার কারণে লোকটাকে চিনতে অসুবিধা হলো।
You should [drop] that silly idea. | তোমার ওই বোকামি চিন্তাটা বাদ দেওয়া উচিত।
We talked about two [different] subjects. | আমরা দুটো আলাদা বিষয় নিয়ে কথা বললাম।
New medical [discoveries] save many lives. | চিকিৎসার নতুন আবিষ্কার অনেক জীবন বাঁচায়।
The bird has a [distinctive] red tail. | পাখিটার একটা স্বতন্ত্র লাল লেজ আছে।
We had a [dreadful] journey in the storm. | ঝড়ের মধ্যে আমাদের যাত্রাটা ছিল ভয়ানক।
This knife is [dull] and cannot cut meat. | এই ছুরিটা ভোঁতা, মাংস কাটে না।
Guests must [depart] before eleven. | অতিথিদের এগারোটার আগে চলে যেতে হবে।
[Deposit] your bag at the desk. | তোমার ব্যাগ ডেস্কে জমা রাখো।
The team [devised] a new plan. | দলটা একটা নতুন পরিকল্পনা তৈরি করল।
Dogs are good at [detecting] drugs. | কুকুর মাদক শনাক্ত করতে পারদর্শী।
That was a [dumb] question. | ওটা একটা বোকা প্রশ্ন ছিল।
Keep all [documentation] of the accident. | দুর্ঘটনার সব লিখিত নথি রেখে দাও।
[Domestic] use of water rises in summer. | গরমকালে ঘরে পানির ব্যবহার বাড়ে।
She has long [dark] hair. | তার লম্বা কালো চুল।
I [doubt] his promises. | আমি তার প্রতিশ্রুতিতে সন্দেহ করি।
The farmer gets up at [dawn]. | কৃষক ভোরে ওঠেন।
[Dense] smoke filled the kitchen. | ঘন ধোঁয়ায় রান্নাঘর ভরে গেল।
The delay was [due primarily to] bad weather. | দেরিটা হয়েছিল মূলত খারাপ আবহাওয়ার কারণে।
Farmers [depend on] rain for their crops. | কৃষকরা ফসলের জন্য বৃষ্টির উপর নির্ভর করেন।
The company refused to [disclose] the price. | কোম্পানি দামটা প্রকাশ করতে রাজি হয়নি।
Sales [declined by 50%] last year. | গত বছর বিক্রি ৫০% কমে গেছে।
The fire will [destroy] the whole forest. | আগুন পুরো বন ধ্বংস করে দেবে।
Driving fast in fog is [dangerous]. | কুয়াশায় জোরে গাড়ি চালানো বিপজ্জনক।
Turn on the light; the room is [dark]. | আলো জ্বালাও, ঘরটা অন্ধকার।
My opinion is [different] from yours. | আমার মত তোমার থেকে আলাদা।
There is [documented evidence] of the disease from 1900. | ১৯০০ সাল থেকে রোগটার নথিভুক্ত প্রমাণ আছে।
The number of tigers is [decreasing]. | বাঘের সংখ্যা কমছে।
There is some [doubt] about his story. | তার গল্প নিয়ে কিছু সন্দেহ আছে।
I am [doubtful] about the answer. | আমি উত্তরটা নিয়ে সন্দিহান।
Sugar can make your teeth [decay]. | চিনি তোমার দাঁত পচিয়ে দিতে পারে।
Be careful with this [delicate] glass. | এই ভঙ্গুর গ্লাসটার ব্যাপারে সাবধান।
I [disagree] with you on this point. | এই বিষয়ে আমি তোমার সাথে একমত নই।
They [dispute] the result of the election. | তারা নির্বাচনের ফল নিয়ে বিতর্ক করছে।
They will [demolish] the old building. | তারা পুরোনো ভবনটা ভেঙে ফেলবে।
We spent a [delightful] evening together. | আমরা একসাথে একটা আনন্দময় সন্ধ্যা কাটালাম।
The [dissatisfied] customer asked for his money back. | অসন্তুষ্ট ক্রেতা টাকা ফেরত চাইল।
The company will [discontinue] this phone. | কোম্পানি এই ফোনটা বন্ধ করে দেবে।
The film was so [dull] that I fell asleep. | সিনেমাটা এত একঘেয়ে ছিল যে আমি ঘুমিয়ে পড়লাম।
She has worked in many [different] jobs. | সে নানা ধরনের চাকরি করেছে।
Smoking will [damage] your lungs. | ধূমপান তোমার ফুসফুসের ক্ষতি করবে।
Snakes can be [dangerous] animals. | সাপ বিপজ্জনক প্রাণী হতে পারে।
[Deduct] ten from fifty and you get forty. | পঞ্চাশ থেকে দশ বাদ দিলে চল্লিশ হয়।
The army will [defend] the country. | সেনাবাহিনী দেশকে রক্ষা করবে।
I [detest] people who lie. | যারা মিথ্যা বলে আমি তাদের ঘৃণা করি।
[Divide] the cake into six pieces. | কেকটা ছয় টুকরোয় ভাগ করো।
The [docile] horse is safe for children. | শান্ত ঘোড়াটা বাচ্চাদের জন্য নিরাপদ।
Chinese is a [difficult] language to learn. | চীনা ভাষা শেখা কঠিন।
London has a very [diverse] population. | লন্ডনের জনগোষ্ঠী খুব বৈচিত্র্যময়।
Wash your [dirty] hands. | তোমার নোংরা হাত ধোও।
The bomb can [destroy] a whole street. | বোমাটা পুরো একটা রাস্তা ধ্বংস করতে পারে।
Do not trust that [dishonest] man. | ওই অসৎ লোকটাকে বিশ্বাস কোরো না।
People wrongly called the poor boy [dull]. | লোকে ভুল করে গরিব ছেলেটাকে অশিক্ষিত বোকা বলত।
The flood can [destroy] all the crops. | বন্যা সব ফসল নষ্ট করে দিতে পারে।
There is a [disagreement] between the two reports. | দুটি প্রতিবেদনের মধ্যে অমিল আছে।
A smartphone has many [different functions]. | স্মার্টফোনে বিভিন্ন ধরনের কাজের সুবিধা আছে।
We [estimate] that the work will take a week. | আমরা অনুমান করছি কাজটায় এক সপ্তাহ লাগবে।
The country is divided into five [ecozones]. | দেশটা পাঁচটা পরিবেশ অঞ্চলে বিভক্ত।
Teachers should [encourage] shy students. | শিক্ষকদের লাজুক ছাত্রদের উৎসাহ দেওয়া উচিত।
He never shows his [emotions]. | সে কখনো তার আবেগ দেখায় না।
[Experts] are studying the new disease. | বিশেষজ্ঞরা নতুন রোগটা নিয়ে গবেষণা করছেন।
They live in an [enormous] house with thirty rooms. | তারা ত্রিশ ঘরের একটা বিশাল বাড়িতে থাকে।
Carrots are good for your [eyesight]. | গাজর দৃষ্টিশক্তির জন্য ভালো।
The medicine had no [effect] on him. | ওষুধটা তার উপর কোনো প্রভাব ফেলেনি।
Tourism has great [economic significance] for the island. | দ্বীপটার জন্য পর্যটনের বড় অর্থনৈতিক গুরুত্ব আছে।
The police found [evidence] in the car. | পুলিশ গাড়িতে প্রমাণ পেল।
Scientists did many [experiments] on mice. | বিজ্ঞানীরা ইঁদুরের উপর অনেক পরীক্ষা করেছেন।
There is no [evidence] of life on the moon. | চাঁদে প্রাণের কোনো প্রমাণ নেই।
Pollution is a serious [environmental] problem. | দূষণ একটা গুরুতর পরিবেশগত সমস্যা।
Her marks were [extremely high]. | তার নম্বর ছিল অত্যন্ত উচ্চ।
[Each person] got one ticket. | প্রত্যেক ব্যক্তি একটা করে টিকিট পেল।
The [external] walls are painted white. | বাইরের দেয়ালগুলো সাদা রঙ করা।
He took an [extended] holiday of two months. | সে দুই মাসের বর্ধিত ছুটি নিল।
Use your time [efficiently]. | তোমার সময় দক্ষতার সাথে ব্যবহার করো।
We want to [extend] our stay by a week. | আমরা আমাদের থাকা এক সপ্তাহ বাড়াতে চাই।
Parents should [encourage] children to read. | বাবা-মায়ের বাচ্চাদের পড়তে উৎসাহ দেওয়া উচিত।
The [enemy] attacked the town at night. | শত্রু রাতে শহর আক্রমণ করল।
This is an [effective] way to learn words. | এটা শব্দ শেখার একটা কার্যকর উপায়।
Lack of sleep has bad [effects] on health. | ঘুমের অভাব স্বাস্থ্যের উপর খারাপ প্রভাব ফেলে।
I [entirely] agree with you. | আমি তোমার সাথে সম্পূর্ণভাবে একমত।
It is [evident] that she is happy. | সে যে খুশি তা স্পষ্ট।
The government raised its [expenditure on] schools. | সরকার স্কুলের পেছনে ব্যয় বাড়িয়েছে।
We visit our village [each year]. | আমরা প্রতি বছর আমাদের গ্রামে যাই।
The college was [established] in 1920. | কলেজটা ১৯২০ সালে প্রতিষ্ঠিত হয়েছিল।
Some old languages cannot [express large numbers]. | কিছু প্রাচীন ভাষা বড় সংখ্যা প্রকাশ করতে পারে না।
Good managers [establish targets] for the team. | ভালো ম্যানেজাররা দলের জন্য লক্ষ্য নির্ধারণ করেন।
I [enjoy] playing football. | আমি ফুটবল খেলা উপভোগ করি।
We plan to [enlarge] our kitchen. | আমরা আমাদের রান্নাঘর বড় করার পরিকল্পনা করছি।
His monthly [earnings] are not enough. | তার মাসিক আয় যথেষ্ট নয়।
The sun is an [enormous] ball of fire. | সূর্য একটা বিশাল আগুনের গোলা।
Problems appeared in the [early part of the process]. | প্রক্রিয়ার প্রথম দিকেই সমস্যা দেখা দিল।
The [expected] cost is about ten thousand taka. | প্রত্যাশিত খরচ প্রায় দশ হাজার টাকা।
Gold is more [expensive] than silver. | সোনা রুপার চেয়ে দামি।
Some companies [exaggerate their claims] in advertisements. | কিছু কোম্পানি বিজ্ঞাপনে তাদের দাবি বাড়িয়ে বলে।
The doctor will [examine] the blood. | ডাক্তার রক্তটা পরীক্ষা করবেন।
The children are [excited] about the trip. | বাচ্চারা ভ্রমণটা নিয়ে উত্তেজিত।
It is too [early] to go to bed. | এখনই ঘুমাতে যাওয়া বেশি তাড়াতাড়ি হয়ে যায়।
The first question was [easy]. | প্রথম প্রশ্নটা সহজ ছিল।
The [evil] king killed many people. | দুষ্ট রাজা অনেক মানুষকে হত্যা করেছিল।
The news will [excite] the whole nation. | খবরটা গোটা জাতিকে উত্তেজিত করবে।
The [exterior] of the house needs painting. | বাড়ির বাইরের দিকটা রঙ করা দরকার।
She makes dancing look [effortless]. | সে এমন নাচে যেন এটা অনায়াস।
The [energetic] boy runs all day. | প্রাণবন্ত ছেলেটা সারাদিন দৌড়ায়।
The meeting will [end] at five. | সভা পাঁচটায় শেষ হবে।
Can you [explain] this lesson again? | তুমি কি এই পাঠটা আবার ব্যাখ্যা করতে পারো?
Farmers use [fertilisers] to grow more rice. | কৃষকরা বেশি ধান ফলাতে সার ব্যবহার করেন।
Let us make a [fresh] start. | চলো নতুন করে শুরু করি।
Many children [fear] ghosts. | অনেক বাচ্চা ভূতকে ভয় পায়।
The information was [false]. | তথ্যটা মিথ্যা ছিল।
A cheetah is a very [fast] animal. | চিতা খুব দ্রুতগামী প্রাণী।
Climate change will hurt [food production]. | জলবায়ু পরিবর্তন খাদ্য উৎপাদনের ক্ষতি করবে।
I [feel] pain in my leg. | আমি পায়ে ব্যথা অনুভব করছি।
Can you [fix] my bicycle? | তুমি কি আমার সাইকেলটা ঠিক করতে পারো?
Water is a [fluid]. | পানি একটা তরল।
The price is [fixed] by the government. | দামটা সরকার নির্ধারণ করে দিয়েছে।
He [failed to overcome] his fear of flying. | সে বিমানে ওঠার ভয় কাটিয়ে উঠতে পারেনি।
[Farming] is the main work in our village. | কৃষিকাজ আমাদের গ্রামের প্রধান কাজ।
Rice grows well on [fertile] land. | উর্বর জমিতে ধান ভালো হয়।
They decided to [free] the prisoners. | তারা বন্দিদের মুক্ত করার সিদ্ধান্ত নিল।
January is the [first] month of the year. | জানুয়ারি বছরের প্রথম মাস।
In the [first stage], we collect data. | প্রথম ধাপে আমরা তথ্য সংগ্রহ করি।
The machine has some serious [faults]. | মেশিনটায় কিছু গুরুতর ত্রুটি আছে।
This phone has many useful [features]. | এই ফোনে অনেক দরকারি বৈশিষ্ট্য আছে।
I did not want to hurt her [feelings]. | আমি তার অনুভূতিতে আঘাত দিতে চাইনি।
The [format] of the exam has changed. | পরীক্ষার ধরন বদলে গেছে।
The [former] president wrote a book. | সাবেক প্রেসিডেন্ট একটা বই লিখেছেন।
Only a small [fraction] of the money was used. | টাকার মাত্র একটা ছোট অংশ ব্যবহার হয়েছে।
The [fat] cat cannot jump. | মোটা বিড়ালটা লাফাতে পারে না।
The accident was [fatal]; two people died. | দুর্ঘটনাটা প্রাণঘাতী ছিল, দুজন মারা গেছে।
The teacher gave me useful [feedback] on my essay. | শিক্ষক আমার রচনার উপর দরকারি মতামত দিলেন।
Do not waste time on [frivolous] things. | তুচ্ছ জিনিসে সময় নষ্ট কোরো না।
The bus was [full], so we had to wait. | বাসটা ভরা ছিল, তাই আমাদের অপেক্ষা করতে হলো।
My parents [forbid] me to smoke. | বাবা-মা আমাকে ধূমপান করতে নিষেধ করেন।
Please [forgive] me for being late. | দেরির জন্য দয়া করে আমাকে ক্ষমা করো।
Today we will [focus on] grammar. | আজ আমরা ব্যাকরণের উপর জোর দেব।
[Finish] your work and then play. | কাজ শেষ করো, তারপর খেলো।
Your plan is good and [feasible]. | তোমার পরিকল্পনা ভালো ও বাস্তবসম্মত।
We had a [fabulous] time at the party. | পার্টিতে আমাদের সময় চমৎকার কেটেছে।
A [ferocious] tiger came out of the forest. | একটা হিংস্র বাঘ বন থেকে বেরিয়ে এল।
The [fertile] soil gives two crops a year. | উর্বর মাটি বছরে দুবার ফসল দেয়।
Shakespeare is a [famous] writer. | শেক্সপিয়ার একজন বিখ্যাত লেখক।
She has a [fear] of snakes. | তার সাপের ভয় আছে।
You must [face] your problems. | তোমাকে তোমার সমস্যার মুখোমুখি হতে হবে।
The judge was [fair] to both sides. | বিচারক দুই পক্ষের প্রতি ন্যায্য ছিলেন।
Take a [fresh] sheet of paper. | একটা নতুন কাগজ নাও।
The [frigid] wind froze our hands. | হিমশীতল বাতাসে আমাদের হাত জমে গেল।
He was [furious] when his car was stolen. | গাড়ি চুরি হওয়ায় সে প্রচণ্ড রেগে গিয়েছিল।
Children are the [future] of our country. | শিশুরাই আমাদের দেশের ভবিষ্যৎ।
The chairs are [fixed] to the floor. | চেয়ারগুলো মেঝেতে স্থির করে লাগানো।
The [failing] business lost all its money. | ব্যর্থ ব্যবসাটা সব টাকা হারাল।
All the seats were [filled]. | সব আসন ভরা ছিল।
He held the ladder with [firm] hands. | সে দৃঢ় হাতে মইটা ধরল।
He used a [false] passport. | সে একটা নকল পাসপোর্ট ব্যবহার করেছিল।
Our main [goal] is to end hunger. | আমাদের প্রধান লক্ষ্য ক্ষুধা দূর করা।
The population will [grow] next year. | আগামী বছর জনসংখ্যা বাড়বে।
Hard training helps players reach their [goals]. | কঠোর প্রশিক্ষণ খেলোয়াড়দের লক্ষ্যে পৌঁছাতে সাহায্য করে।
She got good [grades] in all subjects. | সে সব বিষয়ে ভালো গ্রেড পেয়েছে।
The [generous] man gave food to the poor. | উদার লোকটা গরিবদের খাবার দিল।
This bag is made of [genuine] leather. | এই ব্যাগ আসল চামড়ার তৈরি।
He is a [good] boy and helps everyone. | সে ভালো ছেলে, সবাইকে সাহায্য করে।
Einstein was a [great] scientist. | আইনস্টাইন একজন মহান বিজ্ঞানী ছিলেন।
Students can [give their opinions] in class. | ছাত্ররা ক্লাসে তাদের মতামত দিতে পারে।
Think about the [good things] in your life. | তোমার জীবনের ভালো দিকগুলোর কথা ভাবো।
Please [give] some money to the poor. | দয়া করে গরিবদের কিছু টাকা দাও।
The planets [go around] the sun. | গ্রহগুলো সূর্যের চারদিকে ঘোরে।
You will [gain] experience from this job. | এই চাকরি থেকে তুমি অভিজ্ঞতা লাভ করবে।
We [gather] wood for the fire. | আমরা আগুনের জন্য কাঠ জড়ো করি।
I am [glad] to see you again. | তোমাকে আবার দেখে আমি খুশি।
The team won a [glorious] victory. | দলটা এক গৌরবময় জয় পেল।
Be [gentle] with the baby. | বাচ্চাটার সাথে কোমল আচরণ করো।
I want to show my [gratitude] to my teachers. | আমি আমার শিক্ষকদের প্রতি কৃতজ্ঞতা জানাতে চাই।
By [good luck], nobody was hurt. | সৌভাগ্যক্রমে কেউ আহত হয়নি।
We [go] to school by bus. | আমরা বাসে করে স্কুলে যাই।
The book gives [good] advice for the exam. | বইটা পরীক্ষার জন্য চমৎকার পরামর্শ দেয়।
Computers [have a major impact on] our lives. | কম্পিউটার আমাদের জীবনে বড় প্রভাব ফেলে।
Bad light made them [halt] the game. | আলো কম থাকায় তারা খেলা থামাতে বাধ্য হলো।
Money cannot buy [happiness]. | টাকা দিয়ে সুখ কেনা যায় না।
How did the accident [happen]? | দুর্ঘটনাটা কীভাবে ঘটল?
Many people with this disease [have not been diagnosed]. | এই রোগে আক্রান্ত অনেকের রোগ এখনো শনাক্ত হয়নি।
Success comes from [hard work]. | কঠোর পরিশ্রম থেকেই সাফল্য আসে।
The picture shows [how paper is recycled]. | ছবিটা দেখায় কীভাবে কাগজ পুনর্ব্যবহার করা হয়।
He is rich but very [humble]. | সে ধনী কিন্তু খুব বিনয়ী।
The punishment was too [harsh]. | শাস্তিটা অতিরিক্ত কঠোর ছিল।
The diagram shows [how to produce] glass. | চিত্রটা দেখায় কীভাবে কাচ উৎপাদন করতে হয়।
On this chart, [higher corresponds to threefold] means three times as much. | এই চার্টে এই কথাটার মানে তিনগুণ বেশি।
Workers complained about the [high noise level]. | কর্মীরা উচ্চ শব্দমাত্রা নিয়ে অভিযোগ করল।
Exercise can [help] your memory. | ব্যায়াম তোমার স্মৃতিশক্তির উপকার করতে পারে।
The [heat] of the oven must be 200 degrees. | চুলার তাপ ২০০ ডিগ্রি হতে হবে।
The children like to [hide] behind the door. | বাচ্চারা দরজার পেছনে লুকাতে পছন্দ করে।
The old couple is [happy] with a simple life. | বৃদ্ধ দম্পতি সাদামাটা জীবন নিয়ে সুখী।
Never [humiliate] a student in front of others. | অন্যদের সামনে কখনো কোনো ছাত্রকে অপমান কোরো না।
This small knife is very [handy]. | এই ছোট ছুরিটা খুব কাজের।
The ground is as [hard] as rock. | মাটি পাথরের মতো শক্ত।
An [honest] man always tells the truth. | সৎ মানুষ সবসময় সত্য বলে।
The [hospitable] family gave us dinner. | অতিথিপরায়ণ পরিবারটা আমাদের রাতের খাবার দিল।
The crowd became [hostile] and threw stones. | জনতা শত্রুভাবাপন্ন হয়ে পাথর ছুড়ল।
A [huge] wave hit the ship. | একটা বিশাল ঢেউ জাহাজে আঘাত করল।
The wall is three metres [high]. | দেয়ালটা তিন মিটার উঁচু।
The desert has a [harsh] climate. | মরুভূমির জলবায়ু রুক্ষ।
She was [happy] to get the gift. | উপহার পেয়ে সে খুশি হয়েছিল।
[Infectious diseases] spread quickly in crowded places. | সংক্রামক রোগ ভিড়ের জায়গায় দ্রুত ছড়ায়।
Such colours are common [in the natural world]. | প্রকৃতিতে এমন রঙ সাধারণ।
Try to [ignore] the desire to eat sweets. | মিষ্টি খাওয়ার ইচ্ছাকে উপেক্ষা করার চেষ্টা করো।
Artists often use [intuitive thinking]. | শিল্পীরা প্রায়ই সহজাত চিন্তা ব্যবহার করেন।
Dirty water causes many [illnesses]. | নোংরা পানি অনেক অসুখ ঘটায়।
You can find more [information] on the website. | ওয়েবসাইটে আরও তথ্য পাবে।
The teacher [instructed] us to sit down. | শিক্ষক আমাদের বসতে নির্দেশ দিলেন।
Plants die if water is [insufficient]. | পানি অপর্যাপ্ত হলে গাছ মরে যায়।
His argument is completely [illogical]. | তার যুক্তি একেবারে অযৌক্তিক।
Stealing is [immoral]. | চুরি করা অনৈতিক।
Water is [important] for life. | জীবনের জন্য পানি গুরুত্বপূর্ণ।
The [incompetent] worker broke the machine. | অদক্ষ কর্মীটা মেশিন ভেঙে ফেলল।
We could not work in the [intense] heat. | প্রচণ্ড গরমে আমরা কাজ করতে পারিনি।
New tools will [improve] our work. | নতুন যন্ত্রপাতি আমাদের কাজের উন্নতি করবে।
An [increase in population] needs more houses. | জনসংখ্যা বাড়লে বেশি বাড়ি দরকার হয়।
Many factories were built in the [industrial revolution]. | শিল্প বিপ্লবের সময় অনেক কারখানা তৈরি হয়েছিল।
Call the doctor [immediately]. | এখনই ডাক্তার ডাকো।
Parrots can [imitate] human voices. | টিয়া মানুষের কণ্ঠ নকল করতে পারে।
The old man has [impaired] hearing. | বৃদ্ধের শ্রবণশক্তি ক্ষতিগ্রস্ত।
The court found that he was [innocent]. | আদালত দেখল সে নির্দোষ।
His salary is [insufficient] for a big family. | বড় পরিবারের জন্য তার বেতন অপর্যাপ্ত।
We acted [in accordance with] the law. | আমরা আইন অনুযায়ী কাজ করেছি।
The map is old and [inaccurate]. | মানচিত্রটা পুরোনো ও ভুল।
Dolphins are very [intelligent] animals. | ডলফিন খুব বুদ্ধিমান প্রাণী।
[Increasing] prices are hurting poor families. | ক্রমবর্ধমান দাম গরিব পরিবারের কষ্ট বাড়াচ্ছে।
The tower has [interior access] to every floor. | টাওয়ারে প্রতি তলায় যাওয়ার ভেতরের পথ আছে।
The new law will [initiate] a big change. | নতুন আইন একটা বড় পরিবর্তনের সূচনা করবে।
The writer asked some [interesting] questions. | লেখক কিছু আগ্রহ জাগানো প্রশ্ন করলেন।
First [identify the problem], then find a solution. | আগে সমস্যা চিহ্নিত করো, তারপর সমাধান খোঁজো।
They live in an [isolated] village in the hills. | তারা পাহাড়ের একটা বিচ্ছিন্ন গ্রামে থাকে।
The heart is an [internal] organ. | হৃদপিণ্ড একটা অভ্যন্তরীণ অঙ্গ।
The bag weighs [in excess of] thirty kilos. | ব্যাগটার ওজন ত্রিশ কেজির বেশি।
The number of tourists will [increase] in winter. | শীতে পর্যটকের সংখ্যা বাড়বে।
Your question is [irrelevant] to this topic. | তোমার প্রশ্ন এই বিষয়ের সাথে অপ্রাসঙ্গিক।
Loud noises [irritate] me. | জোর শব্দ আমাকে বিরক্ত করে।
The [introduction] of the car changed the world. | গাড়ির প্রচলন পৃথিবীকে বদলে দিয়েছে।
The two bags look [identical]. | ব্যাগ দুটো দেখতে হুবহু এক।
An [inactive] life makes you fat. | নিষ্ক্রিয় জীবন তোমাকে মোটা করে।
Do not [ignore] this warning. | এই সতর্কবার্তা উপেক্ষা কোরো না।
Vitamins are [important] for our body. | ভিটামিন আমাদের শরীরের জন্য গুরুত্বপূর্ণ।
I read an [interesting] book about space. | আমি মহাকাশ নিয়ে একটা আকর্ষণীয় বই পড়লাম।
It is [impossible] to finish this in one hour. | এক ঘণ্টায় এটা শেষ করা অসম্ভব।
[Infants] sleep most of the day. | শিশুরা দিনের বেশিরভাগ সময় ঘুমায়।
The detective story has an [intriguing] ending. | গোয়েন্দা গল্পটার শেষটা কৌতূহলজনক।
The two plans are, [in essence], the same. | পরিকল্পনা দুটো মূলত একই।
She is [independent] and earns her own money. | সে স্বাবলম্বী, নিজের টাকা নিজে আয় করে।
This film is [inappropriate] for children. | এই সিনেমা বাচ্চাদের জন্য অনুপযুক্ত।
The company wants to [increase] its sales. | কোম্পানি তার বিক্রি বাড়াতে চায়।
He found an [ingenious] way to save water. | সে পানি বাঁচানোর একটা উদ্ভাবনী উপায় বের করল।
It was an [impetuous] decision, and he regretted it. | ওটা ছিল হঠকারী সিদ্ধান্ত, পরে সে আফসোস করেছে।
This is an [important] day in our history. | এটা আমাদের ইতিহাসের একটা তাৎপর্যপূর্ণ দিন।
Jeans are [inappropriate] for a job interview. | চাকরির ইন্টারভিউতে জিন্স বেমানান।
Many people are [ignorant] of their rights. | অনেকে নিজের অধিকার সম্পর্কে অজ্ঞ।
Her white dress was [immaculate]. | তার সাদা পোশাকটা ছিল একদম দাগহীন।
The shop sells [imperfect] shirts at a low price. | দোকানটা ত্রুটিপূর্ণ শার্ট কম দামে বিক্রি করে।
It is [imperative] to wear a helmet. | হেলমেট পরা বাধ্যতামূলক।
She is [involved with] a charity. | সে একটা দাতব্য সংস্থার সাথে জড়িত।
The machine stood [idle] for a month. | মেশিনটা এক মাস অলস পড়ে ছিল।
Crying over a toy is [immature]. | একটা খেলনার জন্য কাঁদা ছেলেমানুষি।
It is [impolite] to speak with a full mouth. | মুখ ভরা খাবার নিয়ে কথা বলা অভদ্রতা।
He gave an [indefinite] answer, not yes or no. | সে অস্পষ্ট উত্তর দিল, হ্যাঁ বা না কিছুই নয়।
The difference is small and [insignificant]. | পার্থক্যটা ছোট ও নগণ্য।
After the vaccine, you are [immune] to the disease. | টিকার পর তুমি রোগটা থেকে সুরক্ষিত।
A judge must be [impartial]. | বিচারককে নিরপেক্ষ হতে হয়।
That is a great [idea]! | এটা দারুণ একটা ধারণা!
The [incident] happened at midnight. | ঘটনাটা মাঝরাতে ঘটেছিল।
Being shy and loud are [incompatible characteristics]. | লাজুক হওয়া আর হইচই করা পরস্পরবিরোধী বৈশিষ্ট্য।
[Keep] your money in the bank. | তোমার টাকা ব্যাংকে রাখো।
The [kind] woman gave me water. | দয়ালু মহিলাটা আমাকে পানি দিলেন।
It was very [kind] of you to help. | সাহায্য করে তুমি খুব ভালো কাজ করেছ।
Our guide was [knowledgeable] about history. | আমাদের গাইড ইতিহাস সম্পর্কে জ্ঞানী ছিলেন।
The company [launched] a new phone. | কোম্পানি একটা নতুন ফোন চালু করল।
The twin brothers [lived apart] for thirty years. | যমজ ভাই দুজন ত্রিশ বছর আলাদা থাকত।
A [large] crowd came to the match. | খেলায় বিশাল ভিড় হয়েছিল।
This is the [last] page of the book. | এটা বইয়ের শেষ পাতা।
These flowers [look like] stars. | এই ফুলগুলো দেখতে তারার মতো।
The car park has four [levels]. | গাড়ি রাখার জায়গাটা চার তলা।
Hot weather makes me [lethargic]. | গরম আবহাওয়া আমাকে নিস্তেজ করে দেয়।
He [lifted] the heavy box. | সে ভারী বাক্সটা তুলল।
Do not [leave out] any question. | কোনো প্রশ্ন বাদ দিয়ো না।
[Life expectancy] is higher in rich countries. | ধনী দেশে গড় আয়ু বেশি।
Pupils of twelve study in [lower secondary schools]. | বারো বছরের ছাত্ররা নিম্ন মাধ্যমিক বিদ্যালয়ে পড়ে।
This phone costs the [least] money. | এই ফোনটার দাম সবচেয়ে কম।
Clean water is [lacking] in this area. | এই এলাকায় পরিষ্কার পানির অভাব।
We need a [long-term] plan for energy. | শক্তির জন্য আমাদের দীর্ঘমেয়াদি পরিকল্পনা দরকার।
This old bridge is [liable to] break. | এই পুরোনো সেতুটা ভেঙে পড়ার সম্ভাবনা আছে।
[Less time spent on exercises] means slower progress. | অনুশীলনে কম সময় দিলে উন্নতি ধীর হয়।
Children [learn] new words very quickly. | বাচ্চারা খুব দ্রুত নতুন শব্দ শেখে।
He wrote a [long] letter of ten pages. | সে দশ পাতার একটা দীর্ঘ চিঠি লিখল।
Low prices [lure] customers into the shop. | কম দাম ক্রেতাদের দোকানে টেনে আনে।
Some animals show [long-lost traits] of their ancestors. | কিছু প্রাণীর মধ্যে পূর্বপুরুষের হারিয়ে যাওয়া বৈশিষ্ট্য দেখা যায়।
The bird [left] the nest and flew away. | পাখিটা বাসা ছেড়ে উড়ে গেল।
Please [limit] your use of water. | দয়া করে পানির ব্যবহার সীমিত করো।
We have only [limited] information about it. | এ বিষয়ে আমাদের কাছে শুধু সীমিত তথ্য আছে।
[Local people] built this school. | স্থানীয় লোকেরা এই স্কুল বানিয়েছে।
Tokyo is a very [large city]. | টোকিও একটা খুব বড় শহর।
Smoking has [long-term] effects on health. | ধূমপানের স্বাস্থ্যের উপর দীর্ঘস্থায়ী প্রভাব আছে।
There is [little doubt] that he will win. | সে যে জিতবে তাতে সন্দেহ নেই বললেই চলে।
They stayed in a [luxurious] hotel. | তারা একটা বিলাসবহুল হোটেলে ছিল।
The plants died from a [lack] of water. | পানির অভাবে গাছগুলো মরে গেল।
I [love] my family. | আমি আমার পরিবারকে ভালোবাসি।
[Levels of unemployment] are high among young people. | তরুণদের মধ্যে বেকারত্বের হার বেশি।
The carpet has flower [motifs]. | গালিচাটায় ফুলের নকশা আছে।
Wood is a useful building [material]. | কাঠ একটা দরকারি নির্মাণ উপকরণ।
A microscope can [magnify] very small things. | মাইক্রোস্কোপ খুব ছোট জিনিস বড় করে দেখাতে পারে।
He lost his job, and more [misfortune] followed. | সে চাকরি হারাল, তারপর আরও দুর্ভাগ্য এল।
We used a [mathematical method] to find the average. | আমরা গড় বের করতে একটা গাণিতিক পদ্ধতি ব্যবহার করলাম।
The office [moved] to another city. | অফিসটা অন্য শহরে সরে গেছে।
[Most people] like music. | বেশিরভাগ মানুষ গান পছন্দ করে।
The [manager] gave us a day off. | ম্যানেজার আমাদের এক দিন ছুটি দিলেন।
[Mass production] makes goods cheaper. | ব্যাপক উৎপাদন পণ্যের দাম কমায়।
The visitors were [mainly] students. | দর্শনার্থীরা ছিল প্রধানত ছাত্র।
The [mishandling] of the case made people angry. | মামলাটার ভুল পরিচালনায় মানুষ রেগে গেল।
You can [make payment] by card. | তুমি কার্ডে টাকা পরিশোধ করতে পারো।
The [movement] of goods by train is cheap. | ট্রেনে মালামাল চলাচল সস্তা।
It was [mean] of him to laugh at her. | তাকে নিয়ে হাসাটা তার নীচ কাজ ছিল।
My mother will [mend] my torn shirt. | মা আমার ছেঁড়া শার্ট মেরামত করে দেবেন।
[Motorised vehicles] are not allowed in the park. | পার্কে ইঞ্জিনচালিত যানবাহনের অনুমতি নেই।
The hall holds [more than] five hundred people. | হলটায় পাঁচশর বেশি মানুষ ধরে।
Please [make the noise stop]; I cannot sleep. | দয়া করে শব্দটা বন্ধ করো, আমি ঘুমাতে পারছি না।
The clay was [moulded] into a pot. | কাদাকে গড়ে একটা পাত্র বানানো হলো।
Nylon is a [man-made] material. | নাইলন মানুষের তৈরি উপাদান।
We have [mild] winters here. | এখানে শীত মৃদু।
Helping the poor is a [moral] duty. | গরিবকে সাহায্য করা নৈতিক দায়িত্ব।
She is very [mature] for her age. | বয়সের তুলনায় সে খুব পরিণত।
Which student got the [most] marks? | কোন ছাত্র সবচেয়ে বেশি নম্বর পেয়েছে?
The [maximum] speed here is 60 km an hour. | এখানে সর্বোচ্চ গতি ঘণ্টায় ৬০ কিমি।
The [minimum] age for driving is eighteen. | গাড়ি চালানোর সর্বনিম্ন বয়স আঠারো।
A [mobile] hospital visits the villages. | একটা ভ্রাম্যমাণ হাসপাতাল গ্রামে গ্রামে যায়।
Factory work can be [monotonous]. | কারখানার কাজ একঘেয়ে হতে পারে।
We heard a [mysterious] sound at night. | আমরা রাতে একটা রহস্যময় শব্দ শুনলাম।
These cars are [manufactured] in Japan. | এই গাড়িগুলো জাপানে তৈরি।
Let us [move onto] the next question. | চলো পরের প্রশ্নে যাই।
[Most of] the students passed. | বেশিরভাগ ছাত্র পাস করেছে।
The dancer's [moves] were beautiful. | নৃত্যশিল্পীর অঙ্গভঙ্গিগুলো সুন্দর ছিল।
We need [more] money for the project. | প্রকল্পের জন্য আমাদের আরও টাকা দরকার।
The plan was [modified] after the meeting. | সভার পর পরিকল্পনাটা কিছুটা পরিবর্তন করা হলো।
The birds [migrate back] in spring. | পাখিরা বসন্তে আবার ফিরে আসে।
Doctors use a new [medical technique] for the heart. | ডাক্তাররা হৃদপিণ্ডের জন্য নতুন চিকিৎসা পদ্ধতি ব্যবহার করেন।
He was [mean] to his little brother. | সে তার ছোট ভাইয়ের প্রতি নির্দয় ছিল।
The house has [movable] walls. | বাড়িটার দেয়াল সরানো যায়।
They [manufacture] shoes in this factory. | তারা এই কারখানায় জুতা তৈরি করে।
Plants [need] sunlight. | গাছের সূর্যের আলো দরকার।
[Non-fossil-based fuels] cause less pollution. | নবায়নযোগ্য জ্বালানি কম দূষণ করে।
A passport is [needed] to travel abroad. | বিদেশে যেতে পাসপোর্ট প্রয়োজন।
The [nature] of the problem is simple. | সমস্যাটার প্রকৃতি সহজ।
Their wedding was modern and [not traditional]. | তাদের বিয়ে ছিল আধুনিক, গতানুগতিক নয়।
[Natural forests] have many old trees. | প্রাকৃতিক বনে অনেক পুরোনো গাছ থাকে।
Good books do [not limit] your imagination. | ভালো বই তোমার কল্পনাকে সীমাবদ্ধ করে না।
His room is always [neat]. | তার ঘর সবসময় পরিপাটি।
They moved into a [new] house. | তারা একটা নতুন বাড়িতে উঠল।
The [noisy] children woke the baby. | হইচই করা বাচ্চারা শিশুটাকে জাগিয়ে দিল।
The [noise] from the street kept me awake. | রাস্তার আওয়াজে আমি ঘুমাতে পারিনি।
It is [normal] to feel nervous before a test. | পরীক্ষার আগে ঘাবড়ানো স্বাভাবিক।
The [negligent] guard fell asleep. | অবহেলাকারী প্রহরী ঘুমিয়ে পড়ল।
The [naughty] boy broke the window. | দুষ্টু ছেলেটা জানালা ভেঙে ফেলল।
Keep your desk [neat]. | তোমার ডেস্ক গোছানো রাখো।
The [neglectful] owner did not feed the dog. | উদাসীন মালিক কুকুরটাকে খেতে দেয়নি।
There is [no limit] to what you can learn. | তুমি কত কী শিখতে পারো তার কোনো সীমা নেই।
Children under five are [not charged]. | পাঁচ বছরের কম বয়সী বাচ্চাদের টাকা লাগে না।
Have you seen his [new] film? | তুমি কি তার নতুন সিনেমাটা দেখেছ?
Her [nervous energy] kept her walking up and down. | মানসিক উত্তেজনায় সে পায়চারি করছিল।
Banks use [new technologies] to stop theft. | চুরি ঠেকাতে ব্যাংক নতুন প্রযুক্তি ব্যবহার করে।
The colour of this drink is [not natural]. | এই পানীয়ের রঙ প্রাকৃতিক নয়।
Nurses often feel [not appreciated]. | নার্সরা প্রায়ই মনে করেন তাঁদের মূল্যায়ন হয় না।
Where do you live [now]? | তুমি এখন কোথায় থাকো?
There is a [need] for more doctors. | আরও ডাক্তারের প্রয়োজন আছে।
Scientists [observe] birds with cameras. | বিজ্ঞানীরা ক্যামেরা দিয়ে পাখি পর্যবেক্ষণ করেন।
You can [omit] the last paragraph. | তুমি শেষ অনুচ্ছেদটা বাদ দিতে পারো।
It looks like an [ordinary] phone. | এটা দেখতে একটা সাধারণ ফোনের মতো।
You can buy this medicine [over the counter]. | এই ওষুধ দোকান থেকেই সরাসরি কিনতে পারো।
City [officials] closed the bridge. | শহরের কর্মকর্তারা সেতুটা বন্ধ করে দিলেন।
She worked hard to [overcome] her problems. | সমস্যা কাটিয়ে উঠতে সে কঠোর পরিশ্রম করল।
The shop will [open] at ten. | দোকান দশটায় খুলবে।
Earthquakes [occur frequently] in Japan. | জাপানে ঘন ঘন ভূমিকম্প হয়।
This lift is [only] for patients. | এই লিফট শুধু রোগীদের জন্য।
Good teachers guide children but never [overdirect]. | ভালো শিক্ষক পথ দেখান, কিন্তু অতিরিক্ত নির্দেশ দেন না।
Drama classes helped her [overcome shyness]. | নাটকের ক্লাস তাকে লজ্জা কাটাতে সাহায্য করেছে।
Lack of rain is [one explanation] for the fire. | বৃষ্টির অভাব আগুনের একটা ব্যাখ্যা।
Such mistakes are quite [ordinary]. | এমন ভুল বেশ সাধারণ।
He sells [old] furniture from the 1800s. | সে ১৮০০ সালের পুরোনো আসবাব বিক্রি করে।
Typewriters are now [obsolete]. | টাইপরাইটার এখন সেকেলে।
I am [optimistic] about my exam. | আমি আমার পরীক্ষা নিয়ে আশাবাদী।
Bad [odours] came from the drain. | ড্রেন থেকে বাজে গন্ধ আসছিল।
[Overcome] your fear by facing it. | মুখোমুখি হয়ে তোমার ভয় দূর করো।
Some words [occur more than once] in the text. | কিছু শব্দ লেখাটায় একাধিকবার আসে।
The [outgoing] girl makes friends easily. | মিশুক মেয়েটা সহজে বন্ধু বানায়।
Children should [obey] their parents. | বাচ্চাদের বাবা-মায়ের কথা মানা উচিত।
[Old people] need our care. | বৃদ্ধদের আমাদের যত্ন দরকার।
I did not mean to [offend] you. | আমি তোমার মনে আঘাত দিতে চাইনি।
She gave an [outstanding] performance. | সে অসাধারণ একটা পরিবেশনা দিল।
There was an [odd] smell in the room. | ঘরে একটা অদ্ভুত গন্ধ ছিল।
We [plant] rice in July. | আমরা জুলাইয়ে ধান রোপণ করি।
[Place] the stand near the window. | স্ট্যান্ডটা জানালার কাছে বসাও।
The museum has [paintings] by famous artists. | জাদুঘরে বিখ্যাত শিল্পীদের আঁকা ছবি আছে।
[Precious metals] are used to make jewellery. | মূল্যবান ধাতু দিয়ে গয়না বানানো হয়।
The baby's birth was [premature]. | বাচ্চাটার জন্ম হয়েছিল সময়ের আগে।
What a [pretty] little girl! | কী সুন্দর ছোট্ট মেয়ে!
The garden has a [pleasing] smell of roses. | বাগানে গোলাপের মনোরম গন্ধ।
Robots can [perform] many tasks. | রোবট অনেক কাজ সম্পাদন করতে পারে।
This method was [pioneered] by a French doctor. | এই পদ্ধতি প্রথম চালু করেন একজন ফরাসি ডাক্তার।
He gave a [persuasive] speech, and everyone agreed. | সে মন জয় করা বক্তৃতা দিল, আর সবাই একমত হলো।
I will [play it safe] and take an umbrella. | আমি ঝুঁকি নেব না, ছাতা নিয়ে যাব।
She has a warm and friendly [personality]. | তার ব্যক্তিত্ব আন্তরিক ও বন্ধুসুলভ।
This young player has great [potential]. | এই তরুণ খেলোয়াড়ের দারুণ সম্ভাবনা আছে।
She answered my email [promptly]. | সে তাড়াতাড়ি আমার ইমেইলের উত্তর দিল।
The company made a big [profit] this year. | কোম্পানি এ বছর বড় লাভ করেছে।
The rules [prohibit] phones in the exam hall. | নিয়মে পরীক্ষার হলে ফোন নিষিদ্ধ।
The government's new [policy initiative] will help farmers. | সরকারের নতুন নীতিগত উদ্যোগ কৃষকদের সাহায্য করবে।
We learn from [previous events]. | আমরা আগের ঘটনা থেকে শিখি।
Two power [plants] supply the city. | দুটি বিদ্যুৎ কেন্দ্র শহরে বিদ্যুৎ দেয়।
The big windows [provide a view of] the sea. | বড় জানালাগুলো থেকে সাগরের দৃশ্য দেখা যায়।
Most families here use [private transport]. | এখানে বেশিরভাগ পরিবার ব্যক্তিগত যানবাহন ব্যবহার করে।
We study the basic [principles] of science. | আমরা বিজ্ঞানের মূল নীতিগুলো পড়ি।
The table was [put together] in ten minutes. | টেবিলটা দশ মিনিটে জোড়া দেওয়া হলো।
[Place] the money on the counter. | টাকাটা কাউন্টারে রাখো।
Thank you for your [prompt] reply. | সময়মতো উত্তরের জন্য ধন্যবাদ।
It is a [prosperous] town with many shops. | এটা অনেক দোকানসহ একটা সমৃদ্ধ শহর।
Clean hands [prevent] disease. | পরিষ্কার হাত রোগ প্রতিরোধ করে।
The law does not [permit] this. | আইন এটার অনুমতি দেয় না।
Check your ticket [prior to] the journey. | যাত্রার পূর্বে তোমার টিকিট দেখে নাও।
The book has many colour [pictures]. | বইটায় অনেক রঙিন ছবি আছে।
We have a [problem] with the car. | গাড়িটা নিয়ে আমাদের একটা সমস্যা হয়েছে।
He got a [promotion] and a better salary. | সে পদোন্নতি ও ভালো বেতন পেল।
She is a [prominent] scientist in our country. | তিনি আমাদের দেশের একজন বিশিষ্ট বিজ্ঞানী।
Honesty is one of my [personal values]. | সততা আমার ব্যক্তিগত মূল্যবোধের একটা।
He has a [pessimistic view] of the future. | ভবিষ্যৎ নিয়ে তার দৃষ্টিভঙ্গি হতাশাবাদী।
We tried to [prevail upon] him to stay. | আমরা তাকে থেকে যেতে রাজি করানোর চেষ্টা করলাম।
He explained the main [principles] of the system. | সে পদ্ধতিটার মূল নীতিগুলো ব্যাখ্যা করল।
The film got a lot of [publicity]. | সিনেমাটা অনেক প্রচার পেল।
The [program cost] is 200 dollars a year. | প্রোগ্রামটার খরচ বছরে ২০০ ডলার।
Teenagers go through many [physical changes]. | কিশোর বয়সে অনেক শারীরিক পরিবর্তন হয়।
Making paper involves several [processes]. | কাগজ তৈরিতে কয়েকটি প্রক্রিয়া আছে।
Her English is [perfect]. | তার ইংরেজি নিখুঁত।
Diamonds are [precious] stones. | হীরা মূল্যবান পাথর।
His excuse sounds [plausible]. | তার অজুহাত বিশ্বাসযোগ্য শোনায়।
Be [polite] to your teachers. | তোমার শিক্ষকদের সাথে ভদ্র হও।
This is a quiet [place] to study. | এটা পড়ার জন্য একটা শান্ত জায়গা।
A large [proportion] of students live in halls. | ছাত্রদের একটা বড় অংশ হলে থাকে।
The [poverty rate] fell in many countries. | অনেক দেশে দারিদ্র্যের হার কমেছে।
The [production] of cars rose last year. | গত বছর গাড়ির উৎপাদন বেড়েছে।
The trip costs fifty dollars [per person]. | ভ্রমণটার খরচ জনপ্রতি পঞ্চাশ ডলার।
[People who use cars] spend more on fuel. | যারা গাড়ি ব্যবহার করে তারা জ্বালানিতে বেশি খরচ করে।
[People who cycle to work] are healthier. | যারা সাইকেলে কাজে যায় তারা বেশি সুস্থ।
The museum is open to the [public]. | জাদুঘরটা জনসাধারণের জন্য খোলা।
Careful workers [produce accurate work]. | যত্নশীল কর্মীরা নির্ভুল কাজ করে।
Big cities have many [problems]. | বড় শহরে অনেক সমস্যা আছে।
[Present beliefs] about health are different from the past. | স্বাস্থ্য নিয়ে বর্তমান বিশ্বাস আগের থেকে আলাদা।
She [picked out] a blue dress. | সে একটা নীল পোশাক বেছে নিল।
Farmers use [pesticides] to kill insects. | পোকা মারতে কৃষকরা কীটনাশক ব্যবহার করেন।
We visited an old [pagoda] in Myanmar. | আমরা মিয়ানমারে একটা পুরোনো প্যাগোডা দেখলাম।
[Prehistoric] people lived in caves. | প্রাগৈতিহাসিক মানুষ গুহায় থাকত।
Learning a language takes [patience]. | ভাষা শিখতে ধৈর্য লাগে।
He is looking for a [permanent] job. | সে একটা স্থায়ী চাকরি খুঁজছে।
Speak clearly to [prevent misunderstanding]. | ভুল বোঝাবুঝি এড়াতে স্পষ্ট করে বলো।
The two groups live together in [peace]. | দুই দল একসাথে শান্তিতে বাস করে।
I will [persuade] him to join us. | আমি তাকে আমাদের সাথে যোগ দিতে রাজি করাব।
I want some [peace] after a noisy day. | কোলাহলের একটা দিনের পর আমি একটু শান্তি চাই।
See the [preceding] page for details. | বিস্তারিত জানতে আগের পাতা দেখো।
The fire spread [quickly]. | আগুন দ্রুত ছড়িয়ে পড়ল।
The police will [question] the driver. | পুলিশ চালককে জিজ্ঞাসাবাদ করবে।
The library is a [quiet] place. | লাইব্রেরি একটা নীরব জায়গা।
We had a [quick] lunch and left. | আমরা দ্রুত দুপুরের খাবার খেয়ে বেরিয়ে গেলাম।
He wants to [quit] his job. | সে তার চাকরি ছাড়তে চায়।
Babies [rely on] their parents for everything. | শিশুরা সবকিছুর জন্য বাবা-মায়ের উপর নির্ভর করে।
Everyone must follow the [rules] of the game. | সবাইকে খেলার নিয়ম মানতে হবে।
The city wants to [restrict] car use. | শহর গাড়ির ব্যবহার সীমিত করতে চায়।
[Really successful] people work very hard. | সত্যিকারের সফল মানুষরা খুব পরিশ্রম করেন।
The [rainfall] was heavy in June. | জুন মাসে বৃষ্টিপাত বেশি ছিল।
The wheels [rotate] when the car moves. | গাড়ি চললে চাকা ঘোরে।
Writing made the [recording of events] possible. | লেখার আবিষ্কার ঘটনা লিপিবদ্ধ করা সম্ভব করেছে।
The [replication] of the test gave the same result. | পরীক্ষাটার পুনরাবৃত্তিতে একই ফল এল।
He is [regarded as] the best player in the team. | তাকে দলের সেরা খেলোয়াড় হিসেবে গণ্য করা হয়।
The meeting brought together [researchers with differing attitudes]. | সভায় ভিন্ন ভিন্ন মতের গবেষকরা একত্র হলেন।
The dentist will [remove] the bad tooth. | দাঁতের ডাক্তার খারাপ দাঁতটা তুলে ফেলবেন।
How did she [react] to the news? | খবরটা শুনে সে কেমন প্রতিক্রিয়া দেখাল?
Rain was the [reason] for the delay. | বৃষ্টিই ছিল দেরির কারণ।
We must [remedy] this fault at once. | আমাদের এখনই এই ত্রুটি ঠিক করতে হবে।
The [rude] waiter did not even look at us. | রূঢ় ওয়েটার আমাদের দিকে তাকালও না।
The old computers were [replaced] last month. | গত মাসে পুরোনো কম্পিউটারগুলো বদলানো হয়েছে।
Use [rational thinking], not emotion. | আবেগ নয়, যুক্তিসঙ্গত চিন্তা কাজে লাগাও।
The process is [reversible]: ice becomes water and water becomes ice. | প্রক্রিয়াটা উল্টানো যায়: বরফ পানি হয়, পানি আবার বরফ হয়।
Caring for parents is our [responsibility]. | বাবা-মায়ের যত্ন নেওয়া আমাদের দায়িত্ব।
His [reticence] made him sit alone in class. | মুখচোরা স্বভাবের কারণে সে ক্লাসে একা বসত।
They found the [remains] of an old city. | তারা একটা প্রাচীন শহরের অবশিষ্টাংশ পেল।
The sun will [re-emerge] from the clouds. | মেঘের আড়াল থেকে সূর্য আবার বেরিয়ে আসবে।
Please [respond] to my message. | দয়া করে আমার বার্তার উত্তর দাও।
You [resemble] your father. | তুমি দেখতে তোমার বাবার মতো।
Take [regular] exercise to stay fit. | সুস্থ থাকতে নিয়মিত ব্যায়াম করো।
Who are you [referring to]? | তুমি কার কথা বলছ?
I got no [response] to my letter. | আমি আমার চিঠির কোনো উত্তর পাইনি।
Many young people want to [run their own business]. | অনেক তরুণ নিজের ব্যবসা চালাতে চায়।
The factory must follow safety [regulations]. | কারখানাকে নিরাপত্তা বিধিমালা মানতে হবে।
The book [relies on] facts from old letters. | বইটা পুরোনো চিঠির তথ্যের উপর নির্ভর করে।
The bus service here is [reliable]. | এখানকার বাস সেবা নির্ভরযোগ্য।
Good [relationships with other people] make us happy. | অন্যদের সাথে ভালো সম্পর্ক আমাদের সুখী করে।
She saw her [reflection] in the mirror. | সে আয়নায় নিজের প্রতিফলন দেখল।
He would not [reveal] the secret. | সে গোপন কথাটা প্রকাশ করেনি।
Can you [recognize] his voice on the phone? | তুমি কি ফোনে তার কণ্ঠ চিনতে পারো?
I cannot [remember] his name. | আমি তার নাম মনে করতে পারছি না।
Practice helps you [retain] new words. | অনুশীলন নতুন শব্দ মনে রাখতে সাহায্য করে।
[Raise] your hand if you know the answer. | উত্তর জানলে হাত তোলো।
The government does not [recognize] this degree. | সরকার এই ডিগ্রিকে স্বীকৃতি দেয় না।
Entry is [restricted] to members. | প্রবেশ শুধু সদস্যদের জন্য সীমাবদ্ধ।
Can you [recognise the difference] between the twins? | তুমি কি যমজ দুজনের পার্থক্য ধরতে পারো?
There was a [rise] in the number of visitors. | দর্শনার্থীর সংখ্যায় বৃদ্ধি হয়েছিল।
A small hole caused the [release] of air from the tyre. | ছোট একটা ফুটোয় টায়ার থেকে বাতাস বেরিয়ে গেল।
The match will [recommence] after the rain. | বৃষ্টির পর খেলা আবার শুরু হবে।
Is this a [real] diamond? | এটা কি আসল হীরা?
He was [reluctant] to lend me money. | সে আমাকে টাকা ধার দিতে অনিচ্ছুক ছিল।
They live on a [remote] island. | তারা একটা দূরবর্তী দ্বীপে থাকে।
He [rarely] eats meat, only once a month. | সে কদাচিৎ মাংস খায়, মাসে মাত্র একবার।
We must [reduce] the size of the team. | আমাদের দলের আকার কমাতে হবে।
She made [remarkable] progress in one month. | সে এক মাসে উল্লেখযোগ্য উন্নতি করেছে।
The road to the village is [rough]. | গ্রামের রাস্তাটা এবড়োখেবড়ো।
Factories [release] smoke into the air. | কারখানা বাতাসে ধোঁয়া ছাড়ে।
It is [rude] to interrupt people. | কারও কথার মাঝে কথা বলা অভদ্রতা।
The [rich] man owns three houses. | ধনী লোকটার তিনটা বাড়ি আছে।
It is [risky] to drive without a seat belt. | সিট বেল্ট ছাড়া গাড়ি চালানো ঝুঁকিপূর্ণ।
Buy it from a [reputable] shop. | এটা একটা সুনামসম্পন্ন দোকান থেকে কেনো।
Many workers [resist] the new rules. | অনেক কর্মী নতুন নিয়মের বিরোধিতা করে।
The park is used for sport and [recreation]. | পার্কটা খেলাধুলা ও বিনোদনের জন্য ব্যবহার হয়।
Walking can [reduce] stress. | হাঁটা মানসিক চাপ কমাতে পারে।
She is a [reliable] friend and keeps her word. | সে নির্ভরযোগ্য বন্ধু, কথা রাখে।
The results [reveal] a big problem. | ফলাফল একটা বড় সমস্যা প্রকাশ করে।
You look [ridiculous] in that hat. | ওই টুপিতে তোমাকে হাস্যকর লাগছে।
This soap can [remove] oil from clothes. | এই সাবান কাপড় থেকে তেল দূর করতে পারে।
The heavy doors [shut out water] during floods. | ভারী দরজাগুলো বন্যার সময় পানি আটকে রাখে।
Many fish live in the [sea]. | সমুদ্রে অনেক মাছ থাকে।
My friends always [support] me. | বন্ধুরা সবসময় আমাকে সমর্থন করে।
Teaching is a [satisfying] job. | শিক্ষকতা একটা তৃপ্তিদায়ক কাজ।
She [suffers] pain in her back. | সে পিঠে ব্যথা ভোগ করে।
The teacher gave us [supplementary] exercises. | শিক্ষক আমাদের অতিরিক্ত অনুশীলনী দিলেন।
There was complete [silence] in the hall. | হলে সম্পূর্ণ নীরবতা ছিল।
We sat in the [shade] of a big tree. | আমরা একটা বড় গাছের ছায়ায় বসলাম।
The government took [steps] to stop the disease. | রোগটা থামাতে সরকার পদক্ষেপ নিল।
Travel can [strengthen] a friendship. | ভ্রমণ বন্ধুত্বকে মজবুত করতে পারে।
Students [share] ideas in the group. | ছাত্ররা দলে ধারণা ভাগাভাগি করে।
The school helps [socially disadvantaged] children. | স্কুলটা সামাজিকভাবে সুবিধাবঞ্চিত শিশুদের সাহায্য করে।
Living alone teaches you [self-reliance]. | একা থাকা তোমাকে আত্মনির্ভরতা শেখায়।
The police asked for [support] from other towns. | পুলিশ অন্য শহর থেকে সহায়তা চাইল।
Few people understood the [significance] of the discovery. | খুব কম মানুষই আবিষ্কারটার গুরুত্ব বুঝেছিল।
Researchers can [show statistically] that sleep helps memory. | গবেষকরা পরিসংখ্যান দিয়ে দেখাতে পারেন যে ঘুম স্মৃতিশক্তি বাড়ায়।
The two statements [seem to contradict] each other. | বক্তব্য দুটো পরস্পরবিরোধী মনে হয়।
There is a [significant] difference between them. | তাদের মধ্যে একটা উল্লেখযোগ্য পার্থক্য আছে।
I have called him [several times]. | আমি তাকে কয়েকবার ফোন করেছি।
The phone receives [signals] from a tower. | ফোন টাওয়ার থেকে সংকেত পায়।
This is the [site] of the new airport. | এটা নতুন বিমানবন্দরের স্থান।
He is [seeking] a better job. | সে একটা ভালো চাকরি খুঁজছে।
They are [searching for] the lost boy. | তারা হারানো ছেলেটাকে খুঁজছে।
[Stop] talking and listen to me. | কথা বন্ধ করো, আমার কথা শোনো।
Climbing the mountain is [strenuous] work. | পাহাড়ে ওঠা খুব পরিশ্রমের কাজ।
Is this dress [suitable] for the party? | এই পোশাকটা কি পার্টির জন্য উপযুক্ত?
There are only [small] changes in the plan. | পরিকল্পনায় শুধু ছোটখাটো পরিবর্তন আছে।
The driver had to [stop] at the red light. | লাল বাতিতে চালককে থামতে হলো।
Plastic kills [sea life]. | প্লাস্টিক সামুদ্রিক প্রাণীদের মেরে ফেলে।
The leaders [saw the importance] of clean energy. | নেতারা পরিচ্ছন্ন শক্তির গুরুত্ব বুঝলেন।
The operation has a high [success rate]. | অপারেশনটার সফলতার হার বেশি।
It is [surprising] that nobody knew. | অবাক করা ব্যাপার যে কেউ জানত না।
Your bag is [similar to] mine. | তোমার ব্যাগটা আমার ব্যাগের মতো।
The ship sank in [severe weather conditions]. | প্রতিকূল আবহাওয়ায় জাহাজটা ডুবে গেল।
Lack of money may [stop] the project from growing. | টাকার অভাব প্রকল্পটার বৃদ্ধি আটকে দিতে পারে।
I will [send] the parcel tomorrow. | আমি কাল পার্সেলটা পাঠাব।
The owner decided to [stop] the factory for ever. | মালিক কারখানাটা চিরতরে বন্ধ করার সিদ্ধান্ত নিলেন।
The kitchen is [separate from] the living room. | রান্নাঘর বসার ঘর থেকে আলাদা।
The hotel has fifty [staff]. | হোটেলটায় পঞ্চাশজন কর্মী আছে।
Stress can cause [sleep disorders]. | মানসিক চাপ ঘুমের সমস্যা ঘটাতে পারে।
The [shy] boy hid behind his mother. | লাজুক ছেলেটা মায়ের পেছনে লুকাল।
[Separate] the wire before you clean the machine. | মেশিন পরিষ্কারের আগে তারটা আলাদা করো।
Trees are [sparse] in the desert. | মরুভূমিতে গাছ খুব বিরল।
The patient's condition is now [stable]. | রোগীর অবস্থা এখন স্থিতিশীল।
Good books [stimulate] children to think. | ভালো বই বাচ্চাদের ভাবতে উদ্দীপিত করে।
We go to the [same] school. | আমরা একই স্কুলে যাই।
She has a [sharp] mind and learns fast. | তার মেধা তীক্ষ্ণ, সে দ্রুত শেখে।
Our headmaster is very [strict]. | আমাদের প্রধান শিক্ষক খুব কড়া।
The [strong] man lifted the car. | শক্তিশালী লোকটা গাড়িটা তুলে ফেলল।
It was [stupid] to leave the door open. | দরজা খোলা রেখে যাওয়াটা বোকামি ছিল।
The [smart] girl won the quiz. | চতুর মেয়েটা কুইজ জিতল।
He felt deep [sadness] after his friend died. | বন্ধু মারা যাওয়ার পর সে গভীর বিষণ্নতা অনুভব করল।
The wind will [scatter] the seeds. | বাতাস বীজগুলো ছড়িয়ে দেবে।
The graph can [show] the change clearly. | গ্রাফটা পরিবর্তনটা স্পষ্ট দেখাতে পারে।
A snail is a [slow] animal. | শামুক একটা ধীর প্রাণী।
The [selfish] man did not share his food. | স্বার্থপর লোকটা তার খাবার ভাগ করেনি।
She was [sad] when her cat died. | বিড়ালটা মারা যাওয়ায় সে দুঃখী ছিল।
The [subsequent] chapters explain the method. | পরবর্তী অধ্যায়গুলো পদ্ধতিটা ব্যাখ্যা করে।
An ant is a [small] insect. | পিঁপড়া একটা ছোট পোকা।
Saving money is a [sensible] idea. | টাকা জমানো একটা বিচক্ষণ চিন্তা।
Walls [separate] the two rooms. | দেয়াল দুটি ঘরকে আলাদা করে।
We live in a [small] village. | আমরা একটা ছোট গ্রামে থাকি।
The deer is a [swift] runner. | হরিণ দ্রুত দৌড়ায়।
This rope is made of [synthetic] fibre. | এই দড়ি কৃত্রিম আঁশের তৈরি।
His [sloppy] work was full of mistakes. | তার অগোছালো কাজ ভুলে ভরা ছিল।
He is [sick], so he is in bed. | সে অসুস্থ, তাই বিছানায় আছে।
She is tall and [slim]. | সে লম্বা ও ছিপছিপে।
He is [sociable] and loves parties. | সে মিশুক, পার্টি ভালোবাসে।
She is a [successful] businesswoman. | তিনি একজন সফল ব্যবসায়ী।
The farmer sold his [surplus] rice. | কৃষক তার বাড়তি চাল বিক্রি করলেন।
I had a [strange] dream last night. | গত রাতে আমি একটা অদ্ভুত স্বপ্ন দেখেছি।
The company's [sales] rose by ten percent. | কোম্পানির বিক্রি দশ শতাংশ বেড়েছে।
[Spending] on food is higher than before. | খাবারের পেছনে খরচ আগের চেয়ে বেশি।
[Sort] the books by subject. | বইগুলো বিষয় অনুযায়ী সাজাও।
You need money to [start a business]. | ব্যবসা শুরু করতে টাকা লাগে।
[Shopping on the internet] saves time. | ইন্টারনেটে কেনাকাটা সময় বাঁচায়।
[Sales of fast food] rose in every city. | প্রতিটি শহরে ফাস্ট ফুডের বিক্রি বেড়েছে।
The old windows were [taken out]. | পুরোনো জানালাগুলো খুলে ফেলা হলো।
[The folklore] says that a ghost lives here. | লোককথা বলে এখানে একটা ভূত থাকে।
Planning is [the most important step]. | পরিকল্পনা করাই সবচেয়ে গুরুত্বপূর্ণ ধাপ।
The [time limit] for this test is one hour. | এই পরীক্ষার সময়সীমা এক ঘণ্টা।
Long hair was the [trend of the period]. | লম্বা চুল ছিল সে সময়ের চল।
The [tradesmen] sold silk and spices. | ব্যবসায়ীরা রেশম ও মসলা বিক্রি করতেন।
[The rapid growth] of the city caused problems. | শহরটার দ্রুত বৃদ্ধি সমস্যা তৈরি করল।
Buses and trains are cheap [transport methods]. | বাস ও ট্রেন সস্তা পরিবহন পদ্ধতি।
[Technological developments] make our lives easier. | প্রযুক্তিগত উন্নয়ন আমাদের জীবন সহজ করে।
Some businessmen love to [take gambles]. | কিছু ব্যবসায়ী ঝুঁকি নিতে ভালোবাসে।
The coach taught us new [techniques]. | কোচ আমাদের নতুন কৌশল শেখালেন।
The bicycle is my favourite [transport mode]. | সাইকেল আমার প্রিয় যাতায়াত মাধ্যম।
We have an English [test] on Sunday. | রবিবার আমাদের ইংরেজি পরীক্ষা আছে।
The scientists did a [test] on the new drug. | বিজ্ঞানীরা নতুন ওষুধটার উপর একটা পরীক্ষা চালালেন।
The police came [to investigate] the crime. | পুলিশ অপরাধটা তদন্ত করতে এল।
Food is [the most important] need of all. | খাবার সবচেয়ে গুরুত্বপূর্ণ প্রয়োজন।
He decided [to give up] smoking. | সে ধূমপান ছেড়ে দেওয়ার সিদ্ধান্ত নিল।
They have lived here for [2 decades]. | তারা এখানে ২ দশক ধরে থাকে।
Bees like [the most vividly coloured red] flowers. | মৌমাছিরা সবচেয়ে গাঢ় লাল ফুল পছন্দ করে।
He [took] his son to the hospital. | সে তার ছেলেকে হাসপাতালে নিয়ে গেল।
Phones are useful [tools] for learning. | ফোন শেখার জন্য দরকারি সরঞ্জাম।
Nobody could solve [the question]. | কেউ প্রশ্নটার সমাধান করতে পারেনি।
Cables are used for the [transmission] of data. | তথ্য প্রেরণের জন্য তার ব্যবহার হয়।
The photos were [transmitted] from space. | ছবিগুলো মহাকাশ থেকে পাঠানো হয়েছিল।
Radio stations [transmit] news every hour. | রেডিও স্টেশন প্রতি ঘণ্টায় খবর সম্প্রচার করে।
The [thin] dog looked hungry. | রোগা কুকুরটাকে ক্ষুধার্ত দেখাচ্ছিল।
The story has a [tragic] ending. | গল্পটার শেষটা করুণ।
Please [take] this small gift from me. | দয়া করে আমার এই ছোট উপহারটা নাও।
We had [terrible] weather on our holiday. | ছুটিতে আমরা ভয়ানক আবহাওয়া পেয়েছিলাম।
Hunting is a [threat] to wild animals. | শিকার বন্য প্রাণীদের জন্য একটা হুমকি।
What is [today]'s news? | আজকের খবর কী?
People live longer [today] than in the past. | আজকাল মানুষ আগের চেয়ে বেশি দিন বাঁচে।
Games are useful [teaching activities]. | খেলা দরকারি শিক্ষাদান কার্যক্রম।
The word can be used in [three different types]. | শব্দটা তিন ভিন্ন ধরনে ব্যবহার করা যায়।
It is illegal [to copy] this film. | এই সিনেমা নকল করা বেআইনি।
The disease hurt [the world economy]. | রোগটা বিশ্ব অর্থনীতির ক্ষতি করেছে।
Lock the door [to be sure] that you are safe. | নিরাপদ থাকা নিশ্চিত করতে দরজায় তালা দাও।
Press the button [to proceed]. | এগিয়ে যেতে বোতাম চাপো।
The [total] cost was 500 taka. | মোট খরচ ছিল ৫০০ টাকা।
Please [tell] me the truth. | দয়া করে আমাকে সত্যটা বলো।
[Take] any card you like. | তোমার পছন্দের যেকোনো একটা কার্ড নাও।
[The level of income] is higher in the city. | শহরে আয়ের মাত্রা বেশি।
We should respect [the elderly]. | আমাদের প্রবীণদের সম্মান করা উচিত।
[The amount of time spent] on phones is rising. | ফোনে ব্যয় করা সময়ের পরিমাণ বাড়ছে।
[The majority of people] own a phone. | অধিকাংশ মানুষের একটা ফোন আছে।
Trucks [transport] food to the city. | ট্রাক শহরে খাবার পরিবহন করে।
Prices are going [to rise] next month. | আগামী মাসে দাম বাড়তে যাচ্ছে।
The number of births began [to decrease]. | জন্মের সংখ্যা কমতে শুরু করল।
The report will [uncover] the truth. | প্রতিবেদনটা সত্য উন্মোচন করবে।
Never [underestimate] the power of practice. | অনুশীলনের শক্তিকে কখনো ছোট করে দেখো না।
Love is a [universal] feeling. | ভালোবাসা একটা সর্বজনীন অনুভূতি।
It is [unjust] to punish him for nothing. | বিনা দোষে তাকে শাস্তি দেওয়া অন্যায়।
[Unemployment] is a big problem for young people. | তরুণদের জন্য বেকারত্ব একটা বড় সমস্যা।
[Unlike] his brother, he loves reading. | ভাইয়ের বিপরীতে, সে পড়তে ভালোবাসে।
The old car starts and stops [unpredictably]. | পুরোনো গাড়িটা অনিয়মিতভাবে চলে আর থামে।
I [understand] your problem. | আমি তোমার সমস্যাটা বুঝি।
She was [upset] by the sad news. | দুঃখের খবরে তার মন খারাপ হয়েছিল।
Remove all [unnecessary] words from the essay. | রচনা থেকে সব অপ্রয়োজনীয় শব্দ বাদ দাও।
He made an [unpleasant] remark about her. | সে তাকে নিয়ে একটা অপ্রীতিকর মন্তব্য করল।
Snow is [uncommon] in this country. | এই দেশে তুষারপাত বিরল।
The song is by an [unknown] singer. | গানটা একজন অখ্যাত শিল্পীর।
The factory burns its [unwanted material]. | কারখানাটা তার অপ্রয়োজনীয় উপাদান পুড়িয়ে ফেলে।
We need to [upgrade] our computers. | আমাদের কম্পিউটারগুলো উন্নত করা দরকার।
The search for the ring was [unsuccessful]. | আংটিটা খোঁজা ব্যর্থ হলো।
This water is [unfit] for drinking. | এই পানি পানের অযোগ্য।
The guests arrived [unexpectedly]. | অতিথিরা অপ্রত্যাশিতভাবে এসে পড়ল।
She has an [unusual] talent for music. | গানে তার অসাধারণ প্রতিভা আছে।
I am [uncertain] about the date. | আমি তারিখটা নিয়ে অনিশ্চিত।
News reports should be [unbiased]. | সংবাদ প্রতিবেদন পক্ষপাতহীন হওয়া উচিত।
The two companies will [unite] next year. | কোম্পানি দুটো আগামী বছর এক হবে।
He was [unaware] of the danger. | সে বিপদটা সম্পর্কে অসচেতন ছিল।
A tie is [unnecessary]; wear one only if you like. | টাই অপ্রয়োজনীয়, ইচ্ছা হলে তবেই পরো।
Forget such [unimportant] details. | এমন গুরুত্বহীন খুঁটিনাটি ভুলে যাও।
The [untruthful] man said that he loved his job. | অসত্যবাদী লোকটা বলল সে তার চাকরি ভালোবাসে।
The lecture was long and [uninteresting]. | বক্তৃতাটা ছিল লম্বা ও নিরস।
I will meet you at the [usual] place. | সাধারণত যেখানে দেখা হয়, সেখানেই তোমার সাথে দেখা করব।
Such [unpleasant] behaviour must stop. | এমন অগ্রহণযোগ্য আচরণ বন্ধ হতে হবে।
Tall buildings block our [view]. | উঁচু ভবন আমাদের দৃষ্টি আটকে দেয়।
This old ring is very [valuable]. | এই পুরোনো আংটিটা খুব মূল্যবান।
He has strong religious [views]. | তার দৃঢ় ধর্মীয় মতামত আছে।
People have different [views] on this topic. | এই বিষয়ে মানুষের ভিন্ন ভিন্ন মত আছে।
My phone began to [vibrate] in my pocket. | আমার পকেটে ফোনটা কাঁপতে শুরু করল।
There is a [vacant] seat near the window. | জানালার কাছে একটা খালি আসন আছে।
I have only a [vague] memory of that day. | ওই দিনের শুধু একটা অস্পষ্ট স্মৃতি আছে আমার।
The law is [vague] and has two meanings. | আইনটা অস্পষ্ট, এর দুটো অর্থ হয়।
Climate change is a [world] problem. | জলবায়ু পরিবর্তন একটা বিশ্ব সমস্যা।
[Working together] makes a team strong. | একসাথে কাজ করা দলকে শক্তিশালী করে।
The company has [worldwide] fame. | কোম্পানিটার বিশ্বব্যাপী খ্যাতি আছে।
The internet gives us [wider] choice. | ইন্টারনেট আমাদের আরও বিস্তৃত পছন্দের সুযোগ দেয়।
[Water consumption] is high in summer. | গরমকালে পানির ব্যবহার বেশি।
There are many [ways of learning] a language. | ভাষা শেখার অনেক উপায় আছে।
Put the [waste] in the bin. | আবর্জনাটা ডাস্টবিনে ফেলো।
This singer is [well known] in Bangladesh. | এই গায়ক বাংলাদেশে সুপরিচিত।
She has our [wholehearted] support. | তার প্রতি আমাদের আন্তরিক সমর্থন আছে।
The [wise] old man gave me good advice. | জ্ঞানী বৃদ্ধ আমাকে ভালো পরামর্শ দিলেন।
[Water is pumped] from the river to the fields. | নদী থেকে মাঠে পানি পাম্প করা হয়।
The [wild] horse did not listen to anyone. | বুনো ঘোড়াটা কারও কথা শুনত না।
She felt [weak] after the illness. | অসুখের পর সে দুর্বল বোধ করছিল।
Building a house is hard [work]. | বাড়ি বানানো কঠিন কাজ।
It is [wasteful] to leave the lights on. | বাতি জ্বালিয়ে রাখা অপচয়।
He lost all his [wealth] in one year. | সে এক বছরে তার সব সম্পদ হারাল।
I was [weary] after the long walk. | লম্বা হাঁটার পর আমি ক্লান্ত ছিলাম।
We had a [wonderful] holiday by the sea. | সাগরের পাড়ে আমাদের ছুটিটা চমৎকার কেটেছে।
The city's [waste output] grows every year. | শহরের বর্জ্যের পরিমাণ প্রতি বছর বাড়ে।
Most people [work for an employer]. | বেশিরভাগ মানুষ অন্যের অধীনে চাকরি করে।
Your answer is [wrong]; try again. | তোমার উত্তর ভুল, আবার চেষ্টা করো।
[Waste paper] can be recycled. | ফেলে দেওয়া কাগজ পুনর্ব্যবহার করা যায়।
The museum bought two [works of art]. | জাদুঘরটা দুটি শিল্পকর্ম কিনল।
`;
VOCAB_EX_RAW.trim().split('\n').forEach((line, i) => {
  const [en, bn] = line.split(' | '), m = en.match(/^(.*)\[(.+)\](.*)$/);
  if (VOCAB[i] && m) { VOCAB[i].eg = [m[1], m[2], m[3]]; VOCAB[i].egBn = bn; }
});
