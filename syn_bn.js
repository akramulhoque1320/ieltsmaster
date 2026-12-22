// Bangla meaning for each synonym (synonyms that are also a headword reuse that headword's meaning).
const SYN_RAW = `
100 years | ১০০ বছর
20 years | ২০ বছর
a crash | ধস, হঠাৎ পতন
a decline | হ্রাস, পতন
a drop | কমে যাওয়া
a fall | পতন, কমে যাওয়া
a fundamental difference | মৌলিক পার্থক্য
a great deal | প্রচুর
a growth | বৃদ্ধি
a handful of | হাতেগোনা কয়েকটি
a lot | অনেক
a lot of | অনেক
a mental disorder | মানসিক রোগ
a range of | বিভিন্ন রকমের
a reduction | হ্রাস
a sudden serious fall in the price or value of something | দাম বা মূল্যের হঠাৎ বড় পতন
a very close relationship | খুব ঘনিষ্ঠ সম্পর্ক
absence of a sound | শব্দের অনুপস্থিতি
accident | দুর্ঘটনা
accomplish | সম্পন্ন করা
accumulate | জমা করা
achieve at a higher level | উচ্চ স্তরে সাফল্য পাওয়া
acknowledge | স্বীকার করা
acquire | অর্জন করা
additional | অতিরিক্ত
admit officially (usually in writing) | আনুষ্ঠানিকভাবে স্বীকার করা
adore | গভীরভাবে ভালোবাসা
advancement | অগ্রগতি
advantageous | সুবিধাজনক
against the wind | বাতাসের বিপরীতে
agree | একমত হওয়া
agriculture | কৃষি
ailments | অসুখ
alike | একই রকম
ally | মিত্র
almost certainly | প্রায় নিশ্চিতভাবে
almost every individual | প্রায় প্রত্যেকে
ambiguous | দ্ব্যর্থক
ample | প্রচুর
amplify | বাড়ানো
amusement | আমোদ, বিনোদন
an increase | বৃদ্ধি
an international working party | আন্তর্জাতিক কর্মদল
analyse | বিশ্লেষণ করা
ancestral features | পূর্বপুরুষের বৈশিষ্ট্য
ancient | প্রাচীন
animated | প্রাণবন্ত
annoy | বিরক্ত করা
another possibility | আরেকটি সম্ভাবনা
antiquated | সেকেলে
antique | পুরনো, প্রাচীন
appealing | আকর্ষণীয়
appreciate | কদর করা
appreciation | কৃতজ্ঞতা, কদর
apprentice | শিক্ষানবিশ
approach | কাছে আসা
approaches to learning | শেখার পদ্ধতি
appropriate | উপযুক্ত
aptitude | প্রবণতা, যোগ্যতা
are common | সাধারণ, প্রচলিত
area | এলাকা
areas where there is a natural community of plants and animals | উদ্ভিদ ও প্রাণীর প্রাকৃতিক এলাকা
arouse | জাগিয়ে তোলা
arrest | গ্রেপ্তার করা
artificial chemicals added to the land to make crops grow bigger or more quickly | ফসল বাড়াতে দেওয়া রাসায়নিক
asked advice | পরামর্শ চাওয়া
aspiring | উচ্চাকাঙ্ক্ষী
assault | হামলা
assembled | একত্র করা
assertive | দৃঢ়প্রত্যয়ী
assets | সম্পত্তি
assist | সাহায্য করা
assured | আত্মবিশ্বাসী
astonishing | বিস্ময়কর
at a time | একসাথে
attach | জুড়ে দেওয়া
attain | অর্জন করা
attainable | অর্জনযোগ্য
attainment | অর্জন
attitudes | মনোভাব
attract | আকর্ষণ করা
attractive | আকর্ষণীয়
authentic | খাঁটি
authorities | কর্তৃপক্ষ
avoid risk | ঝুঁকি এড়ানো
aware | সচেতন
back up | সমর্থন করা
backup | সহায়তা
bad | খারাপ
banal | মামুলি
battle | যুদ্ধ
be afraid | ভয় পাওয়া
be capable | সক্ষম হওয়া
be composed | গঠিত হওয়া
be dependent on | নির্ভরশীল হওয়া
be entitled | অধিকারী হওয়া
be expected to | প্রত্যাশিত হওয়া
be fortunate | ভাগ্যবান হওয়া
be lifted | তোলা হওয়া
be made | তৈরি হওয়া
be manufactured | উৎপাদিত হওয়া
be produced | উৎপন্ন হওয়া
be qualified | যোগ্য হওয়া
be separated at birth | জন্মের সময় আলাদা হওয়া
beforehand | আগে থেকে
behind | পিছনে
believable | বিশ্বাসযোগ্য
benefit | উপকার, লাভ
big-hearted | উদার মনের
biologists | জীববিজ্ঞানী
black | কালো
blunt | ভোঁতা
boring | একঘেয়ে
boss | মালিক, কর্তা
breakthroughs | যুগান্তকারী আবিষ্কার
breathtaking | শ্বাসরুদ্ধকর সুন্দর
brilliant | উজ্জ্বল, মেধাবী
bring a halt to | থামিয়ে দেওয়া
bring about | ঘটানো
bungling | গোলমাল পাকানো
burial ground | কবরস্থান
buses and trucks | বাস ও ট্রাক
buying/purchasing online | অনলাইনে কেনা
call it quits | থেমে যাওয়া
can happen | ঘটতে পারে
cannot | পারে না
capable | সক্ষম
captivating | মনোমুগ্ধকর
car | গাড়ি
car commuters | গাড়িতে যাতায়াতকারী
car users | গাড়ি ব্যবহারকারী
carried | বহন করা হয়েছে
carry | বহন করা
carry out | সম্পাদন করা
caused | ঘটিয়েছে
cautious | সতর্ক
certify | প্রত্যয়ন করা
cessation | বিরতি, সমাপ্তি
challenges | চ্যালেঞ্জ
challenging | কঠিন, চ্যালেঞ্জিং
challenging activities | কঠিন কাজ
character | চরিত্র
chatting online | অনলাইনে চ্যাট
cherish | লালন করা
childish | শিশুসুলভ
choose | বেছে নেওয়া
chop | কাটা
chose | বেছে নিয়েছিল
chubby | গোলগাল
classify | শ্রেণিবদ্ধ করা
clean | পরিষ্কার
clear | স্পষ্ট
clever | চালাক
close down | বন্ধ করে দেওয়া
closely related to | ঘনিষ্ঠভাবে সম্পর্কিত
clue | সূত্র
clumsy | আনাড়ি
combine | একত্রিত করা
come about | ঘটা
comfortable | আরামদায়ক
commence | শুরু করা
comments | মন্তব্য
commodity | পণ্য
commonplace | সাধারণ
communities | সম্প্রদায়
companies | কোম্পানি
compile | সংকলন করা
complicated | জটিল
comply | মেনে চলা
compressed | সংকুচিত
compulsory | বাধ্যতামূলক
concept | ধারণা
concern | উদ্বেগ
concise | সংক্ষিপ্ত
concur on | একমত হওয়া
condense | ঘনীভূত করা
confident | আত্মবিশ্বাসী
confront | মোকাবিলা করা
connected with the home or family | ঘর বা পরিবার সংক্রান্ত
consequences | পরিণতি
considered | বিবেচিত
constrain | বাধা দেওয়া
construct | নির্মাণ করা
contemporary perceptions | সমকালীন ধারণা
content | সন্তুষ্ট
continual | অবিরাম
continually | বারবার
continuous | একটানা
contrast | বৈপরীত্য
convictions | দৃঢ় বিশ্বাস
convince | রাজি করানো
coordination | সমন্বয়
costly | ব্যয়বহুল
counterfeit | জাল
creative | সৃজনশীল
crucial | অত্যন্ত গুরুত্বপূর্ণ
curb | নিয়ন্ত্রণ করা
curious | কৌতূহলী, অদ্ভুত
current | বর্তমান
customary | প্রথাগত
cycling commuters | সাইকেলে যাতায়াতকারী
damaged | ক্ষতিগ্রস্ত
data | তথ্য-উপাত্ত
data incidence | তথ্যের ঘটনাহার
dated | সেকেলে
deadline | শেষ সময়সীমা
deadly | প্রাণঘাতী
deal with | সামলানো
deal with large numbers | বড় সংখ্যা সামলানো
dear | দামি, প্রিয়
debate | বিতর্ক
decrease | হ্রাস
deepen | গভীর করা
defective | ত্রুটিপূর্ণ
deficient | ঘাটতিপূর্ণ
deficit | ঘাটতি
definite | নির্দিষ্ট, নিশ্চিত
delighted | আনন্দিত
deliver | পৌঁছে দেওয়া
demonstrate | প্রদর্শন করা
depending on | নির্ভর করে
depression | বিষণ্ণতা
deprived | বঞ্চিত
derelict | পরিত্যক্ত
detach | বিচ্ছিন্ন করা
deter | নিরুৎসাহিত করা
determined | দৃঢ়প্রতিজ্ঞ, নির্ধারিত
devastating | বিধ্বংসী
differ | ভিন্ন হওয়া
difficulty | অসুবিধা
dim | আবছা
diminish | কমে যাওয়া
discard | ফেলে দেওয়া
discharge | নির্গমন
disconnect | সংযোগ বিচ্ছিন্ন করা
discourteous | অভদ্র
diseases that can pass from one plant to another by the wind or by insects | বাতাস বা পোকার মাধ্যমে ছড়ানো রোগ
disgust | ঘৃণা জাগানো
dislike | অপছন্দ করা
disobedient | অবাধ্য
disorderly | বিশৃঙ্খল
disperse | ছড়িয়ে পড়া
display | প্রদর্শন করা
displease | অসন্তুষ্ট করা
disregard | অগ্রাহ্য করা
distant | দূরবর্তী
distinct | স্বতন্ত্র
distinguish | পার্থক্য করা
distinguished | বিশিষ্ট
distrust | অবিশ্বাস
disturbance | বিঘ্ন
documentation of history | ইতিহাসের নথি
donate | দান করা
downfall | পতন
draw a conclusion | সিদ্ধান্তে পৌঁছানো
draw on | কাজে লাগানো
drawback | অসুবিধা
dread | আতঙ্ক
duplicate | হুবহু নকল
dusky | আবছা অন্ধকার
each individual | প্রত্যেক ব্যক্তি
earlier | আগে
early phases of development | উন্নয়নের প্রাথমিক পর্যায়
ecological | বাস্তুসংস্থানগত
economic impact | অর্থনৈতিক প্রভাব
effort | প্রচেষ্টা
elderly people | বয়স্ক মানুষ
elegant | মার্জিত
eliminate | দূর করা
eliminate the secrecy | গোপনীয়তা দূর করা
embarrass | লজ্জায় ফেলা
embitter | তিক্ত করা
eminent | বিশিষ্ট
emotional forces in harness | আবেগ নিয়ন্ত্রণে রাখা
emotional responses | আবেগীয় প্রতিক্রিয়া
emphasize | জোর দেওয়া
employees | কর্মচারী
empty | খালি
enable | সক্ষম করা
enchanting | মোহনীয়
endangered | বিপন্ন
endorse | সমর্থন করা
enduring | স্থায়ী
engagement | সম্পৃক্ততা
engaging | আকর্ষণীয়
engrossing | মগ্ন করে রাখে এমন
enough | যথেষ্ট
enraged | ক্রুদ্ধ
entire | সম্পূর্ণ
erratically | এলোমেলোভাবে
essence | সারাংশ, মূল
essential features | মূল বৈশিষ্ট্য
essentially | মূলত
establish a databank | তথ্যভাণ্ডার গড়া
ethical | নৈতিক
event | ঘটনা
every | প্রত্যেক
exaggerate | অতিরঞ্জিত করা
examination | পরীক্ষা
exceed | ছাড়িয়ে যাওয়া
excellent | চমৎকার
exceptional | ব্যতিক্রমী
excess | অতিরিক্ত
exclusive | একচেটিয়া
excuse | ক্ষমা করা
exhibit | প্রদর্শন করা
existence | অস্তিত্ব
exit | বের হওয়া
expand | প্রসারিত করা
expansive | বিস্তৃত
expenditure | ব্যয়
experience | অভিজ্ঞতা, অনুভব করা
experiences | অভিজ্ঞতা লাভ করে
experiment | পরীক্ষা-নিরীক্ষা
explored | অনুসন্ধান করা হয়েছে
express their views | মতামত প্রকাশ করা
extra | অতিরিক্ত
extract | বের করে আনা
extraordinary | অসাধারণ
extravagant | অমিতব্যয়ী, জাঁকালো
extreme | চরম
facilities | সুযোগ-সুবিধা
factors | কারণসমূহ
fake | নকল
fall (american english) | শরৎকাল (আমেরিকান)
famed | বিখ্যাত
fancy | পছন্দ করা
fantastic | দারুণ
fascinating | মনোমুগ্ধকর
fashion of the time | তখনকার ফ্যাশন
fasten | আটকানো
fatigued | পরিশ্রান্ত
faulty | ত্রুটিপূর্ণ
fearful | ভীত
fearless | নির্ভীক
fewest | সবচেয়ে কম
fierce | হিংস্র
fight | লড়াই
final | চূড়ান্ত
find painful, distressing | কষ্টদায়ক মনে করা
fine | ভালো, সূক্ষ্ম
finest | সেরা
first suggested | প্রথম প্রস্তাব করেছিল
fish and other creatures | মাছ ও অন্যান্য প্রাণী
fit | মানানসই
flawless | নিখুঁত
flaws | ত্রুটি
flourish | বিকশিত হওয়া
flourishing | সমৃদ্ধশালী
following | পরবর্তী
food chain | খাদ্যশৃঙ্খল
food supply | খাদ্য সরবরাহ
foolish | বোকামিপূর্ণ
foreshadow | পূর্বাভাস দেওয়া
forever | চিরকাল
form | গঠন করা
formulated | প্রণীত
fortuitous | আকস্মিক
fortune | ভাগ্য
fossils | জীবাশ্ম
foundation | ভিত্তি
founded | প্রতিষ্ঠিত
fragile | ভঙ্গুর
fragments | টুকরো
frail | দুর্বল
frank | স্পষ্টবাদী
fraudulent | প্রতারণাপূর্ণ
freezing | হিমশীতল
friendly | বন্ধুসুলভ
fright | ভয়
frightened | ভীত
frontiers | সীমান্ত
frosty | তুষারাবৃত
fruitful | ফলপ্রসূ
fruitless | নিষ্ফল
frustration and anger | হতাশা ও রাগ
funny | মজার
generally | সাধারণত
gestures | অঙ্গভঙ্গি
get rid of | পরিত্রাণ পাওয়া
getting rid of | মুক্তি পাওয়া
gigantic | অতিকায়
giving | দানশীল
gold, silver | সোনা, রুপা
good-looking | সুদর্শন
gorgeous | অপূর্ব সুন্দর
graceful | লাবণ্যময়
gracious | সদয়, ভদ্র
gradual | ক্রমশ
grant permission | অনুমতি দেওয়া
greater | বৃহত্তর
greatest | সবচেয়ে বড়
growing | বাড়ন্ত
grown-up | প্রাপ্তবয়স্ক
guard | পাহারা দেওয়া
guiltless | নির্দোষ
halved | অর্ধেক হয়েছে
hardship | কষ্ট
harm | ক্ষতি
harmony | সম্প্রীতি
hasty | তাড়াহুড়ো
hate | ঘৃণা করা
haughty | দাম্ভিক
have a positive effect on | ইতিবাচক প্রভাব ফেলা
have influence in | প্রভাব থাকা
hazardous | বিপজ্জনক
hearing loss | শ্রবণশক্তি হ্রাস
heartless | নির্দয়
heavy | ভারী
helpful | সহায়ক
heroic | বীরত্বপূর্ণ
hesitant | দ্বিধাগ্রস্ত
hidden or obscured | লুকানো বা অস্পষ্ট
hinder | বাধা দেওয়া
hit-rate | সাফল্যের হার
home | বাড়ি, দেশীয়
honorable | সম্মানিত
hopeful | আশাবাদী
hormonal changes | হরমোনজনিত পরিবর্তন
how much money is made | কত টাকা আয় হয়
hues | রং
humorous | রসিক
hurt | আঘাত করা
ill | অসুস্থ
images | ছবি
immense | বিশাল
immobile | নিশ্চল
impact | প্রভাব
impair | দুর্বল করা
importance | গুরুত্ব
impressive | চিত্তাকর্ষক
improve their learning efficiency | শেখার দক্ষতা বাড়ানো
impulsive | আবেগপ্রবণ
in homes | বাড়িতে
in more recent decades | সাম্প্রতিক দশকগুলোতে
in the quickest way | দ্রুততম উপায়ে
in the shops | দোকানে
inaccessible | দুর্গম
inadequate | অপর্যাপ্ত
inattentive | অমনোযোগী
incite | উসকানি দেওয়া
income | আয়
incompatibility | অসামঞ্জস্য
incomplete | অসম্পূর্ণ
inconsiderate | বিবেচনাহীন
incorrect | ভুল
increase the efficiency of | দক্ষতা বাড়ানো
increased | বর্ধিত
incredible | অবিশ্বাস্য
independence | স্বাধীনতা
independent of | থেকে স্বাধীন
indication | ইঙ্গিত
indispensable | অপরিহার্য
indistinct | অস্পষ্ট
individual properties | ব্যক্তিগত বৈশিষ্ট্য
individuals | ব্যক্তিবর্গ
industrialisation | শিল্পায়ন
inept | অদক্ষ
inexperienced | অনভিজ্ঞ
infertile | বন্ধ্যা
influence | প্রভাব
inform | জানানো
information technologies | তথ্যপ্রযুক্তি
infuriated | ক্ষিপ্ত
initial stage | প্রাথমিক পর্যায়
initiated | শুরু করা হয়েছে
injure | আহত করা
inner | ভিতরের
inner staircases | ভিতরের সিঁড়ি
inquire | জিজ্ঞাসা করা
insane | উন্মাদ
inside | ভিতরে
insincere | কপট
interchange | আদান-প্রদান
interfere with | হস্তক্ষেপ করা
international | আন্তর্জাতিক
interpret | ব্যাখ্যা করা
interrogate | জেরা করা
intricacy | জটিলতা
intricate | জটিল
intuition | অন্তর্জ্ঞান
invention | আবিষ্কার
irregular | অনিয়মিত
join | যোগ দেওয়া
joy | আনন্দ
joyful | আনন্দময়
judgment | বিচারবুদ্ধি
jurisdictions | এখতিয়ার
just about everybody | প্রায় সবাই
justify | ন্যায্যতা দেখানো
keep safe from | থেকে নিরাপদ রাখা
key step | মূল ধাপ
knowing | জ্ঞাত, বুদ্ধিমান
labor | শ্রম
laborious | শ্রমসাধ্য
lasting | স্থায়ী
lasting/extending over a long time | দীর্ঘ সময় ধরে চলে এমন
laws | আইন
lazy | অলস
lead to | কারণ হওয়া
learn to be more outgoing | আরও মিশুক হতে শেখা
leave | ছেড়ে যাওয়া
leisurely | ধীরেসুস্থে
lengthy | দীর্ঘ
lessen | কমানো
level of poverty | দারিদ্র্যের মাত্রা
lifetime | জীবনকাল
lift | তোলা
like | পছন্দ করা, মতো
link | সংযোগ
liquid | তরল
little | ছোট, অল্প
lively | প্রাণবন্ত
livestock | গবাদিপশু
locate | খুঁজে বের করা
locating | খুঁজে বের করা
location | অবস্থান
logical | যৌক্তিক
longer | দীর্ঘতর
looking for | খুঁজছে
loud noise | উচ্চ শব্দ
lovely | চমৎকার
lower | নিচু, নিম্ন
mad | পাগল, রাগান্বিত
made a contribution to | অবদান রেখেছে
made it impossible | অসম্ভব করেছে
magnificent | মহিমান্বিত
mainly because of | মূলত কারণে
major | প্রধান
make fewer errors | কম ভুল করা
malicious | বিদ্বেষপূর্ণ
mandatory | বাধ্যতামূলক
marvelous | বিস্ময়কর
massive | বিশাল
meaningful | অর্থপূর্ণ
meaningless | অর্থহীন
means of transport | যাতায়াতের মাধ্যম
measures | পদক্ষেপ
medium-sized | মাঝারি আকারের
meet | সাক্ষাৎ করা, মোকাবিলা করা
megalopolis | মহানগরী
merchants | বণিক
messy | অগোছালো
methods | পদ্ধতি
meticulously | অতি যত্নে
metropolitan | মহানগর সংক্রান্ত
middle-years education | মধ্যবর্তী স্তরের শিক্ষা
mighty | শক্তিশালী
mimic | নকল করা
mind | মন
minimize | ন্যূনতম করা
minor | গৌণ
misinterpret | ভুল ব্যাখ্যা করা
mistrust | অবিশ্বাস
mix | মেশানো
modelled on | আদলে তৈরি
moderate | মাঝারি
modern teaching practices | আধুনিক শিক্ষাদান পদ্ধতি
modern technologies | আধুনিক প্রযুক্তি
modest | বিনয়ী
moral obligation | নৈতিক দায়িত্ব
mortal | মরণশীল, প্রাণঘাতী
mortality rate | মৃত্যুহার
most important | সবচেয়ে গুরুত্বপূর্ণ
most of the people | অধিকাংশ মানুষ
motivate | অনুপ্রাণিত করা
move | সরানো, চলা
moveable | সরানো যায় এমন
movements in the mirror | আয়নায় নড়াচড়া
municipal | পৌর
nasty | জঘন্য
near | কাছে
nearly all of | প্রায় সব
nearly instant | প্রায় তাৎক্ষণিক
neutral | নিরপেক্ষ
never reach maximum | কখনো সর্বোচ্চে পৌঁছায় না
next | পরবর্তী
nice | সুন্দর, ভালো
no substitute for | বিকল্প নেই
nonsensical | অর্থহীন
not have to pay | টাকা দিতে হয় না
not new | নতুন নয়
not renowned | অখ্যাত
not unusual | অস্বাভাবিক নয়
notify | অবহিত করা
obscure | অস্পষ্ট
obtain | লাভ করা
obvious | সুস্পষ্ট
occupied | ব্যস্ত, দখলকৃত
ocean | মহাসাগর
offensive | আপত্তিকর
offer | প্রস্তাব করা
on more than one occasion | একাধিকবার
online shopping | অনলাইন কেনাকাটা
only by chance | কেবল দৈবক্রমে
open their own business/company | নিজের ব্যবসা খোলা
opponent | প্রতিপক্ষ
oppose | বিরোধিতা করা
optional | ঐচ্ছিক
orbit | কক্ষপথ, প্রদক্ষিণ করা
orderly | সুশৃঙ্খল
original | মৌলিক
out of sight of land | স্থল দেখা যায় না এমন দূরে
out of work | বেকার
outer | বাইরের
outlandish | উদ্ভট
outside | বাইরে
over | বেশি, উপরে
overbearing | কর্তৃত্বপরায়ণ
overcrowded | অতিরিক্ত ভিড়
overhead | মাথার উপর
overjoyed | আনন্দে আত্মহারা
overlook | উপেক্ষা করা, উপর থেকে দেখা
overstate their arguments | যুক্তি বাড়িয়ে বলা
own a business/company | ব্যবসার মালিক হওয়া
packed | ঠাসা
panic | আতঙ্ক
paper that has been thrown away | ফেলে দেওয়া কাগজ
paradox | আপাতবিরোধ
pardon | ক্ষমা করা
part | অংশ
parts | অংশসমূহ
pass along communication channels | যোগাযোগ মাধ্যমে পাঠানো
pass onto | হস্তান্তর করা
past experience | অতীত অভিজ্ঞতা
pattern | ধরন, নকশা
patterns | নকশা
pay | বেতন, পরিশোধ করা
pay attention to | মনোযোগ দেওয়া
pay for | দাম দেওয়া
peer | সমকক্ষ
people who are retired | অবসরপ্রাপ্ত মানুষ
people who commit a crime | যারা অপরাধ করে
people who commute by car | যারা গাড়িতে যাতায়াত করে
people who travel by car | যারা গাড়িতে ভ্রমণ করে
per capita | মাথাপিছু
per year | প্রতি বছর
percentage | শতাংশ
perceptual | উপলব্ধিগত
performer | পরিবেশনকারী
perseverance | অধ্যবসায়
persevere | লেগে থাকা
persist | অবিচল থাকা
physiognomy | মুখাবয়ব
pick | বাছাই করা
picturesque | ছবির মতো সুন্দর
pieces | টুকরো, শিল্পকর্ম
plants which are grown for food | খাবারের জন্য চাষ করা গাছ
pleased | খুশি
pleasure | আনন্দ
plot | জমির টুকরো
pollute | দূষিত করা
population growth | জনসংখ্যা বৃদ্ধি
portable | বহনযোগ্য
portion | অংশ
positive things | ইতিবাচক বিষয়
possibilities | সম্ভাবনা
possible | সম্ভব
postpone | পিছিয়ে দেওয়া
potent chemicals | শক্তিশালী রাসায়নিক
poverty level | দারিদ্র্যের স্তর
powerful | শক্তিশালী
practical | ব্যবহারিক
practices | অনুশীলন, পদ্ধতি
precipitation | বৃষ্টিপাত
predict | ভবিষ্যদ্বাণী করা
predictable | অনুমানযোগ্য
predicted | পূর্বাভাসিত
preferential | অগ্রাধিকারমূলক
present | উপস্থাপন করা
press | সংবাদমাধ্যম
previous | পূর্ববর্তী
pricey | দামি
pricing | মূল্য নির্ধারণ
primary forests | প্রাথমিক বন
print out huge numbers | বিপুল সংখ্যায় ছাপা
prior | পূর্ববর্তী
produce | উৎপাদন করা
produced | উৎপাদিত
productive | উৎপাদনশীল
program fee | প্রোগ্রামের ফি
prolonging | দীর্ঘায়িত করা
promote | প্রচার করা, উৎসাহিত করা
prosperity | সমৃদ্ধি
protect | রক্ষা করা
protection | সুরক্ষা
provide precise, valid or reliable data | নির্ভুল ও নির্ভরযোগ্য তথ্য দেওয়া
provocative | উসকানিমূলক
provoke | উসকে দেওয়া
psychic tension | মানসিক উত্তেজনা
pumped with the water | পানির সাথে পাম্প করা
punctual | সময়নিষ্ঠ
punctured | ছিদ্র করা
purchase | ক্রয় করা
pure | বিশুদ্ধ
pushy | জোর খাটানো স্বভাবের
put a halt to | থামানো
qualified | যোগ্য
query | প্রশ্ন
quick-witted | উপস্থিত বুদ্ধিসম্পন্ন
radio waves | রেডিও তরঙ্গ
raised | উত্তোলিত
rapid | দ্রুত
rapidly | দ্রুতগতিতে
rate | হার
ratify | অনুমোদন করা
rational | যুক্তিসঙ্গত
re-route | পথ বদলানো
reach | পৌঁছানো
realistic | বাস্তবসম্মত
realize | উপলব্ধি করা
reappear | আবার দেখা দেওয়া
reasonable | যুক্তিসঙ্গত
recall | মনে করা
receive | গ্রহণ করা
recent | সাম্প্রতিক
recess | বিরতি
reckless | বেপরোয়া
recommend | সুপারিশ করা
redundant | অপ্রয়োজনীয়
region | অঞ্চল
regulation | নিয়ন্ত্রণ, বিধি
relationship | সম্পর্ক
relatively | তুলনামূলকভাবে
relocation | স্থানান্তর
rely (heavily) on | অনেক নির্ভর করা
removed | সরানো হয়েছে
remuneration | পারিশ্রমিক
renewable energy | নবায়নযোগ্য শক্তি
renowned | খ্যাতিমান
repair | মেরামত করা
repeated | পুনরাবৃত্ত
reply | উত্তর
reproducing | পুনরুৎপাদন
reproduction | প্রতিলিপি, প্রজনন
request | অনুরোধ
require | প্রয়োজন হওয়া
required | প্রয়োজনীয়
requirement | প্রয়োজনীয়তা
reshaped | নতুন রূপ দেওয়া
residents | বাসিন্দা
resistant | প্রতিরোধী
resolve any confusion | বিভ্রান্তি দূর করা
restrained | সংযত
results | ফলাফল
return | ফিরে আসা
revenue | রাজস্ব, আয়
rewarding | ফলপ্রদ
right | সঠিক
righteous | ন্যায়পরায়ণ
rot | পচা
rowdy | হট্টগোলপূর্ণ
rubbish | আবর্জনা
ruin | ধ্বংস করা
ruin the environment | পরিবেশ নষ্ট করা
run backwards | উল্টো দিকে চলা
satisfied | তৃপ্ত
savage | বর্বর
save | রক্ষা করা, জমানো
scale | মাত্রা
scare | ভয় দেখানো
scared | ভীত
sceptics and advocates | সন্দেহবাদী ও সমর্থক
scream | চিৎকার করা
scrupulous | নীতিনিষ্ঠ
seal off from water | পানি থেকে আটকে রাখা
secluded | নির্জন
secret | গোপন
seduce | প্রলুব্ধ করা
see | দেখা
seems to be getting worse | আরও খারাপ হচ্ছে মনে হয়
segment | অংশ
seize | ছিনিয়ে নেওয়া
seldom | কদাচিৎ
select | নির্বাচন করা
self-reliant | আত্মনির্ভর
senior citizens | প্রবীণ নাগরিক
sent back | ফেরত পাঠানো
sent out | পাঠানো
setting goals | লক্ষ্য স্থির করা
severe | তীব্র
shadowy | ছায়াময়
shake | কাঁপানো
shelter from the heat | গরম থেকে আশ্রয়
shift | পরিবর্তন
shining | ঝলমলে
shiny | চকচকে
short | ছোট
shorten the practice | অনুশীলন কমানো
shout | চিৎকার
shrink | সংকুচিত হওয়া
shut | বন্ধ করা
shyness | লাজুকতা
silent | নীরব
similar | সদৃশ
simple | সরল
simplify | সহজ করা
since | যেহেতু
sincere | আন্তরিক
situated | অবস্থিত
situation | পরিস্থিতি, অবস্থান
skill | দক্ষতা
skinny | রোগা
sleep disturbance | ঘুমে ব্যাঘাত
slender | ছিপছিপে
smallest | সবচেয়ে ছোট
smell | গন্ধ
soared out of | উড়ে বেরিয়ে গেছে
soaring | ঊর্ধ্বমুখী
social experience | সামাজিক অভিজ্ঞতা
solely | কেবলমাত্র
solid | কঠিন, মজবুত
soon | শীঘ্রই
sorrowful | দুঃখময়
sound paradoxical | স্ববিরোধী শোনায়
sparing use of energy reserves | শক্তি মিতব্যয়ে ব্যবহার
spectacular | দর্শনীয়
speedy | দ্রুত
spent on | খরচ করা
splendid | চমৎকার
split | ভাগ করা
spoil | নষ্ট করা
spotless | দাগহীন
squeeze | চেপে ধরা
stages | পর্যায়
standards | মানদণ্ড
start | শুরু
started or created an organization, a system, etc. | প্রতিষ্ঠান বা ব্যবস্থা গড়েছে
station | কেন্দ্র, স্টেশন
stations | কেন্দ্রসমূহ
statistical concept | পরিসংখ্যানগত ধারণা
steady | স্থির
stingy | কৃপণ
storeys | তলা
straight | সোজা
strategy | কৌশল
strip out | সরিয়ে ফেলা
struggle | সংগ্রাম
stubborn | একগুঁয়ে
studies | গবেষণা
stuffed | ঠাসা
subtract | বিয়োগ করা
succeeding | পরবর্তী
success | সাফল্য
successive | ক্রমিক
sufficient | পর্যাপ্ত
sunrise | সূর্যোদয়
superb | চমৎকার
superfluous | অপ্রয়োজনীয়
support and understanding | সহায়তা ও সহমর্মিতা
sure | নিশ্চিত
sustainable | টেকসই
take chances | ঝুঁকি নেওয়া
talk about | আলোচনা করা
tall | লম্বা
tame | পোষ মানা
techniques for learning | শেখার কৌশল
tedious | ক্লান্তিকর
temperate-zone birds | নাতিশীতোষ্ণ অঞ্চলের পাখি
temperature | তাপমাত্রা
temple building | মন্দির ভবন
tender | কোমল
terminate | শেষ করা
thankfulness | কৃতজ্ঞতা
the amount of water consumed | ব্যবহৃত পানির পরিমাণ
the amounts of waste | বর্জ্যের পরিমাণ
the global economy | বৈশ্বিক অর্থনীতি
the highest levels of expertise | সর্বোচ্চ দক্ষতা
the income level | আয়ের স্তর
the income rate | আয়ের হার
the level of revenue | রাজস্বের স্তর
the local belief | স্থানীয় বিশ্বাস
the percentage of people who live in poverty | দরিদ্র মানুষের শতাংশ
the process of paper recycling | কাগজ পুনর্ব্যবহারের প্রক্রিয়া
the process of producing | উৎপাদনের প্রক্রিয়া
the puzzle | ধাঁধা
the rate of income | আয়ের হার
the reddest | সবচেয়ে লাল
the revenue level | রাজস্বের স্তর
the revenue rate | রাজস্বের হার
the spectacular growth | চমকপ্রদ বৃদ্ধি
the time spent | ব্যয়িত সময়
thick | পুরু
thought | চিন্তা
thoughtful | চিন্তাশীল
three separate ways | তিনটি আলাদা উপায়
three times as much | তিনগুণ
thriving | সমৃদ্ধ
throughout nature | প্রকৃতি জুড়ে
tidy | গোছানো
tight | আঁটসাঁট
timely | সময়োপযোগী
timid | ভীরু
tiny | ক্ষুদ্র
tired | ক্লান্ত
tiresome | বিরক্তিকর
tiring | ক্লান্তিকর
to abandon | পরিত্যাগ করা
to analyse | বিশ্লেষণ করা
to continue | চালিয়ে যাওয়া
to decline | কমে যাওয়া
to drop | কমে যাওয়া
to ensure | নিশ্চিত করা
to fall | পড়ে যাওয়া
to go down | নেমে যাওয়া
to go up | বেড়ে যাওয়া
to grow | বৃদ্ধি পাওয়া
to increase | বৃদ্ধি পাওয়া
to prosper | উন্নতি করা
to reduce | কমানো
to replicate | অনুরূপ করা
to reproduce | পুনরুৎপাদন করা
together with | সাথে
told | বলা হয়েছে
tolerate | সহ্য করা
tomorrow | আগামীকাল
too much guidance | অতিরিক্ত নির্দেশনা
traditional | ঐতিহ্যগত
traits | বৈশিষ্ট্য
tranquil | প্রশান্ত
transcend | অতিক্রম করা
transformed | রূপান্তরিত
transport modes | পরিবহনের মাধ্যম
transportation | পরিবহন
trash | আবর্জনা
travel | ভ্রমণ করা
treasure | মূল্যবান মনে করা
treatment | চিকিৎসা
triple | তিনগুণ
triumphant | বিজয়ী
trivial | তুচ্ছ
trust | বিশ্বাস
trustworthy | বিশ্বাসযোগ্য
truthful | সত্যবাদী
turbulent | অশান্ত
turn | ঘোরা
turn the noise off | শব্দ বন্ধ করা
turnover | বিক্রয়ের পরিমাণ
turnover from fast food | ফাস্টফুডের বিক্রি
two | দুই
types | প্রকার
typhoons | টাইফুন
typical | সাধারণ, স্বাভাবিক
unacceptable | অগ্রহণযোগ্য
unachievable | অর্জন অসম্ভব
unchanging | অপরিবর্তনশীল
unclear | অস্পষ্ট
unconscious | অচেতন
uncoordinated | অসমন্বিত
under | নিচে
understand the problem | সমস্যা বোঝা
understood the need | প্রয়োজন বুঝতে পেরেছে
undervalued | অবমূল্যায়িত
undiagnosed | অনির্ণীত
uneducated | অশিক্ষিত
unemployment rate | বেকারত্বের হার
unethical | অনৈতিক
unfair | অন্যায্য
unfriendly | অমিশুক
unhappy | অসুখী
unique | অনন্য
unkind | নির্দয়
unoccupied | খালি
unpredictable | অনিশ্চিত
unprejudiced | পক্ষপাতহীন
unproductive | অনুৎপাদনশীল
unreasonable | অযৌক্তিক
unrelated | সম্পর্কহীন
unsafe | অনিরাপদ
unsuitable | অনুপযুক্ত
unsuited | অনুপযোগী
unsure | অনিশ্চিত
untrustworthy | অবিশ্বস্ত
unused | অব্যবহৃত
unwilling | অনিচ্ছুক
urban | শহুরে
urban lifestyles | শহুরে জীবনধারা
urge | তাগিদ দেওয়া
use | ব্যবহার
useful | দরকারি
varied | বিচিত্র
various features | বিভিন্ন বৈশিষ্ট্য
vast | বিশাল
very young children | খুব ছোট শিশু
via | মাধ্যমে
viewer | দর্শক
vigorous | জোরালো
virtuous | গুণবান
vision | দৃষ্টি
vital | অত্যাবশ্যক
vulnerable | ঝুঁকিপূর্ণ
watchful | সজাগ
wealthy | ধনী
weird | অদ্ভুত
welcoming | অতিথিপরায়ণ
well-behaved | ভদ্র আচরণের
well-known | সুপরিচিত
well-organized | সুসংগঠিত
whole | পুরো
wholly | সম্পূর্ণরূপে
wicked | দুষ্ট
wide | চওড়া
withdraw | প্রত্যাহার করা
without warning | সতর্কতা ছাড়াই
withstand | সহ্য করা
work for other people | অন্যের অধীনে কাজ করা
works | কাজ, শিল্পকর্ম
works well | ভালো কাজ করে
worthless | মূল্যহীন
written accounts | লিখিত বিবরণ
yearly | বার্ষিক
yell | চেঁচানো
`;

const SYN_BN = (() => {
  const m = new Map();
  for (const line of SYN_RAW.split('\n')) {
    const i = line.lastIndexOf(' | ');
    if (i > 0) m.set(line.slice(0, i).trim().toLowerCase(), line.slice(i + 3).trim());
  }
  // a synonym that is also a headword uses that headword's meaning
  for (const w of VOCAB) { const k = w.word.toLowerCase(); if (!m.has(k)) m.set(k, w.bn); }
  return m;
})();
const synBn = s => SYN_BN.get(s.toLowerCase().trim()) || '';
