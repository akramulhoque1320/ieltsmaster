// Grammar for someone starting from zero. Same line format as grammar.js
const BASICS_RAW = `
# base | 🌱 | Sentence এর ভিত্তি
> English sentence এর ক্রম: কে + কাজ + কী। বাংলায় কাজ শেষে, English এ মাঝে => Many people use public transport. => অনেক মানুষ গণপরিবহন ব্যবহার করে।
> am/is/are: I am, he/she/it is, you/we/they are => Education is important. => শিক্ষা গুরুত্বপূর্ণ।
> আছে বোঝাতে: I/you/we/they have, he/she/it has => The city has a new airport. => শহরটিতে একটি নতুন বিমানবন্দর আছে।
> না বলতে: am/is/are + not, অন্য কাজে do not / does not + V1 => Many families do not own a car. => অনেক পরিবারের গাড়ি নেই।
> প্রশ্ন করতে: Is/Are/Do/Does সামনে আসে => Do you work or study? => তুমি কাজ করো না পড়ো?
> কোথাও কিছু আছে: There is + একটা, There are + অনেক => There are two main reasons for this. => এর দুটি প্রধান কারণ আছে।
> noun = নাম, verb = কাজ, adjective = কেমন, adverb = কীভাবে => Rapid growth affects cities; cities grow rapidly. => দ্রুত বৃদ্ধি শহরে প্রভাব ফেলে; শহর দ্রুত বাড়ে।
## 1 | am, is, are, have, has
m | Air pollution _____ a serious problem in many cities. | is | am ; are ; have | pollution একবচন, তাই is।
m | Speaking Part 1: I _____ a student at a university in Dhaka. | am | is ; are ; be | I এর সাথে am।
m | Electric cars _____ better for the environment. | are | is ; am ; has | cars বহুবচন, তাই are।
g | The report ___ three main sections. (আছে) | has | report একবচন, তাই has।
b | English করো: আমি দ্বিতীয় বর্ষের ছাত্র। | I am a second year student | I + am + a + noun।
m | "আমাদের আরও সময় আছে।" এর English কোনটি? | We have more time. | We has more time. ; We are more time. ; Our have more time. | we এর সাথে have।
a | The main entrance [is] next to the car park. | প্রধান প্রবেশপথটি পার্কিং এর পাশে। | entrance একবচন, তাই is।
g | Most visitors ___ happy with the service. | are | visitors বহুবচন, তাই are।
b | English করো: এই সমস্যাটি খুব গুরুতর। | This problem is very serious | this problem + is + adjective।
m | There _____ a clear link between diet and health. | is | are ; have ; am | একটা জিনিস (link), তাই There is।
g | There ___ several advantages of living in a city. | are | advantages বহুবচন, তাই There are।
b | English করো: অনেক শহরে যানজটের সমস্যা আছে। | Many cities have a traffic problem | cities বহুবচন, তাই have।
a | The guided tours [are] free for children under twelve. | বারো বছরের কম বয়সীদের জন্য গাইডসহ ভ্রমণ বিনামূল্যে। | tours বহুবচন।
m | "The results are surprising." এর বাংলা কোনটি? | ফলাফলগুলো বিস্ময়কর। | ফলাফলগুলো বিস্ময়কর ছিল। ; ফলাফলগুলো বিস্ময়কর নয়। ; ফলাফলগুলো কি বিস্ময়কর? | results + are + adjective।
m | কোন sentence টা ঠিক? | The university has a large library. | The university have a large library. ; The university is a large library with. ; The university a large library has. | university একবচন, তাই has। ক্রম: কে + কাজ + কী।
## 2 | প্রতিদিনের কাজ, না, প্রশ্ন
m | She _____ to work by train every day. | travels | travel ; travelling ; is travel | she এর সাথে verb এ s।
g | Speaking: I ___ (not like) crowded places. | do not like = don't like | I এর সাথে do not।
b | English করো: আমি সন্ধ্যায় গ্রন্থাগারে পড়ি। | I study in the library in the evening = in the evening I study in the library | কে + কাজ + কোথায় + কখন।
m | Speaking Part 1: _____ you prefer reading books or watching films? | Do | Are ; Does ; Is | you এর সাথে Do।
m | The survey _____ include people under eighteen. | does not | do not ; is not ; not | survey একবচন: does not, তারপর V1।
g | ___ the ticket include lunch? | Does | ticket একবচন, তাই Does।
a | The airport bus [leaves] every thirty minutes. | বিমানবন্দরের বাস প্রতি ত্রিশ মিনিটে ছাড়ে। | bus একবচন, তাই leaves।
m | "অধিকাংশ মানুষ কোথায় কাজ করে?" এর English কোনটি? | Where do most people work? | Where most people work? ; Where are most people work? ; Where does most people work? | wh-word + do + subject + V1।
b | English করো: রেখাচিত্রটি জনসংখ্যার পরিবর্তন দেখায়। | The line graph shows changes in population | graph একবচন, তাই shows।
g | The average teenager ___ (watch) videos for two hours a day. | watches | teenager একবচন, ch এর পরে es।
m | What time _____ the lecture start? | does | do ; is ; are | lecture একবচন, তাই does।
b | English করো: তুমি কি শহরে থাকতে পছন্দ করো? | Do you like living in a city | প্রশ্নে Do সামনে, like + V-ing।
a | We [do not have] any rooms available this weekend. | এই সপ্তাহান্তে আমাদের কোনো ঘর খালি নেই। | we এর সাথে do not + have।
m | "Is the museum open on Mondays?" এর বাংলা কোনটি? | জাদুঘরটি কি সোমবার খোলা থাকে? | জাদুঘরটি সোমবার খোলা থাকে। ; জাদুঘরটি কোথায়? ; জাদুঘরটি সোমবার খোলা থাকে না। | Is সামনে এলে প্রশ্ন।
m | কোন sentence টা ঠিক? | Many employees do not work at weekends. | Many employees does not work at weekends. ; Many employees are not work at weekends. ; Many employees not work at weekends. | employees বহুবচন: do not + V1।
## 3 | Noun, verb, adjective, adverb
m | "Modern technology attracts investors." এখানে adjective কোনটি? | Modern | technology ; attracts ; investors | technology কেমন? modern।
m | "The population grew steadily." এখানে adverb কোনটি? | steadily | The ; population ; grew | কীভাবে বাড়ল? steadily।
g | There was a ___ fall in exports. (sharp / sharply) | sharp | noun (fall) এর আগে adjective।
b | English করো: বিক্রি ধীরে ধীরে বেড়েছিল। | Sales increased gradually = sales gradually increased | verb কে বোঝায় adverb।
m | "happy" এর noun কোনটি? | happiness | happily ; happier ; happiest | -ness দিয়ে noun।
m | "decide" এর noun কোনটি? | decision | decisive ; decided ; deciding to | -sion দিয়ে noun। Reading এ শব্দের রূপ বদলে আসে।
g | House prices rose ___. (rapid / rapidly) | rapidly | কীভাবে বাড়ল? adverb।
a | Water is an [essential] natural resource. | পানি একটি অপরিহার্য প্রাকৃতিক সম্পদ। | noun এর আগে adjective।
b | English করো: এটি একটি জটিল সমস্যা। | This is a complex problem | adjective + noun।
m | "develop" এর noun কোনটি? | development | developed ; developing ; develops | -ment দিয়ে noun।
g | Tourism is an important source of ___. (employ / employment) | employment | of এর পরে noun লাগে।
m | The new policy seems _____. | effective | effectively ; effect ; effectiveness | seem, look, become, feel এর পরে adjective।
b | English করো: জনসংখ্যা দ্রুত বাড়ছে। | The population is growing fast = the population is growing quickly = the population is growing rapidly | fast এর adverb রূপও fast।
a | The [safety] of passengers is our first concern. | যাত্রীদের নিরাপত্তা আমাদের প্রথম চিন্তা। | safe এর noun safety।
m | কোন sentence টা ঠিক? | The students performed well in the exam. | The students performed good in the exam. ; The students well performed in exam the. ; The students performs well in the exam. | কাজ কেমন হয় বোঝাতে well।
# art | 🅰️ | Article, Pronoun, Number
> a: ব্যঞ্জন ধ্বনির আগে, an: স্বর ধ্বনির আগে (বানান নয়, উচ্চারণ দেখো) => a university, an hour, a survey, an increase => একটি বিশ্ববিদ্যালয়, এক ঘণ্টা, একটি জরিপ, একটি বৃদ্ধি
> the: কোনটা সেটা জানা থাকলে, বা জগতে একটাই থাকলে => We must protect the environment. => আমাদের পরিবেশ রক্ষা করতে হবে।
> সাধারণভাবে বহুবচন বা uncountable noun বললে article লাগে না => Education reduces poverty. => শিক্ষা দারিদ্র্য কমায়।
> Pronoun: I-me-my, he-him-his, she-her-her, they-them-their, we-us-our => Parents should support their children. => বাবা-মায়ের উচিত তাদের সন্তানদের সহায়তা করা।
> বহুবচন: s/es, y → ies, কিছু আলাদা: child-children, man-men, person-people => five countries, many children => পাঁচটি দেশ, অনেক শিশু
> many + গোনা যায়, much + গোনা যায় না => many vehicles, much energy => অনেক যানবাহন, অনেক শক্তি
> few/fewer + গোনা যায়, little/less + গোনা যায় না => fewer cars, less pollution => কম গাড়ি, কম দূষণ
## 1 | a, an, the
m | The graph shows _____ increase in exports. | an | a ; many ; much | increase স্বর ধ্বনি, তাই an।
m | She studies at _____ university in London. | a | an ; some ; many | university উচ্চারণ "ইউ", তাই a।
m | _____ environment is under threat. | The | A ; An ; Some | পরিবেশ একটাই ধরা হয়, তাই the।
g | The journey takes about ___ hour. (a / an) | an | hour এর h উচ্চারণ হয় না, তাই an।
b | English করো: এটি একটি গুরুত্বপূর্ণ বিষয়। | This is an important issue | important স্বর ধ্বনি, তাই an।
a | Is there [a bank] near the campus? | ক্যাম্পাসের কাছে কি কোনো ব্যাংক আছে? | যেকোনো একটা, তাই a।
m | The team carried out a survey. _____ survey involved 500 people. | The | A ; An ; Many | আগে বলা হয়েছে, দ্বিতীয়বার the।
m | _____ is essential for a healthy society. (সাধারণভাবে শিক্ষা) | Education | The education ; An education ; A education | সাধারণভাবে uncountable noun এর আগে the নয়।
g | Coal was ___ most important source of energy in 1980. | the | superlative (most important) এর আগে the।
b | English করো: তিনি একজন অর্থনীতিবিদ। (তিনি: He) | He is an economist | পেশার আগে a/an, economist স্বর ধ্বনি।
m | "এটি শহরের সবচেয়ে বড় জাদুঘর।" এর English কোনটি? | It is the largest museum in the city. | It is a largest museum in the city. ; It is largest museum in a city. ; It is an largest museum in the city. | superlative এর আগে the।
a | Go past the café and cross [the river]. | ক্যাফে পার হয়ে নদীটি পার হও। | কোন নদী তা দুজনেই জানে, তাই the।
g | The company opened ___ office in Asia. (a / an) | an | office স্বর ধ্বনি।
b | English করো: প্রযুক্তি জীবন সহজ করে। | Technology makes life easier | সাধারণভাবে technology, life এর আগে the নয়।
m | কোন sentence টা ঠিক? | Many people travel to work by train. | Many people travel to work by the train. ; Many people travel to the work by a train. ; Many people travel to a work by train. | by + যানবাহন, to work: article ছাড়া।
## 2 | Pronoun
m | Marie Curie was a scientist. _____ won two Nobel Prizes. | She | Her ; Hers ; Herself | কাজ করছে, তাই subject: She।
m | Older workers have experience, so companies should value _____. | them | they ; their ; theirs | verb এর পরে object: them।
g | We must protect ___ planet. (আমাদের) | our | কার? আমাদের: our।
b | English করো: শিক্ষকেরা আমাদের সাহায্য করেছিলেন। | The teachers helped us | verb এর পরে us।
a | Students must bring [their] own laptops. | ছাত্রদের নিজেদের ল্যাপটপ আনতে হবে। | students এর: their।
m | The company increased _____ profits in 2010. | its | it's ; it ; them | কোম্পানির: its। it's মানে it is।
m | Their results are similar to _____. (আমাদের ফলাফলের) | ours | our ; us ; we | পরে noun নেই, তাই ours।
g | Children can teach ___ many skills online. (নিজেদেরকে) | themselves | children: themselves।
b | English করো: তাদের পদ্ধতি কার্যকর। | Their method is effective = their approach is effective | their + noun।
m | "এই পরিসংখ্যানগুলো তাদের।" এর English কোনটি? | These figures are theirs. | This figures are theirs. ; These figures are their. ; These figure is theirs. | figures বহুবচন: These। পরে noun নেই: theirs।
m | _____ countries in the table are in Asia. | Those | That ; This ; It | countries বহুবচন: Those।
g | Please send ___ the application form. (আমাদেরকে) | us | verb এর পরে us।
a | You should bring [your own] lunch on the field trip. | শিক্ষা সফরে নিজের দুপুরের খাবার আনতে হবে। | your own = নিজের।
b | English করো: গবেষকেরা তাকে (মেয়ে) প্রশ্ন করেছিলেন। | The researchers questioned her = the researchers asked her questions | verb এর পরে her।
m | কোন sentence টা ঠিক? | My colleagues and I completed the report. | Me and my colleagues completed the report. ; My colleagues and me completed the report. ; I and me colleagues completed the report. | subject এ I, নিজের কথা পরে।
## 3 | একবচন, বহুবচন, many, much
m | Many _____ now learn to use computers at an early age. | children | child ; childs ; childrens | child এর বহুবচন children।
m | How _____ water does the average household use? | much | many ; few ; a number of | water গোনা যায় না: much।
g | There are too ___ private cars on the roads. (many / much) | many | cars গোনা যায়।
b | English করো: অনেক মানুষ শহরে থাকে। | Many people live in cities = in cities live many people | people বহুবচন।
a | The price includes three [meals] a day. | দামের মধ্যে দিনে তিন বেলা খাবার আছে। | three এর পরে বহুবচন।
m | "country" এর বহুবচন কোনটি? | countries | countrys ; countryes ; countryies | ব্যঞ্জন + y → ies।
g | Poor families have very ___ money for education. (few / little) | little | money গোনা যায় না: little।
m | _____ people visited the museum in 2015 than in 2010. | Fewer | Less ; Little ; Much | people গোনা যায়: fewer।
b | English করো: আমাদের কোর্সটি সম্পর্কে কিছু তথ্য দরকার। | We need some information about the course | information এ s নয়।
m | "The expert gave three pieces of advice." এর বাংলা কোনটি? | বিশেষজ্ঞ তিনটি পরামর্শ দিয়েছিলেন। | বিশেষজ্ঞ তিনটি কাগজ দিয়েছিলেন। ; বিশেষজ্ঞ তিনজনকে ডেকেছিলেন। ; বিশেষজ্ঞ তিন টুকরা কেক দিয়েছিলেন। | advice গোনা যায় না, তাই piece of advice।
g | The number of ___ (woman) in politics has risen. | women | woman এর বহুবচন women।
a | Please fill in both [forms] before Friday. | শুক্রবারের আগে দুটি ফরমই পূরণ করুন। | both এর পরে বহুবচন।
b | English করো: সরকারের বেশি অর্থ নেই। | The government does not have much money | না বাক্যে much + uncountable।
m | There is _____ evidence that exercise reduces stress. | some | many ; a few ; several | evidence গোনা যায় না: some।
m | কোন sentence টা ঠিক? | Students have a lot of homework. | Students have a lot of homeworks. ; Students have many homework. ; Students have a homeworks. | homework গোনা যায় না, s বসে না।
`;
