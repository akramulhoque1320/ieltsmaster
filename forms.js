// Grammar: two lists. Every verb with its three forms, and word families (noun, verb, adjective, adverb). Examples written for this site
// "## lesson | what it shows", then: V1 V2 V3 | বাংলা | IELTS sentence with [the form]. "/" = both are right
const IRR_RAW = `
## V1 = V2 = V3 | তিনটাই একই
cost cost cost | খরচ হওয়া | The new stadium [cost] twice as much as planned.
cut cut cut | কাটা, কমানো | The company [cut] its prices by ten per cent in 2010.
hit hit hit | আঘাত করা | A powerful storm [hit] the coast last year.
hurt hurt hurt | ব্যথা দেওয়া, ক্ষতি করা | High taxes have [hurt] small businesses.
let let let | অনুমতি দেওয়া | The museum [let] children in for free last summer.
put put put | রাখা | The council has [put] recycling bins in every street.
set set set | স্থাপন করা, ঠিক করা | The government has [set] a new target for clean energy.
shut shut shut | বন্ধ করা | The factory was [shut] down in 1998.
spread spread spread | ছড়ানো | The disease [spread] quickly through the city.
quit quit quit | ছেড়ে দেওয়া | Many workers [quit] their jobs last year.
burst burst burst | ফেটে যাওয়া | The river [burst] its banks after heavy rain.
cast cast cast | নিক্ষেপ করা, ভোট দেওয়া | Millions of people [cast] their votes in the last election.
split split split | ভাগ করা | The class was [split] into four groups.
broadcast broadcast broadcast | সম্প্রচার করা | The match was [broadcast] in fifty countries.
bet bet bet | বাজি ধরা | Some investors have [bet] on solar power.
## V2 = V3, শেষে t | keep, kept, kept
keep kept kept | রাখা | The scientists [kept] detailed records of the weather.
sleep slept slept | ঘুমানো | Teenagers in the study [slept] for only six hours.
feel felt felt | অনুভব করা | Most residents [felt] safer after the change.
leave left left | ছেড়ে যাওয়া | Many young people have [left] rural areas.
meet met met | দেখা করা, পূরণ করা | The new design [met] all the safety standards.
lose lost lost | হারানো | Thousands of workers [lost] their jobs in 2009.
build built built | নির্মাণ করা | The Romans [built] roads across Europe.
send sent sent | পাঠানো | The application was [sent] by email.
spend spent spent | ব্যয় করা | Families [spent] more on housing in 2015 than in 1995.
lend lent lent | ধার দেওয়া | The bank [lent] money to small farmers.
bend bent bent | বাঁকানো | The metal was [bent] into shape by a machine.
deal dealt dealt | সামলানো | The council [dealt] with the problem quickly.
mean meant meant | অর্থ হওয়া | Cheaper flights [meant] more tourists.
sweep swept swept | ঝাড়ু দেওয়া, ভাসিয়ে নেওয়া | The flood [swept] away several bridges.
creep crept crept | ধীরে এগোনো | House prices have [crept] up over the decade.
## V2 = V3, শেষে ought / aught | buy, bought, bought
buy bought bought | কেনা | More people [bought] smartphones in 2012 than ever before.
bring brought brought | আনা | Tourism has [brought] many benefits to the island.
think thought thought | ভাবা | People once [thought] that the earth was flat.
fight fought fought | লড়াই করা | Local people [fought] against the new airport.
seek sought sought | খোঁজা, চাওয়া | The company [sought] advice from experts.
catch caught caught | ধরা | Fishermen [caught] fewer fish after 1990.
teach taught taught | শেখানো | Children were [taught] in small groups.
hold held held | ধরে রাখা, আয়োজন করা | The conference was [held] in London.
stand stood stood | দাঁড়ানো, থাকা | In 1980, the figure [stood] at 40 per cent.
understand understood understood | বোঝা | The causes of the disease are now well [understood].
withstand withstood withstood | টিকে থাকা | The bridge has [withstood] many earthquakes.
hear heard heard | শোনা | The passengers [heard] a loud noise.
tell told told | বলা | The guide [told] us about the history of the castle.
sell sold sold | বিক্রি করা | The shop [sold] twice as many bikes in 2020.
foretell foretold foretold | ভবিষ্যৎ বলা | Nobody [foretold] the economic crisis.
## V2 = V3, মাঝের স্বর বদলায় | find, found, found
find found found | খুঁজে পাওয়া | The researchers [found] a link between diet and sleep.
make made made | তৈরি করা | Plastic is [made] from oil.
pay paid paid | টাকা দেওয়া | Visitors [paid] five pounds to enter the garden.
say said said | বলা | The report [said] that the plan had failed.
lay laid laid | বিছানো, ডিম পাড়া | The first cables were [laid] in 1866.
lead led led | নেতৃত্ব দেওয়া, ঘটানো | The discovery [led] to new medicines.
read read read | পড়া (V2, V3 উচ্চারণ: রেড) | Fewer people [read] newspapers last year than in 2000.
feed fed fed | খাওয়ানো | The animals are [fed] twice a day.
win won won | জেতা | The university has [won] several awards.
shoot shot shot | গুলি করা, ছবি তোলা | The documentary was [shot] in Africa.
light lit lit | আলো জ্বালানো | The streets were [lit] by gas lamps in 1850.
dig dug dug | খোঁড়া | Workers [dug] a tunnel under the river.
hang hung hung | ঝোলানো | The paintings were [hung] in the main gallery.
stick stuck stuck | লেগে থাকা, আটকানো | The students [stuck] to their plan.
strike struck struck | আঘাত করা | Lightning [struck] the old tower in 1902.
## i, a, u | begin, began, begun
begin began begun | শুরু করা | The project had [begun] before the law changed.
drink drank drunk | পান করা | People in Italy [drank] more coffee in 2005.
swim swam swum | সাঁতার কাটা | She has [swum] across the lake twice.
sing sang sung | গান গাওয়া | The national anthem was [sung] at the ceremony.
ring rang rung | বাজা | The alarm [rang] while we were in the library.
sink sank sunk | ডুবে যাওয়া | The ship [sank] on its first voyage.
shrink shrank shrunk | ছোট হয়ে যাওয়া | The lake has [shrunk] by half since 1970.
run ran run | দৌড়ানো, চালানো | The charity has [run] this school for ten years.
come came come | আসা | Most visitors [came] from Asia in 2015.
become became become | হওয়া | Online shopping has [become] very popular.
overcome overcame overcome | কাটিয়ে ওঠা | The team has [overcome] many problems.
spring sprang sprung | হঠাৎ গজানো | New shops have [sprung] up near the station.
stink stank stunk | দুর্গন্ধ ছড়ানো | The polluted river [stank] in summer.
spin spun spun | ঘোরা, সুতা কাটা | The cotton is [spun] into thread.
swing swung swung | দোলা | Public opinion has [swung] in favour of the plan.
## V3 এর শেষে n / en | write, wrote, written
write wrote written | লেখা | The report was [written] by two experts.
drive drove driven | চালানো | Fewer people [drove] to work in 2020.
rise rose risen | বাড়া, ওঠা | Temperatures have [risen] by one degree.
arise arose arisen | উদ্ভূত হওয়া | Several problems [arose] during the project.
ride rode ridden | চড়া | More people [rode] bicycles in 1960 than today.
give gave given | দেওয়া | Students are [given] a map on the first day.
take took taken | নেওয়া | The government has [taken] action to reduce waste.
undertake undertook undertaken | দায়িত্ব নেওয়া, করা | The university has [undertaken] a new study.
shake shook shaken | কাঁপা | The earthquake [shook] buildings across the city.
mistake mistook mistaken | ভুল করা | Early explorers [mistook] the island for a continent.
eat ate eaten | খাওয়া | Children [ate] more vegetables after the campaign.
fall fell fallen | পড়া, কমা | The birth rate has [fallen] since 1990.
beat beat beaten | হারানো, পেটানো | The company has [beaten] its main rivals.
hide hid hidden | লুকানো | The ancient tomb was [hidden] under the sand.
bite bit bitten | কামড়ানো | Two swimmers were [bitten] by fish.
## o ... o ... en | speak, spoke, spoken
speak spoke spoken | কথা বলা | English is [spoken] in many countries.
break broke broken | ভাঙা | The machine has [broken] down three times.
steal stole stolen | চুরি করা | Several paintings were [stolen] from the museum.
choose chose chosen | বেছে নেওয়া | Most students [chose] to live on campus.
freeze froze frozen | জমে যাওয়া | The fish is [frozen] within two hours.
wake woke woken | জাগা | People in the study [woke] earlier in summer.
weave wove woven | বোনা | The cloth is [woven] by hand.
get got got/gotten | পাওয়া | Few applicants [got] an interview.
forget forgot forgotten | ভুলে যাওয়া | Many old crafts have been [forgotten].
bear bore borne | বহন করা, সহ্য করা | Taxpayers have [borne] the cost of the project.
wear wore worn | পরা | Workers in the past [wore] no safety equipment.
tear tore torn | ছেঁড়া | The old houses were [torn] down in 1985.
swear swore sworn | শপথ করা | The new minister was [sworn] in yesterday.
swell swelled swollen/swelled | ফুলে ওঠা | The river was [swollen] after weeks of rain.
awake awoke awoken | জেগে ওঠা | The campaign has [awoken] public interest.
## ew ... own / awn | grow, grew, grown
grow grew grown | বাড়া, চাষ করা | The population [grew] rapidly between 1950 and 2000.
know knew known | জানা | The effects of smoking are well [known].
throw threw thrown | ছুড়ে ফেলা | Tonnes of food are [thrown] away every day.
blow blew blown | বয়ে যাওয়া | Strong winds [blew] across the desert.
fly flew flown | ওড়া | Millions of birds have [flown] south.
draw drew drawn | আঁকা, টানা | The new park has [drawn] many visitors.
withdraw withdrew withdrawn | তুলে নেওয়া | The company [withdrew] the product in 2011.
show showed shown/showed | দেখানো | The data are [shown] in the table below.
overthrow overthrew overthrown | উৎখাত করা | The old king was [overthrown] in 1789.
outgrow outgrew outgrown | ছাড়িয়ে যাওয়া | The library has [outgrown] its old building.
sew sewed sewn/sewed | সেলাই করা | The bags are [sewn] by local women.
sow sowed sown/sowed | বীজ বোনা | The seeds are [sown] in early spring.
mow mowed mown/mowed | ঘাস কাটা | The grass is [mown] once a week.
overdraw overdrew overdrawn | বেশি তুলে ফেলা | Farmers have [overdrawn] water from the wells.
redraw redrew redrawn | আবার আঁকা | The city map was [redrawn] after the war.
## তিনটাই আলাদা রকম | go, went, gone
be was/were been | হওয়া, থাকা | The museum has [been] open since 1920.
have had had | থাকা | The old hospital [had] only fifty beds in 1960.
do did done | করা | A lot of research has been [done] on this topic.
go went gone | যাওয়া | Most graduates [went] abroad last year.
undergo underwent undergone | মধ্য দিয়ে যাওয়া | The city has [undergone] major changes.
see saw seen | দেখা | The 1990s [saw] a sharp rise in car ownership.
foresee foresaw foreseen | আগে থেকে বোঝা | Nobody had [foreseen] the crisis.
lie lay lain | শুয়ে থাকা, অবস্থিত হওয়া | The village [lay] at the foot of the mountain in those days.
sit sat sat | বসা | More than 300 students [sat] the exam in June.
slide slid slid | পিছলে যাওয়া | Exports [slid] from second place to fifth in 2008.
shine shone shone | জ্বলজ্বল করা | The sun [shone] for only two hours a day last January.
flee fled fled | পালিয়ে যাওয়া | Thousands of people [fled] the flood.
bleed bled bled | রক্তপাত হওয়া | The patient had [bled] for several hours.
breed bred bred | প্রজনন করা | These birds are [bred] in zoos.
speed sped sped | দ্রুত যাওয়া | The train [sped] through the station.
## overtake, withhold এর মতো বড় verb | over-, re-, with-
overtake overtook overtaken | ছাড়িয়ে যাওয়া | In 2005, China [overtook] Japan in car production.
withhold withheld withheld | আটকে রাখা | The company [withheld] important information.
uphold upheld upheld | বজায় রাখা | The court has [upheld] the new law.
rebuild rebuilt rebuilt | আবার বানানো | The theatre was [rebuilt] after the fire.
rewrite rewrote rewritten | আবার লেখা | The essay was [rewritten] three times.
rethink rethought rethought | আবার ভাবা | The council has [rethought] its transport policy.
oversee oversaw overseen | তদারকি করা | An engineer [oversaw] the whole project.
upset upset upset | মন খারাপ করানো | The closure of the library [upset] local people last year.
mislead misled misled | ভুল পথে নেওয়া | Consumers were [misled] by the advert.
misunderstand misunderstood misunderstood | ভুল বোঝা | The writer's idea is often [misunderstood].
overspend overspent overspent | বেশি খরচ করা | The city [overspent] on the new stadium.
undercut undercut undercut | কম দামে বেচা | Large shops have [undercut] local businesses.
offset offset offset | ক্ষতি পুষিয়ে দেওয়া | The extra costs were [offset] by higher sales.
retell retold retold | আবার বলা | The old story has been [retold] many times.
undo undid undone | বাতিল করা, খোলা | The damage to the forest cannot be [undone].
## ed / t দুটোই চলে | learn, learned / learnt
learn learned/learnt learned/learnt | শেখা | The children [learned/learnt] two languages at once.
burn burned/burnt burned/burnt | পোড়া | More coal was [burned/burnt] in 1950 than in 2010.
dream dreamed/dreamt dreamed/dreamt | স্বপ্ন দেখা | Few people [dreamed/dreamt] of space travel in 1850.
spell spelled/spelt spelled/spelt | বানান করা | The name was [spelled/spelt] wrongly on the form.
spill spilled/spilt spilled/spilt | ছলকে পড়া | The tanker [spilled/spilt] oil into the sea.
spoil spoiled/spoilt spoiled/spoilt | নষ্ট করা | The new hotels have [spoiled/spoilt] the view.
smell smelled/smelt smelled/smelt | গন্ধ পাওয়া | Residents [smelled/smelt] gas before the explosion.
lean leaned/leant leaned/leant | হেলে থাকা | The old tower has [leaned/leant] to one side for years.
leap leaped/leapt leaped/leapt | লাফানো | Sales [leaped/leapt] by 40 per cent in one year.
kneel kneeled/knelt kneeled/knelt | হাঁটু গেড়ে বসা | The workers [kneeled/knelt] to plant the seeds.
prove proved proved/proven | প্রমাণ করা | The treatment has been [proven/proved] to work.
strive strove striven | চেষ্টা করা | The company has always [striven] to improve safety.
forecast forecast/forecasted forecast/forecasted | পূর্বাভাস দেওয়া | Experts have [forecast/forecasted] a rise in demand.
cling clung clung | আঁকড়ে থাকা | Some villages have [clung] to old traditions.
grind ground ground | গুঁড়া করা | The coffee beans are [ground] into powder.
`;
// regular verbs, the forms are made by the spelling rules. "!" = the last letter is doubled
const REG_RAW = `
## শুধু ed | Task 1 এর verb (বাড়া, কমা, থাকা)
increase বাড়া;decline কমা;decrease কমে আসা;double দ্বিগুণ হওয়া;remain থাকা;reach পৌঁছানো;peak সর্বোচ্চ হওয়া;drop! কমে যাওয়া;plunge হঠাৎ অনেক কমা;soar অনেক উঁচুতে ওঠা;climb ধীরে ওঠা;recover সেরে ওঠা;fluctuate ওঠানামা করা;level! সমান হওয়া;exceed ছাড়িয়ে যাওয়া
## শুধু ed | Task 1: দেখানো ও তুলনা
illustrate ছবি দিয়ে দেখানো;compare তুলনা করা;represent প্রতিনিধিত্ব করা;indicate ইঙ্গিত করা;display প্রদর্শন করা;present উপস্থাপন করা;reveal প্রকাশ করা;record রেকর্ড করা;account হিসাব দেওয়া;contrast পার্থক্য দেখানো;measure মাপা;calculate হিসাব করা;estimate আনুমানিক হিসাব করা;summarise সারাংশ করা;describe বর্ণনা করা
## শুধু ed | Process এর verb
collect সংগ্রহ করা;heat গরম করা;cool ঠান্ডা করা;mix মেশানো;crush চূর্ণ করা;filter ছাঁকা;transport পরিবহন করা;deliver পৌঁছে দেওয়া;store জমা রাখা;pack প্যাকেট করা;recycle পুনর্ব্যবহার করা;melt গলানো;pour ঢালা;convert রূপান্তর করা;extract বের করে নেওয়া
## y থেকে ied | study, studied (স্বর + y হলে শুধু ed)
study পড়া;apply আবেদন করা;carry বহন করা;vary ভিন্ন হওয়া;rely নির্ভর করা;supply সরবরাহ করা;identify চেনা;classify শ্রেণিভাগ করা;occupy দখল করা;satisfy সন্তুষ্ট করা;modify বদলানো;simplify সহজ করা;justify যুক্তি দেখানো;deny অস্বীকার করা;qualify যোগ্য হওয়া
## শেষ অক্ষর দুইবার | stop, stopped
stop! থামা;plan! পরিকল্পনা করা;ban! নিষিদ্ধ করা;prefer! বেশি পছন্দ করা;occur! ঘটা;refer! উল্লেখ করা;admit! স্বীকার করা;permit! অনুমতি দেওয়া;commit! প্রতিশ্রুতি দেওয়া, অপরাধ করা;control! নিয়ন্ত্রণ করা;travel! ভ্রমণ করা;transfer! স্থানান্তর করা;submit! জমা দেওয়া;chat! আড্ডা দেওয়া;equip! সজ্জিত করা
## e থাকলে শুধু d | Task 2: কারণ ও ফল
cause ঘটানো;reduce কমানো;create তৈরি করা;produce উৎপাদন করা;improve উন্নত করা;influence প্রভাবিত করা;encourage উৎসাহ দেওয়া;discourage নিরুৎসাহিত করা;contribute অবদান রাখা;generate উৎপন্ন করা;damage ক্ষতি করা;replace বদলে দেওয়া;involve জড়িত করা;require দরকার হওয়া;enable সক্ষম করা
## e থাকলে শুধু d | Task 2: মত ও যুক্তি
argue যুক্তি দেওয়া;believe বিশ্বাস করা;agree একমত হওয়া;disagree দ্বিমত হওয়া;oppose বিরোধিতা করা;criticise সমালোচনা করা;acknowledge স্বীকার করা;conclude উপসংহার টানা;emphasise জোর দেওয়া;state বলা;propose প্রস্তাব করা;advise পরামর্শ দেওয়া;recognise চেনা, স্বীকৃতি দেওয়া;assume ধরে নেওয়া;prioritise অগ্রাধিকার দেওয়া
## শুধু ed | Task 2: মত ও যুক্তি
claim দাবি করা;suggest পরামর্শ দেওয়া;support সমর্থন করা;reject প্রত্যাখ্যান করা;doubt সন্দেহ করা;explain ব্যাখ্যা করা;mention উল্লেখ করা;insist জোর দিয়ে বলা;accept গ্রহণ করা;consider বিবেচনা করা;maintain বজায় রাখা, দাবি করা;point দেখানো;demand জোর দিয়ে চাওয়া;recommend সুপারিশ করা;favour পক্ষ নেওয়া
## শুধু ed | সমস্যা ও সমাধান
address সমস্যা সামলানো;prevent প্রতিরোধ করা;protect রক্ষা করা;affect প্রভাব ফেলা;harm ক্ষতি করা;threaten হুমকি দেওয়া;tackle মোকাবিলা করা;fund অর্থ দেওয়া;invest বিনিয়োগ করা;prohibit নিষেধ করা;restrict সীমিত করা;avoid এড়ানো;limit সীমা দেওয়া;repair মেরামত করা;implement বাস্তবায়ন করা
## শুধু ed | পড়াশোনা ও গবেষণা
research গবেষণা করা;test পরীক্ষা করা;conduct পরিচালনা করা;discover আবিষ্কার করা;publish প্রকাশ করা;predict পূর্বাভাস দেওয়া;confirm নিশ্চিত করা;review পর্যালোচনা করা;interpret ব্যাখ্যা করা;monitor নজর রাখা;select বাছাই করা;detect শনাক্ত করা;obtain পাওয়া;contain ধারণ করা;consist গঠিত হওয়া
## e থাকলে শুধু d | পড়াশোনা ও গবেষণা
analyse বিশ্লেষণ করা;examine পরীক্ষা করা;observe পর্যবেক্ষণ করা;investigate তদন্ত করা;evaluate মূল্যায়ন করা;demonstrate দেখানো;define সংজ্ঞা দেওয়া;combine একত্র করা;achieve অর্জন করা;memorise মুখস্থ করা;graduate স্নাতক হওয়া;educate শিক্ষা দেওয়া;participate অংশ নেওয়া;hypothesise অনুমান করা;specialise বিশেষজ্ঞ হওয়া
## শুধু ed | Speaking ও রোজকার
work কাজ করা;live থাকা;visit দেখতে যাওয়া;enjoy উপভোগ করা;watch দেখা;walk হাঁটা;talk কথা বলা;listen শোনা;help সাহায্য করা;want চাওয়া;need দরকার হওয়া;like পছন্দ করা;start শুরু করা;finish শেষ করা;cook রান্না করা
## মিশ্র | Speaking ও Listening
use ব্যবহার করা;move সরা, বাসা বদলানো;arrive পৌঁছানো;decide সিদ্ধান্ত নেওয়া;share ভাগ করা;hire ভাড়া করা;book বুক করা;cancel! বাতিল করা;register নিবন্ধন করা;attend উপস্থিত থাকা;join যোগ দেওয়া;order অর্ডার করা;park গাড়ি রাখা;rent বাসা ভাড়া নেওয়া;return ফেরত দেওয়া
## মিশ্র | কাজ ও ব্যবসা
employ নিয়োগ দেওয়া;manage পরিচালনা করা;organise আয়োজন করা;train প্রশিক্ষণ দেওয়া;earn আয় করা;compete প্রতিযোগিতা করা;expand বিস্তার করা;launch চালু করা;export রপ্তানি করা;import আমদানি করা;advertise বিজ্ঞাপন দেওয়া;purchase কেনা;operate চালানো;develop উন্নয়ন করা;negotiate আলোচনা করে ঠিক করা
## মিশ্র | পরিবেশ ও সমাজ
pollute দূষিত করা;destroy ধ্বংস করা;preserve সংরক্ষণ করা;conserve বাঁচিয়ে রাখা;consume ভোগ করা;waste নষ্ট করা;survive টিকে থাকা;adapt খাপ খাওয়ানো;evolve বিবর্তিত হওয়া;disappear হারিয়ে যাওয়া;migrate অন্যত্র চলে যাওয়া;emit! নির্গত করা;plant গাছ লাগানো;disturb বিরক্ত করা;restore পুনরুদ্ধার করা
## মিশ্র | Reading এ যা আসে
establish প্রতিষ্ঠা করা;invent উদ্ভাবন করা;design নকশা করা;transform রূপান্তর করা;introduce চালু করা;abandon পরিত্যাগ করা;attract আকর্ষণ করা;emerge উদ্ভূত হওয়া;extend বাড়ানো;eliminate দূর করা;ensure নিশ্চিত করা;possess অধিকারী হওয়া;depend নির্ভর করা;resemble দেখতে একই রকম হওয়া;acquire অর্জন করা
`;
// noun | verb | adjective | adverb | বাংলা | IELTS sentence with [form] | বাংলা
const FAM_RAW = `
## Task 1 এর শব্দ ১
increase | increase | increasing | increasingly | বৃদ্ধি | Online courses are becoming [increasingly] popular. | অনলাইন কোর্স ক্রমশ জনপ্রিয় হচ্ছে।
reduction | reduce | reduced | - | হ্রাস | There was a [reduction] in car use after 2005. | ২০০৫ এর পরে গাড়ির ব্যবহার কমেছিল।
growth | grow | growing | - | বৃদ্ধি | The rapid [growth] of cities creates problems. | শহরের দ্রুত বৃদ্ধি সমস্যা তৈরি করে।
significance | signify | significant | significantly | তাৎপর্য | Prices rose [significantly] between 2000 and 2010. | ২০০০ থেকে ২০১০ এর মধ্যে দাম উল্লেখযোগ্যভাবে বেড়েছিল।
stability | stabilise | stable | stably | স্থিরতা | The figure remained [stable] at 30 per cent. | সংখ্যাটি ৩০ শতাংশে স্থির ছিল।
drama | dramatise | dramatic | dramatically | নাটকীয়তা | There was a [dramatic] fall in exports. | রপ্তানিতে নাটকীয় পতন হয়েছিল।
comparison | compare | comparable | comparatively | তুলনা | The chart makes a [comparison] between two cities. | চার্টটি দুটি শহরের তুলনা করে।
proportion | - | proportional | proportionally | অনুপাত | A large [proportion] of students live at home. | ছাত্রদের বড় অংশ বাড়িতে থাকে।
variation/variety | vary | various/variable | variously | ভিন্নতা | Rainfall [varies] from region to region. | বৃষ্টিপাত অঞ্চলভেদে ভিন্ন হয়।
- | - | gradual | gradually | ধীরে ধীরে হওয়া | The number of farms fell [gradually] over the period. | ওই সময়ে খামারের সংখ্যা ধীরে ধীরে কমেছিল।
consumption/consumer | consume | consuming | - | ভোগ, ব্যবহার | Energy [consumption] was highest in winter. | শীতে শক্তির ব্যবহার সবচেয়ে বেশি ছিল।
production/producer | produce | productive | productively | উৎপাদন | China [produced] more steel than Japan. | চীন জাপানের চেয়ে বেশি ইস্পাত উৎপাদন করেছিল।
total | total | total | totally | মোট | The two maps are [totally] different. | দুটি মানচিত্র সম্পূর্ণ আলাদা।
similarity | - | similar | similarly | মিল | The two countries showed [similar] patterns. | দুটি দেশে একই রকম ধারা দেখা গিয়েছিল।
difference | differ | different | differently | পার্থক্য | There is a clear [difference] between men and women in the chart. | চার্টে নারী ও পুরুষের মধ্যে স্পষ্ট পার্থক্য আছে।
## Task 1 এর শব্দ ২
representation/representative | represent | representative | - | প্রতিনিধিত্ব | Each colour [represents] a different age group. | প্রতিটি রং আলাদা বয়সের দল বোঝায়।
illustration | illustrate | illustrative | - | চিত্র দিয়ে বোঝানো | The diagram [illustrates] how paper is recycled. | চিত্রটি দেখায় কীভাবে কাগজ রিসাইকেল হয়।
indication/indicator | indicate | indicative | - | ইঙ্গিত | The figures [indicate] a rise in demand. | সংখ্যাগুলো চাহিদা বাড়ার ইঙ্গিত দেয়।
expectation | expect | expected | - | প্রত্যাশা | The population is [expected] to reach ten million. | জনসংখ্যা এক কোটিতে পৌঁছাবে বলে ধারণা।
prediction | predict | predictable | predictably | পূর্বাভাস | It is difficult to [predict] future prices. | ভবিষ্যতের দাম অনুমান করা কঠিন।
measurement/measure | measure | measurable | measurably | পরিমাপ | The scientists [measured] the temperature every hour. | বিজ্ঞানীরা প্রতি ঘণ্টায় তাপমাত্রা মেপেছিলেন।
approximation | approximate | approximate | approximately | আনুমানিক হিসাব | The tour takes [approximately] two hours. | ভ্রমণটি আনুমানিক দুই ঘণ্টা নেয়।
steadiness | steady | steady | steadily | স্থির গতি | Sales grew [steadily] throughout the year. | বছরজুড়ে বিক্রি স্থিরভাবে বেড়েছিল।
sharpness | sharpen | sharp | sharply | তীব্রতা | Unemployment rose [sharply] in 2009. | ২০০৯ সালে বেকারত্ব তীব্রভাবে বেড়েছিল।
majority | - | major | - | প্রধান, বেশি অংশ | The [majority] of visitors came by train. | অধিকাংশ দর্শনার্থী ট্রেনে এসেছিল।
minority | minimise | minor | minimally | সংখ্যালঘু, ছোট | Only a small [minority] of people walked to work. | অল্প কিছু মানুষ হেঁটে কাজে যেত।
domination/dominance | dominate | dominant | - | আধিপত্য | Coal [dominated] the energy market in 1950. | ১৯৫০ সালে কয়লা শক্তির বাজারে আধিপত্য করত।
excess | exceed | excessive | excessively | অতিরিক্ত | Demand will [exceed] supply by 2030. | ২০৩০ সালের মধ্যে চাহিদা জোগান ছাড়িয়ে যাবে।
equality | equal/equalise | equal | equally | সমতা | Both sports were [equally] popular in 2010. | ২০১০ সালে দুটি খেলাই সমান জনপ্রিয় ছিল।
rapidity | - | rapid | rapidly | দ্রুততা | The town has changed [rapidly] since 1990. | ১৯৯০ সাল থেকে শহরটি দ্রুত বদলেছে।
## শিক্ষা
education/educator | educate | educational/educated | educationally | শিক্ষা | Museums have great [educational] value. | জাদুঘরের শিক্ষামূলক মূল্য অনেক।
knowledge | know | knowledgeable | knowledgeably | জ্ঞান | Our guide was very [knowledgeable] about birds. | আমাদের গাইড পাখি সম্পর্কে অনেক জানতেন।
instruction/instructor | instruct | instructive | instructively | নির্দেশনা | Read the [instructions] before you start the exam. | পরীক্ষা শুরুর আগে নির্দেশনা পড়ো।
academy/academic | - | academic | academically | শিক্ষা বিষয়ক | Sleep improves [academic] performance. | ঘুম পড়াশোনার ফল ভালো করে।
success | succeed | successful | successfully | সাফল্য | Students who plan their time usually [succeed]. | যারা সময় পরিকল্পনা করে তারা সাধারণত সফল হয়।
failure | fail | failed | - | ব্যর্থতা | Fear of [failure] stops some students from trying. | ব্যর্থতার ভয় কিছু ছাত্রকে চেষ্টা থেকে থামায়।
concentration | concentrate | concentrated | - | মনোযোগ | It is hard to [concentrate] in a noisy room. | শব্দের ঘরে মনোযোগ দেওয়া কঠিন।
memory | memorise | memorable | memorably | স্মৃতি | The most [memorable] part of the trip was the boat ride. | ভ্রমণের সবচেয়ে স্মরণীয় অংশ ছিল নৌকা চড়া।
improvement | improve | improved | - | উন্নতি | Regular practice will [improve] your speaking. | নিয়মিত অনুশীলন তোমার বলার উন্নতি করবে।
qualification | qualify | qualified | - | যোগ্যতা | The school needs more [qualified] teachers. | স্কুলটির আরও যোগ্য শিক্ষক দরকার।
assessment | assess | assessed | - | মূল্যায়ন | The final [assessment] includes a presentation. | চূড়ান্ত মূল্যায়নে একটি উপস্থাপনা আছে।
literacy | - | literate | - | সাক্ষরতা | The [literacy] rate reached 80 per cent in 2015. | ২০১৫ সালে সাক্ষরতার হার ৮০ শতাংশে পৌঁছেছিল।
encouragement | encourage | encouraging | encouragingly | উৎসাহ | Parents should [encourage] children to read. | অভিভাবকদের উচিত শিশুদের পড়তে উৎসাহ দেওয়া।
discipline | discipline | disciplined | - | শৃঙ্খলা | Learning a language requires [discipline]. | ভাষা শিখতে শৃঙ্খলা লাগে।
explanation | explain | explanatory | - | ব্যাখ্যা | The tutor gave a clear [explanation] of the task. | শিক্ষক কাজটির স্পষ্ট ব্যাখ্যা দিয়েছিলেন।
## পরিবেশ
environment | - | environmental | environmentally | পরিবেশ | Electric buses are more [environmentally] friendly. | বিদ্যুৎচালিত বাস বেশি পরিবেশবান্ধব।
pollution/pollutant | pollute | polluted | - | দূষণ | Factories [pollute] rivers in many regions. | অনেক অঞ্চলে কারখানা নদী দূষিত করে।
protection | protect | protective | protectively | সুরক্ষা | The law gives [protection] to rare animals. | আইনটি বিরল প্রাণীদের সুরক্ষা দেয়।
destruction | destroy | destructive | destructively | ধ্বংস | The storm was the most [destructive] in fifty years. | ঝড়টি পঞ্চাশ বছরের মধ্যে সবচেয়ে ধ্বংসাত্মক ছিল।
conservation | conserve | conservative | conservatively | সংরক্ষণ | We must [conserve] water during the dry season. | শুকনো মৌসুমে আমাদের পানি বাঁচাতে হবে।
sustainability | sustain | sustainable | sustainably | টেকসই অবস্থা | Farmers need more [sustainable] methods. | কৃষকদের আরও টেকসই পদ্ধতি দরকার।
nature | - | natural | naturally | প্রকৃতি | Oil and gas are [natural] resources. | তেল ও গ্যাস প্রাকৃতিক সম্পদ।
danger | endanger | dangerous | dangerously | বিপদ | Hunting [endangers] many species. | শিকার অনেক প্রজাতিকে বিপদে ফেলে।
threat | threaten | threatening | threateningly | হুমকি | Climate change is a serious [threat] to farmers. | জলবায়ু পরিবর্তন কৃষকদের জন্য গুরুতর হুমকি।
survival/survivor | survive | surviving | - | টিকে থাকা | Few plants can [survive] in the desert. | মরুভূমিতে অল্প গাছই টিকতে পারে।
extinction | - | extinct | - | বিলুপ্তি | Many species may become [extinct] by 2050. | ২০৫০ সালের মধ্যে অনেক প্রজাতি বিলুপ্ত হতে পারে।
adaptation | adapt | adaptable/adaptive | - | খাপ খাওয়ানো | Some animals [adapt] quickly to city life. | কিছু প্রাণী শহরের জীবনে দ্রুত খাপ খাওয়ায়।
waste | waste | wasteful | wastefully | অপচয় | It is [wasteful] to throw away good food. | ভালো খাবার ফেলে দেওয়া অপচয়।
harm | harm | harmful/harmless | harmfully | ক্ষতি | Plastic is [harmful] to sea animals. | প্লাস্টিক সামুদ্রিক প্রাণীর জন্য ক্ষতিকর।
heat | heat | hot | - | তাপ | The water is [heated] to 90 degrees. | পানি ৯০ ডিগ্রি পর্যন্ত গরম করা হয়।
## স্বাস্থ্য
health | - | healthy | healthily | স্বাস্থ্য | A [healthy] diet includes fresh vegetables. | স্বাস্থ্যকর খাবারে তাজা সবজি থাকে।
illness | - | ill | - | অসুস্থতা | Stress is linked to mental [illness]. | চাপের সাথে মানসিক অসুস্থতার সম্পর্ক আছে।
treatment | treat | treatable | - | চিকিৎসা | Doctors can [treat] this disease with new drugs. | ডাক্তাররা নতুন ওষুধে এই রোগের চিকিৎসা করতে পারেন।
prevention | prevent | preventable/preventive | - | প্রতিরোধ | [Prevention] is better than cure. | চিকিৎসার চেয়ে প্রতিরোধ ভালো।
infection | infect | infectious/infected | infectiously | সংক্রমণ | The disease is highly [infectious]. | রোগটি খুব সংক্রামক।
strength | strengthen | strong | strongly | শক্তি | Exercise [strengthens] the heart. | ব্যায়াম হৃদপিণ্ড শক্তিশালী করে।
weakness | weaken | weak | weakly | দুর্বলতা | Lack of sleep can [weaken] the body. | ঘুমের অভাব শরীর দুর্বল করতে পারে।
activity/action | act/activate | active | actively | কর্মকাণ্ড | Older people should stay physically [active]. | বয়স্কদের শারীরিকভাবে সক্রিয় থাকা উচিত।
addiction/addict | addict | addictive/addicted | addictively | আসক্তি | Some computer games are highly [addictive]. | কিছু কম্পিউটার গেম খুব আসক্তিকর।
nutrition/nutrient | nourish | nutritious/nutritional | nutritionally | পুষ্টি | School meals should be cheap and [nutritious]. | স্কুলের খাবার সস্তা ও পুষ্টিকর হওয়া উচিত।
medicine/medication | medicate | medical | medically | চিকিৎসা, ওষুধ | She wants to work in [medical] research. | সে চিকিৎসা গবেষণায় কাজ করতে চায়।
safety | - | safe | safely | নিরাপত্তা | Cyclists need special lanes to travel [safely]. | নিরাপদে চলতে সাইকেল আরোহীদের আলাদা লেন দরকার।
recovery | recover | recoverable | - | সেরে ওঠা | The patients made a quick [recovery]. | রোগীরা দ্রুত সেরে উঠেছিল।
emotion | - | emotional | emotionally | আবেগ | Music can improve our [emotional] health. | গান আমাদের আবেগীয় স্বাস্থ্য ভালো করতে পারে।
relaxation | relax | relaxed/relaxing | - | আরাম | Many people listen to music to [relax]. | অনেকে আরাম করতে গান শোনে।
## সমাজ ও মানুষ
society | socialise | social | socially | সমাজ | Children learn [social] skills at school. | শিশুরা স্কুলে সামাজিক দক্ষতা শেখে।
responsibility | - | responsible | responsibly | দায়িত্ব | Companies should behave more [responsibly]. | কোম্পানিগুলোর আরও দায়িত্বশীল আচরণ করা উচিত।
culture | - | cultural | culturally | সংস্কৃতি | The festival is an important [cultural] event. | উৎসবটি একটি গুরুত্বপূর্ণ সাংস্কৃতিক অনুষ্ঠান।
tradition | - | traditional | traditionally | ঐতিহ্য | The houses are [traditionally] made of wood. | বাড়িগুলো ঐতিহ্যগতভাবে কাঠ দিয়ে তৈরি।
crime/criminal | criminalise | criminal | criminally | অপরাধ | Better street lights can reduce [crime]. | ভালো রাস্তার বাতি অপরাধ কমাতে পারে।
violence | - | violent | violently | সহিংসতা | Some parents worry about [violent] video games. | কিছু অভিভাবক সহিংস ভিডিও গেম নিয়ে চিন্তিত।
poverty/poor | impoverish | poor | poorly | দারিদ্র্য | The hospital was [poorly] designed. | হাসপাতালটির নকশা খারাপ ছিল।
wealth | - | wealthy | - | সম্পদ | [Wealthy] countries should help poorer ones. | ধনী দেশের দরিদ্র দেশকে সাহায্য করা উচিত।
freedom | free | free | freely | স্বাধীনতা | Students have the [freedom] to choose their subjects. | ছাত্রদের বিষয় বেছে নেওয়ার স্বাধীনতা আছে।
independence | - | independent | independently | স্বনির্ভরতা | Living alone makes young people more [independent]. | একা থাকা তরুণদের বেশি স্বনির্ভর করে।
involvement | involve | involved | - | সম্পৃক্ততা | The project [involves] both parents and teachers. | প্রকল্পটিতে অভিভাবক ও শিক্ষক দুই পক্ষই জড়িত।
communication | communicate | communicative | - | যোগাযোগ | People now [communicate] mostly by phone. | মানুষ এখন বেশিরভাগ ফোনে যোগাযোগ করে।
behaviour | behave | behavioural | behaviourally | আচরণ | Advertising affects our [behaviour] as shoppers. | বিজ্ঞাপন ক্রেতা হিসেবে আমাদের আচরণে প্রভাব ফেলে।
relation/relationship | relate | related/relative | relatively | সম্পর্ক | The course is [relatively] cheap. | কোর্সটি তুলনামূলকভাবে সস্তা।
generosity | - | generous | generously | উদারতা | Local people donated [generously] to the museum. | স্থানীয় মানুষ জাদুঘরে উদারভাবে দান করেছিল।
## সরকার ও আইন
government/governor | govern | governmental | - | সরকার | The [government] has promised to build more homes. | সরকার আরও বাড়ি বানানোর কথা দিয়েছে।
politics/politician | politicise | political | politically | রাজনীতি | More young people are joining [political] parties. | আরও তরুণ রাজনৈতিক দলে যোগ দিচ্ছে।
law/lawyer | legalise | legal | legally | আইন | Employers are [legally] required to provide breaks. | নিয়োগকর্তারা আইনগতভাবে বিরতি দিতে বাধ্য।
regulation | regulate | regulatory | - | নিয়ন্ত্রণ, নিয়ম | The government should [regulate] online advertising. | সরকারের অনলাইন বিজ্ঞাপন নিয়ন্ত্রণ করা উচিত।
restriction | restrict | restrictive/restricted | restrictively | সীমাবদ্ধতা | There are strict [restrictions] on parking here. | এখানে গাড়ি রাখায় কঠোর সীমাবদ্ধতা আছে।
permission/permit | permit | permissible | - | অনুমতি | You need [permission] to take photographs. | ছবি তুলতে তোমার অনুমতি লাগবে।
prohibition | prohibit | prohibited/prohibitive | prohibitively | নিষেধাজ্ঞা | Smoking is [prohibited] in all public buildings. | সব সরকারি ভবনে ধূমপান নিষিদ্ধ।
punishment | punish | punishable | - | শাস্তি | Heavy fines [punish] companies that break the rules. | বড় জরিমানা নিয়ম ভাঙা কোম্পানিকে শাস্তি দেয়।
justification/justice | justify | justifiable/just | justifiably | ন্যায়, যুক্তি | It is hard to [justify] such a high price. | এত বেশি দামের যুক্তি দেওয়া কঠিন।
decision | decide | decisive | decisively | সিদ্ধান্ত | The council has not made a [decision] yet. | পরিষদ এখনো সিদ্ধান্ত নেয়নি।
authority | authorise | authoritative | authoritatively | কর্তৃপক্ষ | Local [authorities] are responsible for schools. | স্থানীয় কর্তৃপক্ষ স্কুলের দায়িত্বে আছে।
requirement | require | required | - | প্রয়োজনীয় শর্ত | The job [requires] good computer skills. | চাকরিটিতে কম্পিউটারে ভালো দক্ষতা লাগে।
approval | approve | approving | approvingly | অনুমোদন | The plan received [approval] from the council. | পরিকল্পনাটি পরিষদের অনুমোদন পেয়েছিল।
nation/nationality | nationalise | national | nationally | জাতি | The [national] museum is free for everyone. | জাতীয় জাদুঘর সবার জন্য বিনামূল্যে।
public/publicity | publicise | public | publicly | জনসাধারণ | Cities should invest in [public] transport. | শহরের গণপরিবহনে বিনিয়োগ করা উচিত।
## অর্থনীতি ও ব্যবসা
economy/economist | economise | economic/economical | economically | অর্থনীতি | Small cars are more [economical] to run. | ছোট গাড়ি চালাতে খরচ কম।
finance | finance | financial | financially | অর্থ | Many students receive [financial] support. | অনেক ছাত্র আর্থিক সহায়তা পায়।
employment/employer/employee | employ | employed/employable | - | কর্মসংস্থান | Tourism provides [employment] for local people. | পর্যটন স্থানীয় মানুষের কর্মসংস্থান দেয়।
investment/investor | invest | invested | - | বিনিয়োগ | Large companies [invest] in new technology. | বড় কোম্পানি নতুন প্রযুক্তিতে বিনিয়োগ করে।
competition/competitor | compete | competitive | competitively | প্রতিযোগিতা | The job market is very [competitive]. | চাকরির বাজার খুব প্রতিযোগিতাপূর্ণ।
profit | profit | profitable | profitably | লাভ | The new shop became [profitable] within a year. | নতুন দোকানটি এক বছরেই লাভজনক হয়েছিল।
expense/expenditure | expend | expensive | expensively | খরচ | Travel [expenses] are paid by the company. | ভ্রমণের খরচ কোম্পানি দেয়।
management/manager | manage | manageable/managerial | - | ব্যবস্থাপনা | She [manages] a team of twenty people. | তিনি বিশ জনের একটি দল পরিচালনা করেন।
industry/industrialist | industrialise | industrial | industrially | শিল্প | The town was an important [industrial] centre. | শহরটি একটি গুরুত্বপূর্ণ শিল্প কেন্দ্র ছিল।
commerce/commercial | commercialise | commercial | commercially | বাণিজ্য | The island was not [commercially] important. | দ্বীপটি বাণিজ্যিকভাবে গুরুত্বপূর্ণ ছিল না।
advertisement/advertising | advertise | advertised | - | বিজ্ঞাপন | Companies spend millions on [advertising]. | কোম্পানিগুলো বিজ্ঞাপনে লক্ষ লক্ষ টাকা ব্যয় করে।
efficiency | - | efficient | efficiently | দক্ষতা | Modern machines use energy more [efficiently]. | আধুনিক যন্ত্র আরও দক্ষভাবে শক্তি ব্যবহার করে।
payment/pay | pay | paid/payable | - | টাকা দেওয়া | You can make a [payment] online or by phone. | অনলাইনে বা ফোনে টাকা দিতে পারো।
expansion | expand | expansive/expanding | expansively | বিস্তার | The company plans to [expand] into Asia. | কোম্পানিটি এশিয়ায় বিস্তারের পরিকল্পনা করছে।
value/valuation | value | valuable | valuably | মূল্য | Work experience is very [valuable] for students. | কাজের অভিজ্ঞতা ছাত্রদের জন্য খুব মূল্যবান।
## প্রযুক্তি ও বিজ্ঞান
technology/technologist | - | technological | technologically | প্রযুক্তি | [Technological] progress has changed our lives. | প্রযুক্তিগত অগ্রগতি আমাদের জীবন বদলেছে।
science/scientist | - | scientific | scientifically | বিজ্ঞান | There is no [scientific] evidence for this claim. | এই দাবির কোনো বৈজ্ঞানিক প্রমাণ নেই।
invention/inventor | invent | inventive | inventively | উদ্ভাবন | The telephone was [invented] in the nineteenth century. | টেলিফোন উনিশ শতকে উদ্ভাবিত হয়েছিল।
discovery/discoverer | discover | discoverable | - | আবিষ্কার | The [discovery] of the tomb surprised historians. | সমাধিটির আবিষ্কার ইতিহাসবিদদের অবাক করেছিল।
innovation/innovator | innovate | innovative | innovatively | নতুনত্ব | The company is known for its [innovative] products. | কোম্পানিটি নতুন ধরনের পণ্যের জন্য পরিচিত।
creation/creativity/creator | create | creative | creatively | সৃষ্টি | Art classes help children to think [creatively]. | চিত্রকলার ক্লাস শিশুদের সৃজনশীলভাবে ভাবতে সাহায্য করে।
experiment | experiment | experimental | experimentally | পরীক্ষা | The [experiment] was repeated three times. | পরীক্ষাটি তিনবার করা হয়েছিল।
analysis/analyst | analyse | analytical | analytically | বিশ্লেষণ | The team [analysed] water from ten rivers. | দলটি দশটি নদীর পানি বিশ্লেষণ করেছিল।
observation/observer | observe | observant | observantly | পর্যবেক্ষণ | Researchers [observed] the birds for two years. | গবেষকেরা দুই বছর পাখিগুলো পর্যবেক্ষণ করেছিলেন।
theory/theorist | theorise | theoretical | theoretically | তত্ত্ব | The first year of the course is mainly [theoretical]. | কোর্সের প্রথম বছর মূলত তত্ত্বীয়।
proof | prove | proven | - | প্রমাণ | It is difficult to [prove] that the drug works. | ওষুধটি যে কাজ করে তা প্রমাণ করা কঠিন।
accuracy | - | accurate | accurately | নির্ভুলতা | The new device measures heat more [accurately]. | নতুন যন্ত্রটি আরও নির্ভুলভাবে তাপ মাপে।
reliability/reliance | rely | reliable/reliant | reliably | নির্ভরযোগ্যতা | Many people [rely] on the internet for news. | অনেকে খবরের জন্য ইন্টারনেটের ওপর নির্ভর করে।
electricity/electrician | electrify | electric/electrical | electrically | বিদ্যুৎ | The village had no [electricity] until 1970. | ১৯৭০ পর্যন্ত গ্রামটিতে বিদ্যুৎ ছিল না।
automation | automate | automatic/automated | automatically | স্বয়ংক্রিয়তা | The lights turn off [automatically] at midnight. | মাঝরাতে বাতি স্বয়ংক্রিয়ভাবে নিভে যায়।
## মত ও যুক্তি
argument | argue | arguable/argumentative | arguably | যুক্তি | There are strong [arguments] on both sides. | দুই পক্ষেই শক্ত যুক্তি আছে।
belief/believer | believe | believable | believably | বিশ্বাস | I [believe] that education should be free. | আমি বিশ্বাস করি শিক্ষা বিনামূল্যে হওয়া উচিত।
agreement | agree | agreeable | agreeably | সম্মতি | The two countries signed an [agreement] in 2015. | দুটি দেশ ২০১৫ সালে একটি চুক্তি করেছিল।
disagreement | disagree | disagreeable | - | দ্বিমত | Some experts strongly [disagree] with this idea. | কিছু বিশেষজ্ঞ এই ধারণার সাথে জোরালো দ্বিমত করেন।
opposition/opponent | oppose | opposite/opposed | - | বিরোধিতা | Many residents [opposed] the new airport. | অনেক বাসিন্দা নতুন বিমানবন্দরের বিরোধিতা করেছিল।
support/supporter | support | supportive | supportively | সমর্থন | My family was very [supportive] when I changed jobs. | চাকরি বদলানোর সময় আমার পরিবার খুব সহায়ক ছিল।
criticism/critic | criticise | critical | critically | সমালোচনা | Students should learn to think [critically]. | ছাত্রদের বিচার করে ভাবতে শেখা উচিত।
suggestion | suggest | suggestive | - | পরামর্শ | The report [suggests] three solutions. | প্রতিবেদনটি তিনটি সমাধানের পরামর্শ দেয়।
recommendation | recommend | recommended | - | সুপারিশ | I would [recommend] this museum to families. | আমি পরিবারগুলোকে এই জাদুঘর দেখার পরামর্শ দেব।
importance | - | important | importantly | গুরুত্ব | The writer stresses the [importance] of clean air. | লেখক পরিষ্কার বাতাসের গুরুত্বে জোর দেন।
necessity | necessitate | necessary | necessarily | প্রয়োজনীয়তা | Expensive schools are not [necessarily] better. | দামি স্কুল মানেই যে ভালো তা নয়।
benefit | benefit | beneficial | beneficially | উপকার | Regular exercise is [beneficial] to health. | নিয়মিত ব্যায়াম স্বাস্থ্যের জন্য উপকারী।
advantage | - | advantageous | advantageously | সুবিধা | One [advantage] of city life is good transport. | শহরের জীবনের একটি সুবিধা ভালো পরিবহন।
conclusion | conclude | conclusive | conclusively | উপসংহার | The researchers [concluded] that the drug was safe. | গবেষকেরা সিদ্ধান্তে এসেছিলেন ওষুধটি নিরাপদ।
persuasion | persuade | persuasive | persuasively | রাজি করানো | Adverts [persuade] people to buy things. | বিজ্ঞাপন মানুষকে জিনিস কিনতে রাজি করায়।
## কারণ, ফল ও সমাধান
cause | cause | causal | causally | কারণ | Heavy traffic [causes] air pollution. | ভারী যানজট বায়ুদূষণ ঘটায়।
effect/effectiveness | affect/effect | effective | effectively | প্রভাব | The campaign was cheap and [effective]. | প্রচারণাটি সস্তা ও কার্যকর ছিল।
solution | solve | solvable | - | সমাধান | Building more roads will not [solve] the problem. | আরও রাস্তা বানালে সমস্যার সমাধান হবে না।
problem | - | problematic | problematically | সমস্যা | The lack of parking is [problematic] for visitors. | পার্কিং এর অভাব দর্শনার্থীদের জন্য সমস্যাজনক।
difficulty | - | difficult | - | কঠিনতা | Some students have [difficulty] with spelling. | কিছু ছাত্রের বানানে অসুবিধা হয়।
contribution/contributor | contribute | contributory | - | অবদান | Cars [contribute] to global warming. | গাড়ি বৈশ্বিক উষ্ণতায় ভূমিকা রাখে।
influence | influence | influential | influentially | প্রভাব | He was one of the most [influential] artists of his time. | তিনি তাঁর সময়ের সবচেয়ে প্রভাবশালী শিল্পীদের একজন ছিলেন।
possibility | - | possible | possibly | সম্ভাবনা | The fire was [possibly] caused by lightning. | আগুনটি সম্ভবত বজ্রপাতে লেগেছিল।
ability | enable | able | ably | সামর্থ্য | Smartphones [enable] people to work anywhere. | স্মার্টফোন মানুষকে যেকোনো জায়গায় কাজ করতে সক্ষম করে।
complexity/complication | complicate | complex/complicated | - | জটিলতা | The causes of poverty are [complex]. | দারিদ্র্যের কারণগুলো জটিল।
simplicity | simplify | simple | simply | সরলতা | The new form [simplifies] the application process. | নতুন ফরমটি আবেদন প্রক্রিয়া সহজ করে।
urgency | urge | urgent | urgently | জরুরি অবস্থা | New hospitals are [urgently] needed. | নতুন হাসপাতাল জরুরি ভিত্তিতে দরকার।
limitation/limit | limit | limited | - | সীমা | The number of places is [limited]. | জায়গার সংখ্যা সীমিত।
change | change | changeable | - | পরিবর্তন | The weather here is very [changeable]. | এখানকার আবহাওয়া খুব পরিবর্তনশীল।
consequence | - | consequent | consequently | পরিণতি | The road was flooded; [consequently], the school closed. | রাস্তা ডুবে গিয়েছিল; ফলে স্কুল বন্ধ হয়েছিল।
## শহর, পরিবহন ও ভ্রমণ
transport/transportation | transport | transportable | - | পরিবহন | The goods are [transported] by ship. | পণ্যগুলো জাহাজে পরিবহন করা হয়।
construction | construct | constructive | constructively | নির্মাণ | The tutor gave me some [constructive] advice. | শিক্ষক আমাকে কিছু গঠনমূলক পরামর্শ দিয়েছিলেন।
building/builder | build | built | - | নির্মাণ | The oldest [building] on campus is the library. | ক্যাম্পাসের সবচেয়ে পুরোনো ভবন হলো গ্রন্থাগার।
residence/resident | reside | residential | - | বাসস্থান | The map shows a new [residential] area in the north. | মানচিত্রে উত্তরে একটি নতুন আবাসিক এলাকা দেখা যায়।
location | locate | located/local | locally | অবস্থান | The hotel is [located] near the beach. | হোটেলটি সৈকতের কাছে অবস্থিত।
convenience | - | convenient | conveniently | সুবিধা | The flat is [conveniently] close to the station. | ফ্ল্যাটটি সুবিধাজনকভাবে স্টেশনের কাছে।
tourism/tourist | tour | touristic | - | পর্যটন | [Tourism] is the main industry on the island. | দ্বীপটির প্রধান শিল্প পর্যটন।
attraction | attract | attractive | attractively | আকর্ষণ | The castle [attracts] thousands of visitors. | দুর্গটি হাজার হাজার দর্শনার্থী আকর্ষণ করে।
arrival | arrive | - | - | আগমন | Please check in on [arrival] at the hotel. | হোটেলে পৌঁছে চেক ইন করুন।
departure | depart | departed | - | প্রস্থান | The [departure] time has changed to 9.15. | ছাড়ার সময় বদলে ৯টা ১৫ হয়েছে।
accommodation | accommodate | accommodating | - | থাকার জায়গা | The hall can [accommodate] 200 people. | হলটিতে ২০০ জনের জায়গা হয়।
reservation | reserve | reserved | - | সংরক্ষণ, বুকিং | I would like to make a [reservation] for two nights. | আমি দুই রাতের বুকিং দিতে চাই।
crowd | crowd | crowded | - | ভিড় | The beaches are very [crowded] in summer. | গ্রীষ্মে সৈকতে খুব ভিড় থাকে।
modernisation/modernity | modernise | modern | - | আধুনিকতা | The council plans to [modernise] the old station. | পরিষদ পুরোনো স্টেশনটি আধুনিক করার পরিকল্পনা করছে।
access/accessibility | access | accessible | accessibly | প্রবেশের সুযোগ | The museum is [accessible] by wheelchair. | জাদুঘরটিতে হুইলচেয়ারে যাওয়া যায়।
## Listening এ বারবার আসা
information/informant | inform | informative | informatively | তথ্য | The talk was short but [informative]. | বক্তৃতাটি ছোট কিন্তু তথ্যপূর্ণ ছিল।
application/applicant | apply | applicable | - | আবেদন | All [applicants] must send a photograph. | সব আবেদনকারীকে ছবি পাঠাতে হবে।
registration | register | registered | - | নিবন্ধন | You must [register] before the first class. | প্রথম ক্লাসের আগে নিবন্ধন করতে হবে।
strictness | - | strict | strictly | কঠোরতা | Food is [strictly] forbidden in the library. | গ্রন্থাগারে খাবার কঠোরভাবে নিষিদ্ধ।
availability | - | available | - | পাওয়া যাওয়া | Tickets are [available] at the front desk. | সামনের ডেস্কে টিকিট পাওয়া যায়।
confirmation | confirm | confirmed | - | নিশ্চিতকরণ | We will send a [confirmation] by email. | আমরা ইমেইলে নিশ্চিতকরণ পাঠাব।
cancellation | cancel | cancelled | - | বাতিল | The trip was [cancelled] because of the storm. | ঝড়ের কারণে ভ্রমণ বাতিল হয়েছিল।
insurance/insurer | insure | insured | - | বীমা | The price does not include travel [insurance]. | দামে ভ্রমণ বীমা নেই।
delivery | deliver | delivered | - | পৌঁছে দেওয়া | There is no charge for home [delivery]. | বাসায় পৌঁছে দিতে কোনো খরচ নেই।
equipment | equip | equipped | - | সরঞ্জাম | All safety [equipment] is provided. | সব নিরাপত্তা সরঞ্জাম দেওয়া হয়।
performance/performer | perform | performing | - | পরিবেশনা | The evening [performance] starts at eight. | সন্ধ্যার পরিবেশনা আটটায় শুরু।
exhibition/exhibit | exhibit | exhibited | - | প্রদর্শনী | The [exhibition] is on the first floor. | প্রদর্শনীটি দোতলায়।
volunteer | volunteer | voluntary | voluntarily | স্বেচ্ছাসেবা | She does [voluntary] work at a hospital. | সে হাসপাতালে স্বেচ্ছাসেবার কাজ করে।
photograph/photographer/photography | photograph | photographic | photographically | ছবি তোলা | She studied [photography] at college. | সে কলেজে ফটোগ্রাফি পড়েছিল।
signature/sign | sign | signed | - | স্বাক্ষর | We need your [signature] at the bottom of the form. | ফরমের নিচে আপনার স্বাক্ষর লাগবে।
## Speaking এর শব্দ
enjoyment | enjoy | enjoyable | enjoyably | আনন্দ | It was the most [enjoyable] holiday of my life. | এটি ছিল আমার জীবনের সবচেয়ে আনন্দের ছুটি।
interest | interest | interesting/interested | interestingly | আগ্রহ | I am [interested] in modern history. | আমি আধুনিক ইতিহাসে আগ্রহী।
excitement | excite | exciting/excited | excitedly | উত্তেজনা | The final match was really [exciting]. | শেষ খেলাটি সত্যিই রোমাঞ্চকর ছিল।
happiness | - | happy | happily | সুখ | Money does not always bring [happiness]. | টাকা সবসময় সুখ আনে না।
friend/friendship/friendliness | befriend | friendly | - | বন্ধুত্ব | People in my town are very [friendly]. | আমার শহরের মানুষ খুব বন্ধুসুলভ।
confidence | - | confident | confidently | আত্মবিশ্বাস | She speaks English [confidently] in class. | সে ক্লাসে আত্মবিশ্বাসের সাথে English বলে।
preference | prefer | preferable | preferably | পছন্দ | I [prefer] small towns to big cities. | আমি বড় শহরের চেয়ে ছোট শহর পছন্দ করি।
choice | choose | chosen/choosy | - | বাছাই | It was a difficult [choice] between two jobs. | দুটি চাকরির মধ্যে বেছে নেওয়া কঠিন ছিল।
surprise | surprise | surprising/surprised | surprisingly | বিস্ময় | [Surprisingly], the exam was quite easy. | অবাক করার মতো, পরীক্ষাটি বেশ সহজ ছিল।
inspiration | inspire | inspiring/inspirational | - | অনুপ্রেরণা | My science teacher [inspired] me to study medicine. | বিজ্ঞানের শিক্ষক আমাকে ডাক্তারি পড়তে অনুপ্রাণিত করেছিলেন।
patience/patient | - | patient | patiently | ধৈর্য | My grandmother is a very [patient] listener. | আমার দাদি খুব ধৈর্যশীল শ্রোতা।
comfort | comfort | comfortable | comfortably | আরাম | The seats on the train were [comfortable]. | ট্রেনের আসনগুলো আরামদায়ক ছিল।
beauty | beautify | beautiful | beautifully | সৌন্দর্য | The old town is famous for its [beauty]. | পুরোনো শহরটি তার সৌন্দর্যের জন্য বিখ্যাত।
quiet/quietness | quieten | quiet | quietly | নীরবতা | I like to study in a [quiet] place. | আমি শান্ত জায়গায় পড়তে পছন্দ করি।
noise | - | noisy | noisily | শব্দ | My street is [noisy] because of the traffic. | গাড়ির কারণে আমার রাস্তা কোলাহলপূর্ণ।
## Reading এ রূপ বদলে আসে ১
development/developer | develop | developing/developed | - | উন্নয়ন | [Developing] countries need better hospitals. | উন্নয়নশীল দেশের আরও ভালো হাসপাতাল দরকার।
establishment | establish | established | - | প্রতিষ্ঠা | The college was [established] in 1905. | কলেজটি ১৯০৫ সালে প্রতিষ্ঠিত হয়েছিল।
origin | originate | original | originally | উৎস | The building was [originally] a school. | ভবনটি প্রথমে একটি স্কুল ছিল।
existence | exist | existing/existent | - | অস্তিত্ব | Many languages no longer [exist]. | অনেক ভাষা আর নেই।
appearance | appear | apparent | apparently | দেখা দেওয়া, চেহারা | Whales first [appeared] about fifty million years ago. | তিমি প্রথম দেখা দিয়েছিল প্রায় পাঁচ কোটি বছর আগে।
disappearance | disappear | disappearing | - | হারিয়ে যাওয়া | The sudden [disappearance] of bees worried farmers. | মৌমাছির হঠাৎ হারিয়ে যাওয়া কৃষকদের চিন্তায় ফেলেছিল।
evolution | evolve | evolutionary | - | বিবর্তন | Birds [evolved] from small dinosaurs. | পাখি ছোট ডাইনোসর থেকে বিবর্তিত হয়েছে।
evidence | - | evident | evidently | প্রমাণ | There is [evidence] that early humans used fire. | আদি মানুষ আগুন ব্যবহার করত তার প্রমাণ আছে।
history/historian | - | historical/historic | historically | ইতিহাস | The town has several [historic] buildings. | শহরটিতে কয়েকটি ঐতিহাসিক ভবন আছে।
investigation/investigator | investigate | investigative | - | তদন্ত | The police are [investigating] the accident. | পুলিশ দুর্ঘটনাটির তদন্ত করছে।
interpretation/interpreter | interpret | interpretive | - | ব্যাখ্যা | Experts [interpret] the painting in different ways. | বিশেষজ্ঞরা ছবিটি নানাভাবে ব্যাখ্যা করেন।
assumption | assume | assumed | - | অনুমান | The study was based on a false [assumption]. | গবেষণাটি ভুল অনুমানের ওপর দাঁড়িয়ে ছিল।
reaction | react | reactive | reactively | প্রতিক্রিয়া | Plants [react] to light and heat. | গাছ আলো ও তাপে সাড়া দেয়।
transformation | transform | transformed | - | রূপান্তর | The railway [transformed] the region. | রেলপথ অঞ্চলটিকে বদলে দিয়েছিল।
extent/extension | extend | extensive/extended | extensively | বিস্তার | The author travelled [extensively] in Africa. | লেখক আফ্রিকায় ব্যাপকভাবে ভ্রমণ করেছিলেন।
## Reading এ রূপ বদলে আসে ২
depth | deepen | deep | deeply | গভীরতা | Some fish live at a [depth] of 4,000 metres. | কিছু মাছ ৪,০০০ মিটার গভীরে থাকে।
length | lengthen | long | - | দৈর্ঘ্য | The bridge is two kilometres in [length]. | সেতুটির দৈর্ঘ্য দুই কিলোমিটার।
width | widen | wide | widely | প্রস্থ | This method is [widely] used in schools. | এই পদ্ধতি স্কুলে ব্যাপকভাবে ব্যবহৃত হয়।
height | heighten | high | highly | উচ্চতা | The plant grows to a [height] of two metres. | গাছটি দুই মিটার উচ্চতা পর্যন্ত বাড়ে।
breadth | broaden | broad | broadly | বিস্তৃতি | Travel can [broaden] the mind. | ভ্রমণ মনকে প্রসারিত করতে পারে।
shortage | shorten | short | shortly | স্বল্পতা | There is a [shortage] of nurses in rural areas. | গ্রামীণ এলাকায় নার্সের স্বল্পতা আছে।
loss/loser | lose | lost | - | ক্ষতি, হারানো | The [loss] of forests affects the climate. | বন হারানো জলবায়ুতে প্রভাব ফেলে।
death | die | dead/deadly | - | মৃত্যু | Thousands of trees [die] every dry season. | প্রতি শুকনো মৌসুমে হাজার হাজার গাছ মরে।
life | live | alive/living | - | জীবন | The scientist spent her whole [life] studying apes. | বিজ্ঞানী সারা জীবন বানর নিয়ে গবেষণা করেছেন।
birth | - | born | - | জন্ম | The [birth] rate has fallen in most of Europe. | ইউরোপের অধিকাংশ জায়গায় জন্মহার কমেছে।
flight | fly | flying | - | ওড়া | The [flight] from Dhaka takes six hours. | ঢাকা থেকে বিমানে ছয় ঘণ্টা লাগে।
speech/speaker | speak | spoken | - | কথা, বক্তৃতা | The [speaker] explained how bees communicate. | বক্তা মৌমাছির যোগাযোগ ব্যাখ্যা করেছিলেন।
thought | think | thoughtful | thoughtfully | চিন্তা | He gave a [thoughtful] answer to the question. | সে প্রশ্নটির চিন্তাশীল উত্তর দিয়েছিল।
sight/view | see | visible | visibly | দৃষ্টি | The stars are more [visible] outside the city. | শহরের বাইরে তারা বেশি দেখা যায়।
sale/seller | sell | saleable | - | বিক্রি | [Sales] of electric cars doubled in 2020. | ২০২০ সালে বিদ্যুৎচালিত গাড়ির বিক্রি দ্বিগুণ হয়েছিল।
## Academic শব্দ (Band 7+)
identification/identity | identify | identifiable/identical | identically | চিহ্নিত করা | Scientists have [identified] the cause of the disease. | বিজ্ঞানীরা রোগটির কারণ চিহ্নিত করেছেন।
definition | define | definite | definitely | সংজ্ঞা | There is no simple [definition] of happiness. | সুখের কোনো সহজ সংজ্ঞা নেই।
specification/specificity | specify | specific | specifically | নির্দিষ্টতা | The course is [specifically] designed for nurses. | কোর্সটি বিশেষভাবে নার্সদের জন্য তৈরি।
diversity | diversify | diverse | diversely | বৈচিত্র্য | Cities have a more [diverse] population. | শহরের জনসংখ্যা বেশি বৈচিত্র্যময়।
alternative | alternate | alternative | alternatively | বিকল্প | Wind power is an [alternative] source of energy. | বায়ুশক্তি একটি বিকল্প শক্তির উৎস।
flexibility | - | flexible | flexibly | নমনীয়তা | Many workers want more [flexible] hours. | অনেক কর্মী আরও নমনীয় সময় চায়।
priority | prioritise | prior | - | অগ্রাধিকার | Governments should [prioritise] health and education. | সরকারের স্বাস্থ্য ও শিক্ষাকে অগ্রাধিকার দেওয়া উচিত।
emphasis | emphasise | emphatic | emphatically | জোর | The writer [emphasises] the need for change. | লেখক পরিবর্তনের প্রয়োজনে জোর দেন।
implication | imply | implicit | implicitly | ইঙ্গিত, পরিণতি | The results have serious [implications] for farmers. | ফলাফলের কৃষকদের জন্য গুরুতর তাৎপর্য আছে।
motivation/motive | motivate | motivated | - | প্রেরণা | Rewards can [motivate] students to work harder. | পুরস্কার ছাত্রদের বেশি পরিশ্রমে উৎসাহ দিতে পারে।
participation/participant | participate | participatory | - | অংশগ্রহণ | Over 500 people [participated] in the survey. | জরিপে ৫০০ এর বেশি মানুষ অংশ নিয়েছিল।
perception | perceive | perceptive/perceptible | perceptively/perceptibly | উপলব্ধি | Public [perception] of nuclear power has changed. | পারমাণবিক শক্তি নিয়ে মানুষের ধারণা বদলেছে।
dependence | depend | dependent/dependable | dependably | নির্ভরতা | The island is [dependent] on tourism. | দ্বীপটি পর্যটনের ওপর নির্ভরশীল।
consistency | - | consistent | consistently | ধারাবাহিকতা | The figure was [consistently] higher for women. | সংখ্যাটি নারীদের ক্ষেত্রে ধারাবাহিকভাবে বেশি ছিল।
substance | substantiate | substantial | substantially | পরিমাণ, উপাদান | The new law [substantially] reduced waste. | নতুন আইনটি বর্জ্য যথেষ্ট পরিমাণে কমিয়েছিল।
## আরও দরকারি শব্দ ১
awareness | - | aware | - | সচেতনতা | Schools should raise [awareness] of healthy eating. | স্কুলের স্বাস্থ্যকর খাবার নিয়ে সচেতনতা বাড়ানো উচিত।
care/carer | care | careful/careless | carefully/carelessly | যত্ন | Read each question [carefully] before you answer. | উত্তরের আগে প্রতিটি প্রশ্ন মনোযোগ দিয়ে পড়ো।
certainty | ascertain | certain | certainly | নিশ্চয়তা | The future of the project is not [certain]. | প্রকল্পটির ভবিষ্যৎ নিশ্চিত নয়।
clarity/clarification | clarify | clear | clearly | স্পষ্টতা | Please speak [clearly] into the microphone. | মাইক্রোফোনে স্পষ্ট করে কথা বলুন।
combination | combine | combined | - | সমন্বয় | A [combination] of diet and exercise works best. | খাবার ও ব্যায়ামের সমন্বয় সবচেয়ে ভালো কাজ করে।
continuity/continuation | continue | continuous/continual | continuously/continually | চলমানতা | The machine runs [continuously] for ten hours. | যন্ত্রটি টানা দশ ঘণ্টা চলে।
description | describe | descriptive | descriptively | বর্ণনা | [Describe] a place you have visited recently. | সম্প্রতি দেখা একটি জায়গার বর্ণনা দাও।
ease | ease | easy | easily | সহজতা | The village can be reached [easily] by bus. | বাসে গ্রামটিতে সহজে যাওয়া যায়।
energy | energise | energetic | energetically | শক্তি | Solar [energy] is becoming cheaper. | সৌরশক্তি সস্তা হচ্ছে।
entertainment/entertainer | entertain | entertaining | entertainingly | বিনোদন | Television is a cheap form of [entertainment]. | টেলিভিশন বিনোদনের একটি সস্তা মাধ্যম।
fame | - | famous | famously | খ্যাতি | The region is [famous] for its cheese. | অঞ্চলটি পনিরের জন্য বিখ্যাত।
frequency | - | frequent | frequently | ঘনত্ব, বারবার হওয়া | Buses run more [frequently] at weekends. | সপ্তাহান্তে বাস বেশি ঘন ঘন চলে।
imagination | imagine | imaginative/imaginary | imaginatively | কল্পনা | Reading develops a child's [imagination]. | পড়া শিশুর কল্পনাশক্তি বাড়ায়।
intelligence | - | intelligent | intelligently | বুদ্ধি | Dolphins are highly [intelligent] animals. | ডলফিন খুব বুদ্ধিমান প্রাণী।
intention | intend | intentional/intended | intentionally | উদ্দেশ্য | The council [intends] to plant 1,000 trees. | পরিষদ ১,০০০ গাছ লাগাতে চায়।
## আরও দরকারি শব্দ ২
loneliness | - | lonely | - | একাকিত্ব | Many old people feel [lonely] in big cities. | বড় শহরে অনেক বয়স্ক মানুষ একা বোধ করে।
maintenance | maintain | maintained | - | রক্ষণাবেক্ষণ | It is expensive to [maintain] old buildings. | পুরোনো ভবন রক্ষণাবেক্ষণ ব্যয়বহুল।
movement/move | move | movable | - | চলাচল | The [movement] of people to cities has slowed. | শহরে মানুষের আসা কমেছে।
obesity | - | obese | - | স্থূলতা | Childhood [obesity] is a growing problem. | শিশুদের স্থূলতা একটি বাড়তে থাকা সমস্যা।
occupation/occupant | occupy | occupational/occupied | - | পেশা, দখল | Please write your [occupation] on the form. | ফরমে আপনার পেশা লিখুন।
popularity | popularise | popular | popularly | জনপ্রিয়তা | The [popularity] of cycling has grown. | সাইকেল চালানোর জনপ্রিয়তা বেড়েছে।
practice | practise | practical | practically | অনুশীলন, বাস্তব | The course gives students [practical] experience. | কোর্সটি ছাত্রদের বাস্তব অভিজ্ঞতা দেয়।
privacy | privatise | private | privately | গোপনীয়তা | Social media can threaten our [privacy]. | সামাজিক মাধ্যম আমাদের গোপনীয়তা হুমকিতে ফেলতে পারে।
profession/professional | - | professional | professionally | পেশা | You should seek [professional] advice. | তোমার পেশাদার পরামর্শ নেওয়া উচিত।
reality | realise | real/realistic | really/realistically | বাস্তবতা | Many people do not [realise] how much sugar they eat. | অনেকে বোঝে না তারা কতটা চিনি খায়।
regularity | - | regular | regularly | নিয়মিততা | Teachers should give feedback [regularly]. | শিক্ষকদের নিয়মিত মতামত দেওয়া উচিত।
replacement | replace | replaceable | - | প্রতিস্থাপন | Robots will [replace] some factory workers. | রোবট কিছু কারখানা শ্রমিকের জায়গা নেবে।
stress | stress | stressful/stressed | stressfully | চাপ | Moving to a new country can be [stressful]. | নতুন দেশে যাওয়া চাপের হতে পারে।
suitability | suit | suitable | suitably | উপযুক্ততা | This film is not [suitable] for young children. | ছবিটি ছোট শিশুদের উপযুক্ত নয়।
use/user/usefulness | use | useful/useless | usefully | ব্যবহার | The library has a [useful] website. | গ্রন্থাগারটির একটি কাজের ওয়েবসাইট আছে।
`;

// ---------- the forms ----------
const DOUBLE_ING = /^(cut|hit|let|put|set|shut|quit|split|bet|run|swim|win|dig|sit|get|begin|forget|spin|upset|offset|undercut|overrun)$/;
const ES = v => /(s|sh|ch|x|z|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's';
const ED = (v, dbl) => dbl ? v + v.slice(-1) + 'ed' : /e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed';
const ING = (v, dbl) => dbl || DOUBLE_ING.test(v) ? v + v.slice(-1) + 'ing' : /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^eoy]e$/.test(v) && v !== 'be' ? v.slice(0, -1) + 'ing' : v + 'ing';
const readList = (id, raw, line) => { const units = []; let u; for (const l of raw.split('\n')) { if (!l.trim()) continue;
  if (l.startsWith('## ')) { const [name, sub] = l.slice(3).split(' | '); units.push(u = { name, sub: sub || '', items: [], qs: [], n: SAY_N }); } else line(l).forEach(x => u.items.push(x)); } return units; };
const gapOf = en => ({ form: en.match(/\[(.*?)\]/)[1], full: en.replace(/\[(.*?)\]/, (_, x) => x.split('/')[0]), gap: en.replace(/\[.*?\]/, '___') });
const VERB_UNITS = [...readList('vforms', IRR_RAW, l => { const [f, bn, en] = l.split(' | '), [v1, v2, v3] = f.split(' '); return [{ v: [v1, v2, v3], s: { be: 'is', have: 'has' }[v1] || ES(v1), ing: ING(v1), bn, irr: 1, ...gapOf(en) }]; }),
  ...readList('vforms', REG_RAW, l => l.split(';').map(x => { const [, w, d, bn] = x.match(/^([a-z]+)(!?) (.*)$/), e = ED(w, d); return { v: [w, e, e], s: ES(w), ing: ING(w, d), bn }; }))];
VERB_UNITS.forEach(u => u.sub = u.sub || (u.items[0].irr ? 'অনিয়মিত verb' : 'নিয়মিত verb'));
const FAM_UNITS = readList('family', FAM_RAW, l => { const f = l.split(' | '); return [{ f: f.slice(0, 4).map(x => x === '-' ? [] : x.split('/')), bn: f[4], ebn: f[6], ...gapOf(f[5]) }]; });
FAM_UNITS.forEach(u => u.sub = 'noun, verb, adjective, adverb');
const alts = s => s.split('/'), both = s => s.replace('/', ' / ');
const VTESTS = ['Test ১: চেনা', 'Test ২: লেখা ও শোনা'], KIND4 = ['Noun', 'Verb', 'Adjective', 'Adverb'], KIND_BN = ['নাম', 'কাজ', 'কেমন', 'কীভাবে'];

// ---------- questions: verbs ----------
const LOOSE = /^(speed|light|shine|strive|quit|bet|broadcast|wake|awake|hang|cost|travel|cancel|level|shrink|spring|sink|stink|cling|leap)$/;   // a "wrong" form that some people do use is never shown as wrong
function verbQ(u, x, form) {
  const [v1, v2, v3] = x.v, why = `${v1} → ${both(v2)} → ${both(v3)} = ${x.bn}`, base = { id: x.id, why }, near = y => y.bn.slice(0, 2) === x.bn.slice(0, 2), others = f => shuffle(u.items.filter(y => y !== x && !near(y))).slice(0, 3).map(f);   // no two answers that mean nearly the same
  if (form === 'mean') return { ...base, k: 'm', q: `“${v1}” (${both(v2)}, ${both(v3)}) মানে কী?`, a: [x.bn], opts: [x.bn, ...others(y => y.bn)] };
  if (form === 'v2' || form === 'v3') {
    const n = form === 'v2' ? 1 : 2, ok = alts(x.v[n]), loose = LOOSE.test(v1), last = v1.slice(-1), stem = v1.replace(/[ey]$/, '');
    const bad = [...new Set([...(loose ? [] : alts(x.v[3 - n])), ...(x.irr && !loose ? [ED(v1)] : []), ...shuffle(x.irr ? [ES(v1), x.ing, stem + 'en', v1 + 't'] : [stem + last + 'ed', v1 + (last === 'e' ? 'ed' : 'd'), stem + 'ied', x.ing]), v1, ES(v1), x.ing, v1 + 'en'])].filter(w => !alts(v2 + '/' + v3).some(o => o === w && (ok.includes(o) || alts(x.v[3 - n]).includes(o) && alts(v2).some(z => alts(v3).includes(z)))) && !ok.includes(w) && !(loose && /ed$/.test(w))).slice(0, 3);
    return { ...base, k: 'm', q: `“${v1}” (${x.bn}) এর ${n === 1 ? 'past (V2)' : 'past participle (V3)'} কোনটি?`, a: [both(x.v[n])], opts: [both(x.v[n]), ...bad] }; }
  if (form === 'name') return { ...base, k: 'm', q: `“${x.bn}” এর verb কোনটি?`, a: [x.v.map(both).join(', ')], opts: [x.v.map(both).join(', '), ...others(y => y.v.map(both).join(', '))] };
  if (form === 't2' || form === 't3') { const n = form === 't2' ? 1 : 2, a = alts(x.v[n]); return { ...base, k: 'g', q: `${v1} (${x.bn}) এর ${n === 1 ? 'past (V2)' : 'past participle (V3)'}: ___`, a: [...a, ...(a[1] ? [x.v[n], a[1] + ' ' + a[0]] : []), ...(/^(travel|cancel|level)$/.test(v1) ? [v1 + 'ed'] : [])] }; }
  if (form === 'gap' && x.gap) return { ...base, k: 'g', q: `${x.gap} (${v1}: ${x.bn})`, a: alts(x.form), why: `${why}। ${x.full}` };
  if (form === 'gap') return { ...base, k: 'g', q: `${v1} (${x.bn}) এর -ing রূপ: ___`, a: [x.ing], why: `${v1} → ${x.ing}` };
  if (x.gap) return { ...base, k: 'a', q: `Listening: ${x.gap}`, a: alts(x.form), full: x.full, bn: `${v1} = ${x.bn}` };
  return { ...base, k: 'a', q: `Listening: ${v1}, ___, ${v3 === v2 ? 'V3 একই' : v3}`, a: [v2], full: `${v1}, ${v2}.`, bn: x.bn };
}
// ---------- questions: word families ----------
// which kinds a form can be; the forms in the sentences may carry s, ed or ing
const kindsOf = (x, w) => { w = w.toLowerCase(); const a = [0, 1, 2, 3].filter(i => x.f[i].includes(w)); return a.length ? a : [0, 1].filter(i => x.f[i].some(o => ES(o) === w || i && (ED(o) === w || ING(o) === w || o + 'ed' === w))); };
const famWhy = x => `${x.f.map((a, i) => a.length ? `${KIND4[i].toLowerCase()}: ${a.join(' / ')}` : '').filter(Boolean).join(' · ')} (${x.bn})`;
function famQ(u, x, form) {
  const base = { id: x.id, why: famWhy(x) }, have = [0, 1, 2, 3].filter(i => x.f[i].length), low = x.form.toLowerCase(), kinds = kindsOf(x, x.form), others = i => shuffle(u.items.filter(y => y !== x && y.f[i].length)).map(y => y.f[i][0]);
  const pairs = have.flatMap(a => have.filter(b => b !== a && !x.f[b].includes(x.f[a][0]) && !x.f[a].includes(x.f[b][0])).map(b => [a, b])), [from, to] = pairs.length ? pickOne(pairs) : [0, 0];
  if (form === 'form' && pairs.length) { const right = x.f[to][0], mine = have.filter(i => i !== to).flatMap(i => x.f[i].slice(0, 1)).filter(w => !x.f[to].includes(w)), opts = [...new Set([right, ...shuffle(mine), ...others(to)])].slice(0, 4);
    return { ...base, k: 'm', q: `“${x.f[from][0]}” (${x.bn}) এর ${KIND4[to].toLowerCase()} কোনটি?`, a: [right], opts }; }
  if (form === 'kind') { const one = have.flatMap(i => x.f[i].map(w => [w, i])).filter(([w]) => kindsOf(x, w).length === 1); if (one.length) { const [w, i] = pickOne(one); return { ...base, k: 'm', q: `“${w}” কোন ধরনের শব্দ?`, a: [KIND4[i]], opts: KIND4 }; } }
  if (form === 'change' && pairs.length) return { ...base, k: 'g', q: `${x.f[from][0]} (${KIND4[from].toLowerCase()}) → ${KIND4[to].toLowerCase()} (${x.bn}): ___`, a: x.f[to] };
  if (form === 'type' || form === 'change') { const hint = (kinds[0] ? [0, 1, 2, 3] : [1, 2, 0, 3]).flatMap(i => x.f[i].slice(0, 1)).find(w => w !== low) || low; return { ...base, k: 'g', q: `${x.gap} (${x.ebn} শব্দ: ${hint})`, a: [x.form] }; }
  if (form === 'listen') return { ...base, k: 'a', q: `Listening: ${x.gap}`, a: [x.form], full: x.full, bn: x.ebn };
  const cap = w => x.gap.startsWith('___') ? cap1(w) : w, no = kinds.flatMap(i => x.f[i]), rest = have.filter(i => !kinds.includes(i)).flatMap(i => x.f[i]).filter(w => !no.includes(w) && w !== low);
  const first = have.filter(i => !kinds.includes(i)).map(i => x.f[i][0]).filter(w => rest.includes(w)), opts = [...new Set([x.form, ...first.map(cap), ...rest.map(cap), ...others(kinds[0] === undefined ? 0 : (kinds[0] + 1) % 4).map(cap), ...others(0).map(cap)])].slice(0, 4);
  return { ...base, k: 'm', q: `${x.gap} (${x.ebn})`, a: [x.form], opts };
}
// ---------- pages ----------
const formSay = x => x.v ? `${x.v.map(v => alts(v)[0]).join(', ')}. ${x.full || ''}` : `${x.f.flat().join(', ')}. ${x.full}`;
const verbRow = (x, n) => `<div class="row"><span class="sl">${n}.</span><div><div class="v3s">${x.v.map((v, i) => `<div><small>V${i + 1}</small><b>${esc(both(v))}</b></div>`).join('')}</div><div class="bn"><b>${esc(x.bn)}</b> <span class="mut">· ${esc(x.s)} · ${esc(x.ing)}</span></div>${x.gap ? `<div>${esc(x.gap).replace('___', `<mark>${esc(both(x.form))}</mark>`)}</div>` : ''}</div><button class="spk" data-say="${esc(formSay(x))}" aria-label="শোনো">🔊</button></div>`;
const famRow = (x, n) => `<div class="row"><span class="sl">${n}.</span><div><div class="bn"><b>${esc(x.bn)}</b></div><div class="v3s f4">${x.f.map((a, i) => `<div class="k${i}"><small>${KIND4[i]}</small><b>${a.length ? esc(a.join(' / ')) : '–'}</b></div>`).join('')}</div><div>${esc(x.gap).replace('___', `<mark>${esc(x.form)}</mark>`)}</div><div class="mut bn">${esc(x.ebn)}</div></div><button class="spk" data-say="${esc(formSay(x))}" aria-label="শোনো">🔊</button></div>`;
const VERB_TIP = '<div class="card bn endcard"><b>কোনটা কোথায় বসে</b><br><b>V1</b> present: They build. (he/she/it হলে builds)<br><b>V2</b> past: They built it in 2010.<br><b>V3</b> have/has/had এর পরে, আর passive এ: It has been built.</div>';
const FAM_TIP = '<div class="card bn endcard"><b>কোথায় কোনটা বসে</b><br><b>Noun</b>: a/the এর পরে, of এর আগে-পরে। the <u>development</u> of<br><b>Verb</b>: subject এর পরে, to এর পরে। to <u>develop</u><br><b>Adjective</b>: noun এর আগে, is/seem এর পরে। a <u>developing</u> country<br><b>Adverb</b>: verb বা adjective কে বোঝায়, বেশিরভাগ -ly। rose <u>rapidly</u><br>Reading ও Listening এ প্রশ্নে এক রূপ, passage এ আরেক রূপ থাকে।</div>';
const REG_TIP = '<div class="card bn" style="margin-top:12px"><b>নিয়মিত verb এর বানান</b><br>বেশিরভাগ: + ed (reach → reached)<br>শেষে e: + d (create → created)<br>শেষে ব্যঞ্জন + y: y উঠে ied (study → studied)<br>ছোট স্বর + একটা ব্যঞ্জন, জোর শেষে: অক্ষর দুইবার (stop → stopped)</div>';
function listTopic(id, icon, name, one, units, ask, row, tip, forms) {
  const t = { id, icon, name, one, say: true, allSub: id === 'vforms' ? 'V1, V2, V3, বাংলা, উদাহরণ, খোঁজার ঘর' : 'চার রূপ, বাংলা, IELTS উদাহরণ, খোঁজার ঘর', rules: [], parts: [], units };
  units.forEach((u, k) => { u.level = ''; u.tests = VTESTS; u.items.forEach((x, i) => { x.id = `${id}.${k + 1}.${i}`; Object.defineProperty(BY_ID, x.id, { get: () => ask(u, x, forms[0][0]), enumerable: true }); }); });
  t.own = {
    test(t, k, part, n) { const u = units[k], a = shuffle(u.items), f = forms[part - 1], out = []; for (let r = 0; r < 2; r++) out.push(...shuffle(a.map((x, i) => ask(u, x, f[(i + r * (f.length > 3 ? 2 : 1)) % f.length])))); return out.slice(0, n); },
    mix: (t, n) => shuffle(units.flatMap(u => shuffle(u.items).slice(0, Math.ceil(n / units.length)).map(x => ask(u, x, pickOne(forms.flat()))))).slice(0, n),
    lesson: (t, k) => `${tip}${id === 'vforms' && !units[k].items[0].irr ? REG_TIP : ''}<h2 class="bn">এই lesson এর ১৫টা</h2><div class="list">${units[k].items.map((x, i) => row(x, i + 1)).join('')}</div>`,
    all(t) {
      const total = units.reduce((n, u) => n + u.items.length, 0), back = `#/r/${id}`, el = x => document.getElementById(x), v = id === 'vforms'; let use = '';
      $app.innerHTML = `<a href="${back}" class="bn">← ${name}</a><h1 class="bn">📖 সব ${bnNum(total)}টা ${one}</h1>${tip}${v ? REG_TIP : ''}
        <input type="search" id="sq" placeholder="English বা বাংলা দিয়ে খোঁজো" aria-label="খোঁজো" style="margin-top:12px">${v ? `<div class="btns bn" id="su">${[['', 'সব'], ['i', 'অনিয়মিত'], ['r', 'নিয়মিত']].map(([c, s]) => `<button data-u="${c}" aria-pressed="${!c}">${s}</button>`).join('')}</div>` : ''}<div id="sl"></div>`;
      const show = () => { const w = el('sq').value.trim().toLowerCase(); let n = 0;
        el('sl').innerHTML = units.map((u, k) => { const a = u.items.filter(x => (!use || !!x.irr === (use === 'i')) && (!w || (x.v ? [...x.v, x.s, x.ing, x.bn] : [...x.f.flat(), x.bn]).join(' ').toLowerCase().includes(w))); return a.length ? `<h2 class="bn">${bnNum(k + 1)}. ${esc(u.name)}</h2><div class="list">${a.map(x => row(x, ++n)).join('')}</div><div class="btns"><a class="btn bn" href="${back}/u${k + 1}/t">✏️ এই lesson এর quiz →</a></div>` : ''; }).join('') || '<p class="bn mut">কিছু পাওয়া যায়নি।</p>'; };
      el('sl').onclick = e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); };
      el('sq').oninput = show; if (v) el('su').querySelectorAll('button').forEach(b => b.onclick = () => { use = b.dataset.u; el('su').querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); show(); }); show();
    } };
  return t;
}
GRAMMAR.push(listTopic('vforms', '🔤', 'Verb এর তিন রূপ (V1 V2 V3)', 'verb', VERB_UNITS, verbQ, verbRow, VERB_TIP, [['v2', 'mean', 'v3', 'name'], ['t2', 'gap', 't3', 'listen']]),
  listTopic('family', '🧬', 'Word family: noun, verb, adjective, adverb', 'word family', FAM_UNITS, famQ, famRow, FAM_TIP, [['form', 'fit', 'kind'], ['change', 'type', 'listen']]));
