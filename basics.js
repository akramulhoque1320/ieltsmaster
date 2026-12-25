// Grammar for someone starting from zero. Same line format as grammar.js
const BASICS_RAW = `
# base | 🌱 | Sentence এর ভিত্তি
> English sentence এর ক্রম: কে + কাজ + কী। বাংলায় কাজ শেষে, English এ মাঝে => I eat rice. => আমি ভাত খাই।
> am/is/are: I am, he/she/it is, you/we/they are => She is a student. => সে একজন ছাত্রী।
> আছে বোঝাতে: I/you/we/they have, he/she/it has => He has a car. => তার একটি গাড়ি আছে।
> না বলতে: am/is/are + not, অন্য কাজে do not / does not + V1 => I do not smoke. => আমি ধূমপান করি না।
> প্রশ্ন করতে: Is/Are/Do/Does সামনে আসে => Do you like tea? => তুমি কি চা পছন্দ করো?
> কোথাও কিছু আছে: There is + একটা, There are + অনেক => There are two windows. => দুইটি জানালা আছে।
> noun = নাম, verb = কাজ, adjective = কেমন, adverb = কীভাবে => A careful driver drives carefully. => সাবধানী চালক সাবধানে গাড়ি চালায়।
## 1 | am, is, are, have, has
m | She _____ a teacher. | is | am ; are ; have | she এর সাথে is।
m | I _____ from Bangladesh. | am | is ; are ; be | I এর সাথে am।
m | They _____ my friends. | are | is ; am ; has | they এর সাথে are।
g | He ___ two brothers. (আছে) | has | he এর সাথে has।
b | English করো: আমি একজন ছাত্র। | I am a student | I + am + a + noun।
m | "আমার একটি বই আছে।" এর English কোনটি? | I have a book. | I has a book. ; I am a book. ; My have a book. | I এর সাথে have।
a | My name [is] Karim. | আমার নাম করিম। | name একবচন, তাই is।
g | We ___ happy today. | are | we এর সাথে are।
b | English করো: সে (মেয়ে) খুব ব্যস্ত। | She is very busy | she + is + adjective।
m | There _____ a bank near my house. | is | are ; have ; am | একটা জিনিস, তাই There is।
g | There ___ twenty students in the class today. | are | অনেক, তাই There are।
b | English করো: আমাদের একটি ছোট বাড়ি আছে। | We have a small house | we + have, adjective আগে noun পরে।
a | The shops [are] open on Sunday. | রবিবার দোকানগুলো খোলা থাকে। | shops বহুবচন।
m | "It is cold today." এর বাংলা কোনটি? | আজ ঠান্ডা। | আজ ঠান্ডা ছিল। ; আজ ঠান্ডা নয়। ; আজ কি ঠান্ডা? | It is + adjective।
m | কোন sentence টা ঠিক? | My father has a shop. | My father have a shop. ; My father is a shop. ; My father a shop has. | father = he, তাই has। ক্রম: কে + কাজ + কী।
## 2 | প্রতিদিনের কাজ, না, প্রশ্ন
m | He _____ to school every day. | goes | go ; going ; is go | he এর সাথে verb এ s/es।
g | I ___ (not like) fish. | do not like = don't like | I এর সাথে do not।
b | English করো: আমি সকালে চা পান করি। | I drink tea in the morning = in the morning I drink tea | কে + কাজ + কী + কখন।
m | _____ you speak English? | Do | Are ; Does ; Is | you এর সাথে Do।
m | She _____ eat meat. | does not | do not ; is not ; not | she এর সাথে does not, তারপর V1।
g | ___ he live in Dhaka? | Does | he এর সাথে Does।
a | The bus [leaves] at seven o'clock. | বাসটি সাতটায় ছাড়ে। | bus একবচন, তাই leaves।
m | "তুমি কোথায় থাকো?" এর English কোনটি? | Where do you live? | Where you live? ; Where are you live? ; Where does you live? | wh-word + do + you + V1।
b | English করো: সে (ছেলে) একটি ব্যাংকে কাজ করে। | He works in a bank | he, তাই works।
g | My sister ___ (watch) television at night. | watches | sister = she, ch এর পরে es।
m | What time _____ the class start? | does | do ; is ; are | class একবচন, তাই does।
b | English করো: তুমি কি চা পছন্দ করো? | Do you like tea | প্রশ্নে Do সামনে।
a | We [do not have] any tickets left. | আমাদের কোনো টিকিট বাকি নেই। | we এর সাথে do not + have।
m | "Is he your brother?" এর বাংলা কোনটি? | সে কি তোমার ভাই? | সে তোমার ভাই। ; তোমার ভাই কোথায়? ; সে তোমার ভাই নয়। | Is সামনে এলে প্রশ্ন।
m | কোন sentence টা ঠিক? | They do not work on Friday. | They does not work on Friday. ; They are not work on Friday. ; They not work on Friday. | they এর সাথে do not + V1।
## 3 | Noun, verb, adjective, adverb
m | "The beautiful garden attracts visitors." এখানে adjective কোনটি? | beautiful | garden ; attracts ; visitors | garden কেমন? beautiful।
m | "She speaks slowly." এখানে adverb কোনটি? | slowly | She ; speaks ; কোনোটিই নয় | কীভাবে বলে? slowly।
g | He is a ___ driver. (careful / carefully) | careful | noun (driver) এর আগে adjective।
b | English করো: সে (মেয়ে) সুন্দর করে লেখে। | She writes beautifully | verb কে বোঝায় adverb।
m | "happy" এর noun কোনটি? | happiness | happily ; happier ; happiest | -ness দিয়ে noun।
m | "decide" এর noun কোনটি? | decision | decisive ; decided ; deciding to | -sion দিয়ে noun। Reading এ শব্দের রূপ বদলে আসে।
g | The students worked ___. (quiet / quietly) | quietly | কীভাবে কাজ করল? adverb।
a | It is an [important] question. | এটি একটি গুরুত্বপূর্ণ প্রশ্ন। | noun এর আগে adjective।
b | English করো: এটি একটি কঠিন পরীক্ষা। | This is a difficult exam = this exam is a difficult | adjective + noun।
m | "develop" এর noun কোনটি? | development | developed ; developing ; develops | -ment দিয়ে noun।
g | Good health is a great ___. (rich / richness / wealth: সম্পদ) | wealth | a great এর পরে noun লাগে, অর্থ সম্পদ।
m | The soup smells _____. | good | well ; goodly ; best of | smell, look, taste, feel এর পরে adjective।
b | English করো: তারা দ্রুত দৌড়ায়। | They run fast | fast এর adverb রূপও fast।
a | The [safety] of children is our first concern. | শিশুদের নিরাপত্তা আমাদের প্রথম চিন্তা। | safe এর noun safety।
m | কোন sentence টা ঠিক? | He plays football well. | He plays football good. ; He plays well football. ; He play football well. | কাজ কেমন হয় বোঝাতে well, object এর পরে বসে।
# art | 🅰️ | Article, Pronoun, Number
> a: ব্যঞ্জন ধ্বনির আগে, an: স্বর ধ্বনির আগে (বানান নয়, উচ্চারণ দেখো) => a book, an hour, a university => একটি বই, এক ঘণ্টা, একটি বিশ্ববিদ্যালয়
> the: কোনটা সেটা জানা থাকলে, বা জগতে একটাই থাকলে => The sun is hot. => সূর্য গরম।
> সাধারণভাবে বহুবচন বা uncountable noun বললে article লাগে না => Water is important. => পানি গুরুত্বপূর্ণ।
> Pronoun: I-me-my, he-him-his, she-her-her, they-them-their, we-us-our => They love their school. => তারা তাদের স্কুল ভালোবাসে।
> বহুবচন: s/es, y → ies, কিছু আলাদা: child-children, man-men, person-people => two children => দুইটি শিশু
> many + গোনা যায়, much + গোনা যায় না => many books, much water => অনেক বই, অনেক পানি
> few/fewer + গোনা যায়, little/less + গোনা যায় না => few cars, little time => অল্প গাড়ি, অল্প সময়
## 1 | a, an, the
m | He is _____ honest man. | an | a ; the most ; কিছু লাগবে না | honest এর h উচ্চারণ হয় না, স্বর ধ্বনি, তাই an।
m | She studies at _____ university in London. | a | an ; much ; কিছু লাগবে না | university এর শুরু "ইউ" ধ্বনি, তাই a।
m | _____ earth moves round the sun. | The | A ; An ; Some | পৃথিবী একটাই, তাই The।
g | I waited for ___ hour. (a / an) | an | hour এর h উচ্চারণ হয় না।
b | English করো: আমার একটি ছাতা দরকার। | I need an umbrella | umbrella স্বর ধ্বনি, তাই an।
a | Is there [a bank] near the station? | স্টেশনের কাছে কি কোনো ব্যাংক আছে? | প্রথমবার বলা হচ্ছে, তাই a।
m | I bought a book. _____ book is about history. | The | A ; An ; Many | দ্বিতীয়বার, এখন জানা বই, তাই The।
m | _____ is good for health. (সাধারণভাবে দুধ) | Milk | A milk ; The milks ; An milk | সাধারণভাবে uncountable, article লাগে না।
g | Dhaka is ___ capital of Bangladesh. | the | রাজধানী একটাই, তাই the।
b | English করো: সে (ছেলে) একজন প্রকৌশলী। | He is an engineer | engineer স্বর ধ্বনি, তাই an। পেশার আগে a/an লাগে।
m | "তিনি হাসপাতালের সবচেয়ে ভালো ডাক্তার।" এর English কোনটি? | She is the best doctor in the hospital. | She is best doctor in the hospital. ; She is a best doctor in the hospital. ; She is the best doctor in hospital a. | best এর আগে the।
a | We crossed [the river] by boat. | আমরা নৌকায় নদী পার হয়েছিলাম। | নির্দিষ্ট নদী, তাই the।
g | My uncle bought ___ old car. (a / an) | an | ঠিক পরের শব্দ old, স্বর ধ্বনি।
b | English করো: জীবন ছোট। | Life is short | সাধারণভাবে life এ article লাগে না।
m | কোন sentence টা ঠিক? | He goes to school by bus. | He goes to the school by a bus. ; He goes to a school by the bus. ; He goes to school by the bus. | পড়তে যাওয়া = go to school, যানবাহন = by bus, article ছাড়া।
## 2 | Pronoun
m | This is Rahim. _____ is my friend. | He | Him ; His ; Her | কাজ করছে যে (subject), তাই He।
m | I know Rina. I like _____. | her | she ; hers ; his | verb এর পরে object রূপ her।
g | We love ___ country. (আমাদের) | our | আমাদের = our + noun।
b | English করো: তারা আমাকে সাহায্য করেছিল। | They helped me | me = আমাকে।
a | The students left [their] bags in the hall. | ছাত্ররা তাদের ব্যাগ হলে রেখে গেছে। | their = তাদের। there এর সাথে গুলিয়ো না।
m | The dog hurt _____ leg. | its | it's ; it ; their's | its = তার। it's মানে it is।
m | This book is not yours, it is _____. | mine | my ; me ; I | পরে noun নেই, তাই mine।
g | She made the cake by ___. (নিজে) | herself | she → herself।
b | English করো: তার (ছেলে) নাম রফিক। | His name is Rafiq | his + noun।
m | "এই জুতাগুলো আমার।" এর English কোনটি? | These shoes are mine. | This shoes are mine. ; These shoes is mine. ; These shoes are my. | shoes বহুবচন, তাই These ও are।
m | _____ cars over there are expensive. | Those | That ; This ; Them | দূরে ও বহুবচন, তাই Those।
g | Please give ___ the form. (আমাদেরকে) | us | verb এর পরে us।
a | You should bring [your own] lunch. | তোমার নিজের দুপুরের খাবার আনতে হবে। | your own = তোমার নিজের।
b | English করো: আমি তাকে (মেয়ে) চিনি। | I know her | her = তাকে।
m | কোন sentence টা ঠিক? | My brother and I went home. | My brother and me went home. ; Me and my brother went home. ; My brother and mine went home. | subject এ I বসে।
## 3 | একবচন, বহুবচন, many, much
m | Two _____ were playing in the park. | children | childs ; childrens ; child | child এর বহুবচন children।
m | How _____ water do you drink? | much | many ; few ; a number of | water গোনা যায় না, তাই much।
g | There are too ___ cars on the road. (many / much) | many | cars গোনা যায়।
b | English করো: অনেক মানুষ শহরে থাকে। | Many people live in cities = in cities live many people | people বহুবচন, তাই live।
a | The price includes three [meals] a day. | দামের মধ্যে দিনে তিন বেলা খাবার আছে। | three এর পরে s দিতে ভুলো না। Listening এ s বাদ গেলে নম্বর কাটে।
m | "city" এর বহুবচন কোনটি? | cities | citys ; cityes ; citie | y → ies।
g | I have very ___ time today. (few / little) | little | time গোনা যায় না।
m | _____ people visited the museum this year than last year. | Fewer | Less ; Little ; Much | people গোনা যায়, than আছে, তাই Fewer।
b | English করো: আমার কিছু তথ্য দরকার। | I need some information | information এ কখনো s হয় না।
m | "He gave me three pieces of advice." এর বাংলা কোনটি? | সে আমাকে তিনটি পরামর্শ দিয়েছিল। | সে আমাকে তিনটি টুকরা দিয়েছিল। ; আমি তাকে তিনটি পরামর্শ দিয়েছিলাম। ; সে আমার কাছে তিনবার এসেছিল। | advice গোনা যায় না, তাই pieces of advice।
g | Five ___ (woman) work in this office. | women | woman → women।
a | Please fill in both [forms] before Friday. | শুক্রবারের আগে দুটি ফরমই পূরণ করুন। | both = দুটি, তাই forms।
b | English করো: আমার বেশি টাকা নেই। | I do not have much money | money গোনা যায় না, তাই much।
m | There is _____ milk in the fridge. | some | many ; a ; few | milk গোনা যায় না।
m | কোন sentence টা ঠিক? | I have a lot of homework. | I have a lot of homeworks. ; I have many homework. ; I have a homeworks. | homework গোনা যায় না।
`;
