// GRE words (GregMat groups). Format: word = synonym = synonym | বাংলা অর্থ | English meaning | Example sentence
// "## Group N" starts a new group.
const GRE_RAW = `
## Group 1
abound = proliferate = teem = swarm | প্রচুর পরিমাণে থাকা | To exist in great numbers or quantities | The garden abounded with colorful flowers.
amorphous = nebulous = vague = indeterminate | নিরাকার, নির্দিষ্ট আকারহীন | Lacking definite form or shape | The amorphous blob on the slide confused the scientists.
austere = ascetic = severe = stern | কঠোর, অনাড়ম্বর | Strict in manner or appearance; extremely plain | The monk lived an austere life, devoid of worldly pleasures.
belie = contradict = negate = disprove | ভুল ধারণা দেওয়া, মিথ্যা প্রমাণ করা | To give a false impression; to misrepresent | Her cheerful smile belied the sadness she felt within.
capricious = whimsical = fickle = mercurial | খামখেয়ালি | Given to sudden changes of mood or behavior | The weather was capricious, shifting from sunshine to rain in minutes.
cerebral = intellectual = rational = analytical | মস্তিষ্ক সংক্রান্ত, বুদ্ধিবৃত্তিক | Relating to the brain or intellect | The professor's lecture was too cerebral for the average student.
congenial = pleasant = agreeable = compatible | মনোরম, মানানসই | Suitable to one's needs or nature | She found the warm climate and friendly people very congenial.
conspicuous = prominent = noticeable = obvious | সুস্পষ্ট, সহজে চোখে পড়ে এমন | Standing out; attracting attention | The bright red hat made her conspicuous in the crowd.
cursory = hasty = superficial = perfunctory | ভাসাভাসা, তাড়াহুড়ো করে করা | Not thorough or detailed | A cursory glance at the report was not enough to identify the problem.
daunting = intimidating = forbidding = dismaying | ভয় ধরানো, নিরুৎসাহকর | Seeming difficult to deal with; causing fear | The daunting task of climbing the mountain loomed before them.
deify = exalt = glorify = venerate | দেবতার আসনে বসানো | To treat as a god or goddess | Some ancient cultures deified their rulers.
didactic = instructive = preachy = pedantic | উপদেশমূলক, শিক্ষামূলক | Designed or intended to teach, often with excessive moralizing | The didactic novel was full of life lessons.
disseminate = distribute = circulate = propagate | ছড়িয়ে দেওয়া, প্রচার করা | To spread or scatter widely | The organization disseminated information about the upcoming election.
feasible = possible = achievable = practicable | সম্ভবপর, বাস্তবায়নযোগ্য | Capable of being done or carried out | The plan seemed feasible, given enough resources.
flout = defy = disregard = scorn | নিয়ম প্রকাশ্যে অমান্য করা | To openly ignore (a rule, law, or convention) | The rebels flouted the government's curfew.
homogeneous = uniform = consistent = unvarying | সমজাতীয়, একই রকম | Of the same kind or nature | The scientists aimed to create a homogeneous mixture.
humdrum = dull = monotonous = prosaic | একঘেয়ে, বৈচিত্র্যহীন | Lacking excitement or variety; boring | The humdrum routine of his daily life made him restless.
insipid = tasteless = bland = vapid | স্বাদহীন, নীরস | Lacking flavor or interest | The food was disappointingly insipid.
loquacious = talkative = chatty = garrulous | বাচাল | Tending to talk a great deal | The loquacious salesman could talk for hours.
misanthropic = cynical = reclusive = distrustful | মানববিদ্বেষী | Disliking humankind and avoiding society | The misanthropic old man lived alone on the hill.
misnomer = misnaming = malapropism = inaccuracy | ভুল নাম | A wrong or inaccurate name or designation | Calling the whale a fish is a common misnomer.
negligent = careless = lax = remiss | অবহেলাকারী, অসতর্ক | Failing to take proper care of something | He was negligent in his duties and was fired.
obsequious = servile = fawning = sycophantic | অতিভক্ত, চাটুকার | Obedient or attentive to an excessive degree | The obsequious servant bowed and scraped before his master.
placate = appease = pacify = mollify | রাগ শান্ত করা | To make (someone) less angry or hostile | They tried to placate the angry crowd with promises.
proclivity = inclination = tendency = predisposition | ঝোঁক, স্বাভাবিক প্রবণতা | A natural or habitual inclination or tendency | He had a proclivity for getting into trouble.
puerile = childish = immature = juvenile | ছেলেমানুষি | Silly and immature | His puerile jokes annoyed everyone.
quixotic = idealistic = impractical = visionary | অবাস্তব আদর্শবাদী | Extremely idealistic; unrealistic and impractical | His quixotic plan to end world hunger was inspiring but naive.
spendthrift = wasteful = extravagant = profligate | অপব্যয়ী ব্যক্তি | A person who spends money recklessly | The spendthrift heir quickly squandered his inheritance.
taciturn = reserved = silent = uncommunicative | স্বল্পভাষী | Inclined to silence; reserved in speech | The taciturn man rarely spoke.
wary = cautious = careful = watchful | সতর্ক, সাবধান | Feeling or showing caution about possible dangers | The hikers were wary of wild animals in the forest.
## Group 2
adulterate = contaminate = debase = pollute | ভেজাল মেশানো | To make impure by adding a foreign or inferior substance | The unscrupulous merchant adulterated the olive oil with cheaper substitutes.
advocate = champion = proponent = supporter | সমর্থক, প্রবক্তা | A person who publicly supports or recommends a cause | She is a strong advocate for gender equality.
aggrandize = elevate = magnify = enlarge | ক্ষমতা বা মর্যাদা বাড়ানো | Increase the power, prestige, or wealth of | The new CEO sought to aggrandize the company through aggressive acquisitions.
alacrity = eagerness = promptness = swiftness | সাগ্রহ তৎপরতা | Cheerful readiness, promptness, or willingness | She accepted the new assignment with alacrity.
ambivalent = equivocal = mixed = uncertain | দোটানায় থাকা, মিশ্র অনুভূতির | Having mixed feelings or contradictory ideas | He was ambivalent about his feelings towards his ex-girlfriend.
ameliorate = improve = enhance = upgrade | উন্নত করা, ভালো করা | To make something better | The new measures were intended to ameliorate the living conditions of the poor.
amenable = compliant = flexible = receptive | সহজে রাজি হয় এমন, নমনীয় | Open and responsive to suggestion | The new manager was amenable to our suggestions for streamlining the workflow.
anachronistic = outdated = antiquated = archaic | সময়ের সাথে বেমানান, সেকেলে | Belonging to a period other than that being portrayed | The old-fashioned dress looked anachronistic among the modern styles.
audacious = bold = daring = fearless | দুঃসাহসী | Showing a willingness to take bold risks | The audacious plan to climb the summit without oxygen was met with skepticism.
avaricious = greedy = rapacious = covetous | অর্থলোভী | Having an extreme greed for wealth or material gain | The avaricious landlord evicted his tenants without mercy.
banal = trite = hackneyed = commonplace | মামুলি, গতানুগতিক | Lacking originality, freshness, or novelty | The movie's plot was so banal that we left halfway through.
benign = harmless = gentle = kind | নিরীহ, সদয় | Gentle and kindly | The doctor reassured the patient that the tumor was benign.
brazen = bold = shameless = impudent | নির্লজ্জ | Shameless and noticeable | The brazen thief stole the necklace in broad daylight.
calumny = slander = defamation = libel | মিথ্যা অপবাদ | The making of false statements meant to damage someone's reputation | The politician tried to discredit his opponent with vile calumnies.
candid = frank = direct = honest | অকপট, খোলামেলা | Truthful and straightforward | The candidate gave a refreshingly candid interview, admitting past mistakes.
castigate = reprimand = rebuke = scold | কঠোর তিরস্কার করা | To criticize or punish severely | The coach castigated the players for their sloppy performance.
caustic = corrosive = biting = sarcastic | ক্ষয়কারী, তীব্র বিদ্রূপাত্মক | Able to burn or corrode; scathing and critical | Her caustic remarks stung the sensitive young writer.
construe = interpret = understand = deduce | ব্যাখ্যা করা, অর্থ করা | To interpret the meaning of something | The lawyer carefully construed the wording of the contract.
contrite = remorseful = repentant = apologetic | অনুতপ্ত | Feeling or showing sorrow and remorse for a sin or shortcoming | He offered a contrite apology for his hurtful words.
convoluted = complicated = complex = intricate | প্যাঁচালো, জটিল | Extremely complex and difficult to follow | The tax code was so convoluted that even accountants had trouble understanding it.
covet = desire = crave = yearn for | অন্যের জিনিসে লোভ করা | Yearn to possess something belonging to someone else | I covet my neighbor's beautiful garden.
craven = cowardly = timid = pusillanimous | ভীরু, কাপুরুষ | Contemptibly lacking in courage | The craven soldier fled the battlefield.
decorum = propriety = etiquette = decency | শোভনতা, শিষ্টাচার | Behavior in keeping with good taste and propriety | Guests are expected to observe proper decorum at formal dinners.
deft = skillful = adept = dexterous | নিপুণ, চটপটে | Skillful and quick in one's movements | The deft surgeon performed the delicate operation with ease.
demur = object = protest = hesitate | আপত্তি তোলা, ইতস্তত করা | Raise doubts or objections | She initially demurred at the job offer, but later accepted it.
derivative = unoriginal = imitative = borrowed | মৌলিক নয়, অনুকরণমূলক | Not original; obtained from another source | The new movie was criticized for its derivative plot.
desiccate = dehydrate = dry out = shrivel | শুকিয়ে ফেলা | Remove the moisture from something | The hot sun quickly desiccated the plants.
diatribe = rant = tirade = harangue | তীব্র কটু সমালোচনা | A forceful and bitter verbal attack | The politician launched into a diatribe against her opponent.
incredulous = skeptical = disbelieving = doubtful | অবিশ্বাসী, সন্দিহান | Unwilling or unable to believe something | He gave an incredulous laugh when he heard the news.
ingenuous = naive = innocent = artless | সরল, নিষ্কপট | Showing innocence or childlike simplicity | She had an ingenuous charm that was quite endearing.
## Group 3
abate = subside = lessen = diminish | কমে যাওয়া, প্রশমিত হওয়া | To decrease in intensity or amount | The storm finally abated, leaving behind a sense of calm.
abjure = renounce = reject = repudiate | শপথ করে ত্যাগ করা | To formally give up or reject | She abjured her former beliefs and embraced a new philosophy.
anomalous = abnormal = irregular = atypical | অস্বাভাবিক, ব্যতিক্রমী | Deviating from the common standard | The scientist was intrigued by the anomalous results of the experiment.
antipathy = aversion = hostility = dislike | বিদ্বেষ, তীব্র অপছন্দ | Strong feeling of dislike or opposition | The two politicians had a long-standing antipathy towards each other.
arcane = secret = mysterious = esoteric | রহস্যময়, অল্প লোকের জানা | Known or understood by only a few | The arcane rituals of the ancient tribe were shrouded in secrecy.
arduous = difficult = strenuous = laborious | কষ্টসাধ্য | Requiring great effort or labor | The arduous hike to the summit took them all day.
artless = natural = guileless = naive | সরল, ছলনাহীন | Simple and sincere; without deception | Her artless charm endeared her to everyone she met.
ascetic = austere = abstinent = self-denying | তপস্বীসুলভ, সংযমী | Practicing strict self-denial as a spiritual discipline | The ascetic monk lived a life of extreme simplicity and self-discipline.
assuage = soothe = alleviate = mitigate | কষ্ট লাঘব করা | To ease, lessen, or relieve | Her words helped to assuage his fears.
betray = reveal = expose = be disloyal | বিশ্বাসঘাতকতা করা, প্রকাশ করে ফেলা | To break trust; to be disloyal | The spy betrayed his country by selling secrets to the enemy.
bucolic = rustic = pastoral = rural | গ্রামীণ, পল্লিজীবনের | Relating to the countryside; rural | They enjoyed the bucolic charm of the small village.
burgeon = flourish = thrive = expand | দ্রুত বেড়ে ওঠা | To grow or develop rapidly | The town's economy burgeoned with the new factory.
cacophonous = discordant = harsh = dissonant | কর্কশ, শ্রুতিকটু | Unpleasant and jarring mixture of sounds | The cacophonous noise of the construction site was unbearable.
canonize = glorify = venerate = exalt | সন্ত ঘোষণা করা | To declare someone a saint | The church canonized the beloved priest after his death.
censure = condemn = denounce = criticize | কঠোর নিন্দা করা | To express severe disapproval | The senator was censured for her unethical behavior.
chicanery = deceit = trickery = fraud | ছলচাতুরি | Deception or trickery | He used chicanery to win the business deal.
coalesce = fuse = merge = unite | একত্রে মিশে যাওয়া | To come together to form one whole | The smaller factions coalesced into a powerful political party.
cogent = convincing = persuasive = compelling | যুক্তিপূর্ণ, বিশ্বাসযোগ্য | Clear, logical, and persuasive | The lawyer presented a cogent argument in the courtroom.
compelling = forceful = persuasive = irresistible | জোরালো, আকর্ষণীয় | Evoking strong interest or attention | The movie had a compelling plot that kept the audience engaged.
contend = argue = assert = struggle | দাবি করা, লড়াই করা | To maintain or assert; to struggle | They had to contend with severe weather conditions.
copious = plentiful = abundant = profuse | প্রচুর | Large in quantity | The farmer had a copious harvest this year.
cosmopolitan = worldly = sophisticated = diverse | বিশ্বজনীন, নানা সংস্কৃতির সাথে পরিচিত | Broad-minded; familiar with many cultures | The cosmopolitan city was a melting pot of different nationalities.
deference = respect = submission = regard | সম্মানসূচক আনুগত্য | Respectful yielding to the opinion of another | He showed deference to his elders.
desultory = random = aimless = haphazard | উদ্দেশ্যহীন, এলোমেলো | Lacking plan or purpose | Our conversation became desultory as we ran out of things to talk about.
diffident = timid = shy = insecure | লাজুক, আত্মবিশ্বাসহীন | Lacking self-confidence | The diffident student rarely spoke in class.
dilatory = slow = tardy = procrastinating | বিলম্বকারী, গড়িমসি করা | Causing delay; tending to procrastinate | The bureaucracy was frustratingly dilatory in processing our application.
equivocate = prevaricate = be vague = hedge | ঘুরিয়ে-পেঁচিয়ে কথা বলা | To use ambiguous language to avoid commitment | The politician equivocated when asked about his controversial stance.
polarize = divide = split = oppose | বিপরীত দুই দলে ভাগ করা | To cause division into sharply contrasting groups | The issue polarized the community, leading to heated debates.
prodigal = wasteful = extravagant = lavish | অমিতব্যয়ী | Recklessly wasteful or extravagant | The prodigal son squandered his inheritance on frivolous luxuries.
verbose = wordy = long-winded = loquacious | শব্দবহুল | Using too many words | The verbose report could have been condensed into a few pages.
## Group 4
abstain = refrain = desist = forbear | বিরত থাকা | To hold oneself back from something | He decided to abstain from alcohol during the health challenge.
approbation = commendation = sanction = endorsement | অনুমোদন, প্রশংসা | Approval or praise | The new CEO's plan received widespread approbation from the board of directors.
cherish = treasure = adore = revere | সযত্নে লালন করা | To hold dear, to care for lovingly | She cherished the memories of her childhood.
corroborate = confirm = verify = substantiate | প্রমাণ দিয়ে সমর্থন করা | To support with evidence | The witness's testimony corroborated the suspect's alibi.
disparate = distinct = divergent = dissimilar | সম্পূর্ণ ভিন্ন | Fundamentally different | Their ideas were so disparate that they couldn't find common ground.
emulate = imitate = copy = mimic | অনুকরণ করা, সমকক্ষ হওয়ার চেষ্টা করা | To try to match or surpass a model | New writers often try to emulate the style of their literary heroes.
enervate = weaken = debilitate = sap | দুর্বল করা, শক্তি নিঃশেষ করা | To drain of energy or strength | The relentless heat enervated the marathon runners.
ephemeral = transient = fleeting = transitory | ক্ষণস্থায়ী | Lasting for a very short time | The mayfly's life is beautifully ephemeral.
fervid = ardent = zealous = passionate | প্রবল আবেগপূর্ণ | Intensely enthusiastic or passionate | The fervid protestors rallied for days outside the government building.
garrulous = talkative = chatty = loquacious | বকবক করা, অতিভাষী | Excessively talkative | The garrulous old man loved to tell stories about his youth.
incendiary = inflammatory = provocative = seditious | উসকানিমূলক, আগুন লাগানোর | Designed to cause fires or conflict | The politician's incendiary speech sparked outrage.
inimical = hostile = adverse = antagonistic | শত্রুভাবাপন্ন, ক্ষতিকর | Unfriendly or harmful | The two nations had a long history of inimical relations.
intimate = suggest = hint = imply | ইঙ্গিতে জানানো | To communicate delicately or indirectly | She intimated her dissatisfaction with the project, without directly criticizing it.
invigorate = energize = animate = revitalize | সতেজ করা, প্রাণশক্তি জোগানো | To fill with life and energy | The brisk morning walk invigorated her for the day ahead.
mitigate = lessen = alleviate = attenuate | তীব্রতা কমানো | To make less severe or harmful | The new safety measures helped to mitigate the risks of accidents.
obsolete = outdated = antiquated = archaic | অপ্রচলিত | No longer produced or used | The typewriter is now an obsolete piece of technology.
opaque = impenetrable = nontransparent = obscure | অস্বচ্ছ, দুর্বোধ্য | Not transparent; difficult to understand | The legal document was filled with opaque jargon.
paradigmatic = exemplary = prototypical = quintessential | আদর্শ দৃষ্টান্তমূলক | Serving as a typical example | The scientific experiment is a paradigmatic example of rigorous methodology.
pedantic = meticulous = scrupulous = fussy | খুঁটিনাটি নিয়ে পাণ্ডিত্য দেখানো | Excessively concerned with minor details | The professor's pedantic lectures bored his students.
placid = calm = serene = tranquil | শান্ত, ধীরস্থির | Not easily upset or excited | The lake surface was placid in the early morning light.
polemical = controversial = contentious = disputatious | বিতর্কমূলক | Causing debate or argument | His polemical essays sparked fierce discussion.
precipitate = hasty = rash = impetuous | হঠকারী, না ভেবে তাড়াহুড়োয় করা | Done with undue speed and without careful thought | The company's precipitate decision to downsize led to chaos.
profundity = depth = insight = wisdom | জ্ঞানের গভীরতা | Great depth of knowledge or thought | The philosopher's work was admired for its profundity.
prophetic = predictive = visionary = prescient | ভবিষ্যদ্বাণীমূলক | Foreseeing or predicting the future | Her prophetic words about the changing climate proved all too true.
prudent = wise = sensible = judicious | বিচক্ষণ, দূরদর্শী | Showing care and thought for the future | It was prudent of them to save money for their retirement.
punctilious = meticulous = scrupulous = exacting | খুঁটিনাটিতে অতি যত্নশীল | Showing great attention to detail | She was a punctilious editor, catching every typographical error.
recondite = obscure = arcane = abstruse | দুর্বোধ্য, গূঢ় | Little known or difficult to understand | His thesis explored a recondite area of philosophy.
scrupulous = ethical = principled = conscientious | নীতিবান, বিবেকবান | Careful to do what is morally right | The scrupulous accountant followed all regulations to the letter.
tranquil = peaceful = calm = serene | শান্তিপূর্ণ, নিরিবিলি | Free from disturbance, quiet | The tranquil lake at sunset was a perfect place for reflection.
vacillate = waver = fluctuate = oscillate | দ্বিধায় দোলা | To be indecisive | He vacillated between two choices, unable to make up his mind.
## Group 5
aloof = distant = detached = remote | নির্লিপ্ত, দূরে থাকা | Reserved, withdrawn | The aloof professor rarely interacted with students outside of class.
clangor = clamor = racket = uproar | ঝনঝন শব্দ, কোলাহল | Loud, harsh noise | The clangor of construction work made it difficult to concentrate.
conventional = traditional = customary = orthodox | প্রচলিত, প্রথাগত | Conforming to standards | The wedding followed conventional religious practices.
debunk = expose = disprove = discredit | মিথ্যা প্রমাণ করে ফাঁস করা | To reveal as false | The documentary debunked the conspiracy theories surrounding the event.
diminutive = tiny = petite = miniature | অতি ক্ষুদ্রাকার | Very small | The diminutive kitten fit in the palm of her hand.
discernible = detectable = noticeable = observable | উপলব্ধিযোগ্য, দেখা যায় এমন | Able to be seen or understood | A discernible change in her behavior raised concerns.
enigmatic = mysterious = puzzling = inscrutable | রহস্যময় | Difficult to understand | Her enigmatic smile left everyone wondering what she was thinking.
estranged = alienated = isolated = separated | সম্পর্কচ্ছিন্ন | No longer close | The siblings became estranged after a bitter argument.
extravagant = lavish = excessive = wasteful | বাহুল্যময়, অতি বিলাসী | Overly luxurious or expensive | The extravagant party featured exotic food and rare wines.
fanciful = imaginative = whimsical = unrealistic | কাল্পনিক | Unreal, based on fantasy | The child's fanciful stories about fairies entertained everyone.
frivolous = silly = trivial = unimportant | তুচ্ছ, গুরুত্বহীন | Lacking seriousness | She wasted time on frivolous pursuits instead of studying.
heterogeneous = diverse = varied = mixed | বিবিধ উপাদানে গঠিত | Made up of different elements | The heterogeneous population of the city reflected its multicultural history.
imperious = commanding = domineering = arrogant | কর্তৃত্বপরায়ণ, উদ্ধত | Haughty, acting superior | The imperious boss gave orders without considering others' opinions.
impertinent = rude = disrespectful = insolent | বেয়াদব, ধৃষ্ট | Bold, inappropriate | The student's impertinent remark earned him a detention.
invasive = intrusive = interfering = encroaching | আগ্রাসী, অনধিকার প্রবেশকারী | Spreading harmfully | The invasive species of plant threatened the native ecosystem.
irresolute = indecisive = wavering = hesitant | সিদ্ধান্তহীন | Unsure, unable to decide | His irresolute nature made it difficult for him to make choices.
laudable = praiseworthy = commendable = admirable | প্রশংসনীয় | Deserving of praise | The volunteer's laudable efforts were recognized by the community.
lax = careless = negligent = slack | শিথিল, ঢিলেঢালা | Not strict or attentive | The lax security measures at the airport were concerning.
marginalize = exclude = isolate = relegate | প্রান্তিক করে দেওয়া | Treat as unimportant | The new policies marginalized certain groups within society.
panache = flair = style = flamboyance | জাঁকালো আত্মবিশ্বাসী ভঙ্গি | Confidence and elegance | The actor carried himself with great panache.
plodding = slow = laborious = tedious | ধীর ও ক্লান্তিকর | Moving heavily | The plodding pace of the work made progress frustrating.
prosaic = ordinary = dull = commonplace | কল্পনাহীন, সাদামাটা | Lacking imagination | The prosaic writing style failed to inspire the reader.
remedial = corrective = restorative = rectifying | প্রতিকারমূলক | Fixing problems | The student needed remedial math classes to catch up.
restive = restless = uneasy = agitated | অস্থির, অধীর | Unable to relax | The restive crowd grew impatient while waiting in line.
sporadic = occasional = infrequent = irregular | বিক্ষিপ্ত, মাঝে মাঝে ঘটা | Happening at intervals | There were sporadic bursts of rain throughout the day.
stigmatize = disgrace = shame = discredit | কলঙ্কিত করা | Mark with disapproval | People with mental health issues are often stigmatized.
undermine = weaken = sabotage = subvert | গোপনে দুর্বল করা | Damage secretly | The scandal undermined the politician's reputation.
utterly = completely = absolutely = totally | সম্পূর্ণভাবে | To the fullest extent | The news utterly devastated her.
weary = tired = exhausted = fatigued | ক্লান্ত | Drained of energy | After the long hike, the travelers were weary.
zealous = enthusiastic = passionate = fervent | অতি উৎসাহী | Full of ardor, devoted | The zealous activist worked tirelessly for the cause.
## Group 6
admonish = reprove = rebuke = scold | সতর্ক করে ভর্ৎসনা করা | To warn or reprimand firmly | The teacher admonished the student for skipping class.
aesthetic = artistic = tasteful = refined | নান্দনিক, সৌন্দর্যবিষয়ক | Concerned with beauty or its appreciation | Her home décor has a very refined aesthetic.
affectation = pretense = pose = sham | কৃত্রিম আচরণ, ভান | Artificial behavior to impress | His use of obscure vocabulary was seen as mere affectation.
alleviate = ease = reduce = mitigate | উপশম করা | To make less severe | The medication helped alleviate her chronic pain.
analogous = similar = comparable = parallel | সদৃশ, তুলনীয় | Comparable in certain respects | The situation was analogous to what had happened a year ago.
bolster = support = reinforce = boost | মজবুত করা, সমর্থন জোগানো | To strengthen or prop up | The new research bolstered the existing theory.
chauvinistic = jingoistic = biased = bigoted | উগ্র জাত্যভিমানী | Excessively or aggressively patriotic | The politician made several chauvinistic remarks in his speech.
connoisseur = expert = aficionado = savant | সমঝদার, রসজ্ঞ | An expert judge in matters of taste | The art dealer was a renowned connoisseur of Renaissance paintings.
dissemble = conceal = feign = mask | আসল উদ্দেশ্য লুকানো | To hide true motives or feelings | She tried to dissemble her disappointment when she didn't get the job.
dogged = tenacious = resolute = persistent | নাছোড়বান্দা | Showing persistent determination | His dogged pursuit of the truth finally paid off.
dupe = deceive = trick = fool | ধোঁকা দেওয়া | To mislead or deceive | The con artist managed to dupe several investors out of their money.
empirical = observational = factual = firsthand | পর্যবেক্ষণলব্ধ, অভিজ্ঞতাভিত্তিক | Based on observation or experience | Scientists rely on empirical evidence to support their theories.
engender = generate = cause = produce | জন্ম দেওয়া, সৃষ্টি করা | To give rise to or cause | His careless actions could engender further problems.
entitled = privileged = arrogant = spoiled | বিশেষ সুবিধা প্রাপ্য মনে করে এমন | Believing oneself superior and deserving of special treatment | His entitled attitude made him unpopular with his colleagues.
pertinacious = stubborn = determined = resolute | একগুঁয়ে, দৃঢ়প্রতিজ্ঞ | Holding firmly to an opinion or purpose | The detective was pertinacious in his pursuit of the suspect.
presumptuous = arrogant = audacious = bold | সীমা ছাড়ানো, ধৃষ্টতাপূর্ণ | Overstepping boundaries, excessively forward | It was presumptuous of him to assume he'd get the promotion without applying.
probity = integrity = honesty = uprightness | সততা | Strong moral principles | The judge was known for her unquestionable probity.
proliferate = multiply = spread = increase | দ্রুত সংখ্যায় বাড়া | To grow or reproduce rapidly | Rumors about the scandal proliferated throughout the town.
specious = deceptive = misleading = false | আপাতসত্য কিন্তু ভুল | Superficially plausible, but actually wrong | The lawyer presented a specious argument, but the jury wasn't fooled.
spurious = false = fake = counterfeit | মেকি, জাল | Not genuine | The market was flooded with spurious designer goods.
subjective = personal = biased = opinionated | ব্যক্তিনিষ্ঠ | Based on feelings/opinions, not facts | His review of the movie was highly subjective.
subvert = undermine = sabotage = overthrow | প্রতিষ্ঠিত ব্যবস্থা ধ্বংস করা | To undermine authority or established system | The rebels sought to subvert the government.
timorous = fearful = timid = meek | ভীতু | Showing nervousness or fear | The timorous child hid behind his mother's legs.
tortuous = winding = twisting = complex | আঁকাবাঁকা, প্যাঁচানো | Full of twists, turns; complex | The tortuous mountain road was difficult to navigate.
tractable = manageable = docile = compliant | সহজে বশ মানে এমন | Easy to control or influence | The new software was surprisingly tractable for beginners.
transient = temporary = fleeting = short-lived | অস্থায়ী, অল্প সময়ের | Lasting only a short time | The beauty of a rainbow is transient.
ubiquitous = omnipresent = widespread = common | সর্বত্র বিদ্যমান | Found everywhere | Smartphones have become ubiquitous in modern society.
underscore = emphasize = highlight = stress | গুরুত্ব দিয়ে তুলে ধরা | To draw attention to or emphasize | The speaker underscored the importance of teamwork.
venal = corrupt = dishonest = bribable | ঘুষখোর, দুর্নীতিপরায়ণ | Susceptible to bribery | The venal politician accepted bribes in exchange for favors.
venerate = respect = revere = honor | গভীর শ্রদ্ধা করা | To regard with deep respect and awe | The saint is venerated by followers of the religion.
## Group 7
appease = placate = pacify = mollify | দাবি মেনে তুষ্ট করা | To calm or satisfy, especially by giving in to demands | She tried to appease her angry coworker by offering to take on extra work.
arbitrary = capricious = whimsical = random | স্বেচ্ছাচারী, যুক্তিহীন | Based on personal whim or chance, without reason | The judge's decision seemed arbitrary and unfair.
archaic = antiquated = obsolete = outdated | প্রাচীন, সেকেলে | Very old or old-fashioned | The museum displayed archaic tools from a bygone era.
clamorous = noisy = vociferous = boisterous | কোলাহলপূর্ণ | Loud and insistent | The clamorous crowd demanded the politician's attention.
dearth = scarcity = lack = paucity | অভাব, ঘাটতি | A shortage or inadequate supply | The dearth of rain led to a poor harvest.
explicable = understandable = comprehensible = clear | ব্যাখ্যাযোগ্য | Able to be explained or justified | The scientist provided an explicable theory behind the phenomenon.
hyperbole = exaggeration = overstatement = embellishment | অতিশয়োক্তি | Extravagant or excessive emphasis | The politician's speech was filled with hyperbole and empty promises.
immutable = unchangeable = fixed = permanent | অপরিবর্তনীয় | Not able to be changed | The laws of physics are considered immutable.
indefatigable = tireless = inexhaustible = persistent | অক্লান্ত | Incapable of becoming tired | The indefatigable athlete trained for hours each day.
indolent = lazy = slothful = idle | অলস | Disliking work or effort | The indolent student failed to complete his assignments.
insular = narrow-minded = provincial = isolated | সংকীর্ণমনা, বিচ্ছিন্ন | Limited in outlook or experience | The insular community was resistant to new ideas.
intransigent = uncompromising = inflexible = stubborn | আপসহীন | Refusing to change one's position | The intransigent negotiator refused to budge on any point.
intrepid = fearless = bold = courageous | নির্ভীক | Unafraid, daring | The intrepid explorer ventured into uncharted territory.
irreverent = disrespectful = impious = flippant | অশ্রদ্ধাশীল | Lacking proper respect or seriousness | His irreverent jokes offended the religious leaders.
loathe = hate = despise = abhor | তীব্র ঘৃণা করা | Feel intense dislike or disgust | She loathes dishonesty and deceit.
malign = slander = defame = vilify | কুৎসা রটানো | Speak harmful untruths about | The politician tried to malign his opponent with false accusations.
malleable = pliable = adaptable = shapeable | সহজে গড়া যায় এমন, নমনীয় | Easily shaped or influenced | Children's minds are malleable and easily molded.
neophyte = novice = beginner = newcomer | নবিশ, শিক্ষানবিশ | A person new to a subject or activity | He was a neophyte in the field of computer science.
plastic = moldable = flexible = adaptable | সহজে আকার দেওয়া যায় এমন | Easily shaped or influenced | The artist worked with plastic materials to create her sculptures.
platitude = cliché = truism = banality | বহু ব্যবহৃত মামুলি উক্তি | A trite or overused remark | The speaker's presentation was filled with boring platitudes.
prescient = prophetic = visionary = farsighted | ভবিষ্যৎ আগে থেকে বোঝে এমন, দূরদর্শী | Having foresight or knowledge of future events | The author's prescient novel seemed to predict current technological advancements.
pristine = unspoiled = immaculate = perfect | আদি ও অকৃত্রিম, নিখুঁত | In its original condition, pure | The hikers discovered a pristine lake hidden in the mountains.
reproach = criticize = rebuke = scold | তিরস্কার করা | Express disapproval or disappointment | The teacher reproached the student for his disruptive behavior.
robust = strong = healthy = vigorous | বলিষ্ঠ, মজবুত | Sturdy and powerful in form | The economy showed robust growth despite the challenges.
salubrious = healthful = wholesome = beneficial | স্বাস্থ্যকর | Promoting health | The salubrious mountain air helped him recover from his illness.
sanction = approve = endorse = authorize | আনুষ্ঠানিক অনুমোদন দেওয়া | Give official permission or approval | The government sanctioned the construction of the new highway.
sedulous = diligent = assiduous = industrious | অধ্যবসায়ী, পরিশ্রমী | Persistent and hardworking | The sedulous student spent hours diligently studying for the exam.
soporific = sleep-inducing = drowsy = monotonous | ঘুমপাড়ানি | Tending to cause sleep | The professor's soporific lecture put the students to sleep.
stern = strict = severe = uncompromising | কড়া, কঠোর | Firm and unyielding | The stern teacher demanded absolute obedience from her students.
tendentious = biased = slanted = partisan | পক্ষপাতমূলক | Expressing a strong opinion or point of view | The tendentious news report favored one political party over the other.
## Group 8
accentuate = highlight = stress = underscore | জোর দিয়ে ফুটিয়ে তোলা | Emphasize or intensify | The red dress accentuated her fiery personality.
conjectural = speculative = hypothetical = theoretical | অনুমাননির্ভর | Based on guesswork or incomplete evidence | The detective's theory about the crime was purely conjectural.
convivial = festive = sociable = jovial | আমুদে, উৎসবমুখর | Friendly and enjoyable | The party had a convivial atmosphere with lively music and good company.
decadent = corrupt = degenerate = dissolute | নৈতিকভাবে অধঃপতিত | Characterized by moral decline | The decadent lifestyle of the aristocracy led to their downfall.
egregious = outrageous = flagrant = glaring | মারাত্মক রকম খারাপ | Shockingly bad | The egregious error on the financial report caused a scandal.
evanescent = fleeting = transient = ephemeral | দ্রুত মিলিয়ে যায় এমন | Disappearing quickly | The beauty of the sunset was evanescent.
flamboyant = ostentatious = showy = extravagant | জমকালো, চটকদার | Extravagantly colorful or showy | The singer's flamboyant outfits always made a statement.
forestall = prevent = hinder = avert | আগেভাগে ঠেকানো | Act before to prevent something | The company took measures to forestall any potential lawsuits.
gainsay = contradict = deny = oppose | অস্বীকার করা, বিরুদ্ধে বলা | Speak against or deny | No one could gainsay the evidence presented in court.
galvanize = excite = stimulate = rouse | চাঙ্গা করে কাজে নামানো | Shock or excite into action | The inspirational speech galvanized the crowd into action.
indiscriminate = random = haphazard = unselective | বাছবিচারহীন | Done without careful judgment | The hurricane caused indiscriminate damage across the region.
innocuous = harmless = inoffensive = safe | নিরীহ, ক্ষতিহীন | Not harmful or offensive | The innocuous comment sparked a heated debate.
momentary = brief = fleeting = transitory | মুহূর্তকালীন | Lasting for a very short time | The power outage was only momentary.
mundane = ordinary = dull = routine | নিত্যনৈমিত্তিক, সাধারণ | Lacking interest or excitement | She was tired of her mundane daily routine.
nettlesome = irritating = annoying = vexing | বিরক্তিকর | Causing annoyance, irritation | The nettlesome buzzing of the mosquito kept him awake.
nullify = invalidate = cancel = negate | বাতিল করা | Make legally null and void | The contract was nullified due to a breach of terms.
obviate = prevent = preclude = remove | প্রয়োজন দূর করা | Remove (a need or difficulty) | The new safety measures obviate the need for additional security personnel.
omnipresent = ubiquitous = pervasive = widespread | সর্বব্যাপী | Present everywhere | The feeling of being watched was omnipresent.
oust = expel = remove = evict | পদ থেকে তাড়ানো | Drive out or expel from a position | The corrupt politician was ousted from office.
palpable = tangible = noticeable = perceptible | স্পর্শযোগ্য, স্পষ্ট অনুভূত | Able to be touched or felt | The tension in the room was palpable.
perfidy = treachery = deceit = betrayal | বিশ্বাসঘাতকতা | Deceitfulness or untrustworthiness | The act of perfidy destroyed their friendship.
profuse = abundant = plentiful = copious | অঢেল, অজস্র | (Especially of something offered or discharged) exuberantly plentiful; abundant | The profuse sweating was a sign of heat exhaustion.
pugnacious = combative = aggressive = belligerent | ঝগড়াটে, লড়াকু | Eager or quick to argue or fight | The pugnacious boxer was always ready for a challenge.
sagacious = wise = intelligent = shrewd | প্রজ্ঞাবান | Having or showing good judgment | The sagacious leader made a sound decision during the crisis.
sanguine = optimistic = positive = hopeful | আশাবাদী | Optimistic in a difficult situation | He had a sanguine outlook on life, even in the face of adversity.
scant = limited = scarce = meager | অপ্রতুল, সামান্য | Barely sufficient or adequate | Food supplies were scant after the natural disaster.
skullduggery = trickery = dishonesty = underhandedness | অসাধু গোপন কারসাজি | Underhanded or unscrupulous behavior | The politician was accused of skullduggery.
trivial = unimportant = minor = insignificant | তুচ্ছ | Of little value or importance | Don't get bogged down by trivial matters.
utilitarian = practical = functional = pragmatic | উপযোগিতামূলক, ব্যবহারিক | Designed to be useful rather than beautiful | The building had a utilitarian design.
vapid = dull = uninteresting = lifeless | নিষ্প্রাণ, নীরস | Offering nothing stimulating | The vapid conversation made her wish she was somewhere else.
## Group 9
boorish = churlish = unrefined = loutish | অভদ্র, গেঁয়ো | Rude or unmannerly | The boorish guest insulted the host's cooking.
brook = tolerate = endure = abide | সহ্য করা, মেনে নেওয়া | To put up with or allow | I will not brook any disrespect towards my family.
circumspect = prudent = cautious = wary | সতর্ক, সাবধানী | Careful to consider potential consequences | A circumspect investor researches thoroughly before buying stocks.
comity = civility = courtesy = harmony | পারস্পরিক সৌজন্য | Mutual respect and fellowship | Nations should strive for comity to resolve disputes peacefully.
commensurate = proportional = equivalent = corresponding | সমানুপাতিক, সংগতিপূর্ণ | In proportion to; corresponding in size or degree | The salary should be commensurate with the candidate's experience.
cordial = friendly = warm = affable | আন্তরিক | Sincere and heartfelt | We received a cordial welcome from our new neighbors.
deleterious = injurious = detrimental = noxious | ক্ষতিকর | Harmful or damaging | Smoking has a deleterious effect on health.
dichotomy = division = bifurcation = separation | দ্বিবিভাজন, দুই বিপরীতের পার্থক্য | A contrast between two opposing things | There is a dichotomy between theory and practice.
edify = enlighten = instruct = educate | নৈতিক বা মানসিক উন্নতি ঘটানো | Improve morally or intellectually | The documentary was made to edify the public about climate change.
felicitous = apt = well-chosen = opportune | যথোপযুক্ত, সময়োপযোগী | Suitable or well-timed; bringing happiness | She made a felicitous remark that diffused the tension.
erudite = scholarly = learned = knowledgeable | পণ্ডিত, জ্ঞানগর্ভ | Possessing extensive knowledge | The professor was known for his erudite lectures.
fecund = fertile = fruitful = prolific | উর্বর, ফলপ্রসূ | Capable of producing abundantly | The fecund soil yielded a bountiful harvest.
feeble = frail = weak = enervated | দুর্বল | Lacking strength | The patient was still feeble after the surgery.
forbear = refrain = abstain = desist | নিজেকে সংবরণ করা, বিরত থাকা | Hold back from doing something | They agreed to forbear from criticizing each other in public.
haphazard = random = disorganized = unsystematic | এলোমেলো, পরিকল্পনাহীন | Lacking any order or plan | The haphazard arrangement of books made the library difficult to navigate.
hodgepodge = mixture = jumble = medley | জগাখিচুড়ি | A mixed, confused collection | The attic was filled with a hodgepodge of old toys and furniture.
impede = hinder = obstruct = hamper | বাধা দেওয়া | Slow the progress of; create obstacles | The roadblock impeded the flow of traffic.
impetuous = impulsive = rash = hasty | আবেগের বশে হঠকারী | Acting without careful thought | Her impetuous decision led to regrettable consequences.
irascible = irritable = short-tempered = volatile | বদমেজাজি | Easily angered | The irascible manager was prone to angry outbursts.
mercenary = greedy = materialistic = venal | শুধু অর্থের জন্য কাজ করে এমন | Motivated solely by financial gain | The mercenary soldier fought for whoever paid the highest price.
meticulous = precise = thorough = scrupulous | অতি যত্নশীল, পুঙ্খানুপুঙ্খ | Paying great attention to detail | The scientist kept meticulous records of her experiments.
mordant = caustic = biting = sarcastic | তীক্ষ্ণ বিদ্রূপাত্মক | Sharply critical or hurtful | The movie critic was known for her mordant reviews.
outstrip = exceed = surpass = outdo | ছাড়িয়ে যাওয়া | Go beyond or do better than | The company's growth outstripped all expectations.
precarious = risky = uncertain = unstable | অনিশ্চিত, ঝুঁকিপূর্ণ | Not secure; dangerously likely to fall | The bridge looked precarious and ready to collapse.
quirky = unusual = eccentric = unconventional | অদ্ভুত, খেয়ালি | Peculiar or odd | Her quirky sense of humor made her stand out.
repudiate = reject = deny = renounce | প্রত্যাখ্যান করা, অস্বীকার করা | Refuse to accept or acknowledge | They repudiated the allegations made against them.
tact = diplomacy = discretion = sensitivity | বিচক্ষণ ব্যবহারকৌশল | Skill in dealing with people without causing offense | The diplomat handled the delicate situation with tact.
trifling = trivial = insignificant = unimportant | নগণ্য | Of little value or consequence | Don't waste your time on trifling matters.
turbulent = chaotic = disorderly = agitated | উত্তাল, অশান্ত | In a state of violent disturbance | The turbulent weather delayed our flight.
## Group 10
acumen = perspicacity = shrewdness = acuity | তীক্ষ্ণ বুদ্ধি | Sharpness of mind or insight | The detective's acumen led him to identify the culprit quickly.
antithesis = opposite = converse = contrary | সম্পূর্ণ বিপরীত | The direct opposite of something | His generosity was the antithesis of his brother's selfishness.
ascribe = attribute = impute = assign | কোনো কারণের ফল বলে গণ্য করা | To regard as coming from a source | The success of the project was ascribed to the team's hard work.
befuddled = confused = muddled = perplexed | হতবুদ্ধি, বিভ্রান্ত | To be utterly confused or perplexed | The complicated instructions befuddled the new employee.
eschew = avoid = shun = abstain | সচেতনভাবে এড়িয়ে চলা | To deliberately stay away from | She tried to eschew foods high in sugar.
esoteric = abstruse = obscure = arcane | গূঢ়, অল্প কিছু লোকের বোধ্য | Understood by or meant for a select few | The philosopher's writings were filled with esoteric references.
evasive = dodging = equivocal = elusive | এড়িয়ে যাওয়া স্বভাবের | Tending to avoid direct answers | The politician gave an evasive answer when asked about the scandal.
exculpate = absolve = exonerate = vindicate | দোষমুক্ত করা | To clear from a charge of guilt or blame | The evidence exculpated the suspect.
expedite = accelerate = hasten = quicken | ত্বরান্বিত করা | To make happen sooner or more efficiently | The team worked hard to expedite the project's completion.
fastidious = meticulous = scrupulous = exacting | খুঁতখুঁতে | Attentive to detail, hard to please | She was a fastidious housekeeper, ensuring that everything was spotless.
feign = simulate = pretend = affect | ভান করা | To make a false show of (feeling, state) | He feigned illness to get out of work.
furtive = secretive = sly = surreptitious | চোরাগোপ্তা, লুকিয়ে করা | Attempting to avoid notice because of guilt | The thief made a furtive glance around before entering the building.
hamper = hinder = obstruct = impede | ব্যাহত করা | To interfere with or hold back movement/progress | The heavy rain hampered the rescue efforts.
indispensable = essential = crucial = vital | অপরিহার্য | Absolutely necessary | A good dictionary is an indispensable tool for a writer.
lament = mourn = grieve = bemoan | শোক প্রকাশ করা, বিলাপ করা | To feel or express deep sorrow or regret | She lamented the loss of her beloved pet.
myopic = short-sighted = unimaginative = narrow-minded | অদূরদর্শী | Lacking foresight or intellectual insight | The company's myopic focus on short-term profits led to its downfall.
nonchalant = casual = unconcerned = indifferent | উদাসীন, নিরুদ্বেগ | Feeling or appearing relaxed and calm | His nonchalant attitude towards the exam worried his parents.
partial = biased = prejudiced = incomplete | পক্ষপাতদুষ্ট, আংশিক | Favoring one side, or incomplete/unfinished | The judge was accused of being partial towards the defendant.
pensive = thoughtful = reflective = meditative | চিন্তামগ্ন | Engaged in deep or serious thoughtfulness | She sat in a pensive mood, contemplating her future.
portend = foreshadow = foretell = signify | অশুভ পূর্বাভাস দেওয়া | To be a sign or warning of (a likely event) | The dark clouds portended a storm.
provincial = unsophisticated = parochial = narrow-minded | মফস্বলি, সংকীর্ণ দৃষ্টির | Limited in outlook; narrow and unsophisticated | Her provincial views made her resistant to new ideas.
rudimentary = basic = elementary = primitive | প্রাথমিক, অপরিণত | Limited to basic principles; undeveloped | He had only a rudimentary understanding of the subject.
salutary = beneficial = healthful = wholesome | উপকারী, হিতকর | Producing good effects; health-promoting | The salutary benefits of exercise are well known.
sever = cut off = separate = divide | বিচ্ছিন্ন করা, কেটে ফেলা | To completely cut off or divide | The two countries severed diplomatic ties.
slight = small = minor = trivial | সামান্য, অল্প | Small in amount/degree; unimportant | He felt a slight pain in his chest.
somnolent = drowsy = sleepy = lethargic | নিদ্রালু | Inclined to sleep; drowsy | The warm weather made everyone somnolent.
stoic = impassive = unemotional = forbearing | সুখ-দুঃখে অবিচল | Enduring hardship without showing pain or emotion | The injured soldier remained stoic throughout the ordeal.
supersede = displace = replace = supplant | পুরোনোর জায়গা নেওয়া | To take the place of; to replace with something newer | This new technology will eventually supersede the old methods.
tout = promote = advertise = praise | ফলাও করে প্রচার করা | To try to sell (things) by publicizing them | The company was touting its new product as revolutionary.
wane = decrease = diminish = fade | ক্ষীণ হওয়া, কমা | To decrease in size, intensity, or power | The moon began to wane as the sun rose.
## Group 11
abhor = detest = loathe = despise | ঘৃণা করা | To regard with disgust and hatred | I abhor the cruelty that some people inflict on animals.
boisterous = rambunctious = uproarious = clamorous | হইচইপূর্ণ | Noisy, energetic, and cheerful | The crowd at the football game grew boisterous as their team scored a touchdown.
chivalrous = courteous = gallant = valiant | নারীর প্রতি সৌজন্যশীল, বীরোচিত | (Especially of a man) courteous and attentive to women | The chivalrous knight opened the door for the princess.
churlish = rude = surly = ill-mannered | রূঢ়, অমার্জিত | Rude in a mean-spirited and surly way | The waiter's churlish behavior made for an unpleasant dining experience.
clandestine = covert = furtive = surreptitious | গোপন, বেআইনি বলে লুকানো | Kept secret, especially because illicit | They held clandestine meetings in the forest to plot the rebellion.
complacent = self-satisfied = smug = unconcerned | আত্মতুষ্ট | Showing uncritical satisfaction with oneself | The complacent athlete didn't train hard enough and lost the competition.
cumbersome = unwieldy = awkward = bulky = burdensome | ভারী ও বেঢপ, সামলানো কঠিন | Large or heavy, difficult to carry or use | The cumbersome package was difficult to lift.
debilitating = weakening = enfeebling = crippling | দুর্বল করে দেয় এমন | Causing weakness or incapacity | The debilitating illness left her unable to work.
deliberate = intentional = calculated = purposeful | ইচ্ছাকৃত | Done consciously and intentionally | The detective took deliberate steps to examine the crime scene.
droll = whimsical = quaint = amusing | মজার, কৌতুকপূর্ণ | Curious or unusual in a way that provokes amusement | He told a droll story that had everyone laughing.
eccentric = unconventional = quirky = peculiar | উদ্ভট, খামখেয়ালি | Deviating from normal or usual behavior | The eccentric artist's work was full of strange and wonderful images.
fractious = irritable = quarrelsome = unruly | খিটখিটে, অবাধ্য | Easily irritated and likely to complain | The fractious children argued throughout the entire car trip.
limpid = clear = lucid = transparent | স্বচ্ছ, সহজবোধ্য | Free of obscurity, easily understood | The limpid water of the mountain stream sparkled in the sunlight.
mawkish = sentimental = maudlin = cloying | ন্যাকা আবেগপূর্ণ | Overly sentimental in an insincere way | The mawkish love story made me cringe.
obeisance = deference = homage = respect | প্রণতি, গভীর শ্রদ্ধা নিবেদন | A gesture expressing deep respect | The servant gave a deep obeisance to the king.
ostentatious = pretentious = showy = flamboyant | লোকদেখানো | Designed to impress or attract notice | The celebrity's ostentatious mansion was filled with gold and marble.
panacea = cure-all = elixir = remedy | সর্বরোগের ওষুধ | A solution for all problems or difficulties | There is no panacea for all of life's troubles.
perfunctory = cursory = mechanical = superficial | দায়সারা | Carried out with minimal effort | The inspector gave the machine a perfunctory glance.
perilous = dangerous = hazardous = risky | বিপদসংকুল | Full of danger or risk | The perilous trek up the mountain was treacherous.
pervasive = widespread = prevalent = ubiquitous | সর্বত্র ছড়ানো | Spreading widely throughout an area | There's a pervasive sense of hopelessness in the town.
preclude = prevent = hinder = obstruct | আগে থেকে অসম্ভব করে দেওয়া | Prevent from happening | Lack of resources precluded them from finishing the project.
predilection = preference = partiality = fondness | বিশেষ পছন্দ | A special liking for something | She had a predilection for spicy food.
rapacious = greedy = avaricious = predatory | লোলুপ, লুণ্ঠনপ্রবণ | Aggressively greedy or grasping | The rapacious corporation devoured smaller businesses.
relish = enjoy = savor = delight in | তৃপ্তির সাথে উপভোগ করা | To greatly enjoy | I relish a good cup of coffee in the morning.
satirical = mocking = ironic = sardonic | ব্যঙ্গাত্মক | Using sarcasm or ridicule to expose folly | The satirical play lampooned the government.
sham = fake = bogus = counterfeit | ভুয়া | False, not genuine | The so-called miracle cure turned out to be a sham.
skirt = avoid = evade = circumvent | পাশ কাটিয়ে যাওয়া | Go around or to the side of something | The politician skillfully skirted all the tough questions.
sluggish = slow = lethargic = inert | মন্থর | Slow-moving or inactive | The sluggish traffic made me late for work.
spartan = austere = simple = frugal | আরাম-আয়েশহীন, অতি সাদাসিধে | Marked by simplicity and lack of luxury | The soldier led a spartan lifestyle in the barracks.
truculent = aggressive = defiant = belligerent | মারমুখী | Eager or quick to argue or fight | He had a reputation for being a truculent bully.
## Group 12
acrimonious = rancorous = hostile = vitriolic | তিক্ততাপূর্ণ | Filled with bitterness and resentment | Their divorce proceedings turned acrimonious, filled with accusations.
belligerent = combative = pugnacious = warlike | যুদ্ধংদেহী | Aggressive and ready to fight | The belligerent nation threatened its neighbors with invasion.
beneficent = altruistic = philanthropic = magnanimous | পরোপকারী, দয়ালু | Kind, generous, doing good | The beneficent foundation funded scholarships for many students.
canny = shrewd = astute = judicious | চতুর, হিসেবি | Clever, careful, showing good judgment | The canny investor made a fortune in the stock market.
cavalier = dismissive = offhand = haughty | বেপরোয়া ও উদ্ধত | Careless and showing arrogant disregard | His cavalier attitude towards the project angered his team.
distressed = troubled = anguished = upset | দুঃখ-কষ্টে পীড়িত | Suffering from anxiety or sorrow | The distressed family sought help after the hurricane.
dwindling = diminishing = shrinking = decreasing | ক্রমশ কমতে থাকা | Getting smaller and smaller | The company faced bankruptcy due to dwindling profits.
eclipse = overshadow = outshine = surpass | ম্লান করে দেওয়া | To greatly exceed or block out something | The new building eclipsed the old one in both size and style.
encyclopedic = comprehensive = exhaustive = vast | বহুমুখী বিস্তৃত জ্ঞানের | Covering a wide range of knowledge | The researcher had an encyclopedic knowledge of history.
exacerbate = worsen = aggravate = intensify | আরও খারাপ করা | To make a problem even worse | The new policy exacerbated the existing tensions within the group.
exasperated = frustrated = irritated = infuriated | অত্যন্ত বিরক্ত | Extremely annoyed or angered | The teacher grew exasperated with the student's constant disruptions.
fungible = interchangeable = replaceable = substitutable | সমমূল্যে বিনিময়যোগ্য | Able to be exchanged for something of equal value | On the stock market, shares of a company are considered fungible.
hackneyed = overused = clichéd = trite | বহু ব্যবহারে জীর্ণ | Lacking originality, commonplace | The writer's story relied on hackneyed plot devices.
incongruous = out of place = inappropriate = mismatched | বেমানান, অসংগত | Not fitting in, unsuitable | The modern sculpture looked incongruous in the historical building.
interchangeable = swappable = equivalent = substitutable | অদলবদলযোগ্য | Able to be switched with no difference | In this recipe, you can use butter and margarine interchangeably.
laconic = brief = terse = concise | অল্প কথায় প্রকাশিত | Using very few words, to the point | The soldier's laconic reply hid his inner turmoil.
lucrative = profitable = financially rewarding = money-making | লাভজনক | Producing a lot of money | The lawyer had a lucrative career in corporate law.
magisterial = authoritative = commanding = imperious | কর্তৃত্বপূর্ণ | Showing authority, often in a domineering way | The magisterial judge silenced the courtroom with a glare.
onerous = burdensome = oppressive = weighty | গুরুভার, দুর্বহ | Difficult to bear, causing hardship | The tax hike placed an onerous burden on small businesses.
opprobrium = disgrace = shame = dishonor | জনসমক্ষে নিন্দা, কলঙ্ক | Public criticism and condemnation | He faced opprobrium after the cheating scandal came to light.
parsimonious = stingy = miserly = frugal | হাড়কৃপণ | Extremely unwilling to spend money | The parsimonious old man hoarded his wealth.
peripheral = marginal = secondary = tangential | প্রান্তিক, গৌণ | Of lesser importance, on the edge | The argument focused on peripheral issues, not the main point.
provocative = inflammatory = incendiary = stimulating | উত্তেজক, উসকানি দেয় এমন | Intending to cause a strong reaction | The political ad was deliberately provocative to stir up debate.
renounce = reject = disown = forsake | আনুষ্ঠানিকভাবে ত্যাগ করা | To formally give up or abandon | The monk renounced all worldly possessions.
tempestuous = turbulent = stormy = volatile | ঝোড়ো, প্রবল আবেগময় | Characterized by strong, conflicting emotions | They had a tempestuous relationship filled with passion and fights.
tenable = defensible = justifiable = supportable | যুক্তি দিয়ে টেকানো যায় এমন | Able to be maintained or defended | The lawyer presented a tenable argument in court.
transgression = violation = sin = offense | সীমালঙ্ঘন, অপরাধ | An act that breaches a rule or law | The company was punished for its transgressions against environmental laws.
urbane = sophisticated = refined = polished | মার্জিত, শহুরে ভদ্র | Suave and courteous in manner | The urbane diplomat handled the tense situation with grace.
verisimilitude = realism = believability = authenticity | সত্যের মতো মনে হওয়া | Having the appearance of truth, seeming real | The special effects in the movie lacked verisimilitude.
vitiate = impair = spoil = corrupt | গুণ বা কার্যকারিতা নষ্ট করা | To ruin the quality or effectiveness of something | The scandal vitiated the politician's reputation.
## Group 13
affinity = predilection = proclivity = penchant | স্বাভাবিক আকর্ষণ | A natural attraction or liking | She had an affinity for spicy food.
altruistic = selfless = benevolent = philanthropic | নিঃস্বার্থ | Unselfish concern for others | The altruistic nurse volunteered in disaster zones.
baroque = ornate = elaborate = flamboyant | অতি অলংকৃত | Highly decorated, extravagant style | The baroque palace was filled with gold and marble.
byzantine = convoluted = labyrinthine = intricate | অতি জটিল ও প্যাঁচানো | Complex, with excessive administrative detail | The company's byzantine approval process took months.
compromise = accord = agreement = settlement | আপস করা | To settle by making concessions; to weaken by poor standards | The two sides finally reached a compromise after days of negotiation.
conciliatory = appeasing = placatory = pacifying | মিটমাটের মনোভাবপূর্ণ | Intended to reconcile or soothe | Her conciliatory tone helped calm the angry customer.
countenance = visage = demeanor = mien | মুখভঙ্গি, মুখমণ্ডল | Facial expression; approval | His grim countenance revealed his displeasure.
covert = clandestine = surreptitious = furtive | গোপন, আড়ালে করা | Hidden, secret, undercover | The spy carried out covert operations behind enemy lines.
credible = believable = plausible = trustworthy | বিশ্বাসযোগ্য | Able to be believed | The witness gave a credible account of the accident.
diffuse = rambling = discursive = verbose | ছড়ানো, অগোছালো | Spread out; wordy, unfocused | The speaker's diffuse presentation lacked clarity.
documentary = factual = expository = non-fiction | তথ্যভিত্তিক, প্রামাণ্য | Based on real events | The documentary about climate change was eye-opening.
exhaustive = comprehensive = thorough = meticulous | সর্বাঙ্গীণ, পূর্ণাঙ্গ | Covering all aspects; complete | The exhaustive investigation left no stone unturned.
exhilarating = thrilling = invigorating = stimulating | রোমাঞ্চকর | Causing great excitement | The roller coaster ride was exhilarating.
extraneous = irrelevant = superfluous = immaterial | অপ্রাসঙ্গিক, অপ্রয়োজনীয় | Not relevant, unnecessary | The lawyer removed extraneous details from the report.
fervor = zeal = ardor = passion | প্রবল আবেগ, উদ্দীপনা | Intense and passionate feeling | The crowd's fervor for the team was infectious.
futile = pointless = useless = ineffectual | নিষ্ফল, বৃথা | Producing no result; hopeless | Their attempts to start the fire in the rain were futile.
illusory = deceptive = misleading = chimerical | মায়াময়, অলীক | Based on illusion; not real | The mirage in the desert created an illusory oasis.
invidious = offensive = odious = unjust | ঈর্ষা বা ক্ষোভ জাগায় এমন | Hateful, causing resentment | The invidious remarks spread ill will in the community.
lethargic = sluggish = torpid = inert | নিস্তেজ, অবসন্ন | Slow, lacking energy | The heat made everyone feel lethargic.
metaphorical = figurative = symbolic = allegorical | রূপকধর্মী | Not literal; using comparison | The poem used metaphorical language to describe love.
mimic = imitate = copy = emulate | হুবহু নকল করা | To reproduce closely | The parrot could mimic human speech perfectly.
numinous = spiritual = transcendent = mystical | অলৌকিক, আধ্যাত্মিক অনুভূতির | Having a supernatural quality | The ancient ruins had a numinous aura.
obscure = unclear = ambiguous = cryptic | অস্পষ্ট, অখ্যাত | Not easily understood | The obscure poem left readers puzzled.
overt = open = undisguised = manifest | প্রকাশ্য | Done or shown openly | The overt act of aggression could not be ignored.
pellucid = lucid = limpid = transparent | স্ফটিকের মতো স্বচ্ছ | Clear, easy to understand | Her writing was pellucid and engaging.
perpetuate = preserve = sustain = prolong | চিরস্থায়ী করা, টিকিয়ে রাখা | To cause to continue | We must not perpetuate harmful stereotypes.
rational = logical = reasoned = sensible | যুক্তিসংগত | Based on reason | He made a rational decision based on the evidence.
scathing = harsh = severe = critical | তীব্র কঠোর সমালোচনামূলক | Bitterly critical | The movie received a scathing review.
subtle = nuanced = delicate = understated | সূক্ষ্ম | Not obvious, fine | The painting had a subtle beauty that grew on you.
superficial = shallow = cursory = surface-level | অগভীর, উপরিতলের | Lacking depth | His analysis was superficial and uninformed.
## Group 14
acquiesce = comply = submit = assent | অনিচ্ছায় মেনে নেওয়া | To agree or accept something reluctantly | After much debate, the board acquiesced to the demands of the striking workers.
adroit = dexterous = skillful = adept | দক্ষ, কুশলী | Clever or skillful in handling matters or using the hands/mind | The adroit surgeon flawlessly completed the complex procedure.
amend = modify = revise = improve | সংশোধন করা | To change for the better | The constitution was amended to guarantee equal rights for all citizens.
animus = hostility = animosity = ill-will | শত্রুতার মনোভাব | A feeling of strong dislike | The rivalry between the two teams was fueled by deep animus.
apologist = defender = advocate = proponent | বিতর্কিত মতের পক্ষে সাফাইদাতা | A person who argues in defense of a controversial person or idea | The senator became an apologist for the unpopular policy.
astringent = harsh = severe = rigorous | কড়া, রূঢ় | Strict or severe in manner or attitude | The astringent critic had a reputation for scathing reviews.
collaborate = cooperate = work together = partner | একসাথে কাজ করা | Work jointly on an activity | The scientists collaborated on a groundbreaking research project.
competent = capable = proficient = qualified | যোগ্য, সক্ষম | Having the necessary ability, knowledge, or skill | The new employee proved to be a competent and reliable worker.
correlate = correspond = connect = associate | পারস্পরিক সম্পর্ক থাকা | Have a mutual relationship or connection | The researchers found a strong correlation between poverty and crime rates.
deride = ridicule = mock = scorn | উপহাস করা | To express contempt or disrespect | The bullies cruelly derided the new student.
dictate = command = order = decree | হুকুম দেওয়া | To give authoritative orders or instructions | The military leader dictated harsh terms of surrender.
discreet = careful = prudent = cautious | বিচক্ষণ, গোপনীয়তা রক্ষায় সতর্ক | Showing good judgment in what you say or do, to avoid risk | He made discreet inquiries about the company's financial status.
divorced = separate = detached = unconnected | বিচ্ছিন্ন, সম্পর্কহীন | Separate from or not connected to something | The theoretical discussion seemed divorced from the realities of everyday life.
elitist = exclusive = snobbish = discriminatory | অভিজাততন্ত্রী, নিজেকে শ্রেষ্ঠ ভাবা | Relating to a group that believes they are superior to others | The elitist country club had strict membership requirements.
exacting = demanding = rigorous = meticulous | অনেক শ্রম ও নিখুঁততা দাবি করে এমন | Making great demands on one's time or skill | The teacher was known for her exacting standards.
flummoxed = confused = baffled = bewildered | হতভম্ব | Perplexed or confused | I was flummoxed by the complicated directions.
fruitful = productive = successful = effective | ফলপ্রসূ | Producing good results or benefits | The negotiations led to a fruitful agreement that satisfied both sides.
inborn = innate = natural = inherent | জন্মগত | Existing naturally from birth | She has an inborn talent for music.
polymath = multi-skilled = multi-talented = learned | বহুবিদ্যাবিশারদ | A person with wide-ranging knowledge or learning | Leonardo da Vinci was considered a polymath because of his expertise in various fields.
reticent = reserved = introverted = hesitant | চাপা স্বভাবের, মিতভাষী | Not revealing one's thoughts or feelings readily | The witness was reticent to share what she had seen.
stringent = strict = rigorous = severe | নিয়মে অত্যন্ত কঠোর | Demanding strict attention to rules, standards | The school had stringent safety regulations.
subservient = submissive = obedient = servile | অতি অনুগত | Prepared to obey others unquestioningly | The courtiers were subservient to the king.
surreptitious = secretive = stealthy = clandestine | গোপনে করা | Kept secret | The spy made surreptitious recordings of the conversations.
tantalizing = tempting = alluring = enticing | লোভ জাগানো | Tormenting or teasing with the sight or promise of something unobtainable | The tantalizing aroma of freshly baked bread filled the air.
tantamount = equivalent = equal = synonymous | সমতুল্য | Having the same meaning, value, or effect | Her refusal was tantamount to a rejection of the offer.
torpor = sluggishness = lethargy = inactivity | জড়তা, নিষ্ক্রিয়তা | A state of mental and physical inactivity with a lack of responsiveness | The heat wave induced a sense of summer torpor.
trenchant = incisive = sharp = forceful | তীক্ষ্ণ ও জোরালো | Vigorous or effective in expression; penetrating and clear-cut | The author's trenchant critique exposed the flaws in the argument.
umbrage = offense = resentment = irritation | অপমানবোধ, ক্ষোভ | A feeling of displeasure or annoyance | He took umbrage at the rude comment.
versatile = adaptable = flexible = multifaceted | বহুমুখী প্রতিভার | Able to adapt or be adapted to many different functions or activities | He was a versatile athlete who excelled in several sports.
wayward = disobedient = rebellious = errant | স্বেচ্ছাচারী, বিপথগামী | Difficult to control or predict because of unusual or perverse behavior | The wayward child was always getting into trouble.
## Group 15
alienate = estrange = isolate = disaffect | দূরে ঠেলে দেওয়া, পর করে দেওয়া | To cause someone to feel isolated or unwelcome | Her rude comments alienated her from the rest of the group.
apathy = disinterest = indifference = unconcern | উদাসীনতা, অনীহা | Lack of interest or enthusiasm | Voter apathy resulted in low turnout during the election.
apropos = relevant = pertinent = opportune | প্রাসঙ্গিক, যথাসময়ের | With regard to, fitting for the occasion | His remarks about the current weather were quite apropos.
apt = suitable = appropriate = inclined | উপযুক্ত, প্রবণ | Fitting, having a natural tendency | She was particularly apt at learning languages.
cloak = mask = disguise = shroud | আবরণ, ঢেকে রাখার উপায় | A loose outer garment, something used to conceal | The spy used a cloak of secrecy to hide her true motives.
consensus = agreement = accord = unanimity | ঐকমত্য | General agreement | The committee struggled to reach a consensus on the budget.
distort = misrepresent = warp = deform | বিকৃত করা | To twist out of shape or give a misleading account of | The tabloid often distorts the truth to create sensational headlines.
divergent = differing = varying = deviating | ভিন্নমুখী | Moving apart in different directions | Their divergent opinions made it difficult to find a compromise.
elated = overjoyed = ecstatic = jubilant | উল্লসিত | Filled with happiness and excitement | She was elated to receive the news of her promotion.
enchant = charm = delight = captivate | মুগ্ধ করা | To please greatly or fill with a sense of wonder | The children were enchanted by the magician's tricks.
entrenched = ingrained = established = fixed | বদ্ধমূল | Firmly established, difficult to change | Corruption was deeply entrenched within the government.
exotic = foreign = unusual = unfamiliar | বিদেশি, অচেনা ধরনের | Originating in or characteristic of a distant foreign country | The market sold exotic spices from all over the world.
exploitative = unfair = abusive = manipulative | শোষণমূলক | Taking selfish advantage of a situation or person | The company was accused of exploitative labor practices.
foreseeable = predictable = anticipated = expected | আগে থেকে অনুমেয় | Able to be predicted or expected | The economic crisis had foreseeable consequences.
forsake = abandon = desert = renounce | পরিত্যাগ করা | To leave someone entirely, especially when support is needed | He felt forsaken by his friends when he needed them most.
gratify = please = satisfy = indulge | সন্তুষ্ট করা | To give pleasure or satisfaction to | Her success in the competition gratified her parents.
heed = attention = regard = notice | মনোযোগ দেওয়া, গ্রাহ্য করা | To pay close attention to | Please heed my advice and proceed with caution.
judicious = wise = sensible = prudent | সুবিবেচনাপূর্ণ | Having sound judgment; showing discretion | A judicious investor makes careful decisions.
lucid = clear = rational = understandable | সুস্পষ্ট, সহজে বোঝা যায় এমন | Expressed clearly and easy to understand | He presented a lucid explanation of the complex concept.
pertinent = relevant = applicable = fitting | প্রাসঙ্গিক | Having a clear, direct relevance to the matter at hand | Please keep your questions pertinent to the topic being discussed.
propriety = decorum = decency = respectability | শালীনতা | The quality of behaving in a proper manner, obeying rules and customs | A sense of propriety prevented her from making a rude remark.
scintillating = brilliant = sparkling = dazzling | বুদ্ধিদীপ্ত ও ঝলমলে | Exceptionally brilliant or clever | The conversation was scintillating and full of wit.
sensational = shocking = scandalous = thrilling | চাঞ্চল্যকর | Causing great public interest and excitement, designed to shock | The sensational news story spread quickly through the town.
sophisticated = complex = refined = worldly | পরিশীলিত, উন্নত ও জটিল | Complex, intricate; or demonstrating refined taste | The device had a sophisticated design.
strife = conflict = struggle = discord | কলহ, বিবাদ | Bitter disagreement or conflict | The region was plagued by years of political strife.
understated = subtle = muted = restrained | সংযতভাবে প্রকাশিত | Presented in a subtle and effective way | Her understated elegance was more charming than any flashy display.
unscrupulous = dishonest = unethical = unprincipled | নীতিহীন | Having no moral principles | The unscrupulous politician abused their power for personal gain.
veracity = truthfulness = honesty = accuracy | সত্যতা | Conformity to facts, accuracy | The witness's veracity was questioned by the defense.
virulent = poisonous = hostile = bitter | বিষাক্ত, মারাত্মক | Extremely severe or harmful in its effects; bitterly hostile | The virus was a particularly virulent strain.
volatile = unpredictable = unstable = explosive | অস্থির, দ্রুত বদলায় এমন | Liable to change rapidly and unpredictably | The volatile stock market made investors nervous.
## Group 16
antedate = precede = predate = antecede | আগে ঘটা, পূর্ববর্তী হওয়া | To exist or occur at an earlier date | The ancient city antedates recorded history.
banish = expel = exile = ostracize | নির্বাসিত করা | To force to leave a place, especially a country | The dictator banished all his political opponents.
bridle = restrain = curb = check | লাগাম টানা, সংযত করা | To control or hold back | She bridled her anger and spoke calmly.
comply = obey = conform = adhere | নির্দেশ মেনে চলা | To act in accordance with rules or wishes | The company was forced to comply with the new regulations.
crestfallen = dejected = despondent = dispirited | মনমরা, হতাশ | Discouraged, downhearted | The team was crestfallen after losing the championship.
curtail = shorten = reduce = abridge | কাটছাঁট করা | To cut short or make smaller | Bad weather forced us to curtail our trip.
elucidate = clarify = explain = illuminate | ব্যাখ্যা করে স্পষ্ট করা | To make clear or explain | The professor elucidated the complex scientific concept.
evade = avoid = dodge = escape | ফাঁকি দেওয়া, এড়ানো | To escape or avoid, especially by trickery | The criminal evaded capture for months.
feckless = incompetent = irresponsible = ineffectual | অকর্মণ্য, দায়িত্বহীন | Lacking in ability or strength; ineffective | The feckless leader was unable to control the situation.
fester = worsen = aggravate = putrefy | পেকে ওঠা, অবহেলায় খারাপ হওয়া | Become worse or more intense (especially through neglect) | The infected wound festered without treatment.
iconoclastic = unconventional = unorthodox = heretical | প্রচলিত বিশ্বাস ভাঙে এমন | Attacking cherished beliefs or traditions | The artist's iconoclastic paintings shocked the public.
immure = imprison = confine = incarcerate | দেয়ালের ভেতর বন্দি করা | To enclose or confine within walls | The villain was immured in a dungeon.
improvise = extemporize = ad-lib = wing it | প্রস্তুতি ছাড়াই তৈরি বা পরিবেশন করা | To create or perform without preparation | We had to improvise a meal with the limited ingredients available.
inhibit = hinder = restrain = impede | নিবৃত্ত করা, দমিয়ে রাখা | To hold back or prevent | Fear can inhibit people from trying new things.
inscrutable = enigmatic = impenetrable = mysterious | দুর্জ্ঞেয়, বোঝা যায় না এমন | Difficult or impossible to understand | The painting's meaning was inscrutable.
lionize = celebrate = glorify = idolize | তারকার মতো সম্মান দেওয়া | To treat as a celebrity | The media lionized the young athlete.
monotonous = dull = repetitive = tedious | একঘেয়ে | Lacking in variety; tiresomely the same | The factory work was monotonous.
peculiar = odd = strange = eccentric | অদ্ভুত, স্বতন্ত্র | Distinctive or unusual | She had a peculiar way of dressing.
premeditate = plan = consider = prearrange | আগে থেকে পরিকল্পনা করা | To think out or plan beforehand | The murder was premeditated.
profligate = wasteful = extravagant = spendthrift | উড়নচণ্ডী, বেহিসেবি | Recklessly extravagant or wasteful | The profligate heir squandered his inheritance.
reconcile = resolve = settle = harmonize | মিটমাট করা | To restore friendly relations | The estranged couple finally reconciled.
refine = improve = purify = perfect | পরিশোধন করা, আরও উন্নত করা | To improve or make pure by removing unwanted material | The engineers refined the design for the new car.
relinquish = give up = surrender = abandon | ছেড়ে দেওয়া | To renounce or surrender | She reluctantly relinquished control of the company.
ruminate = contemplate = ponder = meditate | গভীরভাবে চিন্তা করা | Think deeply about something | He ruminated on the meaning of life.
skittish = nervous = excitable = jumpy | সহজে চমকে ওঠে এমন | Easily frightened, unpredictable | The skittish horse shied away from every sound.
superfluous = unnecessary = excessive = surplus | বাড়তি, অনাবশ্যক | More than is needed or wanted | The instructions included several superfluous steps.
synoptic = brief = summarized = concise | সারসংক্ষেপমূলক | Providing a general overview; summary | The professor gave a synoptic review of the topic.
thorough = complete = exhaustive = meticulous | আদ্যোপান্ত, পুঙ্খানুপুঙ্খ | Extremely careful and complete | The detective conducted a thorough investigation.
visionary = imaginative = insightful = prophetic | স্বপ্নদর্শী, দূরদর্শী | Having foresight; thinking of the future | The visionary leader inspired her followers.
vociferous = loud = noisy = clamorous | উচ্চকণ্ঠ | Vehement or clamorous | The protesters made vociferous demands.
## Group 17
acclaim = extol = laud = praise | উচ্ছ্বসিত প্রশংসা করা | To express strong approval or praise | The critics unanimously acclaimed the artist's latest exhibition.
ascertain = determine = discover = verify | নিশ্চিতভাবে জানা | To find out something with certainty | Investigators worked tirelessly to ascertain the cause of the plane crash.
assertive = forceful = confident = insistent | দৃঢ়ভাবে মত প্রকাশ করে এমন | Having or showing a self-assured and dominant manner | The team leader needed to be more assertive to steer the project in the right direction.
bogus = counterfeit = fake = spurious | নকল, ভুয়া | Not genuine or true | Police arrested the street vendor for selling bogus designer watches.
cataclysmic = calamitous = disastrous = ruinous | প্রলয়ংকরী | Causing great damage or suffering | The cataclysmic earthquake left the city in ruins.
circumscribe = confine = limit = restrict | গণ্ডিবদ্ধ করা | To draw a circle around; to restrict within bounds | The school's strict dress code circumscribed students' freedom of expression.
complementary = completing = matching = corresponding | পরিপূরক | Combining in a way that enhances or emphasizes the qualities of each other | The chef's choice of herbs provided a complementary flavor profile to the dish.
contentious = debatable = controversial = disputable | বিতর্কিত, ঝগড়া বাধায় এমন | Likely to cause an argument | The proposed tax reform became a contentious issue in the election campaign.
disingenuous = deceitful = dishonest = insincere | কপট, না জানার ভান করা | Not sincere, especially pretending to be unaware | The politician's apology seemed disingenuous and calculated.
divulge = disclose = reveal = unveil | গোপন কথা ফাঁস করা | To make known private or sensitive information | The spy was forced to divulge the names of his collaborators.
dogmatic = opinionated = rigid = inflexible | নিজের মতে গোঁড়া | Stating opinions strongly, as if they were unarguable facts | The professor's dogmatic teaching style discouraged open debate in the classroom.
fallacious = erroneous = false = misleading | ভ্রান্ত | Based on a mistaken belief | The lawyer demonstrated the fallacious nature of the witness's testimony.
foolhardy = rash = reckless = imprudent | বোকার মতো দুঃসাহসী | Foolishly bold or daring | It was foolhardy to attempt to climb the mountain without proper equipment.
hinder = obstruct = impede = hamper | বিঘ্ন ঘটানো | To create delays or obstacles | The road construction hindered traffic flow for several days.
impair = damage = harm = weaken | কার্যক্ষমতা নষ্ট করা | To make something less effective, weaker, or damaged | Smoking can significantly impair lung function over time.
impugn = attack = challenge = dispute | সততা নিয়ে প্রশ্ন তোলা | To call into question the truth or integrity of | The defense attorney tried to impugn the witness's credibility.
incessant = ceaseless = nonstop = perpetual | অবিরাম | Continuing without pause or interruption | The incessant rain caused widespread flooding.
inclined = prone = disposed = predisposed | আগ্রহী, প্রবণ | Having a natural tendency or preference | Sarah was inclined to agree with her friend's persuasive argument.
inveterate = habitual = ingrained = confirmed | দীর্ঘদিনের অভ্যাসগত | Long-established and unlikely to change | The inveterate smoker found it difficult to break the habit.
miserly = stingy = mean = parsimonious | কৃপণ | Reluctant to spend money | The miserly old man refused to donate to charity.
patent = obvious = apparent = evident | স্পষ্ট, সহজেই বোঝা যায় এমন | Easily recognizable; clear | The patent flaws in the experimental design were quickly noticed by the scientists.
petulant = sulky = peevish = irritable | বদমেজাজি, অভিমানী | Childishly bad-tempered | The toddler threw a petulant tantrum when he didn't get his way.
pithy = concise = succinct = terse | সংক্ষিপ্ত অথচ সারগর্ভ | Brief and forcefully expressive | The author was known for his pithy and insightful observations.
pliant = flexible = adaptable = malleable | নমনীয়, সহজে বাঁকে এমন | Easily bent or shaped | The sculptor preferred working with pliant clay for its versatility.
sanctimonious = hypocritical = self-righteous = holier-than-thou | ধার্মিকতার ভান করা | Making a false show of virtue or righteousness | The politician's sanctimonious speech was at odds with his questionable past.
sound = valid = logical = sensible | যুক্তিযুক্ত, নির্ভরযোগ্য | Based on good reasons or evidence | The lawyer presented a sound argument that convinced the jury.
tarnish = damage = stain = sully | মলিন করা, কলঙ্ক লাগানো | To make or become less bright, discolored | His reputation was tarnished by the corruption allegations.
tepid = lukewarm = unenthusiastic = half-hearted | কুসুম গরম, নিরুৎসাহ | Showing little enthusiasm or warmth | The movie received a tepid response from critics.
upbraid = scold = rebuke = reprimand | কড়া ভাষায় বকা | To find fault in a severe manner | The coach upbraided his players for their lack of effort in the game.
vexation = annoyance = irritation = exasperation | বিরক্তি | The state of being annoyed, frustrated or worried | Sarah felt a growing sense of vexation at the long delay.
## Group 18
abet = foment = instigate = incite | অপরাধে সহায়তা করা | To assist or encourage, especially in wrongdoing | The rogue scientist abetted the villain's plans for world domination.
accessible = attainable = reachable = approachable | সহজলভ্য, সহজগম্য | Easy to approach, obtain, or use | The library aims to make its resources accessible to everyone in the community.
acquisitive = greedy = avaricious = covetous | সম্পদলিপ্সু | Excessively interested in acquiring money or material things | The acquisitive corporation ruthlessly bought out smaller businesses.
amalgamate = combine = merge = fuse | একীভূত করা | To combine or unite to form one organization or structure | The two rival companies decided to amalgamate to increase their market share.
attenuate = weaken = diminish = dilute | ক্ষীণ করা, লঘু করা | To reduce in strength, effect, or value | The medicine helped attenuate the patient's pain.
augment = increase = enlarge = amplify | বৃদ্ধি করা | To make something greater by adding to it | The company sought to augment its profits by expanding into new markets.
aversion = dislike = antipathy = repugnance | বিতৃষ্ণা | A strong feeling of dislike or disgust | I have a strong aversion to spiders.
blithe = carefree = nonchalant = lighthearted | নিশ্চিন্ত ও প্রফুল্ল | Carefree and happy, unconcerned | She strolled along with a blithe spirit, enjoying the sunshine.
contempt = disdain = scorn = derision | অবজ্ঞা | The feeling that a person or thing is worthless | The critic's review of the play was filled with contempt.
dawdle = linger = dilly-dally = procrastinate | সময় নষ্ট করা, গড়িমসি করা | To waste time, to be slow | Stop dawdling and get your homework done!
deflect = divert = avert = turn aside | দিক ঘুরিয়ে দেওয়া | To cause to change direction, or to avoid something | The goalkeeper skillfully deflected the penalty shot.
discount = disregard = minimize = dismiss | গুরুত্ব না দেওয়া | To regard as untrustworthy or unimportant | Don't discount her ideas just because she's new to the team.
dissident = rebellious = nonconformist = insurgent | ভিন্নমতাবলম্বী | A person who opposes official policy | The dissident group protested against the government's actions.
efficacious = effective = productive = successful | কার্যকর | Successful in producing a desired or intended result | The new medicine proved to be efficacious in treating the illness.
equitable = fair = just = impartial | ন্যায্য | Dealing fairly and equally with all concerned | The goal is to create an equitable distribution of resources.
erratic = unpredictable = irregular = inconsistent | অনিয়মিত, খাপছাড়া | Not even or regular in pattern or movement | The weather has been quite erratic this season.
industrious = diligent = hardworking = assiduous | পরিশ্রমী | Hard-working, energetic, and devoted | The industrious student spent hours each day in the library.
inform = notify = apprise = enlighten | জানানো | To give information to | Please inform me of any changes in the schedule.
irksome = annoying = bothersome = vexatious | বিরক্তিকর | Irritating, causing annoyance | The irksome buzzing of the mosquito kept me awake.
manacle = shackle = handcuff = restrain | হাতকড়া | A metal band for fastening someone's hands or feet | The prisoners were kept in manacles.
modest = unpretentious = humble = unassuming | বিনয়ী | Unassuming in one's estimation of abilities or achievements | She was modest about her accomplishments, despite her great success.
noxious = harmful = poisonous = toxic | স্বাস্থ্যের জন্য বিষাক্ত | Very harmful, especially to health | The fumes from the factory were noxious.
pernicious = destructive = damaging = injurious | ধীরে ধীরে মারাত্মক ক্ষতি করে এমন | Having a harmful effect, especially in a gradual or subtle way | The spread of pernicious rumors caused irreparable damage.
predicament = dilemma = plight = quandary | সংকটময় অবস্থা | A difficult, unpleasant, or embarrassing situation | The lost hikers found themselves in a dangerous predicament.
proficient = skilled = adept = expert | পারদর্শী | Competent or skilled in a particular activity or area of knowledge | She is proficient in several foreign languages.
prolix = long-winded = verbose = wordy | অতিরিক্ত দীর্ঘ ও শব্দবহুল | Using or containing too many words | The professor had a tendency to give prolix lectures.
scorn = contempt = disdain = derision | ঘৃণা মেশানো অবজ্ঞা | A feeling of intense dislike | She looked at him with scorn.
subordinate = inferior = secondary = lesser | অধস্তন | Lower in rank or position | The general's subordinates carried out his orders without question.
unseemly = improper = inappropriate = unbecoming | অশোভন | Not suitable; inappropriate or improper | His unseemly behavior embarrassed his family.
veritable = genuine = authentic = real | সত্যিকারের | True or real; often used for emphasis | The exhibit was a veritable treasure trove of historical artifacts.
## Group 19
acolyte = disciple = follower = devotee | একনিষ্ঠ অনুসারী | A devoted follower or assistant | The pop star traveled with an entourage of adoring acolytes.
anoint = consecrate = ordain = sanctify | তেল মাখিয়ে অভিষিক্ত করা | To select for a special role or purpose (often with a ceremonial application of oil) | The priest anointed the king during the coronation ceremony.
base = despicable = ignoble = vile | হীন, নীচ | Morally low; without principles | It was a base act to betray her friends for personal gain.
coercion = duress = compulsion = intimidation | জবরদস্তি | The use of force or threats to compel someone to act | The confession was obtained through coercion and might not hold up in court.
coin = invent = originate = fabricate | নতুন শব্দ তৈরি করা | To create a new word or phrase | The marketing team coined a catchy slogan for the new product.
cunning = shrewd = crafty = artful | ধূর্ততা | Skill in achieving goals through cleverness or deceit | The fox was a cunning predator, always outsmarting its prey.
discomfit = disconcert = unsettle = embarrass | অস্বস্তিতে ফেলা | To make someone feel uncomfortable or embarrassed | The awkward silence during the party discomfited the guests.
dissent = disagree = object = differ | ভিন্নমত প্রকাশ করা | To express opposition to an idea or opinion | The new legislation faced strong dissent from several political parties.
distill = extract = condense = refine | পাতন করা, সারাংশ বের করা | To purify or concentrate the essence of something | Whiskey is made by distilling fermented grains.
dubious = uncertain = questionable = suspect | সন্দেহজনক | Causing doubt; of questionable character | The deal seemed too good to be true, raising dubious feelings about its legitimacy.
ebullient = enthusiastic = exuberant = cheerful | উচ্ছ্বসিত | Overflowing with excitement and joy | Her ebullient personality brightened up the whole room.
facetious = humorous = flippant = tongue-in-cheek | গুরুতর বিষয়ে অসময়ে রসিকতা করা | Treating serious matters with inappropriate humor | His facetious remarks during the meeting were not well-received.
fallible = imperfect = errant = flawed | ভুল করতে পারে এমন | Capable of making mistakes or being wrong | We must remember that even great leaders are fallible.
florid = ornate = elaborate = flamboyant | অতিরিক্ত অলংকারপূর্ণ | Excessively decorated or embellished | The palace was decorated in a florid style with gold and velvet.
gawky = awkward = clumsy = ungainly | আনাড়ি, বেঢপ চলনের | Lacking grace or social skills | The gawky teenager often tripped over his own feet.
inveigle = entice = persuade = wheedle | তোষামোদে ভুলিয়ে রাজি করানো | To manipulate or persuade through flattery | The salesperson inveigled the customer into buying the overpriced product.
jettison = discard = abandon = dump | অপ্রয়োজনীয় ভেবে ফেলে দেওয়া | To get rid of something as unwanted | To lighten their load, the sailors had to jettison some cargo during the storm.
mendacity = dishonesty = untruthfulness = deceit | মিথ্যাচার | Lacking in truthfulness | The politician was accused of mendacity after his promises proved empty.
munificent = generous = charitable = lavish | মুক্তহস্ত, দানশীল | Very generous in giving | The munificent philanthropist donated millions to the hospital.
naive = innocent = unsophisticated = inexperienced | সরলমনা, অনভিজ্ঞ | Lacking worldly experience or understanding | The naive young woman fell for the con artist's tricks.
noble = righteous = virtuous = honorable | মহৎ | Having high moral character | The knight's noble deeds were celebrated throughout the land.
parochial = narrow-minded = provincial = insular | সংকীর্ণ দৃষ্টিভঙ্গির | Limited in scope or perspective | Some felt the small town had a parochial atmosphere, resistant to new ideas.
pedestrian = ordinary = mundane = unimaginative | সাদামাটা, কল্পনাহীন | Lacking inspiration or excitement | The art critic dismissed the exhibit as dull and pedestrian.
prevaricate = lie = equivocate = mislead | সত্য এড়িয়ে কথা বলা | To avoid telling the truth or speaking directly | When questioned about his whereabouts, the suspect prevaricated.
prime = prepare = equip = ready | প্রস্তুত করা | To make ready for use or action | The artist carefully primed the canvas before starting to paint.
radical = fundamental = extreme = revolutionary | আমূল, চরমপন্থী | Favoring drastic or far-reaching change | The protest group demanded radical political reforms.
recrudescent = resurgent = recurring = reviving | আবার মাথাচাড়া দেওয়া | Breaking out again after a period of inactivity | Doctors were concerned about the recrudescent virus spreading through the population again.
temporal = earthly = secular = worldly | পার্থিব, জাগতিক | Relating to the material world as opposed to spiritual concerns | The church tried to balance its temporal and spiritual responsibilities.
transitory = temporary = fleeting = ephemeral | অল্পকাল স্থায়ী | Lasting only a short time | The joys of youth are often transitory.
viable = workable = feasible = practicable | কার্যকর হতে পারে এমন | Capable of working successfully | After careful analysis, they determined the business plan was viable.
## Group 20
abreast = alongside = level | সর্বশেষ খবরের সাথে তাল মিলিয়ে | Keeping up-to-date with the latest developments | Staying abreast of current trends is crucial in the fashion industry.
confound = confuse = bewilder = perplex | হতবুদ্ধি করা | To cause surprise or confusion | The magician's trick confounded the audience, leaving them scratching their heads.
digression = deviation = detour = aside | মূল প্রসঙ্গ থেকে সরে যাওয়া | A departure from the main topic | The professor's frequent digressions made it difficult to follow the lecture's central theme.
discrepancy = inconsistency = difference = contradiction | অসামঞ্জস্য, গরমিল | A lack of agreement or compatibility | The police report showed significant discrepancies compared to the witness's statement.
duplicitous = deceitful = two-faced = dishonest | দ্বিমুখী, প্রতারণাপূর্ণ | Marked by deliberate deceptiveness | The duplicitous politician was exposed when his secret dealings were leaked to the press.
expedient = advantageous = convenient = practical | সুবিধাজনক, আপাত কার্যোপযোগী | Suitable for achieving a particular end, often with disregard for fairness | In a crisis, sometimes the most expedient solution isn't always the most ethical one.
fabricate = invent = concoct = forge | বানিয়ে বলা, জাল করা | To make up or create something false | The witness was accused of fabricating her story to protect the accused.
glum = gloomy = depressed = sullen | মনমরা, বিষণ্ন | Moody or sad | The rainy weather made everyone feel glum and downcast.
harbinger = forerunner = omen = precursor | আগমনী বার্তাবাহক, পূর্বলক্ষণ | A sign or indication of something to come | The dark clouds were a harbinger of the approaching storm.
intrinsic = inherent = fundamental = innate | অন্তর্নিহিত, সহজাত | Belonging to a thing by its very nature | The intrinsic beauty of the artwork lay in its simplicity.
largesse = generosity = liberality = munificence | উদার দান | The act of giving generously | The philanthropist's largesse was responsible for the construction of a new hospital.
libertine = dissolute = immoral = debauched | লম্পট, উচ্ছৃঙ্খল | Unrestrained by morality, especially in sexual matters | The libertine led a life of reckless abandon and pleasure-seeking.
malfeasance = wrongdoing = misconduct = corruption | সরকারি পদে অসদাচরণ | Wrongdoing, especially by a public official | The politician was removed from office due to allegations of malfeasance.
manifest = obvious = evident = apparent | সুস্পষ্ট, প্রকাশিত | Clearly revealed or obvious | The patient's symptoms were manifest signs of the illness.
minute = tiny = minuscule = diminutive | অতি ক্ষুদ্র | Extremely small | The biologist examined minute organisms under the microscope.
modish = fashionable = stylish = chic | কেতাদুরস্ত, হাল ফ্যাশনের | Conforming to current fashion | The modish boutique carried all the latest trends.
nascent = emerging = developing = incipient | সদ্যোজাত, উদীয়মান | Just beginning to exist or develop | The company's nascent technology had the potential to revolutionize the industry.
perennial = enduring = persistent = everlasting | চিরকালীন, দীর্ঘস্থায়ী | Lasting for a very long time | The novel explored perennial themes of love, loss, and redemption.
pious = devout = religious = godly | ধার্মিক | Devoutly religious | The pious woman prayed daily and attended services regularly.
providential = fortunate = lucky = opportune | দৈবক্রমে সৌভাগ্যজনক | Happening at a good time because of luck | The discovery of the antidote was providential, saving countless lives.
prowess = skill = expertise = mastery | অসাধারণ দক্ষতা | Exceptional skill or ability | The athlete's prowess on the field was unmatched.
schism = division = separation = rift | দলের ভেতর বিভক্তি | A split or division within a group | The political schism led to the formation of two opposing parties.
slander = defamation = libel = calumny | মুখে মিথ্যা অপবাদ | False and damaging statements about someone | The tabloid was sued for slander after publishing malicious rumors about the actress.
stalwart = strong = loyal = resolute | বলিষ্ঠ ও বিশ্বস্ত | Strong, sturdy, and reliable | The stalwart knight defended the castle with unwavering courage.
supplicate = beg = plead = implore | মিনতি করা | To ask or beg for something humbly | The villagers supplicated the gods for rain during the drought.
terse = brief = concise = succinct | সংক্ষিপ্ত ও কাটাকাটা | Abrupt and sparing in the use of words | The lawyer delivered a terse closing statement, summarizing the key points of the case.
tirade = rant = diatribe = harangue | দীর্ঘ ক্রুদ্ধ বক্তৃতা | A long, angry speech of criticism or accusation | The coach went on a tirade after the team's disappointing performance.
universal = widespread = general = ubiquitous | সর্বজনীন | Relating to or experienced by everyone | The desire for happiness is a universal human experience.
vanquish = defeat = conquer = overcome | সম্পূর্ণ পরাজিত করা | Defeat thoroughly | The army vowed to vanquish their enemies and restore peace to the land.
woeful = miserable = sorrowful = wretched | শোচনীয়, দুঃখপূর্ণ | Full of sorrow | The woeful cries of the families filled the air after the tragedy.
## Group 21
abject = servile = groveling = debased | হীন, চরম শোচনীয় | Miserable, wretched, utterly humiliated | Her abject apology failed to move her former friend.
amicable = harmonious = cordial = congenial | বন্ধুত্বপূর্ণ | Characterized by friendliness and goodwill | The couple reached an amicable divorce agreement.
animosity = enmity = rancor = antipathy | তীব্র শত্রুতা | Strong hostility, bitter dislike | The animosity between the two rival teams was palpable.
aver = assert = affirm = declare | দৃঢ়ভাবে সত্য বলে দাবি করা | To state or claim as true, often forcefully | The witness averred that she saw the defendant leaving the crime scene.
barrage = onslaught = bombardment = fusillade | অবিরাম আক্রমণ বা বর্ষণ | A rapid, overwhelming outpouring | The senator faced a barrage of questions from angry constituents.
cathartic = purgative = cleansing = therapeutic | আবেগমোচনকারী | Providing emotional release and purification | After the breakup, writing in her journal proved to be a cathartic experience for Sarah.
decipher = decode = unravel = interpret | সংকেত বা লেখার অর্থ উদ্ধার করা | To make sense of something complex or coded | The detectives worked tirelessly to decipher the killer's cryptic message.
delusion = misconception = hallucination = misbelief | ভ্রান্ত বিশ্বাস, বিভ্রম | A false belief held despite contrary evidence | The grandeur delusion is a symptom found in certain mental illnesses.
dispense = distribute = allocate = apportion | বিতরণ করা | To give out; to deal with or settle | The pharmacist carefully dispensed the medication.
eloquent = fluent = articulate = persuasive | বাগ্মী | Marked by clear, powerful, and persuasive speech | The lawyer delivered an eloquent closing argument.
enthrall = captivate = mesmerize = transfix | মন্ত্রমুগ্ধ করা | Hold spellbound or fascinated | The magician's performance enthralled the audience.
eradicate = eliminate = exterminate = obliterate | নির্মূল করা | To destroy completely | The health officials worked hard to eradicate the virus.
fledgling = novice = nascent = budding | নবাগত, অনভিজ্ঞ | Inexperienced, newly developed | The fledgling startup faced many challenges in its first year.
fortitude = resolve = mettle = resilience | বিপদে মনোবল | Strength of mind to face adversity | She showed remarkable fortitude while battling her illness.
fortuitous = serendipitous = advantageous = providential | দৈবাৎ ঘটা, সৌভাগ্যক্রমে ঘটা | Happening by lucky chance | Their fortuitous meeting at the airport changed their lives.
goad = prod = provoke = incite | খোঁচা দিয়ে উসকানো | Urge or provoke into action | He tried to goad his opponent into losing his temper.
imminent = impending = approaching = inevitable | আসন্ন | About to happen | The imminent threat of the storm caused widespread panic.
incontrovertible = indisputable = undeniable = irrefutable | তর্কাতীত | Impossible to deny or dispute | There was incontrovertible evidence of their guilt.
itinerant = nomadic = wandering = peripatetic | ভ্রাম্যমাণ | Traveling from place to place | The itinerant musician played in towns across the country.
magnanimous = generous = noble = benevolent | মহানুভব, ক্ষমাশীল | Generous or forgiving, especially towards a less powerful person | The magnanimous king pardoned the rebels.
meritorious = commendable = praiseworthy = exemplary | প্রশংসা বা পুরস্কারের যোগ্য | Deserving of reward or praise | The student received an award for her meritorious academic performance.
mutiny = uprising = rebellion = revolt | বিদ্রোহ | Open defiance of authority | The sailors staged a mutiny against their cruel captain.
paradoxical = contradictory = incongruous = inconsistent | আপাতবিরোধী | Seeming self-contradictory or absurd | The time travel story had many paradoxical elements.
perseverance = determination = tenacity = persistence | অধ্যবসায় | Continued effort despite difficulty | Her perseverance paid off when she finally completed her thesis.
render = provide = give = furnish | প্রদান করা, পরিণত করা | To cause to become, to give or supply | The artist beautifully rendered the emotions of her subject.
repertoire = collection = stock = inventory | পরিবেশনযোগ্য বিষয়ের ভাণ্ডার | A stock of things a person is prepared to provide | The comedian had a vast repertoire of jokes.
resilient = adaptable = hardy = tenacious | সহজে ঘুরে দাঁড়াতে পারে এমন | Able to recover quickly from difficulty | The resilient child bounced back quickly after the setback.
resolute = determined = unwavering = steadfast | দৃঢ়সংকল্প | Firmly determined in purpose | She remained resolute in her decision to pursue her dreams.
supple = flexible = pliable = limber | নমনীয়, না ভেঙে বাঁকে এমন | Bending easily without breaking | The dancer's body was incredibly supple.
valor = bravery = courage = heroism | বীরত্ব | Great courage in the face of danger | The soldier was awarded a medal for his valor on the battlefield.
## Group 22
arresting = striking = captivating = riveting | দৃষ্টি কেড়ে নেয় এমন | Eye-catching, demanding attention | The painting's bold colors and unusual composition made it truly arresting.
chastise = scold = reprimand = rebuke | কঠোরভাবে বকা বা শাস্তি দেওয়া | To criticize severely | The teacher chastised the student for repeatedly disrupting the class.
economy = thrift = frugality = efficiency | মিতব্যয়িতা | Careful management of resources to avoid waste | The company practiced strict economy in order to survive the economic downturn.
elementary = basic = fundamental = rudimentary | একদম প্রাথমিক, সহজ | Simple, pertaining to the beginning stages | The teacher explained the elementary principles of arithmetic.
embellish = decorate = adorn = ornament | অলংকৃত করা | To enhance with decorative details | The designer embellished the dress with intricate embroidery.
euphoric = ecstatic = elated = overjoyed | আনন্দে আত্মহারা | Feeling intense happiness or excitement | Winning the championship filled the team with a euphoric sense of victory.
exonerate = vindicate = absolve = acquit | অভিযোগ থেকে মুক্তি দেওয়া | To clear from blame or accusation | The new evidence exonerated the wrongly convicted man.
extrapolate = infer = project = predict | বর্তমান তথ্য থেকে ভবিষ্যৎ অনুমান করা | Estimate or forecast future trends based on current data | Scientists extrapolated population growth patterns based on birth and death rates.
falter = hesitate = waver = stumble | টলে যাওয়া, থমকে যাওয়া | To lose confidence or momentum | The speaker faltered for a moment, then regained his composure.
fervent = passionate = ardent = zealous | গভীর আবেগপূর্ণ, একান্ত | Intensely enthusiastic or devoted | The crowd erupted in fervent applause for the inspiring speech.
foment = stir up = instigate = incite | বিদ্রোহ বা গোলমাল উসকে দেওয়া | To encourage trouble or rebellion | Political activists were accused of fomenting unrest among the workers.
gaffe = blunder = faux pas = misstep | সামাজিক বিব্রতকর ভুল | A social error or embarrassing mistake | The politician's gaffe during the interview became a media sensation.
heterodox = unconventional = unorthodox = dissenting | প্রচলিত মতের বিরোধী | Deviating from accepted beliefs or standards | The artist's heterodox techniques shocked the conservative art world.
histrionic = melodramatic = theatrical = exaggerated | অতিনাটকীয় | Overly dramatic or emotional in behavior | Her histrionic outburst seemed out of proportion to the situation.
implicit = implied = understood = hinted | উহ্য, পরোক্ষভাবে বোঝানো | Suggested without being directly stated | There was an implicit agreement that they would help each other.
inviolate = sacred = untouchable = inviolable | অলঙ্ঘিত, অক্ষত ও পবিত্র | Safe from violation or harm | The treaty aimed to protect the inviolate rights of all citizens.
liability = disadvantage = hindrance = burden | দায়, অসুবিধার কারণ | Something that puts one at a disadvantage | The company's outdated technology became a major liability.
obstinate = stubborn = inflexible = unyielding | জেদি | Refusing to change one's mind | The obstinate child refused to eat her vegetables.
painstaking = meticulous = careful = diligent | অত্যন্ত যত্ন ও শ্রমসাধ্য | Extremely thorough and attentive to detail | The restoration of the antique vase required painstaking work.
phlegmatic = calm = stoic = unexcitable | ধীরস্থির, সহজে উত্তেজিত হয় না এমন | Not easily excited or emotional | The phlegmatic negotiator remained unfazed by the heated debate.
prodigious = enormous = immense = extraordinary | বিস্ময়কর রকম বিশাল | Remarkably large or impressive | The whale's prodigious size awed the onlookers.
propensity = inclination = tendency = predisposition | স্বাভাবিক প্রবণতা | Natural leaning or likelihood towards something | He had a propensity for getting into trouble.
qualm = misgiving = doubt = hesitation | বিবেকের খচখচানি, দ্বিধা | A feeling of unease about a decision or action | He had no qualms about accepting the ethically questionable job offer.
renege = default = retract = back out | কথা দিয়ে কথা না রাখা | To go back on a promise or agreement | The team accused their star player of reneging on his contract.
stinting = sparing = frugal = restricting | দিতে কার্পণ্য করা | To be ungenerous or miserly | The stinting portions of food left the guests unsatisfied.
temper = moderate = soften = mitigate | তীব্রতা কমিয়ে নরম করা | To reduce the intensity of something | The negotiator tried to temper the increasingly hostile atmosphere.
tentative = provisional = uncertain = hesitant | অস্থায়ী, এখনো চূড়ান্ত নয় এমন | Not definite or finalized | The scientists presented tentative findings, awaiting further data.
unprecedented = historic = novel = unparalleled | নজিরবিহীন | Having no previous example | The magnitude of the humanitarian crisis was unprecedented.
vivacious = lively = spirited = animated | প্রাণোচ্ছল | Full of energy and enthusiasm | The vivacious puppy brought joy to the household.
## Group 23
allusive = suggestive = symbolic = implicit | পরোক্ষ ইঙ্গিতপূর্ণ | Containing indirect references or hints | The poem's allusive style left readers wondering about its deeper meaning.
astute = shrewd = discerning = perceptive | বিচক্ষণ ও চতুর | Mentally sharp, clever | The astute detective immediately noticed the inconsistencies in the suspect's story.
commence = begin = initiate = inaugurate | শুরু করা | To start | The graduation ceremony commenced with a processional of faculty members.
convalescent = recuperating = recovering = rehabilitating | রোগমুক্তির পথে থাকা | Regaining health after illness | The convalescent patient enjoyed short walks in the hospital garden.
curb = restrain = suppress = check | লাগাম দেওয়া, নিয়ন্ত্রণ করা | To control or limit | The city passed regulations to curb noise pollution.
decry = denounce = condemn = disparage | প্রকাশ্যে তীব্র নিন্দা করা | To criticize strongly | Environmentalists decry the destruction of rainforests.
duress = coercion = compulsion = pressure | ভয় দেখিয়ে চাপ প্রয়োগ | Forcible constraint or threat | The suspect signed the confession under duress.
evoke = conjure = summon = recall | মনে জাগিয়ে তোলা | To bring to mind or call forth | The old photograph evoked memories of her childhood.
fawn = flatter = grovel = toady | তোষামোদ করা | To act with excessive servility/submission | The courtiers fawned over the king, hoping to gain his favor.
fret = worry = agonize = brood | দুশ্চিন্তা করা | To feel anxious or distressed | She fretted about her son's safety during the storm.
glib = flippant = superficial = slick | মুখে চটপটে কিন্তু আন্তরিক নয় এমন | Speaking smoothly but without sincerity or depth | The politician's glib answers failed to impress the voters.
headstrong = willful = obstinate = stubborn | একরোখা | Determined to have one's own way | The headstrong child refused to listen to her parents.
intermittent = sporadic = irregular = fitful | থেমে থেমে হওয়া | Occurring at intervals; not continuous | The intermittent rain showers made outdoor activities difficult.
ire = rage = fury = wrath | ক্রোধ | Intense anger | The unfair decision aroused the ire of the crowd.
languid = listless = sluggish = enervated | অবসন্ন, উদ্যমহীন | Lacking energy or vitality | The humid weather made everyone feel languid.
lull = respite = pause = hiatus | সাময়িক বিরতি বা শান্ত সময় | A temporary period of calm | There was a lull in the conversation before the argument resumed.
mettlesome = spirited = courageous = plucky | তেজি, সাহসী | Full of energy and determination | The mettlesome young athlete was not afraid of challenges.
mollify = soothe = appease = placate | রাগ বা ক্ষোভ প্রশমিত করা | To calm or reduce in intensity | She tried to mollify her angry friend with kind words.
neutralize = counteract = offset = nullify | নিষ্ক্রিয় করা | To make ineffective or harmless | The antidote neutralized the effects of the poison.
nonplussed = perplexed = baffled = confounded | কী করবে বুঝতে না পারা, হতভম্ব | Confused, unsure how to react | The strange question left him nonplussed.
precipitous = steep = abrupt = hasty | খাড়া, আকস্মিক | Very sudden, dangerously sharp | The stock market took a precipitous drop.
pretentious = ostentatious = showy = affected | নিজেকে জাহির করে এমন | Making exaggerated claims or display | Their pretentious house was filled with expensive but tasteless decorations.
profound = insightful = wise = deep | গভীর, প্রগাঢ় | Showing great understanding or having intellectual depth | The philosopher's work had a profound impact on modern thought.
propagate = spread = disseminate = proliferate | বংশবিস্তার করা, ছড়ানো | To cause to multiply or spread | The rumor propagated quickly through the town.
recourse = resort = remedy = redress | বিপদে সাহায্যের উপায় | Help sought in a difficult situation | When negotiations failed, their only recourse was legal action.
refute = disprove = rebut = invalidate | ভুল প্রমাণ করা | To prove to be false | The scientist's experiments refuted the earlier theory.
regress = revert = decline = deteriorate | পিছিয়ে যাওয়া, অবনতি হওয়া | To move backward, worsen | The patient's health regressed after the treatment stopped.
repercussion = consequence = outcome = aftermath | পরোক্ষ প্রতিক্রিয়া, পরিণাম | Effect or result of an action | The economic repercussions of the war were felt for years.
replenish = refill = restock = restore | আবার পূর্ণ করা | To fill again | Before the long hike, they replenished their water bottles.
vigilant = watchful = alert = attentive | সজাগ, পাহারায় সতর্ক | Keeping careful watch | The security guards remained vigilant throughout the night.
## Group 24
assail = attack = impugn = assault | প্রচণ্ড আক্রমণ করা | To criticize or attack violently | The opposing political candidate assailed her record on environmental issues.
benevolent = generous = altruistic = benign | পরহিতৈষী, সদাশয় | Kind and generous | The benevolent philanthropist donated millions to charity.
berate = scold = chide = rebuke | প্রচণ্ড বকাঝকা করা | To scold or criticize harshly | The coach berated the player for making a careless mistake.
buoyant = cheerful = optimistic = resilient | ভাসমান, প্রফুল্ল | Able to float; cheerful and optimistic | The buoyant hot air balloon drifted across the clear sky.
buttress = support = reinforce = bolster | ঠেকনা দেওয়া, জোরদার করা | To support or strengthen | Evidence was gathered to buttress the prosecution's case.
condone = overlook = excuse = tolerate | অন্যায় দেখেও মেনে নেওয়া | To overlook, forgive, or disregard a fault or offense | The school has a strict policy against condoning any form of bullying.
contravene = violate = transgress = breach | আইন লঙ্ঘন করা | To violate or go against a rule or law | The company was accused of contravening safety regulations.
denounce = condemn = censure = criticize | প্রকাশ্যে নিন্দা করা | To publicly condemn or criticize | Civil rights leaders denounced the unjust law.
despotic = tyrannical = autocratic = dictatorial | স্বৈরাচারী | Ruling with absolute power, often cruelly | The despotic ruler suppressed all opposition to his regime.
deviate = diverge = stray = swerve | স্বাভাবিক পথ থেকে সরে যাওয়া | To depart from a usual course or standard | The explorer deviated from the planned route in search of new territory.
disinterested = impartial = unbiased = neutral | নিরপেক্ষ, স্বার্থহীন | Impartial; free from self-interest | A disinterested judge was brought in to settle the dispute.
escalate = intensify = magnify = augment | দ্রুত তীব্র হয়ে ওঠা | To increase rapidly in intensity | The conflict escalated into a full-scale war.
exorcise = expel = banish = purge | ভূত বা অশুভ আত্মা তাড়ানো | To drive out or get rid of (an evil spirit) | The priest performed an exorcism to rid the house of the alleged demon.
finicky = fussy = fastidious = meticulous | অতিরিক্ত বাছবিচার করে এমন | Overly concerned with minor details; picky | The finicky eater refused anything with the slightest imperfection.
foil = thwart = frustrate = obstruct | পরিকল্পনা ব্যর্থ করে দেওয়া | To prevent from succeeding; hinder | The detective's clever questioning foiled the suspect's alibi.
intertwined = interconnected = entangled = interwoven | পরস্পর জড়ানো | Twisted or joined together | The roots of the ancient trees were beautifully intertwined.
inundate = overwhelm = flood = deluge | প্লাবিত করা, ভাসিয়ে দেওয়া | To overwhelm with an abundance or excess | The city was inundated with tourists during the summer festival.
ironclad = unbreakable = binding = indisputable | লৌহকঠিন, অকাট্য | So strong or secure as to be unbreakable | They signed an ironclad contract, leaving no room for loopholes.
jeopardize = endanger = imperil = risk | বিপদে ফেলা | To put in danger or at risk | Reckless driving jeopardizes the lives of everyone on the road.
mercurial = volatile = capricious = unpredictable | ঘন ঘন মেজাজ বদলায় এমন | Subject to sudden or unpredictable changes in mood | The mercurial artist was known for dramatic shifts in style.
oblivious = unaware = unmindful = heedless | বেখেয়াল, অচেতন | Unaware of what is happening around you | Oblivious to the noise, the child continued building his block tower.
perpetrate = commit = carry out = execute | অপরাধ সংঘটিত করা | To carry out or commit (a harmful or illegal act) | The investigation aimed to identify who had perpetrated the crime.
plaintive = sorrowful = mournful = melancholy | করুণ সুরের | Sounding sad and mournful | The plaintive melody echoed through the empty concert hall.
poignant = touching = moving = affecting | মর্মস্পর্শী | Evoking a keen sense of sadness or regret | The poignant story brought tears to her eyes.
quiescent = inactive = dormant = still | নিষ্ক্রিয়, শান্ত | In a state of inactivity or repose | The volcano had been quiescent for many years.
reiterate = repeat = restate = emphasize | জোর দিয়ে আবার বলা | To say something again for emphasis | The teacher reiterated the instructions to ensure everyone understood.
subside = decrease = abate = lessen | থিতিয়ে আসা, কমে যাওয়া | Become less intense or severe | The storm finally subsided after raging for hours.
subsume = include = incorporate = encompass | বড় কিছুর অন্তর্ভুক্ত করা | To include or absorb (something) in something else | The new company was subsumed into the larger corporation.
surmount = overcome = conquer = vanquish | বাধা অতিক্রম করা | To overcome a difficulty or obstacle | She surmounted all challenges to achieve her dream.
tangential = peripheral = irrelevant = incidental | মূল বিষয়ের সাথে সামান্য সম্পর্কিত | Only slightly connected or related | His comments were tangential to the main topic of discussion.
## Group 25
adept = proficient = skillful = dexterous | অত্যন্ত দক্ষ | Highly skilled or talented | The surgeon was adept at performing even the most complex procedures.
adverse = unfavorable = hostile = detrimental | প্রতিকূল | Unlucky, causing harm or difficulty | The project ran into adverse weather conditions, significantly delaying its completion.
appropriate = suitable = fitting = apt | উপযুক্ত, যথাযথ | Relevant or correct for the situation | It would be more appropriate to discuss this matter privately.
archetype = prototype = model = exemplar | আদি আদর্শ নমুনা | A perfect example or original model | Sherlock Holmes has become the archetype of the brilliant but eccentric detective.
articulate = eloquent = well-spoken = lucid | স্পষ্টভাবে কথা বলতে পারে এমন | Able to express ideas clearly | The professor was highly articulate, making complex theories understandable to the class.
auspicious = promising = favorable = propitious | শুভ, মঙ্গলজনক | Showing signs of future success or good fortune | The company's strong sales figures made for an auspicious start to the year.
bereft = deprived = devoid = lacking | বঞ্চিত, শূন্য | Without something important or valued | She was bereft of hope after the tragedy.
captious = fault-finding = hypercritical = carping | ছিদ্রান্বেষী | Quick to find minor faults, often for trivial reasons | The movie critic's captious reviews were known for their harshness.
conclusive = decisive = definitive = final | চূড়ান্ত, সন্দেহাতীত | Proving something beyond a doubt | The evidence was conclusive; the suspect was undeniably guilty.
conspire = collude = plot = scheme | ষড়যন্ত্র করা | To plan secretly, usually for a harmful purpose | The criminals conspired to rob the bank.
delineate = describe = outline = depict | বিস্তারিত বর্ণনা করা | To define or explain in detail | The report carefully delineated the key steps involved in the project.
disentangle = extricate = separate = unravel | জট ছাড়ানো | To free from something complicated or intertwined | They spent hours trying to disentangle the knotted fishing line.
exhort = urge = implore = entreat | জোরালোভাবে উদ্বুদ্ধ করা | To strongly encourage or press someone to do something | The coach exhorted the players to give their best effort.
frailty = weakness = vulnerability = brittleness | দুর্বলতা, ভঙ্গুরতা | Physical or moral weakness | She showed remarkable resolve in the face of her own frailty.
grievance = complaint = injustice = wrong | অভিযোগ, ক্ষোভের কারণ | A feeling of unfair treatment or cause for protest | The workers staged a strike to air their grievances about low wages.
harangue = rant = tirade = diatribe | দীর্ঘ আক্রমণাত্মক ভাষণ | A long, angry, attacking speech | The protester launched into a harangue against government corruption.
ploy = tactic = maneuver = scheme | সুবিধা পাওয়ার কৌশল, চাল | A cunning strategy to gain advantage | Her apology seemed like a ploy to win back his sympathy.
poise = composure = self-assurance = grace | চাপের মুখে আত্মস্থতা | Calmness and elegance under pressure | The gymnast displayed extraordinary poise during her difficult routine.
pomposity = pretentiousness = arrogance = self-importance | আড়ম্বরপূর্ণ আত্মগরিমা | Overly formal and self-important behavior | The politician's pomposity made him seem arrogant and out of touch.
proxy = substitute = representative = stand-in | প্রতিনিধি, অন্যের হয়ে কাজ করা ব্যক্তি | Someone acting with authority on behalf of another | The CEO sent a proxy to the meeting in her place.
relent = yield = soften = give in | নরম হওয়া, কঠোরতা ত্যাগ করা | To abandon harshness, become more compassionate | The strict teacher finally relented and let the students play outside.
rhetoric = persuasion = oratory = eloquence | বাগ্মিতা, অলংকারপূর্ণ ভাষা | Effective or persuasive use of language | The candidate's speech was filled with empty rhetoric and lacked substance.
rigor = strictness = precision = thoroughness | কঠোরতা, কঠোর নিয়মনিষ্ঠা | Demanding standards and inflexibility | The scientist's work was known for its intellectual rigor.
sparse = meager = scanty = thin | বিরল, পাতলাভাবে ছড়ানো | Low in amount or density | Vegetation was sparse in the arid desert landscape.
steadfast = unwavering = resolute = determined | অটল, অবিচল | Firm and loyal, not changing | Her steadfast support throughout the ordeal was a great comfort.
suspect = dubious = questionable = doubtful | সন্দেহভাজন, নির্ভরযোগ্য নয় এমন | Considered dishonest, unsafe, or unreliable | The police investigated a suspect package found in the building.
tedious = boring = dull = monotonous | ক্লান্তিকর, বিরক্তিকর দীর্ঘ | Too long, slow, or lacking interest | The tedious paperwork took hours to complete.
vitality = energy = liveliness = exuberance | প্রাণশক্তি | The state of being energetic and dynamic | The dancer's performance was full of vitality.
whimsical = playful = fanciful = capricious | খেয়ালখুশিমতো, মজার কল্পনাপূর্ণ | Playful, unpredictable, driven by whims | The whimsical design of the building looked like something from a fairy tale.
yield = produce = generate = surrender | উৎপন্ন করা, নতি স্বীকার করা | To give way to force, produce a result, or give in | The apple tree yielded a bountiful harvest this year.
## Group 26
apprehension = trepidation = foreboding = disquiet | আশঙ্কা, ভবিষ্যতের ভয় | Anxiety or fear about the future | Sarah's apprehension about her job interview was palpable.
ardent = fervent = zealous = passionate | প্রবল উৎসাহী, আগ্রহী | Intensely devoted or enthusiastic | The team's ardent fans cheered them on throughout the game.
axiomatic = indisputable = undeniable = self-apparent | স্বতঃসিদ্ধ | Self-evident, unquestionable | The laws of physics are often considered axiomatic.
cease = terminate = desist = discontinue | থামা, বন্ধ হওয়া | To come to an end, to stop | The rain will cease later this evening.
conducive = propitious = advantageous = beneficial | সহায়ক, অনুকূল | Helpful, favorable to something | The quiet library was conducive to studying.
corporeal = material = bodily = somatic | শারীরিক, দৈহিক | Relating to the physical body | Ghosts are often depicted as fading, insubstantial beings, lacking a corporeal form.
doctrinaire = inflexible = dogmatic = intransigent | তত্ত্বে গোঁড়া, মতবাদসর্বস্ব | Rigidly adhering to beliefs, inflexible | The doctrinaire politician refused to compromise on any issue.
eclectic = diverse = heterogeneous = multifaceted | নানা উৎস থেকে বাছাই করা | Choosing from a variety of sources, styles, or ideas | The restaurant had an eclectic menu, offering dishes from all over the world.
equanimity = tranquility = poise = self-possession | মনের স্থিরতা, প্রশান্তি | Calmness of mind, composure | She handled the crisis with remarkable equanimity.
exorbitant = excessive = extortionate = outrageous | দামে অত্যধিক, গলাকাটা | Unreasonably high (price, amount) | The exorbitant cost of the designer handbag was beyond her budget.
fickle = inconstant = capricious = volatile | চঞ্চল, ঘন ঘন মত বদলায় এমন | Changeable, especially with loyalties or affections | Fashion trends can be notoriously fickle.
figurative = symbolic = representational = allegorical | আলংকারিক, আক্ষরিক নয় এমন | Metaphorical, not literal | The poet used figurative language to paint vivid images in the reader's mind.
flustered = perturbed = discombobulated = disconcerted | ঘাবড়ে যাওয়া, বিচলিত | Agitated or confused | The surprise question flustered the speaker, momentarily interrupting his flow.
gullible = credulous = naive = unsuspecting | সহজে ঠকানো যায় এমন | Easily deceived or tricked | The con artist preyed upon gullible tourists.
idiosyncratic = eccentric = quirky = unconventional | ব্যক্তিবিশেষের নিজস্ব অদ্ভুত বৈশিষ্ট্যপূর্ণ | Peculiar to an individual | Her idiosyncratic sense of style made her stand out.
incidental = secondary = peripheral = subsidiary | আনুষঙ্গিক | Occurring as a minor consequence of something more important | The costs of travel are incidental to the main purpose of the trip.
ingrained = entrenched = deep-rooted = deep-seated | গভীরভাবে গেঁথে যাওয়া | Firmly established, difficult to change | The ingrained belief in superstitions was hard to shake off.
insolent = impertinent = impudent = audacious | উদ্ধত, অসভ্য | Rude and disrespectful | The student's insolent remark earned him a detention.
lampoon = parody = burlesque = caricature | ব্যঙ্গ করা | To ridicule or satirize | The political cartoonist was famous for his sharp lampoons of public figures.
lavish = opulent = sumptuous = prodigal | দরাজ, বিলাসবহুল | Extravagant, luxurious | The wedding reception was a lavish affair with a five-course meal.
lugubrious = doleful = melancholy = dismal | শোকাচ্ছন্ন, বিষাদময় | Mournful, gloomy | The lugubrious music set a somber tone for the funeral.
macabre = gruesome = grisly = morbid | বীভৎস, মৃত্যু-সম্পর্কিত | Disturbing, focused on death | The horror movie was filled with macabre scenes.
morose = gloomy = sulky = despondent | গোমড়ামুখো | Sullen and ill-tempered | The morose teenager refused to participate in any activities.
officious = meddlesome = intrusive = impertinent | অযাচিত খবরদারি করে এমন | Interfering, offering unwanted help or advice | The officious store clerk kept trying to steer her towards more expensive items.
ramification = repercussion = implication = outcome | শাখাপ্রশাখার মতো ছড়ানো ফলাফল | Consequence of an action | The company didn't fully understand the ramifications of its decision.
serene = tranquil = placid = composed | প্রশান্ত | Calm, peaceful | The serene lake at dawn was a breathtaking sight.
supplant = supersede = displace = oust | উৎখাত করে জায়গা দখল করা | To replace, especially by force | The new technology quickly supplanted the old methods.
tacit = implicit = implied = unspoken | মুখে না বলেও বোঝা যায় এমন, মৌন | Understood without being stated | There was a tacit agreement between them to keep the matter secret.
transcend = surpass = outstrip = exceed | সীমা অতিক্রম করে ঊর্ধ্বে ওঠা | To rise above or go beyond | The artist's work transcended the limitations of her medium.
treatise = dissertation = monograph = exposition | গবেষণামূলক গ্রন্থ বা প্রবন্ধ | Formal, written work on a subject | He wrote a lengthy treatise on the history of philosophy.
## Group 27
antagonize = provoke = irritate = harass | শত্রু বানিয়ে ফেলা, খেপিয়ে তোলা | To cause hostility or annoyance | The child loved to antagonize his younger sister.
barren = sterile = unproductive = desolate | বন্ধ্যা, অনুর্বর | Unable to produce anything (ideas, offspring, crops) | The desert landscape was stark and barren.
bombastic = pompous = pretentious = inflated | শব্দাড়ম্বরপূর্ণ | Overly wordy and self-important in language | The speaker's bombastic style quickly bored the audience.
cajole = persuade = coax = wheedle | মিষ্টি কথায় রাজি করানো | To gently convince through flattery or persistent requests | She managed to cajole her reluctant friend into going to the party.
chary = cautious = wary = hesitant | ঝুঁকি নিতে অনিচ্ছুক, সাবধানী | Careful and reluctant to take risks | Investors were chary about putting money into the volatile market.
curmudgeon = grouch = grump = crank | খিটখিটে বদমেজাজি লোক | Bad-tempered and irritable person | The old man had a reputation as a curmudgeon.
dirge = lament = elegy = requiem | শোকগাথা | A mournful song or poem, especially for the dead | The funeral procession played a slow, mournful dirge.
estimable = admirable = respectable = commendable | শ্রদ্ধার যোগ্য | Deserving of respect and admiration | The professor was an estimable scholar in her field.
euphemism = substitute = indirect term = polite expression | কটু কথার কোমল প্রকাশ | A milder way to say something harsh or blunt | "Passed away" is a common euphemism for "died".
excoriate = criticize = denounce = censure | চামড়া ছাড়ানো সমালোচনা করা | To criticize very harshly | The film critic excoriated the director's latest movie.
exigent = urgent = pressing = critical | জরুরি | Demanding immediate attention | The exigent situation required swift action.
haughty = arrogant = conceited = supercilious | দাম্ভিক | Excessively proud of oneself and scornful of others | The haughty heiress treated her servants with disdain.
heady = intoxicating = exhilarating = potent | নেশা ধরানো, মাতাল করা | Having a strong, often overpowering effect | The heady scent of jasmine filled the air.
imperturbable = calm = composed = unflappable | কিছুতেই বিচলিত হয় না এমন | Unable to be upset or agitated | The yoga instructor maintained an imperturbable demeanor even in stressful situations.
implacable = relentless = unforgiving = unyielding | কিছুতেই শান্ত করা যায় না এমন | Unable to be appeased or pacified | The detective was implacable in his pursuit of justice.
lambaste = berate = rebuke = scold | তীব্র ভাষায় আক্রমণ করা | To criticize harshly and severely | The coach lambasted the players for their poor performance.
miscreant = villain = scoundrel = reprobate | দুর্বৃত্ত | A person who does bad things or breaks the law | The police were searching for the miscreant who had vandalized the property.
peccadillo = minor offense = indiscretion = fault | ছোটখাটো দোষ | A small sin or fault | They were willing to overlook his occasional peccadilloes.
philistine = uncultured = boorish = materialistic | শিল্প-সংস্কৃতিতে রুচিহীন ব্যক্তি | A person lacking in cultural awareness and taste | He dismissed the art exhibit as the work of philistines.
relegate = demote = downgrade = assign | নিচের স্তরে নামিয়ে দেওয়া | To put in a lower rank or less important position | The company relegated him to a less prestigious position.
repugnant = repulsive = disgusting = abhorrent | জঘন্য, ঘৃণ্য | Causing strong dislike or aversion | The smell of rotting garbage was utterly repugnant.
sentimental = nostalgic = emotional = tender | আবেগপ্রবণ | Marked by strong feelings or tenderness | She kept all her old love letters for sentimental reasons.
squander = waste = misuse = dissipate | অপচয় করা | To spend extravagantly or foolishly | He squandered his inheritance on frivolous luxuries.
swindle = cheat = defraud = trick | ঠকিয়ে টাকা নেওয়া | To obtain something by dishonesty | The con artist swindled unsuspecting victims out of their savings.
tangible = touchable = real = concrete | ধরাছোঁয়া যায় এমন, বাস্তব | Able to be perceived by touch | They needed tangible evidence to support their claim.
turpitude = depravity = wickedness = immorality | চরম নীচতা, নৈতিক কলুষ | Shameful or wicked behavior | The politician's acts of turpitude shocked the nation.
unalloyed = pure = absolute = unqualified | নির্ভেজাল, খাঁটি | Not mixed with other elements; complete | The joy she felt at her graduation was unalloyed.
undercut = undermine = weaken = sabotage | কম দামে বেচে প্রতিযোগীকে হারানো | To sell at a lower price than a competitor; to impair | The new store undercut its competitors' prices to attract customers.
wheedle = flatter = coax = persuade | তোষামোদ করে আদায় করা | To use flattery or gentle persuasion to get something desired | The child tried to wheedle an extra piece of candy from his mother.
xenophobic = prejudiced = intolerant = insular | বিদেশিদের প্রতি বিদ্বেষী | Having fear or hatred of foreigners or strangers | The rise in xenophobic sentiment worried human rights activists.
## Group 28
abeyance = suspension = dormancy = deferral | সাময়িক স্থগিত অবস্থা | A state of temporary inactivity or suspension | The plans for the new library were put in abeyance due to budget cuts.
abstract = theoretical = conceptual = nonrepresentational | বিমূর্ত | Existing in thought or as a concept, not concrete | Her paintings were abstract explorations of color and form.
affront = insult = offense = indignity | প্রকাশ্য অপমান | An open or intentional insult or show of disrespect | The rude remark was considered a personal affront.
agitate = disturb = excite = foment | উত্তেজিত করা, আন্দোলন করা | To disturb or excite emotionally; to stir up public discussion | The political activist agitated the crowd with his fiery speech.
august = majestic = venerable = imposing | মহিমান্বিত | Inspiring awe and reverence due to great dignity or importance | The august cathedral stood as a testament to centuries of devotion.
burnish = polish = buff = shine | ঘষে চকচকে করা | To make smooth and shiny by polishing | She burnished the antique silver until it gleamed.
coy = shy = modest = demure | লজ্জার ভান করা | Pretending to be shy or modest in a flirtatious way | Her coy smile and playful glances hinted at her interest.
deprecate = belittle = disparage = decry | অসমর্থন জানানো, খাটো করা | To express disapproval of | I deprecate his reckless behavior and lack of concern for others.
disdain = contempt = scorn = derision | তাচ্ছিল্য | A feeling of strong dislike or disapproval toward something considered unworthy | The aristocrat looked upon the commoners with disdain.
disperse = scatter = dissipate = disband | ছত্রভঙ্গ করা, চারদিকে ছড়ানো | To spread or scatter over a wide area | The crowd dispersed after the concert was over.
distend = swell = expand = bloat | ভেতরের চাপে ফুলে ওঠা | To become enlarged or swollen due to pressure from inside | The balloon distended as more and more air was blown into it.
endemic = native = indigenous = prevalent | নির্দিষ্ট অঞ্চলে সীমাবদ্ধ, স্থানীয় | Peculiar to or consistently found in a particular area or among a specific group | Malaria is endemic to certain tropical regions.
enmity = hostility = hatred = antagonism | শত্রুতা | A deep-seated feeling of hatred or ill will | The enmity between the two nations had lasted for centuries.
gauche = awkward = tactless = uncouth | সামাজিক আচরণে আনাড়ি | Lacking social polish or grace | His gauche attempts at flirting were embarrassing.
hysterical = frenzied = overwrought = uncontrolled | আবেগে নিয়ন্ত্রণহীন, উন্মত্তপ্রায় | Exhibiting overwhelming, uncontrolled emotion | The woman became hysterical as she searched for her lost child.
impudent = disrespectful = impertinent = insolent | নির্লজ্জ রকম বেয়াদব | Boldly rude or disrespectful | The impudent student was sent to the principal's office.
inchoate = rudimentary = undeveloped = incipient | সবে শুরু হওয়া, অপূর্ণাঙ্গ | Just beginning; not fully formed or developed | The project was still in its inchoate stages, with only a rough outline in place.
penchant = liking = fondness = inclination | বিশেষ অনুরাগ | A strong liking or inclination towards something | He had a penchant for collecting antique clocks.
quandary = dilemma = predicament = plight | কিংকর্তব্যবিমূঢ় অবস্থা, উভয়সংকট | A state of uncertainty or confusion about what to do | The unexpected situation left her in a quandary.
quarantine = isolate = segregate = confine | রোগ ঠেকাতে আলাদা রাখা | To isolate in order to prevent the spread of disease | The ship was quarantined due to an outbreak of illness on board.
quash = suppress = subdue = squash | জোর করে দমন বা বাতিল করা | To put an end to forcibly and decisively | The rebellion was quashed by the government forces.
quibble = bicker = squabble = nitpick | তুচ্ছ বিষয়ে তর্ক করা | To argue or find fault over minor or trivial matters | Let's not quibble over such small details.
ravage = devastate = ruin = pillage | ধ্বংসলীলা চালানো | To cause severe and widespread damage to | The storm ravaged the coastal town.
recant = retract = renounce = disavow | আগের বক্তব্য প্রত্যাহার করা | To publicly withdraw or disavow a previously held belief or statement | He was forced to recant his earlier testimony.
redoubtable = formidable = fearsome = awe-inspiring | সমীহ জাগানো, দুর্ধর্ষ | Inspiring fear and awe | The dragon was a redoubtable foe.
retiring = shy = modest = reserved | লাজুক, নিভৃতচারী | Withdrawn and tending to avoid company | She had a retiring personality and preferred to keep to herself.
shrill = piercing = high-pitched = grating | তীক্ষ্ণ ও কানে লাগা শব্দের | High-pitched and unpleasant to the ear | The shrill sound of the alarm made everyone jump.
sophistry = trickery = deception = specious reasoning | কুযুক্তি | The use of intentionally deceptive or misleading arguments | His argument was pure sophistry, devoid of any real logic.
substantiate = verify = confirm = validate | প্রমাণ দিয়ে প্রতিষ্ঠিত করা | To prove the truth of something with evidence | The detectives worked to substantiate their theory with concrete facts.
wily = cunning = crafty = shrewd | ধূর্ত | Clever and deceptive | The wily fox managed to evade the hunters at every turn.
## Group 29
abscond = flee = escape = bolt | পালিয়ে গা ঢাকা দেওয়া | To leave hastily and secretly, often to avoid capture | The thief absconded with the jewels in the dead of night.
apogee = zenith = pinnacle = climax | সর্বোচ্চ বিন্দু, চরম শিখর | The highest point or furthest point from Earth in the orbit of a celestial object | The company's expansionary phase reached its apogee in the early 2000s.
aspersion = slander = defamation = denigration | মানহানিকর মন্তব্য | A damaging remark or attack on someone's reputation | The allegations were unsubstantiated aspersions on the politician's character.
bawdy = raunchy = lewd = obscene | অশ্লীল রসিকতাপূর্ণ | Dealing with sexual matters in a humorous way; often considered vulgar | The play was filled with bawdy humor that made some audience members uncomfortable.
chagrin = annoyance = vexation = mortification | ব্যর্থতাজনিত মনঃকষ্ট | Distress or embarrassment caused by humiliation or failure | To her chagrin, she stumbled during her dance performance.
collude = conspire = collaborate secretly = connive | গোপনে যোগসাজশ করা | To cooperate in a secret way, especially for an illegal or deceitful purpose | Rival companies were accused of colluding to fix prices.
commiserate = sympathize = empathize = condole | সমবেদনা জানানো | To express or feel sympathy or pity | He commiserated with her over the loss of her beloved pet.
conflagration = inferno = blaze = wildfire | ভয়াবহ অগ্নিকাণ্ড | An extensive and destructive fire | The conflagration destroyed acres of forest land.
contretemps = mishap = blunder = embarrassment | অপ্রত্যাশিত বিব্রতকর ঘটনা | An unexpected and unfortunate occurrence | A scheduling contretemps led to both speakers arriving at the same time.
conviction = certitude = belief = assurance | দৃঢ় বিশ্বাস | A firmly held belief or opinion | She spoke with such conviction that she swayed the audience in her favor.
croon = hum = warble = sing softly | নিচু মিষ্টি সুরে গাওয়া | To sing or hum in a soft, sentimental manner | He crooned a sweet lullaby to his newborn daughter.
depose = oust = overthrow = unseat | ক্ষমতাচ্যুত করা | To remove from office suddenly and forcefully, typically a ruler | The king was deposed in a military coup.
detente = truce = thaw = easing of tensions | দুই দেশের উত্তেজনা প্রশমন | The easing of hostility or strained relations, usually between countries | After years of conflict, the two countries finally reached a detente.
dowdy = shabby = frumpy = unfashionable | সেকেলে ও অনাকর্ষণীয় পোশাকের | Lacking in smartness or good taste in appearance | Her dowdy clothes made her seem much older than she was.
echelon = rank = level = status | সংগঠনের পদমর্যাদার স্তর | A level or rank within an organization or system | She quickly rose through the echelons of the corporation.
ennui = boredom = tedium = listlessness | কর্মহীন একঘেয়েমি, অবসাদ | A feeling of utter weariness and dissatisfaction resulting from lack of interest | A sense of ennui washed over him during the long, monotonous meeting.
expatiate = elaborate = enlarge = dwell on | সবিস্তারে বলা বা লেখা | To speak or write at length or in great detail | The professor tended to expatiate on his favorite topics.
fraught = charged = tense = anxious | উদ্বেগ বা বিপদে পরিপূর্ণ | Filled with or destined to result in something undesirable | Their journey home was fraught with danger.
fulcrum = pivot = support = linchpin | আলম্ব, মূল ভরকেন্দ্র | The point or thing on which something rests or is supported and provides leverage | The politician's campaign promises became the fulcrum of his electoral strategy.
imbroglio = entanglement = predicament = mess | জটিল বিব্রতকর পরিস্থিতি | An extremely confused, complicated, or embarrassing situation | He became embroiled in an imbroglio over a financial dispute.
jocund = merry = cheerful = jovial | হাসিখুশি | Marked by high spirits and lively mirthfulness | He was full of jocund laughter and playful banter.
languish = weaken = decline = fade | অবহেলায় ধুঁকতে থাকা | To suffer in a state of neglect or from being forced to remain in an unfavorable situation | The prisoners languished in their cells for years.
nadir = low point = bottom = trough | সর্বনিম্ন বিন্দু | The lowest or most unsuccessful point in a situation | After the stock market crash, his wealth reached its nadir.
nimble = agile = dexterous = sprightly | ক্ষিপ্র, চটপটে | Quick and light in movement or action | The gymnast's movements were incredibly nimble.
ominous = threatening = menacing = foreboding | অশুভ, অমঙ্গলসূচক | Giving the impression that something bad or unpleasant is going to happen | The ominous clouds overhead foreshadowed a storm.
outlandish = bizarre = eccentric = peculiar | কিম্ভূতকিমাকার, উদ্ভট | Looking or sounding extremely strange or unusual | Her outlandish fashion sense always turned heads.
propitious = favorable = advantageous = auspicious | সাফল্যের অনুকূল, শুভ লক্ষণযুক্ত | Giving or indicating a good chance of success | The weather conditions were propitious for planting the new crop.
prurient = salacious = lustful = lewd | কামুক, যৌন বিষয়ে অতি আগ্রহী | Having or encouraging excessive interest in sexual matters | The magazine was criticized for its prurient content.
sadistic = cruel = malicious = perverse | অন্যকে কষ্ট দিয়ে আনন্দ পায় এমন | Deriving pleasure from inflicting pain, suffering, or humiliation on others | The sadistic murderer showed no remorse for his crimes.
zenith = peak = apex = pinnacle | শীর্ষবিন্দু | The highest point or state; a culmination | At the zenith of his career, the actor was beloved by fans worldwide.
## Group 30
aberrant = deviant = abnormal = irregular | স্বাভাবিক নিয়ম থেকে বিচ্যুত | Departing from the usual or accepted standard | Her aberrant behavior raised concerns among her colleagues.
abide = tolerate = endure = comply | সহ্য করা, মেনে চলা | To put up with or accept something undesirable | Students must abide by the school's dress code.
bravado = swagger = bluster = audacity | লোকদেখানো সাহস | A bold display of courage, often intended to impress | His acts of bravado often landed him in trouble.
allow = permit = grant = authorize | অনুমতি দেওয়া | To give permission or consent | The teacher allowed the students to work in groups.
capitulate = surrender = yield = submit | আত্মসমর্পণ করা | To give in or cease to resist | After a long siege, the defenders were forced to capitulate.
cogitate = ponder = contemplate = meditate | গভীরভাবে ভাবা | To think deeply | The philosopher cogitated on the nature of existence.
deportment = behavior = conduct = bearing | চালচলন, আচরণ | A person's manner or way of carrying themselves | Her impeccable deportment made her a favorite among the guests.
extemporize = improvise = ad-lib = wing it | প্রস্তুতি ছাড়া তাৎক্ষণিক বলা বা করা | To perform without preparation | The speaker had to extemporize when he forgot his notes.
factious = divisive = sectarian = discordant | দলাদলি সৃষ্টিকারী | Causing disagreement or dissension | The factious political climate made it difficult to pass legislation.
fallow = dormant = idle = unproductive | পতিত, অনাবাদি | (Of land) left unplanted; inactive | The fields lay fallow during the winter months.
feint = ruse = trick = bluff | ধোঁকা দেওয়ার চাল | A deceptive movement or act intended to mislead | The boxer used a feint to draw his opponent into an opening.
flagrant = blatant = glaring = egregious | প্রকাশ্য ও জঘন্য | Shockingly obvious or outrageous | The politician's corruption was a flagrant abuse of power.
gratuitous = unnecessary = unwarranted = unjustified | অকারণ | Given or done without good reason | The movie contained scenes of gratuitous violence.
grovel = cower = cringe = fawn | পায়ে পড়ে কাকুতি-মিনতি করা | To act in a submissive or subservient manner | He refused to grovel before his superiors to get a promotion.
indecorous = improper = unseemly = inappropriate | অশালীন | Not in keeping with good taste or standards of behavior | His indecorous remarks shocked the other guests.
intrigue = plot = scheme = conspiracy | চক্রান্ত | A secret plan or underhanded activity | The palace was rife with political intrigue.
nominal = token = symbolic = minimal | নামমাত্র | Very small or insignificant | They charged a nominal fee for the service.
obdurate = stubborn = inflexible = unyielding | অনমনীয়, পাষাণহৃদয় | Refusing to change one's mind | The company's obdurate stance in negotiations led to a stalemate.
obstreperous = unruly = boisterous = noisy | উচ্ছৃঙ্খল ও হট্টগোলকারী | Difficult to control and often noisy | The obstreperous crowd made it difficult for the speaker to be heard.
odious = repulsive = detestable = abhorrent | ঘৃণ্য, কদর্য | Extremely unpleasant or causing strong dislike | The crime was so odious that it shocked the entire nation.
plucky = courageous = spirited = brave | সাহসী ও দৃঢ়চেতা | Showing determination and a willingness to take risks | The plucky firefighter rushed into the burning building to save a child.
precocious = advanced = gifted = mature | অকালপক্ব | Showing unusually early development, especially mentally | The precocious child was reading college-level textbooks by the age of ten.
remuneration = payment = compensation = reimbursement | পারিশ্রমিক | Money paid for work or services | The employees demanded fair remuneration for their overtime work.
slovenly = untidy = careless = sloppy | নোংরা ও অগোছালো | Messy and dirty, showing a lack of care | His slovenly appearance made a poor impression on the interviewer.
soliloquy = monologue = speech to oneself | স্বগতোক্তি | A dramatic speech where a character speaks their thoughts aloud, regardless of other listeners | Hamlet's famous soliloquy, "To be or not to be..." reveals his inner turmoil.
spurn = reject = scorn = disdain | ঘৃণাভরে ফিরিয়ে দেওয়া | To refuse or dismiss with contempt | The rejected suitor spurned his former love.
stolid = impassive = unemotional = unresponsive | ভাবলেশহীন | Showing little emotion or animation | The soldier maintained a stolid expression even in the face of danger.
temerity = audacity = boldness = recklessness | হঠকারী দুঃসাহস | Excessive confidence or boldness, often leading to disregard of danger | She had the temerity to challenge her boss's decision.
tenuous = weak = flimsy = shaky | ক্ষীণ, নড়বড়ে | Very slight or insubstantial | The evidence supporting their claim was tenuous at best.
verve = enthusiasm = vigor = liveliness | উদ্দীপনা, প্রাণচাঞ্চল্য | Energy and spirit | The dancer performed with great verve and passion.
## Group 31
abrogate = repeal = annul = revoke | আইন বা চুক্তি রদ করা | To formally abolish or do away with (a law, right, or agreement) | The company decided to abrogate the old contract and negotiate a new one.
aghast = horrified = appalled = shocked | আতঙ্কে স্তম্ভিত | Filled with overwhelming shock or amazement | The audience was aghast at the magician's seemingly impossible trick.
apprise = inform = notify = advise | অবগত করা | To give notice to or inform someone | The manager will apprise us of any changes to the schedule.
beguile = deceive = charm = trick | মোহিত করে ধোঁকা দেওয়া | To charm or influence someone, often with the intent to deceive | The con artist beguiled the elderly woman, stealing her money.
boon = blessing = benefit = godsend | আশীর্বাদ, বড় উপকার | A helpful or beneficial thing | The new technology proved to be a boon for the company's efficiency.
callous = heartless = unfeeling = insensitive | নির্দয়, অনুভূতিহীন | Showing an insensitive and cruel disregard for others | His callous remarks about the tragedy demonstrated a lack of empathy.
coddle = pamper = spoil = overprotect | অতিরিক্ত আদর করা | To treat with extreme or excessive care | Parents sometimes coddle their children, preventing them from learning independence.
crescendo = climax = peak = culmination | শব্দের ক্রমশ জোরালো হওয়া | A gradual increase in loudness or force, particularly in music | The symphony reached a dramatic crescendo before the final movement.
extenuating = mitigating = justifying = lessening | অপরাধের গুরুত্ব কমায় এমন | Making (guilt or an offense) seem less serious or more forgivable | The judge considered the extenuating circumstances before deciding on a sentence.
frenetic = frantic = frenzied = wild | উন্মত্ত ব্যস্ততাপূর্ণ | Fast, energetic, and uncontrolled in behavior or activity | The city had a frenetic pace that could be overwhelming for some visitors.
fringe = peripheral = marginal = unorthodox | মূলধারার বাইরের প্রান্ত | The unconventional, extreme, or marginal part of a group or activity; on the outer edge | Her interest in fringe science led her to research unusual theories.
hapless = unfortunate = unlucky | হতভাগ্য | Unlucky or unfortunate | The hapless traveler lost his luggage and missed his flight.
immaculate = spotless = flawless = perfect | একদম পরিষ্কার, নিষ্কলঙ্ক | Perfectly clean, neat, and tidy; free from flaws or mistakes | The hotel room was immaculate when we arrived.
obfuscate = confuse = obscure = muddle | ইচ্ছা করে অস্পষ্ট করা | To make something unclear, confusing, or difficult to understand | Politicians sometimes obfuscate the truth to avoid answering difficult questions.
ossify = rigidify = harden = solidify | শক্ত ও অনমনীয় হয়ে যাওয়া | To become rigid or inflexible (in habits, opinions, etc.); to turn into bone | Some people fear that, as they age, their ideas will ossify.
pastiche = imitation = medley = homage | অন্যের শৈলী অনুকরণে রচিত শিল্পকর্ম | An artistic work (literature, music, etc.) that imitates the style of previous works | The director's new film was considered a clever pastiche of classic detective movies.
perspicacious = astute = shrewd = discerning | তীক্ষ্ণ অন্তর্দৃষ্টিসম্পন্ন | Having keen mental perception and understanding | The perspicacious detective immediately noticed inconsistencies in the witness's story.
ponderous = heavy = cumbersome = dull | ওজনে ভারী ও মন্থর | Slow and clumsy due to weight; labored and dull | The philosopher's writing style was ponderous and difficult to understand.
recluse = hermit = loner = solitary | নির্জনবাসী ব্যক্তি | A person who lives in voluntary seclusion from the public and society | The reclusive billionaire rarely made public appearances.
retaliate = counterattack = strike back = avenge | পাল্টা আঘাত করা, প্রতিশোধ নেওয়া | To fight back against an attack; to return like for like | Nations sometimes retaliate against trade restrictions imposed by other countries.
rhapsody = ecstasy = euphoria = elation | উচ্ছ্বাস, আবেগময় সংগীত | A state of extreme joy or intense enthusiasm; a piece of music marked by freedom of form and expression | Fans went into a rhapsody when the team scored the winning goal.
serendipitous = fortuitous = happy = lucky | আকস্মিক সৌভাগ্যে পাওয়া | Occurring or discovered by chance in a happy or beneficial way | A serendipitous meeting at a conference led to a wonderful job opportunity.
shirk = avoid = evade = dodge | দায়িত্ব ফাঁকি দেওয়া | To neglect or avoid a duty or responsibility | He was never one to shirk his responsibilities.
sinecure = cushy job = easy position | প্রায় বিনা কাজের আরামের চাকরি | A position requiring little to no work but giving the holder status or financial benefit | Politicians sometimes appoint their allies to comfortable sinecure positions.
sinuous = curving = winding = twisting | সর্পিল, ঢেউ খেলানো | Having many curves, bends, or turns; characterized by graceful, flowing lines | The river followed a sinuous path through the valley.
stanch = stop = halt = stem | রক্ত পড়া বন্ধ করা | To stop or restrict the flow of something (usually blood) | The nurse quickly applied pressure to stanch the flow of blood.
surfeit = excess = overabundance = glut | অতিরিক্ত পরিমাণ, আধিক্য | An excessive amount of something | A surfeit of food at the party led to a lot of leftovers.
ulterior = hidden = covert = concealed | গোপন মতলবযুক্ত | An intentionally hidden motive or purpose | Some suspected the company's charitable donations had an ulterior motive of improving their public image.
voluble = talkative = garrulous = loquacious | অনর্গল কথা বলে এমন | Speaking or spoken incessantly and fluently | The voluble speaker kept the audience entertained for hours.
sordid = sleazy = dirty = morally corrupt | নোংরা, নৈতিকভাবে জঘন্য | Involving immoral or dishonorable actions and motives; dirty or squalid | The scandal exposed the politician's sordid past.
## Group 32
abstruse = arcane = esoteric = recondite | দুরূহ, বোঝা কঠিন | Difficult to understand; obscure | The philosopher's work was so abstruse that few scholars could fully comprehend it.
auxiliary = ancillary = supplementary = accessory | সহায়ক, অতিরিক্ত | Providing additional help or support | The auxiliary power generator kicked in when the main electricity supply failed.
caricature = parody = burlesque = travesty | ব্যঙ্গচিত্র, বিকৃত উপস্থাপন | A grotesque or exaggerated representation | The political cartoonist drew a caricature of the senator, emphasizing his large nose and ears.
depravity = corruption = wickedness = degeneracy | চরিত্রহীনতা, নৈতিক অধঃপতন | Moral corruption or wickedness | The crimes revealed a level of depravity that shocked the community.
dilettante = dabbler = amateur = nonprofessional | শৌখিন, অগভীর চর্চাকারী | Someone with a superficial interest in an art or field of knowledge | He was a mere dilettante in the field of music, more interested in talking about it than practicing.
effrontery = audacity = impudence = impertinence | নির্লজ্জ ঔদ্ধত্য | Shameless boldness or arrogance | The student's effrontery in talking back to the teacher earned him a detention.
encroach = intrude = infringe = trespass | ধীরে ধীরে অনধিকার দখল করা | To advance beyond proper limits; to make gradual inroads | The development of new housing encroached upon the wildlife preserve.
endow = bestow = grant = bequeath | গুণ বা সম্পদ দান করা | To provide with a quality, ability, or asset | The wealthy philanthropist endowed the university with a large scholarship fund.
entreat = beseech = implore = plead | কাতর অনুরোধ করা | To ask earnestly or anxiously; to beg | The children entreated their parents for permission to go to the amusement park.
gregarious = sociable = outgoing = convivial | মিশুক | Enjoyment of the company of others; fond of company | The gregarious puppy loved making new friends at the dog park.
indictment = accusation = charge = arraignment | আনুষ্ঠানিক অভিযোগপত্র | A formal accusation of a serious crime | The grand jury issued an indictment against the politician for corruption.
indignant = resentful = aggrieved = infuriated | অন্যায়ে ক্ষুব্ধ | Feeling or showing anger because of something unjust or unfair | The workers were indignant at the company's decision to cut their wages.
ineluctable = unavoidable = inescapable = inevitable | অনিবার্য | Impossible to avoid or evade | Despite her best efforts, the ineluctable march of time brought about many changes.
inquisitive = curious = inquiring = probing | কৌতূহলী | Eager for knowledge; showing curiosity | The inquisitive child asked a never-ending stream of questions.
latitude = freedom = scope = leeway | কাজের বা চিন্তার স্বাধীনতা | Freedom from narrow limitations; scope for action or thought | The teacher gave her students wide latitude in choosing their research topics.
levity = lightheartedness = frivolity = flippancy | গুরুতর বিষয়ে চপলতা, লঘুতা | Treating a serious matter with humor or a lack of due respect | His levity during the funeral service was considered inappropriate.
malevolent = malicious = spiteful = malign | অন্যের অমঙ্গল চায় এমন, বিদ্বেষপরায়ণ | Wishing evil or harm upon others | The villain's malevolent plot threatened the safety of the entire city.
mediate = arbitrate = intervene = negotiate | মধ্যস্থতা করা | To intervene between two conflicting parties in order to bring about an agreement | The diplomat was called upon to mediate the peace talks between the warring nations.
occlude = obstruct = block = impede | পথ আটকে বন্ধ করা | To stop, close up, or obstruct | A blood clot occluded the artery, preventing proper circulation.
pacify = appease = placate = mollify | শান্ত করা | To quell anger, agitation, or excitement | The mother tried to pacify her crying baby with a lullaby.
paragon = model = exemplar = ideal | আদর্শ দৃষ্টান্ত, নিখুঁত উদাহরণ | A person or thing regarded as a perfect example | The athlete was considered a paragon of sportsmanship and dedication.
patronize = condescend = treat with superiority | অনুগ্রহের ভান করে ছোট করা | Treat in a way that is apparently kind or helpful but betrays a feeling of superiority | The wealthy woman patronized the local artists, making them feel small and insignificant.
penurious = destitute = impoverished = indigent | নিঃস্ব, অতি দরিদ্র | Extremely poor or lacking in resources | The penurious family struggled to put food on the table.
piquant = zesty = spicy = tangy | ঝাঁঝালো সুস্বাদু | Having a pleasantly sharp taste or stimulating quality | The piquant sauce added a delightful kick to the dish.
rampant = uncontrolled = unchecked = widespread | লাগামহীন, অবাধে ছড়ানো | Growing or spreading in an unrestrained, unchecked way | Corruption was rampant throughout the government.
remote = distant = isolated = faraway | দূরবর্তী, প্রত্যন্ত | Located far away or secluded; also slight or faint (as in possibility) | The remote village was only accessible by a long and difficult trek.
reprobate = scoundrel = degenerate = immoral | চরিত্রহীন নীতিভ্রষ্ট ব্যক্তি | An unprincipled or wicked person | The reprobate's actions brought shame upon his family.
turbid = muddy = cloudy = opaque | ঘোলা | (Of liquids) Thick or opaque with sediment; confused or muddled | The rainwater runoff turned the river turbid.
turgid = swollen = bloated = pompous | স্ফীত, আড়ম্বরপূর্ণ ভাষার | Excessively embellished in style or language (bombastic); physically swollen or distended | The writer's turgid prose was difficult to understand.
vacuous = empty-headed = mindless = inane | বুদ্ধিশূন্য, অন্তঃসারশূন্য | Showing lack of thought or intelligence | The celebrity's vacuous comments disappointed her fans.
## Group 33
affluent = prosperous = wealthy = opulent | ধনী, বিত্তশালী | Having a great deal of money; wealthy | The affluent businessman donated generously to the local charity.
allegorical = symbolic = figurative = representational | রূপকাশ্রিত, গূঢ় অর্থবহ | Containing a hidden moral or political meaning | The animal characters in "Animal Farm" represent an allegorical critique of communism.
allude = refer = suggest = hint | পরোক্ষভাবে উল্লেখ করা | Suggest or call attention to indirectly | The professor alluded to the historical significance of the artwork without explicitly stating it.
amplify = increase = magnify = intensify | আরও জোরালো বা বড় করা | Make something louder, larger, or stronger | The microphone amplified the speaker's voice throughout the auditorium.
catastrophic = disastrous = ruinous = devastating | বিপর্যয়কর | Causing sudden great damage or suffering | The catastrophic earthquake left thousands of people without homes.
contemporary = modern = current = present-day | সমসাময়িক, আধুনিক | Living or occurring at the same time | The museum's exhibit showcased the work of contemporary artists.
conundrum = riddle = enigma = puzzle | ধাঁধা, কঠিন সমস্যা | A confusing and difficult problem or question | The detectives were faced with a conundrum when the evidence seemed to contradict itself.
defame = slander = malign = libel | মানহানি করা | Damage the good reputation of (someone) | The tabloid tried to defame the celebrity with false rumors.
detract = diminish = lessen = depreciate | মূল্য বা গুণ কমিয়ে দেওয়া | Reduce or take away the worth or value of | His negative comments detracted from the overall success of the project.
detrimental = harmful = damaging = injurious | অনিষ্টকর | Tending to cause harm | Smoking is detrimental to your health.
devious = cunning = deceitful = underhanded | কুটিল | Showing a skillful use of underhanded tactics to achieve goals | The devious politician manipulated public opinion to further his own agenda.
dormant = inactive = sleeping = latent | সুপ্ত | Temporarily inactive or inoperative | The volcano had been dormant for centuries before it suddenly erupted.
draconian = harsh = severe = rigorous | আইনে অতি কঠোর ও নির্মম | (Of laws or their application) excessively harsh and severe | The new school rules were considered draconian by the students.
egalitarian = equal = fair = democratic | সমতাবাদী | Relating to the principle that all people are equal and deserve equal rights | The leader championed an egalitarian society where every person had the same opportunities.
elusive = evasive = slippery = difficult to find | ধরা কঠিন, অধরা | Difficult to find, catch, or achieve | The elusive thief managed to escape the police every time.
erstwhile = former = previous = one-time | প্রাক্তন, সাবেক | Of an earlier time; former | The popular restaurant was now a shadow of its erstwhile glory.
gloat = brag = crow = boast | অন্যের দুর্দশায় উল্লাস করা | Dwell on one's own success or another's misfortune with smugness or malignant pleasure | The winner couldn't resist gloating over his defeated opponent.
harrowing = distressing = disturbing = traumatic | মর্মান্তিক, ভয়ানক কষ্টদায়ক | Acutely distressing | The news report about the disaster was deeply harrowing.
indefinite = unlimited = vague = unspecified | অনির্দিষ্ট | Lasting for an unknown or unstated length of time | The project was postponed for an indefinite period.
ingenious = clever = inventive = resourceful | উদ্ভাবনী বুদ্ধিসম্পন্ন | (Of a person) clever, original, and inventive | The engineer came up with an ingenious solution to the problem.
keen = sharp = astute = perceptive | প্রখর, তীক্ষ্ণ | (Of a sense) highly developed; (of the mind) sharp | The detective had a keen eye for detail.
multifaceted = complex = diverse = many-sided | বহু দিকবিশিষ্ট | Having many aspects or parts | The issue was multifaceted, requiring careful consideration from various angles.
omniscient = all-knowing = all-seeing = wise | সর্বজ্ঞ | Knowing everything | The narrator of the novel took on an omniscient perspective.
remarkable = extraordinary = exceptional = noteworthy | উল্লেখযোগ্য, অসাধারণ | Worthy of attention; striking | The scientist made a remarkable discovery that changed the field forever.
sober = serious = sensible = solemn | নেশামুক্ত, গম্ভীর | Not affected by alcohol; serious, sensible, and solemn | We need a sober analysis of the situation before we can make a decision.
stem from = arise from = originate from = derive from | কোনো কিছু থেকে উদ্ভূত হওয়া | Be caused by; arise from | Her nervousness seemed to stem from a lack of confidence.
subdued = quiet = muted = restrained | চুপচাপ, ম্রিয়মাণ | (Of a person or their manner) quiet and rather reflective or depressed | The lighting in the room created a subdued and relaxing atmosphere.
token = symbolic = nominal = perfunctory | প্রতীকী, নিদর্শন | A thing serving as a visible or tangible representation of a fact, quality, or feeling | He gave her a ring as a token of his affection.
unravel = untangle = solve = clarify | রহস্যের জট খোলা | Investigate and solve or explain (something complicated or puzzling) | It took weeks for the detectives to unravel the mystery.
withstand = resist = endure = bear | প্রতিরোধ করে টিকে থাকা | Remain undamaged or unaffected by; resist | The building was designed to withstand hurricane-force winds.
## Group 34
abrasive = caustic = grating = harsh | খসখসে, আচরণে রুক্ষ | Rough or coarse in manner or feeling; causing irritation | The manager's abrasive tone of voice made many employees feel uncomfortable.
artful = crafty = cunning = wily | কৌশলী, চালাক | Clever or skillful, especially in a deceptive way | The con man used an artful scheme to trick people out of their money.
avert = prevent = forestall = ward off | বিপদ ঠেকানো, এড়ানো | Turn away or prevent something from happening | The firefighters were able to avert a major disaster by quickly containing the blaze.
avid = keen = eager = enthusiastic | প্রবল আগ্রহী | Showing great enthusiasm or interest | An avid reader, she devoured books at an astonishing pace.
brevity = conciseness = succinctness = terseness | সংক্ষিপ্ততা | The quality of being brief or short in duration | The speaker was admired for the brevity and clarity of his presentation.
bromide = platitude = cliché = commonplace | গতানুগতিক বুলি | A trite or unoriginal saying or remark | The politician's speech was filled with tired bromides that the audience had heard countless times.
circumstantial = indirect = inferential = inconclusive | পরোক্ষ প্রমাণভিত্তিক | Based on indirect evidence rather than direct proof | The case against the suspect was largely circumstantial, with no concrete evidence linking him to the crime.
cloying = sickeningly sweet = saccharine = excessive | অতিরিক্ত মিষ্টিতে বিরক্তিকর | Excessively sweet, rich, or overly sentimental | The cloying sentimentality of the movie made it difficult to watch.
counterfeit = fake = forged = fraudulent | নকল, জাল | Made in imitation of something else, intending to deceive | The art dealer was arrested for selling counterfeit paintings.
denigrate = disparage = belittle = malign | অন্যায়ভাবে হেয় করা | Criticize unfairly, attack the reputation of | The political candidate tried to denigrate her opponent with a series of false accusations.
disciple = follower = adherent = devotee | শিষ্য | A person who follows the teachings of another, especially a religious or spiritual leader | The philosopher attracted a small but devoted group of disciples.
extol = praise = glorify = acclaim | উচ্চ প্রশংসা করা | To praise enthusiastically and highly | The critics extolled the young artist's extraordinary talent.
forebode = foreshadow = portend = augur | অমঙ্গলের আভাস দেওয়া | To act as a warning or indication of a future (usually negative) event | The dark clouds and sudden drop in temperature foreboded an approaching storm.
ideologue = doctrinaire = zealot = dogmatist | আদর্শের অন্ধ সমর্থক | Someone who very strongly supports a particular set of ideas and is unwilling to compromise | The political ideologue refused to consider any viewpoint that differed from his own.
impediment = obstacle = hindrance = barrier | প্রতিবন্ধকতা | Something that delays, obstructs, or makes progress difficult | The lack of funding was a major impediment to the project's completion.
imperative = essential = vital = crucial | অত্যাবশ্যক, জরুরি | Extremely important or urgent | It is imperative that we take action to address the climate crisis.
impulsive = impetuous = rash = spontaneous | ঝোঁকের মাথায় কাজ করে এমন | Acting without thinking about the consequences | Her impulsive decision to quit her job surprised everyone.
interminable = endless = unceasing = everlasting | শেষ হয় না এমন | Seeming to have no end or lasting for an unpleasantly long time | The interminable meeting felt like it would never end.
intuitive = instinctive = innate = natural | স্বজ্ঞাত, সহজাত উপলব্ধিমূলক | Based on feelings or understanding rather than facts and conscious reasoning | She had an intuitive understanding of her child's needs.
lassitude = fatigue = lethargy = weariness | শরীর-মনের অবসাদ | A state of physical or mental tiredness and lack of energy | After a long day of work, a feeling of lassitude washed over him.
omit = leave out = exclude = neglect | বাদ দেওয়া | To fail to include or do something | The writer accidentally omitted an important detail from the story.
ornate = elaborate = decorative = flamboyant | কারুকার্যময় | Highly and elaborately decorated | The palace was filled with ornate furniture and intricate carvings.
paltry = meager = insignificant = trifling | যৎসামান্য | Very small or insufficient in amount or value | The workers were offered a paltry wage increase.
pejorative = disparaging = derogatory = insulting | অবজ্ঞাসূচক, নিন্দাসূচক | Expressing disapproval or contempt | The politician's speech was filled with pejorative remarks about his opponents.
prefigure = foreshadow = anticipate = augur | আগাম আভাস দেওয়া | Represent or suggest something that will happen in the future | The recent economic downturn prefigured a larger financial crisis.
presage = portend = foreshadow = foretell | পূর্বলক্ষণ হওয়া | Be a sign or warning of a future (often bad) event | The strange weather patterns seemed to presage a natural disaster.
prescribe = recommend = order = dictate | ব্যবস্থাপত্র দেওয়া, বিধান দেওয়া | (of a doctor) Issue a medical prescription; lay down a rule or course of action | The doctor prescribed medication for the patient's infection.
prevail = triumph = succeed = win | জয়ী হওয়া, প্রচলিত থাকা | Prove more powerful or successful; exist widely | Despite the challenges, justice prevailed in the end.
propitiate = appease = placate = conciliate | ক্রুদ্ধ কাউকে সন্তুষ্ট করা | To win over or appease someone who is angry or hostile | They made sacrifices to propitiate the angry gods.
recapitulate = summarize = recap = review | মূল কথাগুলো সংক্ষেপে আবার বলা | To restate briefly, or to summarize the main points | At the end of the lecture, the professor recapitulated the key concepts.
## Group 35
aplomb = assurance = composure = poise | চাপের মধ্যেও আত্মবিশ্বাসী ধীরতা | Self-confidence or coolness, especially under pressure | The speaker handled the difficult questions with remarkable aplomb.
apposite = relevant = pertinent = appropriate | পরিস্থিতির সাথে মানানসই, প্রাসঙ্গিক | Suitable or fitting to the circumstances | Her comment was very apposite to the discussion.
beholden = indebted = obligated = grateful | ঋণী, কৃতজ্ঞতায় আবদ্ধ | Owing thanks or having a duty to someone in return for help or a service | I am forever beholden to my parents for their support.
belittle = disparage = deprecate = minimize | ছোট করে দেখানো | To make someone or something seem unimportant | The cruel supervisor constantly belittled her employees.
cluster = group = gathering = assemblage | গুচ্ছ, দল | A number of similar things gathered or growing together | A cluster of stars twinkled in the night sky.
coherent = logical = consistent = reasoned | সুসংগত | Clear and easy to understand, with parts fitting together well | The detective presented a coherent theory of the crime.
contemplate = ponder = meditate = consider | গভীরভাবে চিন্তা করা | To think deeply about something | She contemplated her future after graduation.
crafty = cunning = sly = artful | চালাক, ধূর্ত | Clever at achieving aims by deceit or trickery | The crafty spy evaded capture for years.
dismantle = take apart = disassemble = break down | খুলে টুকরো টুকরো করা | To take a machine or structure to pieces | The engineers had to dismantle the old bridge.
elaborate = detailed = intricate = complex | বিস্তারিত, জটিল ও যত্নে তৈরি | Involving many carefully arranged parts or details | The wedding cake had elaborate decorations.
exegesis = interpretation = analysis = explication | ধর্মগ্রন্থ বা পাঠের বিশদ ব্যাখ্যা | Critical explanation or interpretation of a text, especially a religious one | The professor's exegesis of the poem revealed hidden meanings.
forgo = renounce = relinquish = do without | কাম্য কিছু ছাড়া চলা | To go without something desirable | I decided to forgo dessert in order to eat healthier.
impenetrable = impassable = impermeable = inaccessible | দুর্ভেদ্য | Impossible to pass through or enter; impossible to understand | The dense forest was impenetrable.
impervious = resistant = unaffected = impenetrable | অভেদ্য, প্রভাবিত হয় না এমন | Not allowing something to pass through; unable to be influenced or affected | The rubber boots were impervious to water.
inalienable = unassailable = untransferable = absolute | কেড়ে নেওয়া যায় না এমন, অবিচ্ছেদ্য | Unable to be taken away from or given away by the possessor | The Declaration of Independence speaks of inalienable rights to life, liberty, and the pursuit of happiness.
inept = incompetent = unskillful = clumsy | অদক্ষ, আনাড়ি | Having or showing no skill | The inept mechanic made the car problems worse.
martinet = strict disciplinarian = authoritarian = taskmaster | নিয়মশৃঙ্খলায় অতি কড়া ব্যক্তি | A person who demands complete obedience and strict attention to rules | The drill sergeant was a martinet who wouldn't tolerate any mistakes.
narcissist = egotist = egomaniac = self-centered | আত্মপ্রেমী | A person having excessive interest in oneself and one's physical appearance | The narcissist constantly posted selfies on social media.
objurgation = rebuke = reprimand = scolding | কঠোর ভর্ৎসনা | A harsh criticism or strong disapproval | Her objurgation of the child's behavior was excessive.
passable = tolerable = adequate = acceptable | চলনসই | Just good enough; of a satisfactory standard | The food at the restaurant was passable but not exceptional.
penetrating = insightful = perceptive = sharp | অন্তর্ভেদী | Able to understand things clearly; showing clear and deep understanding | The critic offered a penetrating analysis of the painting.
picturesque = scenic = charming = visually appealing | ছবির মতো সুন্দর | Visually attractive, especially in a quaint or pretty style | The picturesque village nestled in the valley was a popular tourist destination.
reflect = ponder = contemplate = meditate | গভীরভাবে ভেবে দেখা | To think deeply or carefully about something | She took some time to reflect on her choices before making a decision.
resourceful = ingenious = inventive = adaptable | বুদ্ধি খাটিয়ে উপায় বের করতে পারে এমন | Having the ability to find quick and clever ways to overcome difficulties | The resourceful scout found a way to build a shelter with limited supplies.
retrench = cut back = economize = reduce | খরচ কমানো | To reduce costs or spending in response to difficult economic conditions | The company had to retrench during the recession.
self-indulgent = hedonistic = pleasure-seeking = decadent | ভোগবিলাসী | Characterized by excessive indulgence in pleasure or comfort | Her self-indulgent lifestyle led to financial problems.
speculate = theorize = conjecture = hypothesize | প্রমাণ ছাড়া অনুমান করা | To form a theory or idea about a subject without firm evidence | Scientists speculated about the origins of the mysterious signal.
staid = sedate = serious = respectable | গম্ভীর ও রক্ষণশীল | Characterized by dignity and propriety; serious and unadventurous | The staid professor rarely showed any emotion in his lectures.
suppress = subdue = stifle = restrain | দমন করা | Forcibly put an end to; prevent the development or expression of | The military tried to suppress the rebellion.
vestigial = remnant = residual = remaining | অবশেষ হিসেবে টিকে থাকা | Forming a very small remnant of something that was once greater in size or importance | Some animals have vestigial organs that no longer serve a purpose.
## Group 36
accord = agreement = harmony = consensus | মতৈক্য, চুক্তি | A state of unity or concurrence | The two countries finally reached an accord after months of negotiation.
adhere = cling = stick = follow | লেগে থাকা, নিয়ম মেনে চলা | To remain attached; to follow a rule or belief | The wet poster adhered to the wall.
ad hoc = impromptu = makeshift = temporary | নির্দিষ্ট উদ্দেশ্যে তাৎক্ষণিক গঠিত | Formed, arranged, or done for a particular purpose only | An ad hoc committee was formed to address the sudden increase in complaints from customers.
all-encompassing = comprehensive = inclusive = universal | সবকিছু অন্তর্ভুক্ত করে এমন | Including everything in its scope | The encyclopedia offered an all-encompassing look at world history.
aphorism = proverb = maxim = saying | প্রবচন, সংক্ষিপ্ত জ্ঞানগর্ভ উক্তি | A short, memorable statement expressing a general truth | Ben Franklin was famous for his aphorisms like, "Early to bed and early to rise makes a man healthy, wealthy, and wise."
benchmark = standard = yardstick = criterion | তুলনার মানদণ্ড | A point of reference by which something is measured or compared | The company's sales figures were used as a benchmark for the rest of the industry.
blighted = damaged = ruined = spoiled | রোগে বা দুর্দশায় নষ্ট হওয়া | Suffering from a condition that stops growth or success | The once-beautiful neighborhood was blighted by crime and poverty.
content = satisfied = pleased = gratified | তৃপ্ত, সন্তুষ্ট | Feeling happy and at ease | The baby looked content as it slept soundly in its crib.
debased = degraded = corrupted = adulterated | মানে বা চরিত্রে অবনমিত | Reduced in quality, value, or character | The once-noble ideals of the revolution were debased by the dictator's greed.
disconcerting = disturbing = unsettling = troubling | অস্বস্তিকর | Causing a feeling of worry or unease | The news reports about the rising crime rates were disconcerting.
extant = existing = surviving = remaining | এখনো বিদ্যমান, টিকে আছে এমন | Still in existence, especially after a long time | There are only a few extant copies of the original manuscript.
facility = aptitude = ease = talent | সহজে কিছু করার দক্ষতা | The ability to do something easily or skillfully; a natural talent | The artist had a remarkable facility for painting lifelike portraits.
fitful = irregular = intermittent = sporadic | থেমে থেমে, অনিয়মিত | Occurring in irregular bursts or spells | The storm brought fitful gusts of wind and rain throughout the night.
incite = provoke = instigate = arouse | উসকানি দেওয়া | To encourage or stir up violent or unlawful behavior | The demagogue's speech was designed to incite the crowd to riot.
induce = persuade = convince = prevail upon | প্ররোচিত করা, ঘটানো | To bring about, cause, or influence | The low prices induced many customers to make impulsive purchases.
infelicity = unhappiness = misfortune = unsuitableness | দুর্ভাগ্য, অনুপযুক্ততা | The state of being unhappy or unfortunate; inappropriateness | An infelicity of phrase led to a misunderstanding between the two diplomats.
intelligible = understandable = clear = comprehensible | বোধগম্য | Able to be understood | The professor's explanation was so complex that it was scarcely intelligible to the students.
makeshift = temporary = improvised = expedient | জোড়াতালি দিয়ে সাময়িক কাজ চালানোর | Used as a temporary substitute for something better | After the storm, the survivors had to build makeshift shelters from fallen branches.
onetime = former = past = previous | এক সময়ের, প্রাক্তন | Belonging to some prior time | The onetime boxing champion had fallen on hard times.
opportunistic = self-serving = exploitative = calculating | সুযোগসন্ধানী | Taking advantage of opportunities with little regard for principles or consequences | The opportunistic politician changed his stance to align with popular opinion.
plausible = believable = credible = reasonable | বিশ্বাসযোগ্য মনে হয় এমন | Seeming reasonable or probable; believable | The detective presented a plausible theory for how the crime had occurred.
posturing = pretending = posing = attitudinizing | লোকদেখানো ভঙ্গি | Behavior intended to impress or mislead others | The politician's speech was filled with empty posturing and very little substance.
potent = powerful = strong = effective | শক্তিশালী, প্রবল কার্যকর | Having great power, influence, or effect | The medicine proved to be a potent remedy for the illness.
redundant = unnecessary = superfluous = excessive | অতিরিক্ত, বাহুল্য | No longer needed or useful; able to be omitted without loss of meaning | The report was filled with redundant phrases and could have been much shorter.
sacrosanct = sacred = inviolable = hallowed | অতি পবিত্র, পরিবর্তন করা যায় না এমন | Regarded as too important or valuable to be interfered with or changed | For many, the right to free speech is considered sacrosanct.
shrewd = astute = sharp = clever | তীক্ষ্ণবুদ্ধি, চতুর | Having or showing sharp powers of judgment | The shrewd investor made a fortune in the stock market.
unadorned = plain = simple = undecorated | নিরাভরণ | Without decoration or embellishment | The writer's style was unadorned and direct, focusing on clarity over flourish.
valedictory = farewell = parting = closing | বিদায়কালীন | Relating to a statement or address of farewell | The valedictory speech at the graduation ceremony was both touching and inspiring.
warranted = justified = authorized = guaranteed | ন্যায়সংগত, যথার্থ কারণ আছে এমন | Having justification or grounds for; officially affirmed | The police officer felt that a search of the suspect's house was warranted based on the evidence.
wistful = yearning = longing = nostalgic | আকুল আকাঙ্ক্ষাময় | Having or showing a feeling of vague or regretful longing | The old photograph filled her with a wistful longing for her childhood.
## Group 37
attribute = ascribe = impute = refer | কারণ বলে আরোপ করা | To regard something as being caused by someone or something | She attributes her success to hard work and a positive attitude.
calamitous = disastrous = catastrophic = ruinous | সর্বনাশা | Causing great misfortune or disaster | The calamitous earthquake left the city in ruins.
censor = expurgate = redact = suppress | আপত্তিকর অংশ কেটে বাদ দেওয়া | To examine material and suppress unacceptable parts | The government tried to censor news reports about the scandal.
champion = advocate = defender = supporter | কারও পক্ষে লড়া | To fight or speak publicly in support of a person or cause | She has been a tireless champion of women's rights.
compound = intensify = aggravate = exacerbate | সমস্যা আরও বাড়িয়ে তোলা | To make something worse (e.g., problem, situation, or mistake) | The heavy rain compounded the traffic problems.
deter = discourage = inhibit = prevent | ভয় দেখিয়ে নিবৃত্ত করা | To discourage someone from doing something by fear or doubt | The high prices deterred many potential buyers.
dexterous = skillful = adroit = proficient | হাতের কাজে নিপুণ | Showing or having skill, especially with the hands | He was a dexterous craftsman, able to create intricate wood carvings.
dictum = pronouncement = decree = precept | আনুষ্ঠানিক ঘোষণা, বাণী | A formal pronouncement from an authoritative source | The judge's dictum carried the weight of law.
dutiful = conscientious = responsible = obedient | কর্তব্যপরায়ণ | Carrying out one's duties carefully and obediently | She was a dutiful daughter, always caring for her aging parents.
empathetic = understanding = compassionate = sensitive | সহমর্মী | Having the ability to understand and share another person's feelings | An empathetic therapist can help their clients work through difficult emotions.
ensue = result = follow = arise | ফলস্বরূপ ঘটা | To happen or occur afterward or as a result | Chaos ensued after the announcement of the controversial policy.
fathom = comprehend = grasp = penetrate | গভীরভাবে বুঝতে পারা | To understand a difficult problem or subject after much thought | I could not fathom the complexities of quantum physics.
frank = candid = blunt = forthright | স্পষ্টভাষী, অকপট | Honest and straightforward in speech or manner | She gave her frank opinion on the artwork.
germane = relevant = pertinent = applicable | আলোচ্য বিষয়ের সাথে প্রাসঙ্গিক | Relevant to a subject under consideration | Her comments were not germane to the topic at hand.
grumble = complain = mutter = protest | গজগজ করা | To complain in a low, muttered way | He grumbled about the long wait at the restaurant.
hidebound = conservative = reactionary = narrow-minded | গোঁড়া, নতুন ধারণা মানতে নারাজ | Unwilling to accept new ideas or change | The company was criticized for its hidebound attitude towards technology.
hypocrite = phony = pretender = dissembler | ভণ্ড | A person who pretends to have moral standards or beliefs which they do not actually possess | He accused the politician being a hypocrite.
impolitic = unwise = tactless = imprudent | অবিবেচনাপ্রসূত, অকৌশলী | Unwise or lacking good judgment, likely to cause offense | It would be impolitic to criticize our new business partners at this early stage.
insidious = stealthy = treacherous = subtle | ধীরে ধীরে গোপনে ক্ষতিকর | Proceeding in a gradual way with harmful effects | The spread of the disease was insidious, often showing no symptoms at first.
intermediary = mediator = go-between = negotiator | মধ্যস্থতাকারী | Person who acts as a link between people to try and bring about an agreement | The union leader acted as an intermediary in the contract negotiations.
passive = inactive = submissive = unresisting | নিষ্ক্রিয়, প্রতিরোধহীন | Accepting or allowing what happens without active response or resistance | He had a passive attitude towards his studies, never taking initiative.
raillery = banter = teasing = mockery | হালকা রসিকতা, ঠাট্টা | Good-humored teasing | There was much laughter and raillery at the dinner party.
ramble = wander = digress = meander | অসংলগ্নভাবে বকে যাওয়া | To talk or write at length in a confused or aimless way | The speaker tended to ramble, making it difficult to follow his presentation.
resent = begrudge = feel bitter = be offended by | ক্ষোভ পোষণ করা | To feel bitterness or indignation at a circumstance, action, or person | She resented having to do all the housework while her brother did nothing.
residual = remaining = leftover = lingering | অবশিষ্ট | Remaining after the greater part or quantity has gone | There was some residual bitterness after the argument.
resolve = determination = firmness = willpower | দৃঢ় সংকল্প | Firm determination to do something | She made a New Year's resolve to exercise more regularly.
surrogate = substitute = deputy = replacement | বিকল্প, স্থলাভিষিক্ত | A substitute, especially a person deputizing for another in a specific role or office | The vice president acted as a surrogate for the president while he was ill.
vilify = disparage = slander = malign | কুৎসা রটিয়ে হেয় করা | To speak or write about in an abusively disparaging manner | The rival politicians vilified each other in the press.
wanting = lacking = deficient = inadequate | ঘাটতিপূর্ণ, অভাবযুক্ত | Absent, lacking, or not as good as it should be | The report was found wanting in factual evidence.
willful = deliberate = intentional = headstrong | ইচ্ছাকৃত, জেদি | Done deliberately or with stubborn determination | Her willful defiance of the rules led to her suspension.
## Group 38
querulous = peevish = fretful = captious | নালিশপ্রবণ, ঘ্যানঘেনে | Complaining in a petulant or whining manner | The querulous customer, peevish about the long wait time, demanded to speak to the manager.
phony = fraudulent = spurious = counterfeit | মেকি, ভুয়া | Not genuine or authentic; fake | The art dealer was arrested for selling phony paintings he claimed were originals.
`;

const GRE = (() => {
  const out = []; let letter = '';
  for (const line of GRE_RAW.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith('## ')) { letter = t.slice(3); continue; }
    const [left, bn, en, ex] = t.split(' | '), [word, ...syn] = left.split(' = ');
    out.push({ id: out.length, letter, word, syn, bn, en, ex });
  }
  return out;
})();
