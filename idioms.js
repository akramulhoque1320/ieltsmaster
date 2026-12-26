// ---------- Idioms and phrases, basic to advanced. Examples written for this site ----------
// phrase | Bangla | where: W writing, R reading, L listening, S speaking, D daily life | example with the [phrase] as it stands there | Bangla of the example
const IDIOM_RAW = `
## Basic | রোজকার কথা
a piece of cake | খুব সহজ কাজ | SD | The first part of the listening test was [a piece of cake]. | Listening পরীক্ষার প্রথম অংশটা খুব সহজ ছিল।
once in a blue moon | কালেভদ্রে | SD | My cousins live abroad, so I see them [once in a blue moon]. | আমার চাচাতো ভাইবোনেরা বিদেশে থাকে, তাই কালেভদ্রে দেখা হয়।
under the weather | শরীর একটু খারাপ | SD | I felt [under the weather] yesterday, so I stayed at home. | গতকাল শরীরটা একটু খারাপ ছিল, তাই বাসায় ছিলাম।
give someone a hand | কাউকে সাহায্য করা | SDL | Could you [give me a hand] with these heavy boxes? | এই ভারী বাক্সগুলো নিয়ে একটু সাহায্য করবেন?
keep in touch | যোগাযোগ রাখা | SDL | We still [keep in touch] although we left school ten years ago. | দশ বছর আগে স্কুল ছাড়লেও আমরা এখনো যোগাযোগ রাখি।
break the ice | প্রথম জড়তা কাটানো | SD | A simple joke can [break the ice] at a first meeting. | প্রথম দেখায় একটা সহজ কৌতুক জড়তা কাটাতে পারে।
make up your mind | সিদ্ধান্ত নেওয়া | SDL | I could not [make up my mind] about which course to take. | কোন কোর্স নেব সে সিদ্ধান্ত নিতে পারছিলাম না।
in no time | খুব দ্রুত | SDL | The new train takes you to the airport [in no time]. | নতুন ট্রেনটা খুব দ্রুত বিমানবন্দরে পৌঁছে দেয়।
by heart | মুখস্থ | SD | My little sister knows the whole poem [by heart]. | আমার ছোট বোনের পুরো কবিতাটা মুখস্থ।
sleep like a log | গভীর ঘুম দেওয়া | SD | After the long journey I [slept like a log]. | লম্বা যাত্রার পর আমি গভীর ঘুম দিয়েছিলাম।
have a sweet tooth | মিষ্টি খুব পছন্দ করা | SD | I [have a sweet tooth], so I can never refuse dessert. | আমি মিষ্টি খুব পছন্দ করি, তাই না বলতে পারি না।
out of the blue | হঠাৎ, একদম অপ্রত্যাশিতভাবে | SD | An old friend called me [out of the blue] last night. | গত রাতে এক পুরোনো বন্ধু হঠাৎ ফোন করেছিল।
so far so good | এ পর্যন্ত সব ঠিক | SDL | I started my new job last week, and [so far so good]. | গত সপ্তাহে নতুন চাকরি শুরু করেছি, এ পর্যন্ত সব ঠিক।
take it easy | চাপ না নিয়ে আরাম করা | SD | On Fridays I just [take it easy] and watch a film. | শুক্রবার আমি শুধু আরাম করি আর একটা ছবি দেখি।
better late than never | একেবারে না হওয়ার চেয়ে দেরিতে হওয়া ভালো | SD | He apologised after a year, but [better late than never]. | সে এক বছর পর ক্ষমা চেয়েছে, তবু না হওয়ার চেয়ে দেরি ভালো।
## Basic | অনুভূতি
over the moon | খুব খুশি | SD | She was [over the moon] when she got her visa. | ভিসা পেয়ে সে ভীষণ খুশি হয়েছিল।
down in the dumps | মন খারাপ | SD | He has been [down in the dumps] since he lost his job. | চাকরি হারানোর পর থেকে তার মন খারাপ।
have butterflies in your stomach | ভেতরে ভেতরে নার্ভাস লাগা | SD | I always [have butterflies in my stomach] before an interview. | সাক্ষাৎকারের আগে আমার সবসময় ভেতরে নার্ভাস লাগে।
get on someone's nerves | কাউকে বিরক্ত করা | SD | Loud music in the library really [gets on my nerves]. | গ্রন্থাগারে জোরে গান আমাকে সত্যিই বিরক্ত করে।
lose your temper | রেগে যাওয়া | SD | My father rarely [loses his temper], even in heavy traffic. | তীব্র যানজটেও আমার বাবা খুব কমই রেগে যান।
be fed up with | কোনো কিছুতে অতিষ্ঠ | SD | Residents [are fed up with] the noise from the factory. | বাসিন্দারা কারখানার শব্দে অতিষ্ঠ।
on cloud nine | আনন্দে আত্মহারা | SD | I was [on cloud nine] after I received my IELTS result. | IELTS এর ফল পেয়ে আমি আনন্দে আত্মহারা ছিলাম।
keep calm | শান্ত থাকা | SDL | Try to [keep calm] when the examiner asks a difficult question. | পরীক্ষক কঠিন প্রশ্ন করলে শান্ত থাকার চেষ্টা করো।
have mixed feelings about | কোনো কিছু নিয়ে দোটানা অনুভূতি থাকা | SW | I [have mixed feelings about] moving to a bigger city. | বড় শহরে চলে যাওয়া নিয়ে আমার দোটানা অনুভূতি আছে।
can't stand | একদম সহ্য করতে না পারা | SD | I [can't stand] people who jump the queue. | যারা লাইন ভেঙে আগে যায় তাদের আমি একদম সহ্য করতে পারি না।
scared to death | ভীষণ ভয় পাওয়া | SD | I was [scared to death] during my first flight. | প্রথম বিমানযাত্রায় আমি ভীষণ ভয় পেয়েছিলাম।
bored to tears | একঘেয়েমিতে অসহ্য হয়ে যাওয়া | SD | The students were [bored to tears] by the long speech. | লম্বা বক্তৃতায় শিক্ষার্থীদের অসহ্য একঘেয়ে লাগছিল।
a weight off your mind | মাথা থেকে একটা চিন্তা নেমে যাওয়া | SD | Paying back the loan was [a weight off my mind]. | ঋণ শোধ করে মাথা থেকে একটা চিন্তা নেমে গেল।
burst into tears | হঠাৎ কেঁদে ফেলা | SRD | The child [burst into tears] when the bus left. | বাসটা চলে গেলে শিশুটি হঠাৎ কেঁদে ফেলল।
in good spirits | ফুরফুরে মেজাজে | SRD | The whole team was [in good spirits] after the match. | খেলার পর পুরো দল ফুরফুরে মেজাজে ছিল।
## Basic | সময় ও কাজ
call it a day | আজকের মতো কাজ শেষ করা | SDL | It is already nine, so let's [call it a day]. | নয়টা বেজে গেছে, চলো আজকের মতো শেষ করি।
around the clock | দিনরাত ২৪ ঘণ্টা | WSR | Nurses work [around the clock] to look after patients. | রোগীদের দেখাশোনায় নার্সরা দিনরাত কাজ করেন।
at the last minute | একদম শেষ মুহূর্তে | SDL | The lecture was cancelled [at the last minute]. | লেকচারটা একদম শেষ মুহূর্তে বাতিল হয়েছিল।
in the nick of time | ঠিক শেষ মুহূর্তে, অল্পের জন্য | SD | We reached the station [in the nick of time]. | আমরা ঠিক শেষ মুহূর্তে স্টেশনে পৌঁছেছিলাম।
kill time | সময় কাটানো | SD | I read magazines to [kill time] at the airport. | বিমানবন্দরে সময় কাটাতে আমি ম্যাগাজিন পড়ি।
as busy as a bee | ভীষণ ব্যস্ত | SD | My mother is [as busy as a bee] before every festival. | প্রতিটা উৎসবের আগে মা ভীষণ ব্যস্ত থাকেন।
take your time | তাড়াহুড়ো না করা | SDL | Please [take your time] and read the form carefully. | তাড়াহুড়ো না করে ফরমটা মন দিয়ে পড়ুন।
have your hands full | হাতে অনেক কাজ থাকা | SD | I would love to help, but I [have my hands full] this week. | সাহায্য করতে চাই, কিন্তু এই সপ্তাহে আমার হাতে অনেক কাজ।
from scratch | একদম শুরু থেকে | SWD | My uncle built his business [from scratch]. | আমার চাচা একদম শুরু থেকে ব্যবসাটা গড়েছেন।
get the hang of | কোনো কাজ রপ্ত করে ফেলা | SDL | It took me a week to [get the hang of] the new software. | নতুন সফটওয়্যারটা রপ্ত করতে আমার এক সপ্তাহ লেগেছে।
day in, day out | দিনের পর দিন, একটানা | SD | He does the same boring job [day in, day out]. | সে দিনের পর দিন একই একঘেয়ে কাজ করে।
time flies | সময় দ্রুত চলে যায় | SD | [Time flies] when you are busy with something you love. | পছন্দের কাজে ব্যস্ত থাকলে সময় দ্রুত চলে যায়।
work like a charm | দারুণভাবে কাজ করা | SD | The new study plan [worked like a charm]. | নতুন পড়ার পরিকল্পনাটা দারুণ কাজ করেছে।
on the go | সারাক্ষণ ছোটাছুটির মধ্যে | SD | Office workers who are always [on the go] often skip breakfast. | সারাক্ষণ ছোটাছুটিতে থাকা কর্মীরা প্রায়ই নাস্তা বাদ দেন।
sooner or later | আগে হোক বা পরে | SWD | [Sooner or later], every city will need cleaner transport. | আগে হোক বা পরে, প্রতিটি শহরের পরিচ্ছন্ন যানবাহন লাগবে।
## মাঝারি | পড়াশোনা ও সাফল্য
hit the books | মন দিয়ে পড়তে বসা | SD | I need to [hit the books] because my exam is next week. | আগামী সপ্তাহে পরীক্ষা, তাই মন দিয়ে পড়তে বসতে হবে।
burn the midnight oil | রাত জেগে পড়া বা কাজ করা | SD | She [burned the midnight oil] to finish her thesis. | থিসিস শেষ করতে সে রাত জেগে কাজ করেছিল।
pass with flying colours | দারুণ ভালো ফল করে পাস করা | SD | My brother [passed with flying colours] and won a scholarship. | আমার ভাই দারুণ ফল করে পাস করেছে আর বৃত্তি পেয়েছে।
learn the ropes | নতুন কাজের নিয়মকানুন শেখা | SDL | New employees spend a month [learning the ropes]. | নতুন কর্মীরা এক মাস ধরে কাজের নিয়মকানুন শেখে।
practice makes perfect | চর্চায় সব আয়ত্তে আসে | SD | Speak English every day, because [practice makes perfect]. | প্রতিদিন ইংরেজি বলো, কারণ চর্চায় সব আয়ত্তে আসে।
fall behind | পিছিয়ে পড়া | SWR | Pupils who miss many classes quickly [fall behind]. | যেসব ছাত্র অনেক ক্লাস করে না তারা দ্রুত পিছিয়ে পড়ে।
go the extra mile | দরকারের চেয়ে বেশি চেষ্টা করা | SW | Good teachers [go the extra mile] for weaker students. | ভালো শিক্ষকেরা দুর্বল ছাত্রদের জন্য বাড়তি চেষ্টা করেন।
a quick learner | যে দ্রুত শিখতে পারে | SDL | The manager hired her because she is [a quick learner]. | সে দ্রুত শিখতে পারে বলে ব্যবস্থাপক তাকে নিয়েছেন।
rise to the challenge | কঠিন অবস্থায় যোগ্যতা দেখানো | SW | The young team [rose to the challenge] and won the final. | তরুণ দলটি কঠিন অবস্থায় যোগ্যতা দেখিয়ে ফাইনাল জিতেছে।
put your heart into | মন-প্রাণ দিয়ে করা | SD | He [put his heart into] the project for two years. | সে দুই বছর ধরে প্রকল্পটা মন-প্রাণ দিয়ে করেছে।
the key to success | সাফল্যের চাবিকাঠি | SW | Many people believe that discipline is [the key to success]. | অনেকে মনে করে শৃঙ্খলাই সাফল্যের চাবিকাঠি।
get off to a good start | শুরুটা ভালো হওয়া | SDR | The new school year [got off to a good start]. | নতুন শিক্ষাবর্ষের শুরুটা ভালো হয়েছে।
know something inside out | কোনো কিছু খুঁটিয়ে জানা | SD | Our guide [knew the old town inside out]. | আমাদের গাইড পুরোনো শহরটা খুঁটিয়ে চিনতেন।
think outside the box | গতানুগতিকের বাইরে চিন্তা করা | SW | Art lessons encourage children to [think outside the box]. | শিল্পকলার ক্লাস শিশুদের গতানুগতিকের বাইরে ভাবতে শেখায়।
learn something the hard way | ঠেকে শেখা | SD | I [learned the hard way] that saving files is important. | ফাইল সেভ করা যে জরুরি তা আমি ঠেকে শিখেছি।
## মাঝারি | টাকা ও খরচ
cost an arm and a leg | অনেক দাম হওয়া | SD | A flat in the city centre [costs an arm and a leg]. | শহরের কেন্দ্রে একটা ফ্ল্যাটের অনেক দাম।
make ends meet | কোনোমতে সংসার চালানো | SWR | Many families struggle to [make ends meet] when prices rise. | দাম বাড়লে অনেক পরিবার সংসার চালাতে হিমশিম খায়।
break the bank | সাধ্যের বাইরে খরচ হওয়া | SD | You can eat well here without [breaking the bank]. | সাধ্যের বাইরে খরচ না করেও এখানে ভালো খাওয়া যায়।
tighten your belt | খরচ কমিয়ে চলা | SW | We had to [tighten our belts] after my father retired. | বাবা অবসর নেওয়ার পর আমাদের খরচ কমিয়ে চলতে হয়েছিল।
save for a rainy day | বিপদের দিনের জন্য টাকা জমানো | SD | My grandmother always told us to [save for a rainy day]. | দাদি সবসময় বিপদের দিনের জন্য টাকা জমাতে বলতেন।
value for money | দামের তুলনায় ভালো জিনিস | SWL | This student hostel offers excellent [value for money]. | দামের তুলনায় এই ছাত্রাবাসটা দারুণ।
be broke | হাতে একদম টাকা না থাকা | SD | By the end of the month I [am broke]. | মাসের শেষে আমার হাতে একদম টাকা থাকে না।
a waste of money | টাকার অপচয় | SWD | Some critics say that space travel is [a waste of money]. | কিছু সমালোচক বলেন, মহাকাশ ভ্রমণ টাকার অপচয়।
pay through the nose | অন্যায্য রকম বেশি দাম দেওয়া | SD | Tourists often [pay through the nose] for a short taxi ride. | পর্যটকেরা প্রায়ই অল্প পথের ট্যাক্সিতে অনেক বেশি দাম দেন।
a drop in the ocean | দরকারের তুলনায় খুব সামান্য | SWR | The donation was [a drop in the ocean] compared with the cost. | খরচের তুলনায় দানটা খুব সামান্য ছিল।
live beyond your means | আয়ের চেয়ে বেশি খরচ করে চলা | SW | Credit cards tempt people to [live beyond their means]. | ক্রেডিট কার্ড মানুষকে আয়ের চেয়ে বেশি খরচে লোভ দেখায়।
dirt cheap | পানির দামে, খুব সস্তা | SD | Second-hand books are [dirt cheap] at this market. | এই বাজারে পুরোনো বই পানির দামে পাওয়া যায়।
foot the bill | সবার খরচ দেওয়া | SR | Taxpayers will [foot the bill] for the new stadium. | নতুন স্টেডিয়ামের খরচ করদাতারাই দেবে।
in the red | দেনায়, লোকসানে | SRW | The company has been [in the red] for three years. | কোম্পানিটি তিন বছর ধরে লোকসানে আছে।
money doesn't grow on trees | টাকা গাছে ধরে না | SD | Switch off the light, because [money doesn't grow on trees]. | বাতিটা বন্ধ করো, টাকা তো গাছে ধরে না।
## মাঝারি | মানুষ ও সম্পর্ক
get along like a house on fire | খুব দ্রুত দারুণ বন্ধুত্ব হওয়া | SD | My sister and her roommate [get along like a house on fire]. | আমার বোন আর তার রুমমেটের দারুণ বন্ধুত্ব।
see eye to eye | একমত হওয়া | SW | My parents and I do not always [see eye to eye] on careers. | পেশা নিয়ে বাবা-মা আর আমি সবসময় একমত হই না।
have a lot in common | অনেক মিল থাকা | SD | We became friends because we [have a lot in common]. | আমাদের অনেক মিল আছে বলে আমরা বন্ধু হয়েছি।
a shoulder to cry on | দুঃখের সময় পাশে থাকার মানুষ | SD | My best friend has always been [a shoulder to cry on]. | দুঃখের সময় আমার সেরা বন্ধু সবসময় পাশে থেকেছে।
through thick and thin | সুখে-দুঃখে সব সময় | SD | They have supported each other [through thick and thin]. | তারা সুখে-দুঃখে একে অন্যের পাশে থেকেছে।
run in the family | বংশে থাকা | SDR | A talent for music [runs in the family]. | গানের প্রতিভাটা তাদের বংশেই আছে।
look up to | কাউকে শ্রদ্ধা করা, আদর্শ মানা | SW | Many children [look up to] famous athletes. | অনেক শিশু বিখ্যাত খেলোয়াড়দের আদর্শ মানে।
follow in someone's footsteps | কারও পথ অনুসরণ করা | SD | She [followed in her mother's footsteps] and became a doctor. | সে মায়ের পথ অনুসরণ করে ডাক্তার হয়েছে।
the black sheep of the family | পরিবারের ব্যতিক্রমী, বদনামের মানুষ | SD | My uncle was [the black sheep of the family]. | আমার চাচা ছিলেন পরিবারের বদনামের মানুষ।
a people person | যে মানুষের সাথে মিশতে ভালোবাসে | SD | You need to be [a people person] to work in a hotel. | হোটেলে কাজ করতে মানুষের সাথে মিশতে ভালোবাসতে হয়।
have a heart of gold | খুব দয়ালু মনের হওয়া | SD | Our neighbour looks strict, but he [has a heart of gold]. | প্রতিবেশীকে কড়া মনে হলেও তিনি খুব দয়ালু।
speak highly of | কারও খুব প্রশংসা করা | SDW | All her former students [speak highly of] her. | তাঁর সব পুরোনো ছাত্র তাঁর খুব প্রশংসা করে।
turn a blind eye to | দেখেও না দেখার ভান করা | WSR | Officials often [turn a blind eye to] illegal parking. | কর্মকর্তারা প্রায়ই অবৈধ পার্কিং দেখেও না দেখার ভান করেন।
give someone the cold shoulder | কাউকে ইচ্ছা করে এড়িয়ে চলা | SD | He [gave me the cold shoulder] after our argument. | তর্কের পর সে আমাকে ইচ্ছা করে এড়িয়ে চলত।
bring out the best in | কারও ভেতরের সেরাটা বের করে আনা | SW | A good coach [brings out the best in] every player. | ভালো কোচ প্রতিটি খেলোয়াড়ের সেরাটা বের করে আনেন।
## মাঝারি | সমস্যা ও সমাধান
in hot water | ঝামেলায় | SD | He was [in hot water] for missing the deadline. | সময়মতো জমা না দেওয়ায় সে ঝামেলায় পড়েছিল।
the tip of the iceberg | বড় সমস্যার সামান্য দৃশ্যমান অংশ | WSR | The reported cases are only [the tip of the iceberg]. | যেসব ঘটনা জানা গেছে তা বড় সমস্যার সামান্য অংশ।
a vicious circle | যে সমস্যা ঘুরে ঘুরে নিজেকেই বাড়ায় | WR | Poverty and poor education form [a vicious circle]. | দারিদ্র্য আর দুর্বল শিক্ষা একে অন্যকে বাড়িয়েই চলে।
nip something in the bud | শুরুতেই থামিয়ে দেওয়া | SW | Schools should [nip bullying in the bud]. | স্কুলগুলোর উচিত উত্ত্যক্ত করা শুরুতেই থামানো।
a blessing in disguise | প্রথমে খারাপ মনে হলেও পরে ভালো হওয়া | SW | Losing that job was [a blessing in disguise]. | চাকরিটা হারানো শেষে আমার ভালোর জন্যই হয়েছিল।
back to square one | আবার শুরু থেকে | SD | The plan failed, so we are [back to square one]. | পরিকল্পনা ব্যর্থ, তাই আবার শুরু থেকে করতে হবে।
get to the bottom of | আসল কারণ খুঁজে বের করা | SR | Investigators want to [get to the bottom of] the accident. | তদন্তকারীরা দুর্ঘটনার আসল কারণ বের করতে চান।
the last straw | সহ্যের শেষ সীমা ভাঙা ঘটনা | SD | The third delay was [the last straw], so we asked for a refund. | তৃতীয়বার দেরিটা সহ্যের সীমা ছাড়াল, তাই টাকা ফেরত চাইলাম।
make matters worse | অবস্থা আরও খারাপ করা | WSR | To [make matters worse], the only bridge was closed. | অবস্থা আরও খারাপ হলো, কারণ একমাত্র সেতুটিও বন্ধ ছিল।
bite the bullet | কষ্টকর হলেও মেনে নিয়ে করা | SD | I [bit the bullet] and told my boss the truth. | কষ্ট হলেও আমি বসকে সত্যিটা বলে দিলাম।
cut corners | তাড়াতাড়ি বা সস্তায় করতে গিয়ে মান কমানো | WSR | Builders who [cut corners] put lives at risk. | যেসব নির্মাতা মান কমিয়ে কাজ সারে তারা জীবনের ঝুঁকি তৈরি করে।
find a way around | কোনো বাধা এড়িয়ে উপায় বের করা | SDW | Engineers [found a way around] the shortage of steel. | প্রকৌশলীরা ইস্পাতের ঘাটতি এড়ানোর উপায় বের করেছেন।
play with fire | জেনেশুনে বিপদের ঝুঁকি নেওয়া | SD | Drivers who text while driving are [playing with fire]. | গাড়ি চালানোর সময় যারা মেসেজ লেখে তারা বিপদ নিয়ে খেলছে।
a recipe for disaster | যা নিশ্চিত বিপদ ডেকে আনে | SW | Tired drivers and icy roads are [a recipe for disaster]. | ক্লান্ত চালক আর বরফঢাকা রাস্তা মানেই নিশ্চিত বিপদ।
light at the end of the tunnel | কঠিন সময়ের শেষে আশার আলো | SR | After two hard years, there is [light at the end of the tunnel]. | কঠিন দুই বছর পর আশার আলো দেখা যাচ্ছে।
## Advanced | সিদ্ধান্ত ও মত
sit on the fence | কোনো পক্ষ না নেওয়া | SW | On this issue, politicians tend to [sit on the fence]. | এই বিষয়ে রাজনীতিবিদেরা সাধারণত কোনো পক্ষ নেন না।
weigh up the pros and cons | ভালো-মন্দ দুই দিক বিচার করা | SW | Students should [weigh up the pros and cons] before studying abroad. | বিদেশে পড়ার আগে শিক্ষার্থীদের ভালো-মন্দ বিচার করা উচিত।
play devil's advocate | তর্কের খাতিরে উল্টো মত দেওয়া | S | Let me [play devil's advocate] and defend private cars. | তর্কের খাতিরে আমি একটু ব্যক্তিগত গাড়ির পক্ষে বলি।
be in two minds about | দ্বিধায় থাকা | SD | I [am in two minds about] accepting the offer. | প্রস্তাবটা নেব কি না তা নিয়ে আমি দ্বিধায় আছি।
take something with a pinch of salt | পুরোপুরি বিশ্বাস না করে শোনা | SR | We should [take online reviews with a pinch of salt]. | অনলাইন রিভিউ পুরোপুরি বিশ্বাস করা উচিত নয়।
the bottom line is | আসল কথা হলো | SD | [The bottom line is] that public transport must be affordable. | আসল কথা হলো গণপরিবহন সাধ্যের মধ্যে হতে হবে।
a double-edged sword | যার ভালো ও খারাপ দুই দিকই ধারালো | SWR | Social media is [a double-edged sword] for young people. | তরুণদের জন্য সামাজিক মাধ্যমের ভালো-খারাপ দুটোই প্রবল।
hit the nail on the head | একদম ঠিক কথাটা বলা | SD | The reporter [hit the nail on the head] with that question. | ওই প্রশ্নে সাংবাদিক একদম আসল জায়গায় হাত দিয়েছেন।
jump to conclusions | না জেনে সিদ্ধান্তে পৌঁছানো | SWD | Researchers must not [jump to conclusions] after one experiment. | একটা পরীক্ষার পরই গবেষকদের সিদ্ধান্তে পৌঁছানো উচিত নয়।
beat around the bush | আসল কথা না বলে ঘুরিয়ে বলা | SD | Stop [beating around the bush] and tell me the price. | ঘুরিয়ে না বলে দামটা বলো।
a no-brainer | ভাবার দরকার নেই এমন সহজ সিদ্ধান্ত | SD | Taking the free training was [a no-brainer]. | বিনামূল্যের প্রশিক্ষণটা নেওয়া ভাবার মতো বিষয়ই ছিল না।
have second thoughts | আগের সিদ্ধান্ত নিয়ে আবার ভাবা | SDL | She is [having second thoughts] about selling her car. | গাড়ি বিক্রির সিদ্ধান্ত নিয়ে সে আবার ভাবছে।
stick to your guns | নিজের মতে অটল থাকা | SR | The mayor [stuck to her guns] despite strong criticism. | তীব্র সমালোচনার পরও মেয়র নিজের মতে অটল ছিলেন।
the best of both worlds | দুই দিকেরই সুবিধা | SW | Living in a suburb offers [the best of both worlds]. | শহরতলিতে থাকলে দুই দিকেরই সুবিধা পাওয়া যায়।
leave no stone unturned | কোনো চেষ্টা বাকি না রাখা | SR | The police [left no stone unturned] in the search. | খোঁজার কাজে পুলিশ কোনো চেষ্টা বাকি রাখেনি।
## Advanced | Speaking Part 3 এর জন্য
a gap in the market | বাজারে এমন চাহিদা যা কেউ মেটাচ্ছে না | SWR | The young owner saw [a gap in the market] for healthy snacks. | তরুণ মালিক বুঝলেন স্বাস্থ্যকর নাস্তার চাহিদা কেউ মেটাচ্ছে না।
keep up with the times | যুগের সাথে তাল মেলানো | SW | Museums must [keep up with the times] to attract young visitors. | তরুণদের টানতে জাদুঘরকে যুগের সাথে তাল মেলাতে হবে।
a stone's throw from | খুব কাছে | SDL | Our flat is [a stone's throw from] the beach. | আমাদের ফ্ল্যাট সৈকতের খুব কাছে।
off the beaten track | লোকজন কম যায় এমন জায়গায় | SRL | I prefer small villages that are [off the beaten track]. | লোকজন কম যায় এমন ছোট গ্রাম আমার বেশি পছন্দ।
the rat race | টাকা ও পদের পেছনে অন্তহীন ছোটাছুটি | SW | Many people leave the city to escape [the rat race]. | এই অন্তহীন ছোটাছুটি থেকে বাঁচতে অনেকে শহর ছাড়ে।
a breath of fresh air | নতুন আর সতেজ কিছু | SD | Her ideas were [a breath of fresh air] in a boring meeting. | একঘেয়ে সভায় তার ভাবনাগুলো সতেজ লেগেছিল।
be glued to | কোনো কিছুতে চোখ আটকে থাকা | SD | Teenagers [are glued to] their phones all day. | কিশোরেরা সারাদিন ফোনে চোখ আটকে রাখে।
broaden your horizons | জ্ঞান ও অভিজ্ঞতার সীমা বাড়ানো | SW | Travelling alone can [broaden your horizons]. | একা ভ্রমণ জ্ঞান ও অভিজ্ঞতার সীমা বাড়াতে পারে।
have a soft spot for | কোনো কিছুর প্রতি বিশেষ দুর্বলতা থাকা | SD | I [have a soft spot for] old Bengali films. | পুরোনো বাংলা ছবির প্রতি আমার বিশেষ দুর্বলতা আছে।
stand out from the crowd | ভিড়ের মধ্যে আলাদা করে চোখে পড়া | SW | A second language helps graduates [stand out from the crowd]. | দ্বিতীয় ভাষা স্নাতকদের ভিড়ে আলাদা করে তোলে।
recharge your batteries | বিশ্রাম নিয়ে আবার শক্তি ফেরানো | SD | A short holiday helps me [recharge my batteries]. | ছোট একটা ছুটি আমাকে আবার শক্তি ফেরাতে সাহায্য করে।
be hooked on | কোনো কিছুর নেশা হয়ে যাওয়া | SD | My nephew [is hooked on] computer games. | আমার ভাগ্নের কম্পিউটার গেমের নেশা হয়ে গেছে।
food for thought | ভাবার মতো বিষয় | SR | The documentary gave the audience [food for thought]. | তথ্যচিত্রটি দর্শকদের ভাবার মতো বিষয় দিয়েছে।
go viral | অনলাইনে দ্রুত ছড়িয়ে পড়া | SRW | A video of the rescue [went viral] within hours. | উদ্ধারের একটা ভিডিও কয়েক ঘণ্টায় ছড়িয়ে পড়ে।
take something for granted | কোনো কিছুর কদর না করা, স্বাভাবিক ধরে নেওয়া | SWR | People in rich countries [take clean water for granted]. | ধনী দেশের মানুষ পরিষ্কার পানিকে স্বাভাবিক ধরে নেয়।
## Advanced | Reading ও খবরের কাগজে
pave the way for | কোনো কিছুর পথ তৈরি করা | WR | Early computers [paved the way for] modern smartphones. | প্রথম দিকের কম্পিউটার আধুনিক স্মার্টফোনের পথ তৈরি করে।
a turning point | মোড় ঘোরানো সময় | WR | The invention of printing was [a turning point] in history. | মুদ্রণের আবিষ্কার ছিল ইতিহাসের মোড় ঘোরানো সময়।
in its infancy | একদম শুরুর পর্যায়ে | WR | In 1990 the internet was still [in its infancy]. | ১৯৯০ সালে ইন্টারনেট একদম শুরুর পর্যায়ে ছিল।
a bone of contention | বিবাদের বিষয় | R | Water has long been [a bone of contention] between the two regions. | পানি বহুদিন ধরে দুই অঞ্চলের বিবাদের বিষয়।
gain ground | ধীরে ধীরে জনপ্রিয় হওয়া | WR | The idea of a four-day week is [gaining ground]. | সপ্তাহে চার দিন কাজের ধারণাটা জনপ্রিয় হচ্ছে।
in the wake of | কোনো ঘটনার পরপরই, তার ফলে | WR | New safety rules were introduced [in the wake of] the fire. | আগুনের ঘটনার পর নতুন নিরাপত্তা নিয়ম চালু হয়।
by trial and error | বারবার চেষ্টা ও ভুল করে শিখে | WR | The first pilots learned [by trial and error]. | প্রথম দিকের বৈমানিকেরা চেষ্টা আর ভুল করে শিখতেন।
a rule of thumb | মোটামুটি কাজ চলার নিয়ম | SR | As [a rule of thumb], save ten per cent of your income. | মোটামুটি নিয়ম হলো আয়ের দশ শতাংশ জমানো।
come to a standstill | পুরোপুরি থেমে যাওয়া | WRS | Traffic [came to a standstill] because of the storm. | ঝড়ের কারণে যান চলাচল পুরোপুরি থেমে যায়।
in the long run | শেষ বিচারে, দীর্ঘ মেয়াদে | WSR | Solar panels save money [in the long run]. | দীর্ঘ মেয়াদে সৌর প্যানেল টাকা বাঁচায়।
the driving force behind | কোনো কিছুর মূল চালিকা শক্তি | WR | Cheap labour was [the driving force behind] the boom. | সস্তা শ্রম ছিল এই উন্নতির মূল চালিকা শক্তি।
strike a balance between | দুইয়ের মধ্যে ভারসাম্য রাখা | WS | Employees find it hard to [strike a balance between] work and family. | কর্মীদের জন্য কাজ ও পরিবারের ভারসাম্য রাখা কঠিন।
fall on deaf ears | কেউ কানে না তোলা | R | The scientists' warnings [fell on deaf ears]. | বিজ্ঞানীদের সতর্কবার্তা কেউ কানে তোলেনি।
open the door to | নতুন সুযোগ তৈরি করা | WSR | A degree can [open the door to] a better career. | একটা ডিগ্রি ভালো পেশার সুযোগ তৈরি করতে পারে।
stand the test of time | বহুদিন পরও টিকে থাকা | WR | Few buildings from that period have [stood the test of time]. | ওই সময়ের খুব কম ভবনই এতদিন টিকে আছে।
`;
