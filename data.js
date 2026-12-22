// Format: word = synonym = synonym | বাংলা অর্থ
// "## X" starts a new letter group.
const RAW = `
## A
annual = yearly = per year | বার্ষিক, প্রতি বছর
a rise = an increase = a growth | বৃদ্ধি
a decrease = a fall = a drop = a decline = a reduction | হ্রাস, কমে যাওয়া
already = not new | ইতিমধ্যে, নতুন নয়
a pair of = two | এক জোড়া, দুইটি
allow = enable | অনুমতি দেওয়া, সক্ষম করা
avoid = keep safe from | এড়িয়ে চলা
all = every | সব, প্রত্যেক
a great deal of = a lot of | প্রচুর
according to = depending on | অনুযায়ী
areas = parts | এলাকা, অংশ
affect = impact | প্রভাবিত করা
anticipate = foreshadow | আগে থেকে আঁচ করা
aid = help | সাহায্য
audience = viewer | দর্শক
abnormal = unusual | অস্বাভাবিক
actor = performer | অভিনেতা, পরিবেশনকারী
attack = assault | আক্রমণ
appearance = physiognomy | চেহারা, অবয়ব
amusing = funny = humorous | মজার, হাস্যকর
aspects of life = existence | জীবনের দিক, অস্তিত্ব
alone = solely | একা, কেবল
anxiety = fear | উদ্বেগ, ভয়
assist their learning = improve their learning efficiency | শেখায় সাহায্য করা
a considerable amount = a great deal = a lot | যথেষ্ট পরিমাণ
a strong connection = a very close relationship | দৃঢ় সম্পর্ক
assistant = apprentice | সহকারী, শিক্ষানবিশ
autumn (British English) = fall (American English) | শরৎকাল
abandoned = derelict | পরিত্যক্ত
a prevailing wind = against the wind | প্রবহমান বাতাস
average = normal | গড়, স্বাভাবিক
animals = livestock | পশু, গবাদি পশু
accidentally = only by chance | দুর্ঘটনাক্রমে, হঠাৎ
agencies = jurisdictions | সংস্থা, এখতিয়ার
a (wide) variety of = a range of | বিভিন্ন ধরনের
accept = tolerate | গ্রহণ করা, সহ্য করা
actively notice = pay attention to | মনোযোগ দেওয়া
a sense of duty = moral obligation | কর্তব্যবোধ
ancient creatures = fossils | প্রাচীন প্রাণী, জীবাশ্ম
a global team = an international working party | আন্তর্জাতিক দল
at risk = vulnerable | ঝুঁকিতে, অরক্ষিত
auditory problems = hearing loss | শ্রবণ সমস্যা
achievement = success | অর্জন, সাফল্য
a psychological illness = a mental disorder | মানসিক রোগ
affect = influence | প্রভাব ফেলা
aggressive behavior = frustration and anger | আক্রমণাত্মক আচরণ
average-sized = medium-sized | মাঝারি আকারের
agree on = concur on | একমত হওয়া
alter = change | পরিবর্তন করা
a century = 100 years | শতাব্দী, ১০০ বছর
associated with = relationship | সম্পর্কিত
achievement = attainment | অর্জন
admit = acknowledge | স্বীকার করা
attempt = effort | চেষ্টা
affect the environment = ruin the environment | পরিবেশের ক্ষতি করা
a sharp decrease = a crash = a sudden serious fall in the price or value of something | হঠাৎ তীব্র পতন
allow = grant permission | অনুমতি দেওয়া
aggressive = assertive = pushy | আক্রমণাত্মক, জোরালো
aid = help = assist | সাহায্য করা
at the same time = at a time | একই সময়ে
a few = a handful of | কয়েকটি, অল্প কিছু
achievable = realistic | অর্জনযোগ্য, বাস্তবসম্মত
associated with = closely related to | ঘনিষ্ঠভাবে সম্পর্কিত
a similar way to = like | একইভাবে, মতো
ambitious = aspiring | উচ্চাকাঙ্ক্ষী
antagonize = provoke = embitter | শত্রুতা সৃষ্টি করা, উসকানি দেওয়া
after = following = next | পরে, পরবর্তী
afraid = frightened = scared | ভীত
always = forever | সবসময়, চিরকাল
apparent = obvious = evident | স্পষ্ট, প্রকাশ্য
accompanied by = together with | সাথে, সঙ্গী হয়ে
ability = skill = aptitude | দক্ষতা, সামর্থ্য
accurate = correct = right | নির্ভুল, সঠিক
awful = dreadful | ভয়ানক, জঘন্য
awkward = clumsy = uncoordinated | আনাড়ি, বিব্রতকর
approve = accept = ratify = endorse | অনুমোদন করা
arrive = reach = come | পৌঁছানো
above = overhead | উপরে, মাথার উপরে
allow = permit | অনুমতি দেওয়া
achieve = accomplish = attain | অর্জন করা
artificial = fake = synthetic = false | কৃত্রিম, নকল
amazing = fantastic = astonishing = extraordinary = incredible = fabulous = wonderful | আশ্চর্যজনক, অসাধারণ
angry = mad = furious | রাগান্বিত, ক্ষিপ্ত
active = energetic = animated = lively | সক্রিয়, প্রাণবন্ত
adequate = sufficient = enough = ample | পর্যাপ্ত
ask = question = inquire | জিজ্ঞাসা করা
adjourn = postpone = recess | স্থগিত করা, মুলতবি
active = energetic | সক্রিয়, কর্মঠ
answer = reply = respond | উত্তর দেওয়া
ask = question = request = inquire = query = examine | জিজ্ঞাসা করা, অনুরোধ করা
adult = grown-up | প্রাপ্তবয়স্ক
average = ordinary = fair | সাধারণ, মাঝামাঝি
attraction = spectacular | আকর্ষণ, দর্শনীয়
advocate = support = recommend | সমর্থন করা, পক্ষে বলা
arrogant = haughty | উদ্ধত, অহংকারী
after = behind | পরে, পিছনে
awful = dreadful = terrible = bad = unpleasant | ভয়ঙ্কর, খারাপ

## B
businesses = companies | ব্যবসা প্রতিষ্ঠান, কোম্পানি
beneath = under | নিচে
brief = short = concise | সংক্ষিপ্ত
broad = wide = expansive | প্রশস্ত, বিস্তৃত
beautiful = gorgeous = graceful = elegant = pretty = lovely = attractive | সুন্দর
begin = start = open = initiate = commence | শুরু করা
based on = modelled on | ভিত্তি করে
brave = courageous = fearless | সাহসী, নির্ভীক
by = via | মাধ্যমে
busy = occupied | ব্যস্ত
build = construct | নির্মাণ করা
big = enormous = huge = gigantic = vast = large = great | বড়, বিশাল
bright = intelligent = knowing = quick-witted = smart = shining = shiny = brilliant | উজ্জ্বল, বুদ্ধিমান
buy = purchase | কেনা
best = finest | সেরা, শ্রেষ্ঠ
blend = combine = mix | মিশ্রিত করা
be put together = be composed | গঠিত হওয়া
be allowed = be entitled | অনুমতিপ্রাপ্ত, অধিকারী
beautiful (view) = breathtaking = wonderful = picturesque | মনোরম (দৃশ্য)
beautiful (person) = attractive = gorgeous = good-looking | সুদর্শন/সুন্দরী
base = foundation | ভিত্তি
brave = courageous | সাহসী
be predicted to = be expected to | প্রত্যাশিত হওয়া
be impossible = cannot | অসম্ভব হওয়া
building = construction | ভবন, নির্মাণ
before = prior | আগে
because = since | কারণ
be given priority = preferential | অগ্রাধিকার পাওয়া
believe = trust = accept | বিশ্বাস করা
be successful = to prosper = be fortunate | সফল হওয়া
barren = unproductive = infertile | অনুর্বর, বন্ধ্যা
below = under = lower | নিচে
beneficial = helpful = useful = advantageous | উপকারী
become troublesome = interfere with | ঝামেলা সৃষ্টি করা, ব্যাঘাত ঘটানো
before = prior to | পূর্বে
brain = mind | মস্তিষ্ক, মন
be able = be capable = be qualified | সক্ষম হওয়া
ban = prohibit = forbid | নিষেধ করা
before = prior = earlier | আগে, পূর্বে
beginning = start = initiate | শুরু
be raised = be lifted | উত্তোলিত হওয়া
become aware of = realize | সচেতন হওয়া, উপলব্ধি করা
boundaries = frontiers | সীমানা
body language = gestures | অঙ্গভঙ্গি
beautiful = pretty = attractive = lovely | সুন্দর
bloom = flourish | প্রস্ফুটিত হওয়া, বিকশিত হওয়া
bones = remains | হাড়, দেহাবশেষ
beyond the point where land is visible = out of sight of land | স্থল দৃষ্টির বাইরে
birds in temperate climates = temperate-zone birds | নাতিশীতোষ্ণ অঞ্চলের পাখি

## C
located = situated | অবস্থিত
consumption = use | ব্যবহার, ভোগ
cut = reduce | কমানো
cities = urban | শহর, নগর
crops = plants which are grown for food | ফসল
components = parts | উপাদান, অংশ
conscientious = careful | বিবেকবান, যত্নশীল
common = generally | সাধারণ
create = form | সৃষ্টি করা
change the direction of = re-route | দিক পরিবর্তন করা
cannot be replaced = no substitute for | অপরিবর্তনীয়
complexity = intricacy | জটিলতা
currently = in more recent decades | বর্তমানে
categories = types | শ্রেণি, ধরন
create = build | তৈরি করা
consistent with = fit | সামঞ্জস্যপূর্ণ
charging = pricing | মূল্য নির্ধারণ
commitment to = engagement | অঙ্গীকার, প্রতিশ্রুতি
colleague = peer | সহকর্মী
charming = delightful = appealing = enchanting | মনোমুগ্ধকর
chilly = cool | শীতল, ঠান্ডা
conditions = factors | অবস্থা, কারণ
copy = reproduction | প্রতিলিপি, নকল
colours = hues | রং
certain = sure = definite | নিশ্চিত
capture = seize = arrest | ধরা, আটক করা
consulted = asked advice | পরামর্শ নেওয়া
collect = accumulate | সংগ্রহ করা, জমা করা
contribute to = lead to | অবদান রাখা, কারণ হওয়া
care = concern = protection | যত্ন, উদ্বেগ, সুরক্ষা
careful = cautious = watchful | সতর্ক
cold = freezing | ঠান্ডা, হিমশীতল
comprehend = understand | বোঝা
confuse = misinterpret | বিভ্রান্ত করা, ভুল বোঝা
coincidental = fortuitous | কাকতালীয়
civil = municipal | নাগরিক, পৌর
close = shut = fasten | বন্ধ করা
close = near | কাছে
conclude = draw a conclusion | উপসংহারে আসা
change = shift | পরিবর্তন
calm = quiet = tranquil | শান্ত
complete = finish | সম্পূর্ণ করা
complex = complicated | জটিল
cooperation = support and understanding | সহযোগিতা
construction = building | নির্মাণ
city life = urban lifestyles | শহুরে জীবন
complex = complicated = intricate | জটিল, প্যাঁচালো
competent = capable = qualified | যোগ্য, দক্ষ
collect information = establish a databank | তথ্য সংগ্রহ করা
catastrophic = devastating | বিপর্যয়কর, ধ্বংসাত্মক
compress = condense = squeeze | সংকুচিত করা
concrete = solid | দৃঢ়, কঠিন, বাস্তব
concur = agree | একমত হওয়া
conflict = oppose = differ | বিরোধ করা, ভিন্ন হওয়া
consecutive = successive = continuous | ধারাবাহিক, পরপর
conservative = cautious = restrained | রক্ষণশীল, সংযত
conscientious = scrupulous = virtuous | বিবেকবান, নীতিবান
careless = reckless | অসাবধান, বেপরোয়া
conflict = fight = battle = struggle | সংঘাত, লড়াই
cease = stop = discontinue | থামানো, বন্ধ করা
courageous = brave | সাহসী
carefully = meticulously | যত্নসহকারে, নিখুঁতভাবে
channel their feelings = emotional forces in harness | অনুভূতি নিয়ন্ত্রিত পথে চালনা করা
cemetery = burial ground | কবরস্থান
current teaching methods = modern teaching practices | আধুনিক শিক্ষাদান পদ্ধতি
characteristics = traits | বৈশিষ্ট্য
citizens = residents | নাগরিক, বাসিন্দা
cognitive = perceptual | জ্ঞানীয়, উপলব্ধিগত
cut down on = reduce | কমানো
city = metropolitan | মহানগর
conserving energy = sparing use of energy reserves | শক্তি সংরক্ষণ
comply with = obey | মেনে চলা
cheerful = optimistic | প্রফুল্ল, আশাবাদী
cheap = worthless | সস্তা, মূল্যহীন
courageous = brave = heroic | সাহসী, বীরত্বপূর্ণ
cowardly = fearful | কাপুরুষোচিত, ভীতু
contributed to = made a contribution to | অবদান রেখেছে
contaminate = pollute | দূষিত করা
contented = satisfied = pleased | সন্তুষ্ট
comparatively = relatively | তুলনামূলকভাবে
come = approach = arrive = reach | আসা, পৌঁছানো
cool = chilly = cold = frosty = frigid | ঠান্ডা, হিমশীতল
conform = comply | মেনে চলা
conceal = hide | লুকানো
cozy = comfortable | আরামদায়ক
congested = overcrowded = stuffed | জনাকীর্ণ, ঠাসা
continue = persist = persevere | চালিয়ে যাওয়া, অবিচল থাকা
clarify = explain = simplify | স্পষ্ট করা, ব্যাখ্যা করা
connect = join = link = attach | সংযুক্ত করা
conscious = aware | সচেতন
courteous = polite | ভদ্র, বিনয়ী
considerate = thoughtful | বিবেচক, চিন্তাশীল
constantly = always = continually | ক্রমাগত, সর্বদা
convenient = handy | সুবিধাজনক
conventional = customary = traditional | প্রচলিত, প্রথাগত
correct = accurate = right | সঠিক
cry = shout = yell = scream | চিৎকার করা
cut = chop = reduce | কাটা, কমানো
crazy = insane = mad | পাগল
cruel = heartless | নিষ্ঠুর, হৃদয়হীন
careless = negligent | অবহেলাকারী, অসাবধান
chatting on the internet = chatting online | অনলাইনে চ্যাট করা
criminals = people who commit a crime | অপরাধী

## D
distance = transportation | দূরত্ব, পরিবহন
disadvantage = drawback | অসুবিধা, ত্রুটি
directly = straight | সরাসরি
decline = downfall | পতন, অবনতি
dull = banal | একঘেয়ে, মামুলি
dominant = overbearing | প্রভাবশালী, কর্তৃত্বপরায়ণ
death rate = mortality rate | মৃত্যুহার
domestic = home | ঘরোয়া, দেশীয়
define = distinguish | সংজ্ঞায়িত করা, পার্থক্য করা
dense = tight | ঘন, আঁটসাঁট
direction = regulation | নির্দেশনা, নিয়ন্ত্রণ
difficult situations = challenging activities | কঠিন পরিস্থিতি
disobey = resist | অমান্য করা
discovered = explored | আবিষ্কৃত
damage = harm = injure | ক্ষতি করা
divided = split | বিভক্ত
dissuade = deter | নিরুৎসাহিত করা, বিরত রাখা
disputes = disagreement | বিরোধ, মতানৈক্য
difficulties = challenges | অসুবিধা, চ্যালেঞ্জ
depart = leave | প্রস্থান করা
disaster = accident | দুর্যোগ, দুর্ঘটনা
do not have = lack | অভাব থাকা
domestic = connected with the home or family | পারিবারিক, গৃহস্থালি
difficulty in recognizing = hidden or obscured | চিনতে অসুবিধা, অস্পষ্ট
drop = discard | ফেলে দেওয়া, বাদ দেওয়া
different = unrelated | ভিন্ন, সম্পর্কহীন
discoveries = breakthroughs | আবিষ্কার, যুগান্তকারী সাফল্য
distinctive = different | স্বতন্ত্র, বৈশিষ্ট্যপূর্ণ
dreadful = terrible = unpleasant | ভয়ঙ্কর
dull = blunt | ভোঁতা
depart = leave = exit | চলে যাওয়া, প্রস্থান
deposit = place | জমা রাখা, স্থাপন করা
devised = formulated | উদ্ভাবিত, প্রণীত
detecting = locating | শনাক্ত করা, খুঁজে বের করা
dumb = stupid | বোকা
documentation = written accounts | লিখিত নথি
domestic = in homes | গৃহে
dark = black | অন্ধকার, কালো
doubt = mistrust | সন্দেহ, অবিশ্বাস
dawn = sunrise | ভোর, সূর্যোদয়
dense = thick = heavy = compressed | ঘন, পুরু
due primarily to = mainly because of | মূলত কারণে
depend (mainly) on = rely (heavily) on | নির্ভর করা
disclose = eliminate the secrecy | প্রকাশ করা
declined by 50% = halved | অর্ধেক হয়ে গেছে
destroy = ruin | ধ্বংস করা
dangerous = hazardous = risky = unsafe | বিপজ্জনক
dark = shadowy = dim = dusky = black | অন্ধকার, আবছা
different = distinct = unlike | ভিন্ন, আলাদা
documented evidence = data incidence = scale | নথিভুক্ত প্রমাণ
decreasing = decline | হ্রাস পাওয়া
doubt = distrust | সন্দেহ
doubtful = vague | সন্দেহজনক, অস্পষ্ট
decay = rot = spoil | পচন, নষ্ট হওয়া
delicate = fragile | নাজুক, ভঙ্গুর
disagree = differ = dispute | দ্বিমত পোষণ করা
dispute = debate = oppose | বিতর্ক, বিরোধিতা
demolish = destroy | ভেঙে ফেলা, ধ্বংস করা
delightful = charming = lovely | আনন্দদায়ক, মনোরম
dissatisfied = unhappy | অসন্তুষ্ট
discontinue = stop | বন্ধ করা
dull = boring = tiring = tiresome = uninteresting = tedious = monotonous | একঘেয়ে, বিরক্তিকর
different = varied | বিভিন্ন, বৈচিত্র্যময়
damage = hurt = impair = harm | ক্ষতি করা
dangerous = unsafe = hazardous | বিপজ্জনক
deduct = subtract | বিয়োগ করা, কেটে নেওয়া
defend = protect | রক্ষা করা
detest = dislike = hate | ঘৃণা করা
divide = separate = split | ভাগ করা
docile = tame = gentle | বাধ্য, শান্ত, পোষ মানা
difficult = hard = challenging | কঠিন
diverse = different = distinct | বৈচিত্র্যময়
dirty = messy | নোংরা, অগোছালো
destroy = demolish | ধ্বংস করা
dishonest = untrustworthy | অসৎ
dull = uneducated | বোকা, অজ্ঞ
destroy = ruin = demolish | ধ্বংস করা
disagreement = contrast = incompatibility | মতবিরোধ, অসামঞ্জস্য
different functions = various features | বিভিন্ন কার্যাবলি

## E
estimate = predict | অনুমান করা
ecozones = areas where there is a natural community of plants and animals | বাস্তুতান্ত্রিক অঞ্চল
encourage = stimulate | উৎসাহিত করা
emotions = feelings | আবেগ, অনুভূতি
experts = biologists | বিশেষজ্ঞ
enormous = immense | বিশাল
eyesight = vision | দৃষ্টিশক্তি
effect = impact | প্রভাব
economic significance = economic impact | অর্থনৈতিক গুরুত্ব
evidence = clue | প্রমাণ, সূত্র
experiments = studies | পরীক্ষা-নিরীক্ষা, গবেষণা
evidence = indication | প্রমাণ, ইঙ্গিত
environmental = ecological | পরিবেশগত
extremely high = impressive | অত্যন্ত উঁচু, চিত্তাকর্ষক
each person = each individual | প্রত্যেক ব্যক্তি
external = outer | বাহ্যিক
extended = longer | বর্ধিত, দীর্ঘতর
efficiently = in the quickest way | দক্ষতার সাথে
extend = prolonging | প্রসারিত করা, দীর্ঘায়িত করা
encourage = promote = support = urge | উৎসাহ দেওয়া
enemy = opponent = ally | শত্রু, প্রতিপক্ষ
effective = works well | কার্যকর
effects = consequences | প্রভাব, পরিণাম
entirely = wholly | সম্পূর্ণভাবে
evident = apparent = obvious = clear | সুস্পষ্ট
expenditure on = spent on | খরচ
each year = annual | প্রতি বছর
established = founded = started or created an organization, a system, etc. | প্রতিষ্ঠিত
express large numbers = deal with large numbers | বড় সংখ্যা প্রকাশ করা
establish targets = setting goals | লক্ষ্য নির্ধারণ করা
enjoy = like | উপভোগ করা
enlarge = expand = magnify | বড় করা, প্রসারিত করা
earnings = pay = remuneration | আয়, পারিশ্রমিক
enormous = vast = immense | বিশাল
early part of the process = early phases of development | প্রক্রিয়ার প্রাথমিক পর্যায়
expected = predicted | প্রত্যাশিত
expensive = pricey = costly = dear | ব্যয়বহুল
exaggerate their claims = overstate their arguments | দাবি অতিরঞ্জিত করা
examine = analyse | পরীক্ষা করা, বিশ্লেষণ করা
excited = turbulent | উত্তেজিত, অশান্ত
early = soon = premature | আগাম, শীঘ্র
easy = simple | সহজ
evil = bad = wrong = wicked | মন্দ, দুষ্ট
excite = arouse = provoke = incite | উত্তেজিত করা
exterior = outside = outer | বাহির, বাহ্যিক
effortless = easy | অনায়াস
energetic = lively | উদ্যমী, প্রাণবন্ত
end = stop = finish = terminate = conclude = close = halt = cessation | শেষ করা, সমাপ্তি
explain = clarify = define = interpret = justify | ব্যাখ্যা করা

## F
fertilisers = artificial chemicals added to the land to make crops grow bigger or more quickly | সার
fresh = new | তাজা, নতুন
fear = be afraid | ভয় পাওয়া
false = incorrect | মিথ্যা, ভুল
fast = rapid = quick = swift | দ্রুত
food production = food chain = food supply | খাদ্য উৎপাদন
feel = experience | অনুভব করা
fix = mend = repair | মেরামত করা
fluid = liquid | তরল
fixed = determined | নির্দিষ্ট, স্থির
failed to overcome = made it impossible | কাটিয়ে উঠতে ব্যর্থ
farming = agriculture | কৃষি
fertile = productive | উর্বর
free = release | মুক্ত করা
first = beginning | প্রথম, শুরু
first stage = initial stage | প্রাথমিক পর্যায়
faults = flaws | ত্রুটি
features = characteristics | বৈশিষ্ট্য
feelings = emotional responses | অনুভূতি
format = pattern | বিন্যাস, ধরন
former = previous = earlier | পূর্ববর্তী, আগের
fraction = part = portion = segment | ভগ্নাংশ, অংশ
fat = chubby | মোটা, গোলগাল
fatal = deadly = mortal | মারাত্মক, প্রাণঘাতী
feedback = comments | প্রতিক্রিয়া, মতামত
frivolous = trivial = unimportant | তুচ্ছ, গুরুত্বহীন
full = packed = stuffed | পূর্ণ, ঠাসা
forbid = prohibit = ban | নিষেধ করা
forgive = pardon = excuse | ক্ষমা করা
focus on = emphasize | মনোযোগ দেওয়া, জোর দেওয়া
finish = end | শেষ করা
feasible = possible = attainable = practical | সম্ভবপর, বাস্তবসম্মত
fabulous = marvelous = amazing | চমৎকার, অসাধারণ
ferocious = fierce = savage | হিংস্র, ভয়ংকর
fertile = fruitful = productive | উর্বর, ফলপ্রসূ
famous = well-known = renowned = famed = eminent | বিখ্যাত
fear = fright = dread = scare = panic | ভয়, আতঙ্ক
face = confront = meet | মুখোমুখি হওয়া
fair = impartial | ন্যায্য, নিরপেক্ষ
fresh = unused = new | তাজা, অব্যবহৃত
frigid = freezing = frosty | হিমশীতল
furious = angry = enraged = infuriated | প্রচণ্ড রাগান্বিত
future = tomorrow | ভবিষ্যৎ
fixed = immobile | স্থির, অনড়
failing = unsuccessful | ব্যর্থ
filled = occupied | পূর্ণ, দখলকৃত
firm = steady | দৃঢ়, স্থির
false = fake = fraudulent = counterfeit | নকল, জাল

## G
goal = imperative | লক্ষ্য, অপরিহার্য বিষয়
grow = rise | বৃদ্ধি পাওয়া
goals = the highest levels of expertise | লক্ষ্য, সর্বোচ্চ দক্ষতা
grades = results | গ্রেড, ফলাফল
generous = giving = big-hearted | উদার
genuine = real = authentic = sincere | খাঁটি, আসল
good = nice = fine = well-behaved | ভালো
great = outstanding = remarkable | অসাধারণ
give their opinions = express their views | মতামত প্রকাশ করা
good things = positive things | ভালো দিক
give = donate = present = offer | দেওয়া, দান করা
go around = orbit | চারদিকে ঘোরা, প্রদক্ষিণ করা
gain = acquire = obtain = receive | অর্জন করা, লাভ করা
gather = collect = accumulate = compile | জড়ো করা, সংগ্রহ করা
glad = happy = pleased = delighted | আনন্দিত
glorious = splendid = magnificent = superb | গৌরবময়, চমৎকার
gentle = tender = mild | কোমল, মৃদু
gratitude = thankfulness = appreciation | কৃতজ্ঞতা
good luck = fortune | সৌভাগ্য
go = move = travel | যাওয়া, ভ্রমণ করা
good = excellent = fine = wonderful = helpful | ভালো, চমৎকার

## H
have a major impact on = transformed | ব্যাপক প্রভাব ফেলা
halt = call it quits | থামানো
happiness = joy | সুখ, আনন্দ
happen = come about | ঘটা
have not been diagnosed = undiagnosed | রোগ নির্ণয় হয়নি
hard work = effort | কঠোর পরিশ্রম
how paper is recycled = the process of paper recycling | কাগজ পুনর্ব্যবহার প্রক্রিয়া
humble = modest | বিনয়ী, নম্র
harsh = strict | কঠোর
how to produce = the process of producing | উৎপাদন প্রক্রিয়া
higher corresponds to threefold = three times as much = triple | তিনগুণ
high noise level = loud noise | উচ্চ শব্দ
help = have a positive effect on | সাহায্য করা, ইতিবাচক প্রভাব
heat = temperature | তাপ, তাপমাত্রা
hide = conceal | লুকানো
happy = content | সুখী, সন্তুষ্ট
humiliate = embarrass | অপমান করা, লজ্জা দেওয়া
handy = useful = convenient | সুবিধাজনক, কাজের
hard = firm = solid | শক্ত, কঠিন
honest = truthful = sincere = frank | সৎ, সত্যবাদী
hospitable = welcoming = gracious | অতিথিপরায়ণ
hostile = aggressive | শত্রুভাবাপন্ন
huge = vast = immense = great | বিশাল
high = tall | উঁচু, লম্বা
harsh = rough | রুক্ষ, কর্কশ
happy = joyful = cheerful = glad = overjoyed = pleased = contented = satisfied = delighted | খুশি, আনন্দিত

## I
infectious diseases = diseases that can pass from one plant to another by the wind or by insects | সংক্রামক রোগ
in the natural world = throughout nature | প্রকৃতিতে
ignore = resist | উপেক্ষা করা
intuitive thinking = intuition | সহজাত চিন্তা, অন্তর্দৃষ্টি
illnesses = ailments | অসুস্থতা, রোগ
information = data | তথ্য
instructed = told | নির্দেশিত
insufficient = sparse | অপর্যাপ্ত, বিরল
illogical = unreasonable | অযৌক্তিক
immoral = unethical | অনৈতিক
important = crucial | গুরুত্বপূর্ণ
incompetent = inept | অযোগ্য, অদক্ষ
intense = extreme | তীব্র, চরম
improve = increase the efficiency of | উন্নত করা
increase in population = population growth | জনসংখ্যা বৃদ্ধি
industrial revolution = industrialisation | শিল্প বিপ্লব, শিল্পায়ন
immediately = nearly instant | অবিলম্বে, তাৎক্ষণিক
imitate (imitation) = mimic | অনুকরণ করা
impaired = damaged | ক্ষতিগ্রস্ত, দুর্বল
innocent = guiltless | নির্দোষ
insufficient = inadequate = deficient | অপর্যাপ্ত
in accordance with = according to | অনুসারে
inaccurate = incorrect | ভুল
intelligent = smart = bright | বুদ্ধিমান
increasing = soaring | বাড়তে থাকা, ঊর্ধ্বমুখী
interior access = inner staircases | ভেতরের প্রবেশপথ
initiate = bring about | শুরু করা, ঘটানো
interesting = provocative = engrossing | আকর্ষণীয়
identify the problem = understand the problem | সমস্যা চিহ্নিত করা
isolated = inaccessible | বিচ্ছিন্ন, দুর্গম
internal = inner = inside | অভ্যন্তরীণ
in excess of = over | এর বেশি
increase = expand = rise | বৃদ্ধি করা
irrelevant = inappropriate = unrelated | অপ্রাসঙ্গিক
irritate = annoy | বিরক্ত করা
introduction = invention | প্রবর্তন, উদ্ভাবন
identical = alike = duplicate | অভিন্ন, হুবহু
inactive = lazy | নিষ্ক্রিয়, অলস
ignore = disregard | উপেক্ষা করা
important = vital = indispensable | অপরিহার্য
interesting = fascinating = engaging = attractive = intriguing = captivating = enchanting | আকর্ষণীয়, মনোমুগ্ধকর
impossible = unachievable | অসম্ভব
infants = very young children | শিশু
intriguing = fascinating | কৌতূহলোদ্দীপক
in essence = essentially | মূলত
independent = self-reliant | স্বাধীন, স্বনির্ভর
inappropriate = unsuitable | অনুপযুক্ত
increase = enlarge = amplify | বাড়ানো
ingenious = clever = creative | উদ্ভাবনী, চতুর
impetuous = impulsive = reckless | হঠকারী, আবেগপ্রবণ
important = significant = meaningful | গুরুত্বপূর্ণ, তাৎপর্যপূর্ণ
inappropriate = unsuitable = wrong | অনুপযুক্ত
ignorant = unaware | অজ্ঞ
immaculate = spotless = pure | নিখুঁত, দাগহীন
imperfect = defective = faulty | ত্রুটিপূর্ণ
imperative = compulsory = mandatory | বাধ্যতামূলক, অত্যাবশ্যক
involved with = associated with | জড়িত
idle = inactive | অলস, নিষ্ক্রিয়
immature = childish = inexperienced | অপরিপক্ব
impolite = rude | অভদ্র
indefinite = unclear | অনির্দিষ্ট, অস্পষ্ট
insignificant = unimportant | তুচ্ছ
immune = resistant | রোগপ্রতিরোধী
impartial = neutral = unbiased = fair | নিরপেক্ষ
idea = thought = concept | ধারণা
incident = event | ঘটনা
incompatible characteristics = paradox | পরস্পরবিরোধী বৈশিষ্ট্য, আপাতবিরোধ

## K
keep = save = protect = guard | রাখা, রক্ষা করা
kind = considerate = tender = thoughtful | দয়ালু
kind = wonderful | সদয়, চমৎকার
knowledgeable = smart | জ্ঞানী

## L
launched = initiated | চালু করা হয়েছে
lived apart = be separated at birth | আলাদা থাকা
large = big = massive = huge | বড়, বিশাল
last = final = end | শেষ
look like = resemble | দেখতে একই রকম
levels = storeys | তলা
lethargic = tired | অলস, ক্লান্ত
lifted = raised | উত্তোলিত
leave out = omit | বাদ দেওয়া
life expectancy = lifetime | গড় আয়ু
lower secondary schools = middle-years education | নিম্ন মাধ্যমিক বিদ্যালয়
least = fewest = minimum = smallest | সর্বনিম্ন
lacking = insufficient | ঘাটতি, অপর্যাপ্ত
long-term = sustainable | দীর্ঘমেয়াদি, টেকসই
liable to = can happen | প্রবণ, ঘটতে পারে
less time spent on exercises = shorten the practice | অনুশীলনে কম সময়
learn = acquire | শেখা, অর্জন করা
long = lengthy | দীর্ঘ
lure = attract = seduce | প্রলুব্ধ করা
long-lost traits = ancestral features | পূর্বপুরুষের বৈশিষ্ট্য
left = soared out of | চলে গেছে
limit = minimize | সীমিত করা
limited = incomplete | সীমিত
local people = communities | স্থানীয় জনগণ
large city = megalopolis | বিশাল শহর
long-term = lasting/extending over a long time | দীর্ঘস্থায়ী
little doubt = almost certainly | প্রায় নিশ্চিত
luxurious = extravagant = elegant | বিলাসবহুল
lack = deficit | অভাব, ঘাটতি
love = like = fancy = cherish = adore = treasure = appreciate | ভালোবাসা
levels of unemployment = unemployment rate | বেকারত্বের হার

## M
motifs = patterns = images | নকশা, মোটিফ
material = commodity | উপাদান, পণ্য
magnify = expand = enlarge = exaggerate | বড় করা, বাড়িয়ে দেখানো
misfortune = hardship | দুর্ভাগ্য, কষ্ট
mathematical method = statistical concept | গাণিতিক পদ্ধতি
moved = relocation | স্থানান্তর
most people = almost every individual | অধিকাংশ মানুষ
manager = boss | ব্যবস্থাপক
mass production = print out huge numbers | ব্যাপক উৎপাদন
mainly = most important | প্রধানত
mishandling = bungling | অব্যবস্থাপনা, গোলমাল করা
make payment = pay for | পরিশোধ করা
movement = transport | চলাচল, পরিবহন
mean = unkind = malicious = nasty | নীচ, হীন
mend = repair = fix | মেরামত করা
motorised vehicles = buses and trucks | যান্ত্রিক যানবাহন
more than = exceed | এর বেশি, অতিক্রম করা
make the noise stop = turn the noise off | শব্দ বন্ধ করা
moulded = reshaped | ছাঁচে গড়া, নতুন আকার দেওয়া
man-made = synthetic | মানবসৃষ্ট, কৃত্রিম
mild = moderate | মৃদু, মাঝারি
moral = ethical = virtuous = righteous | নৈতিক, ন্যায়পরায়ণ
mature = adult | পরিণত, প্রাপ্তবয়স্ক
most = maximum | সর্বাধিক
maximum = greatest | সর্বোচ্চ
minimum = least | সর্বনিম্ন
mobile = moveable | স্থানান্তরযোগ্য
monotonous = boring = tedious | একঘেয়ে
mysterious = secret | রহস্যময়
manufactured = produced | উৎপাদিত
move onto = pass onto | এগিয়ে যাওয়া, হস্তান্তর করা
most of = nearly all of | প্রায় সব
moves = gestures | অঙ্গভঙ্গি
more = increased | বেশি
modified = qualified | সংশোধিত
migrate back = return | ফিরে আসা
medical technique = treatment | চিকিৎসা পদ্ধতি
mean = cruel = inconsiderate | নিষ্ঠুর, বিবেচনাহীন
movable = portable | বহনযোগ্য
manufacture = produce | উৎপাদন করা

## N
need = require | প্রয়োজন হওয়া
non-fossil-based fuels = renewable energy | নবায়নযোগ্য জ্বালানি
needed = required | প্রয়োজনীয়
nature = essence | প্রকৃতি, মূল সত্তা
not traditional = new | অপ্রচলিত, নতুন
natural forests = primary forests | প্রাকৃতিক বন
not limit = transcend | সীমা ছাড়িয়ে যাওয়া
neat = clean = tidy = well-organized | পরিপাটি
new = fresh = original = current | নতুন
noisy = rowdy | কোলাহলপূর্ণ
noise = disturbance | শব্দ, বিঘ্ন
normal = ordinary = typical = usual | স্বাভাবিক
negligent = careless = inattentive | অবহেলাকারী
naughty = bad = disobedient | দুষ্টু, অবাধ্য
neat = clean = orderly = tidy | পরিচ্ছন্ন, গোছানো
neglectful = careless | অবহেলাপূর্ণ
no limit = never reach maximum | সীমাহীন
not charged = not have to pay | বিনামূল্যে
new = recent | সাম্প্রতিক
nervous energy = psychic tension | মানসিক চাপ
new technologies = modern technologies | আধুনিক প্রযুক্তি
not natural = artificial | কৃত্রিম
not appreciated = undervalued | অবমূল্যায়িত
now = current | এখন, বর্তমান
need = requirement | প্রয়োজন

## O
observe = see | পর্যবেক্ষণ করা
omit = strip out = leave out | বাদ দেওয়া
ordinary = conventional | সাধারণ, প্রচলিত
over the counter = in the shops | দোকানে (প্রেসক্রিপশন ছাড়া)
officials = authorities | কর্মকর্তা, কর্তৃপক্ষ
overcome = deal with | কাটিয়ে ওঠা
open = begin | খোলা, শুরু করা
occur frequently = are common | প্রায়ই ঘটে
only = solely | কেবল
overdirect = too much guidance | অতিরিক্ত নির্দেশনা
overcome shyness = learn to be more outgoing | লজ্জা কাটানো
one explanation = another possibility | একটি ব্যাখ্যা
ordinary = commonplace | সাধারণ, মামুলি
old = antique | পুরনো, প্রাচীন
obsolete = dated = antiquated | অপ্রচলিত, সেকেলে
optimistic = hopeful = confident | আশাবাদী
odours = smell | গন্ধ
overcome = getting rid of | পরিত্রাণ পাওয়া
occur more than once = repeated | পুনরাবৃত্ত
outgoing = assured | মিশুক, আত্মবিশ্বাসী
obey = comply | মান্য করা
old people = people who are retired | বয়স্ক মানুষ
offend = displease = disgust | অসন্তুষ্ট করা, আঘাত দেওয়া
outstanding = extraordinary | অসাধারণ
odd = weird = strange | অদ্ভুত

## P
plant = grow | রোপণ করা
place = locate | স্থাপন করা
paintings = works | চিত্রকর্ম
precious metals = gold, silver | মূল্যবান ধাতু
premature = early | অকাল, আগাম
pretty = lovely = beautiful = attractive | সুন্দর
pleasing = appealing | মনোরম, আকর্ষণীয়
perform = carry out | সম্পাদন করা
pioneered = first suggested | পথিকৃৎ হিসেবে শুরু করা
persuasive = powerful | প্ররোচনামূলক, প্রভাবশালী
play it safe = avoid risk | ঝুঁকি এড়ানো
personality = character | ব্যক্তিত্ব
potential = possibilities | সম্ভাবনা
promptly = immediately | অবিলম্বে
profit = gain = earnings = benefit | লাভ, মুনাফা
prohibit = forbid = restrict | নিষেধ করা
policy initiative = strategy | নীতিগত উদ্যোগ, কৌশল
previous events = past experience | অতীত ঘটনা
plants = stations | কারখানা, কেন্দ্র
provide a view of = overlook | দৃশ্য দেখা যায় এমন
private transport = car | ব্যক্তিগত যানবাহন
principles = laws | নীতি, নিয়ম
put together = assembled | একত্রিত করা
place = deposit | রাখা
prompt = punctual = timely | সময়নিষ্ঠ, তাৎক্ষণিক
prosperous = thriving = successful = flourishing | সমৃদ্ধ
prevent = prohibit = hinder | প্রতিরোধ করা, বাধা দেওয়া
permit = allow | অনুমতি দেওয়া
prior to = beforehand | পূর্বে
pictures = images | ছবি
problem = difficulty | সমস্যা
promotion = advancement | পদোন্নতি, অগ্রগতি
prominent = distinguished = eminent | বিশিষ্ট
personal values = individual properties | ব্যক্তিগত মূল্যবোধ
pessimistic view = seems to be getting worse | নৈরাশ্যবাদী দৃষ্টিভঙ্গি
prevail upon = have influence in = persuade | রাজি করানো
principles = essential features | মৌলিক বৈশিষ্ট্য
publicity = press | প্রচার
program cost = program fee | প্রোগ্রামের খরচ
physical changes = hormonal changes | শারীরিক পরিবর্তন
processes = stages | প্রক্রিয়া, ধাপ
perfect = flawless | নিখুঁত
precious = valuable | মূল্যবান
plausible = believable = reasonable = logical | বিশ্বাসযোগ্য, যুক্তিসঙ্গত
polite = gracious = courteous | ভদ্র
place = area = plot = region = location = situation | স্থান
proportion = percentage = rate | অনুপাত, শতাংশ
poverty rate = level of poverty = poverty level = the percentage of people who live in poverty | দারিদ্র্যের হার
production = manufacture = be produced = be made = be manufactured | উৎপাদন
per person = per capita | মাথাপিছু
people who use cars = car users = car commuters = people who commute by car = people who travel by car | গাড়ি ব্যবহারকারী
people who cycle to work = cycling commuters | সাইকেলে যাতায়াতকারী
public = individuals | জনসাধারণ
produce accurate work = make fewer errors | নির্ভুল কাজ করা
problems = difficulties | সমস্যা
present beliefs = contemporary perceptions | বর্তমান বিশ্বাস
picked out = chose | বেছে নেওয়া
pesticides = potent chemicals | কীটনাশক
pagoda = temple building | প্যাগোডা, মন্দির
prehistoric = ancient | প্রাগৈতিহাসিক
patience = perseverance | ধৈর্য, অধ্যবসায়
permanent = enduring = lasting | স্থায়ী
prevent misunderstanding = resolve any confusion | ভুল বোঝাবুঝি এড়ানো
peace = harmony | শান্তি, সম্প্রীতি
persuade = convince = influence | রাজি করানো
peace = quiet | শান্তি, নীরবতা
preceding = previous | পূর্ববর্তী

## Q
quickly = rapidly | দ্রুত
question = interrogate = inquire = ask | প্রশ্ন করা
quiet = silent = tranquil | নীরব, শান্ত
quick = speedy | দ্রুত
quit = cease = stop = withdraw | ছেড়ে দেওয়া, থামা

## R
rely on = be dependent on | নির্ভর করা
rules = laws | নিয়ম
restrict = curb | সীমিত করা, নিয়ন্ত্রণ করা
really successful = achieve at a higher level | অত্যন্ত সফল
rainfall = precipitation | বৃষ্টিপাত
rotate = turn | ঘোরানো
recording of events = documentation of history | ঘটনার নথিভুক্তি
replication = reproducing | প্রতিলিপি, পুনরুৎপাদন
regarded as = considered | বিবেচিত
researchers with differing attitudes = sceptics and advocates | ভিন্নমতের গবেষক
remove = extract | সরানো, নিষ্কাশন করা
react = respond | প্রতিক্রিয়া দেখানো
reason = caused | কারণ
remedy = repair | প্রতিকার
rude = unfriendly | অভদ্র
replaced = upgrade | প্রতিস্থাপিত
rational thinking = judgment | যৌক্তিক চিন্তা
reversible = run backwards | বিপরীতমুখী করা যায়
responsibility = moral obligation | দায়িত্ব
reticence = shyness | সংকোচ, লাজুকতা
remains = fragments | অবশিষ্টাংশ
re-emerge = reappear | পুনরায় আবির্ভূত হওয়া
respond = reply | উত্তর দেওয়া
resemble = look like | সাদৃশ্য থাকা
regular = continual | নিয়মিত
referring to = talk about | উল্লেখ করা
response = reply | প্রতিক্রিয়া, উত্তর
run their own business = open their own business/company | নিজের ব্যবসা চালানো
regulations = standards | বিধিমালা
relies on = draw on | নির্ভর করে
reliable = predictable | নির্ভরযোগ্য
relationships with other people = social experience | সামাজিক সম্পর্ক
reflection = movements in the mirror | প্রতিফলন
reveal = tell | প্রকাশ করা
recognize = distinguish | চেনা, পার্থক্য করা
remember = recall | মনে রাখা, স্মরণ করা
retain = learn | ধরে রাখা
raise = lift | তোলা
recognize = certify = admit officially (usually in writing) | স্বীকৃতি দেওয়া
restricted = limited | সীমাবদ্ধ
recognise the difference = distinguish | পার্থক্য বুঝতে পারা
rise = growing = increased | বৃদ্ধি
release = punctured | ছেড়ে দেওয়া
recommence = continue | আবার শুরু করা
real = authentic | আসল
reluctant = unwilling = hesitant | অনিচ্ছুক
remote = secluded = isolated = distant | দূরবর্তী, নির্জন
rarely = seldom | কদাচিৎ
reduce = shrink | কমানো
remarkable = outstanding | উল্লেখযোগ্য
rough = harsh | রুক্ষ
release = discharge | নির্গত করা, মুক্তি
rude = discourteous | অভদ্র
rich = wealthy | ধনী
risky = hazardous | ঝুঁকিপূর্ণ
reputable = honorable | সুনামধন্য
resist = oppose = withstand | প্রতিরোধ করা
recreation = amusement = pleasure | বিনোদন
reduce = lessen = decrease = diminish | হ্রাস করা
reliable = trustworthy | বিশ্বস্ত
reveal = show = disclose | প্রকাশ করা
ridiculous = nonsensical = foolish | হাস্যকর, অর্থহীন
remove = eliminate = get rid of | দূর করা

## S
shut out water = seal off from water | পানি আটকানো
sea = ocean | সমুদ্র
support = back up | সমর্থন করা
satisfying = rewarding | সন্তোষজনক
suffers = experiences | ভোগে
supplementary = extra | অতিরিক্ত, সম্পূরক
silence = absence of a sound | নীরবতা
shade = shelter from the heat | ছায়া
steps = measures | পদক্ষেপ
strengthen = deepen | শক্তিশালী করা
share = interchange | ভাগাভাগি করা
socially disadvantaged = deprived | সামাজিকভাবে সুবিধাবঞ্চিত
self-reliance = independence | আত্মনির্ভরতা
support = backup | সহায়তা
significance = importance | গুরুত্ব
show statistically = provide precise, valid or reliable data | পরিসংখ্যান দিয়ে দেখানো
seem to contradict = sound paradoxical | স্ববিরোধী মনে হওয়া
significant = important | গুরুত্বপূর্ণ
several times = on more than one occasion | কয়েকবার
signals = radio waves | সংকেত
site = station | স্থান, কেন্দ্র
seeking = looking for | খোঁজা
searching for = looking for | খুঁজছে
stop = quit = cease = terminate | থামানো
strenuous = vigorous = laborious | কঠোর পরিশ্রমসাধ্য
suitable = appropriate | উপযুক্ত
small = minor | ছোট, গৌণ
stop = halt | থামা
sea life = fish and other creatures | সামুদ্রিক প্রাণী
saw the importance = understood the need | গুরুত্ব বুঝতে পারা
success rate = hit-rate | সাফল্যের হার
surprising = unexpectedly | আশ্চর্যজনক
similar to = not unusual | একই রকম
severe weather conditions = typhoons | চরম আবহাওয়া
stop = constrain | বাধা দেওয়া
send = deliver | পাঠানো
stop = close down = put a halt to = bring a halt to | বন্ধ করা
separate from = independent of | পৃথক
staff = employees | কর্মী
sleep disorders = sleep disturbance | ঘুমের সমস্যা
shy = timid | লাজুক
separate = disconnect | আলাদা করা
sparse = empty | বিরল, ফাঁকা
stable = steady = unchanging | স্থিতিশীল
stimulate = motivate | উদ্দীপিত করা
same = similar | একই
sharp = bright | তীক্ষ্ণ, উজ্জ্বল
strict = severe | কঠোর
strong = powerful = mighty | শক্তিশালী
stupid = dense = foolish | বোকা
smart = intelligent = clever | বুদ্ধিমান
sadness = depression | দুঃখ, বিষণ্ণতা
scatter = disperse | ছড়িয়ে দেওয়া
show = present = reveal = demonstrate = display = exhibit | দেখানো, প্রদর্শন করা
slow = gradual = leisurely | ধীর
selfish = stingy | স্বার্থপর, কৃপণ
sad = unhappy | দুঃখিত
subsequent = following = succeeding | পরবর্তী
small = tiny | ক্ষুদ্র
sensible = rational | বিবেচক, যুক্তিসঙ্গত
separate = disconnect = detach | বিচ্ছিন্ন করা
small = little | ছোট
swift = fast = speedy = hasty | দ্রুত
synthetic = man-made = artificial | কৃত্রিম
sloppy = disorderly | অগোছালো
sick = ill | অসুস্থ
slim = slender = thin | পাতলা, ছিপছিপে
sociable = friendly | মিশুক
successful = thriving = prosperous = triumphant | সফল
surplus = excess = additional = extra | উদ্বৃত্ত
strange = odd = weird = outlandish = curious = unique = exclusive = irregular | অদ্ভুত
sales = turnover = how much money is made = income = revenue | বিক্রয়, আয়
spending = expenditure | ব্যয়
sort = classify | শ্রেণিবদ্ধ করা
start a business = own a business/company | ব্যবসা শুরু করা
shopping on the internet = online shopping = buying/purchasing online | অনলাইন কেনাকাটা
sales of fast food = turnover from fast food | ফাস্টফুড বিক্রি

## T
taken out = removed | সরানো হয়েছে
the folklore = the local belief | লোককথা
the most important step = key step | সবচেয়ে গুরুত্বপূর্ণ ধাপ
time limit = deadline | সময়সীমা
trend of the period = fashion of the time | সময়ের প্রবণতা
tradesmen = merchants | ব্যবসায়ী
the rapid growth = the spectacular growth | দ্রুত বৃদ্ধি
transport methods = transport modes | পরিবহন পদ্ধতি
technological developments = information technologies | প্রযুক্তিগত উন্নয়ন
take gambles = take chances | ঝুঁকি নেওয়া
techniques = methods = practices | কৌশল, পদ্ধতি
transport mode = means of transport | যাতায়াতের মাধ্যম
test = examination | পরীক্ষা
test = experiment | পরীক্ষা-নিরীক্ষা
to investigate = to analyse | তদন্ত করা, বিশ্লেষণ করা
the most important = major | প্রধান
to give up = to abandon | ত্যাগ করা
2 decades = 20 years | দুই দশক
the most vividly coloured red = the reddest | সবচেয়ে গাঢ় লাল
took = carried | বহন করল
tools = facilities | সরঞ্জাম, সুবিধা
the question = the puzzle | প্রশ্ন, ধাঁধা
transmission = pass along communication channels | সম্প্রচার, সঞ্চালন
transmitted = sent back | প্রেরিত
transmit = sent out | প্রেরণ করা
thin = skinny | পাতলা, রোগা
tragic = sorrowful | মর্মান্তিক
take = receive | গ্রহণ করা
terrible = awful = bad | ভয়ানক
threat = endangered | হুমকি, বিপন্ন
today = current | আজ, বর্তমান
today = now | আজ, এখন
teaching activities = methods | শিক্ষাদান কার্যক্রম
three different types = three separate ways | তিন ধরনের
to copy = to replicate = to reproduce | নকল করা
the world economy = the global economy | বিশ্ব অর্থনীতি
to be sure = to ensure | নিশ্চিত করা
to proceed = to continue | এগিয়ে যাওয়া
total = whole = entire = complete | মোট, সম্পূর্ণ
tell = inform = notify | জানানো
take = pick = choose = select | বেছে নেওয়া
the level of income = the rate of income = the income rate = the income level = the level of revenue = the revenue rate = the revenue level | আয়ের স্তর
the elderly = elderly people = senior citizens | প্রবীণ নাগরিক
the amount of time spent = the time spent | ব্যয়িত সময়
the majority of people = most of the people = most people | অধিকাংশ মানুষ
transport = deliver = carry | পরিবহন করা
to rise = to increase = to grow = to go up | বৃদ্ধি পাওয়া
to decrease = to fall = to reduce = to go down = to drop = to decline | কমে যাওয়া

## U
uncover = reveal | উন্মোচন করা
underestimate = overlook | অবমূল্যায়ন করা
universal = just about everybody | সর্বজনীন
unjust = unfair | অন্যায্য
unemployment = out of work | বেকারত্ব
unlike = a fundamental difference | ভিন্ন, অসদৃশ
unpredictably = erratically | অপ্রত্যাশিতভাবে
understand = recognize | বোঝা
upset = find painful, distressing | মর্মাহত
unnecessary = superfluous = redundant | অপ্রয়োজনীয়
unpleasant = offensive | অপ্রীতিকর
uncommon = unusual | অস্বাভাবিক, বিরল
unknown = not renowned | অজানা, অখ্যাত
unwanted material = waste | বর্জ্য
upgrade = improve | উন্নত করা
unsuccessful = fruitless | ব্যর্থ, নিষ্ফল
unfit = unsuited | অনুপযুক্ত
unexpectedly = without warning = unpredictable | অপ্রত্যাশিতভাবে
unusual = exceptional | ব্যতিক্রমী
uncertain = unsure | অনিশ্চিত
unbiased = impartial = unprejudiced = fair | নিরপেক্ষ
unite = join | একত্রিত হওয়া
unaware = unconscious | অসচেতন
unnecessary = optional | ঐচ্ছিক
unimportant = meaningless | গুরুত্বহীন
untruthful = insincere | অসত্য, কপট
uninteresting = dull | নিরস
usual = ordinary | সাধারণ
unpleasant = unacceptable | অগ্রহণযোগ্য

## V
view = vision | দৃষ্টি, দৃশ্য
valuable = precious | মূল্যবান
views = convictions | মতামত, দৃঢ় বিশ্বাস
views = attitudes | দৃষ্টিভঙ্গি
vibrate = shake | কাঁপা
vacant = unoccupied = empty | খালি
vague = unclear = indistinct = obscure | অস্পষ্ট
vague = ambiguous | দ্ব্যর্থক

## W
world = international | বিশ্ব, আন্তর্জাতিক
working together = coordination | একসাথে কাজ করা, সমন্বয়
worldwide = international | বিশ্বব্যাপী
wider = greater | বিস্তৃততর
water consumption = the amount of water consumed | পানি ব্যবহার
ways of learning = techniques for learning = approaches to learning | শেখার পদ্ধতি
waste = trash = rubbish | আবর্জনা
well known = famous | সুপরিচিত
wholehearted = sincere | আন্তরিক
wise = knowing = smart | জ্ঞানী
water is pumped = pumped with the water | পানি পাম্প করা
wild = stubborn | বন্য, একগুঁয়ে
weak = frail | দুর্বল
work = labor | শ্রম, কাজ
wasteful = extravagant | অপচয়ী
wealth = prosperity = assets | সম্পদ
weary = tired = fatigued = lethargic | ক্লান্ত
wonderful = incredible = splendid = marvelous | চমৎকার
waste output = the amounts of waste | বর্জ্যের পরিমাণ
work for an employer = work for other people | চাকরি করা
wrong = incorrect | ভুল
waste paper = paper that has been thrown away | বাতিল কাগজ
works of art = pieces | শিল্পকর্ম
`;

const VOCAB = (() => {
  const out = [];
  let letter = '';
  for (const line of RAW.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith('## ')) { letter = t.slice(3); continue; }
    const [left, bn = ''] = t.split(' | ');
    const parts = left.split('=').map(s => s.trim()).filter(Boolean);
    out.push({ id: out.length, letter, word: parts[0], syn: parts.slice(1), bn: bn.trim() });
  }
  return out;
})();
