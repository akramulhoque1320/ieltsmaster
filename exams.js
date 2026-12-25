// Listening tests, exam length reading passages and more writing / speaking tasks. All written for this site.
// Listening: "# id | test | part | title | scene", "A: line" / "B: line", then questions in the same format as skills.js, in the order of the audio
const LISTEN_RAW = `
# x1a | 1 | 1 | Joining a Sports Centre | ফোনে একজন sports centre এ ভর্তি হচ্ছে
A: Good morning, Riverside Sports Centre. How can I help you?
B: Hello. I'd like to become a member, please. A friend told me about your swimming classes.
A: Lovely. Let me take some details. Could I have your full name?
B: It's Daniel Harwood. That's H, A, R, W, double O, D.
A: Thank you. And your address?
B: It's 47 Mill Lane. That's Mill, M, I, double L.
A: And a phone number, please?
B: Yes, it's 0 7 7 0 0, 9 0 0, 4 1 8.
A: Great. Now, we have two kinds of membership. The full one is forty-five pounds a month, and the off-peak one is twenty-eight pounds a month.
B: I work during the day, so off-peak isn't any good for me. I'll take the full one.
A: No problem. You said you were interested in swimming. The adult class for beginners is on Tuesday evenings. It used to be on Thursdays, but we changed it last month.
B: Tuesday is fine. What time does it start?
A: At a quarter past seven, and it lasts for an hour.
B: Good. Do I need to bring anything?
A: Just a towel. We can lend you goggles, but please note that everyone has to wear a cap, and you can buy one at reception.
B: All right. And when I come for the first time, do I have to bring any documents?
A: Yes, we need to see your passport or driving licence, and one photograph for your card.
B: I don't drive, so I'll bring my passport.
A: Perfect. One last question. How did you hear about us? You said a friend told you?
B: That's right. She saw your poster in the library, actually, and she told me about it.
A: Wonderful. We look forward to seeing you, Mr Harwood.
g | Surname: ___ | Harwood | বানান করে বলেছে: H-A-R-W-double O-D। double O মানে OO।
g | Address: 47 ___ Lane | Mill | M-I-double L।
g | Full membership costs £___ a month. | 45 = forty-five = forty five | 28 হলো off-peak এর দাম, এটা ফাঁদ।
g | The class for beginners is on ___ evenings. | Tuesday = Tuesdays | আগে Thursday ছিল, পরে বদলেছে। শেষে যেটা ঠিক হয় সেটাই উত্তর।
m | What time does the class start? | 7.15 | 6.45 ; 7.45 ; 8.15 | a quarter past seven = ৭টা ১৫।
g | He should bring a ___ to the class. | towel | Just a towel।
g | Everyone must wear a ___ in the pool. | cap | everyone has to wear a cap।
g | On his first visit he will show his ___. | passport | তার গাড়ির licence নেই, তাই passport।
g | He also needs one ___ for the card. | photograph = photo | one photograph for your card।
m | Where did his friend see the poster? | In the library | At the station ; At work ; In a café | She saw your poster in the library।
# x1b | 1 | 2 | A Tour of the Old Harbour | একজন guide পর্যটকদের বলছে
A: Good morning, everyone, and welcome to the Old Harbour. My name is Helen, and I'll be your guide today. Before we start, let me tell you a little about the place and how the day will work.
A: The harbour was built in 1782, mainly for ships that carried salt. People often think it was built for fishing, but the fishing boats came much later.
A: Our tour takes about ninety minutes. We begin here at the main gate and walk first to the lighthouse. You can climb to the top if you like. There are 120 steps, so please take your time.
A: After that we'll visit the boat museum. Photographs are allowed in every room, but please don't use a flash, because the light damages the old maps.
A: At eleven o'clock we stop for a break at the café beside the bridge. Your ticket includes a hot drink, but not food. If you want lunch, I recommend the soup, which is made from local vegetables.
A: Now, some safety advice. The stones near the water are often wet, so please wear strong shoes and stay behind the yellow line. Children must hold an adult's hand.
A: The gift shop is next to the exit. This week all books are half price. Postcards and toys are at the usual price.
A: Finally, if you enjoyed the tour, please come back in August, when we hold our music festival. Last year more than two thousand people came. If you'd like to help as a volunteer, leave your email address at the ticket office.
A: Right, are we all ready? Let's go.
g | The harbour was built in ___. | 1782 | seventeen eighty-two।
m | What did the first ships carry? | Salt | Fish ; Coal ; Tea | fishing boats এসেছে অনেক পরে, সেটা ফাঁদ।
g | The tour lasts about ___ minutes. | 90 = ninety | about ninety minutes।
g | There are ___ steps in the lighthouse. | 120 = one hundred and twenty = a hundred and twenty | 120 steps।
m | What is not allowed in the museum? | Using a flash | Taking photographs ; Talking ; Bringing bags | ছবি তোলা যাবে, কিন্তু flash নয়।
g | The ticket includes a hot ___. | drink | a hot drink, but not food।
m | Which food does the guide recommend? | The soup | The fish ; The sandwiches ; The cake | I recommend the soup।
g | Visitors must stay behind the ___ line. | yellow | stay behind the yellow line।
g | This week all ___ are half price. | books | postcards আর toys আগের দামে।
g | The music festival is in ___. | August | come back in August।
# x1c | 1 | 3 | A Project on City Trees | দুই ছাত্র assignment নিয়ে কথা বলছে
A: Hi, Omar. Shall we talk about our geography project?
B: Yes, Priya. The deadline is the twelfth of May, isn't it?
A: It was, but Dr Lane has moved it to the nineteenth. So we have one more week.
B: That's a relief. So, have we agreed on the topic? You suggested river pollution.
A: I did, but three other groups are doing that. I think your idea about trees in cities is more original.
B: Good. I read an article which says that streets with trees can be four degrees cooler in summer. I was surprised, because I expected one degree at most.
A: That would make a good introduction. What about the method? We could send out a questionnaire.
B: Hmm, people don't always answer honestly. I'd rather measure the temperature ourselves, in ten different streets.
A: OK, but we need equipment. Can we borrow thermometers from the university?
B: Yes, the laboratory lends them for free, but we have to book them two days before.
A: Fine. I'll book them. Could you find a map that shows where the trees are?
B: Sure. The city council has one on its website.
A: Then there's the presentation. Last time, Dr Lane said that our slides had too much text.
B: I remember. She liked our voices and our timing, but the slides were hard to read. This time let's use more charts.
A: Agreed. And who will write the conclusion?
B: Let's do that together, after we've seen the results. Shall we meet on Friday in the library?
A: The library is closed on Friday. How about the student café?
B: Perfect. See you there.
g | The new deadline is the ___ of May. | 19th = nineteenth = 19 | প্রথমে ১২ ছিল, পরে ১৯ হয়েছে।
m | Why did they not choose river pollution? | Other groups are doing it. | It is too difficult. ; Dr Lane dislikes it. ; There are no articles. | three other groups are doing that।
g | Streets with trees can be ___ degrees cooler. | 4 = four | four degrees cooler।
m | How did Omar feel about this fact? | Surprised | Worried ; Bored ; Angry | I was surprised।
m | Which method will they use? | Measuring temperatures | A questionnaire ; Interviews ; Counting trees | questionnaire প্রস্তাব ছিল, কিন্তু বাদ হয়েছে।
g | They will study ___ different streets. | 10 = ten | in ten different streets।
g | The equipment comes from the ___. | laboratory = lab | the laboratory lends them।
g | Omar will find a ___ of the trees. | map | Could you find a map... Sure।
m | What was the problem with their last presentation? | The slides had too much text. | They spoke too quietly. ; It was too long. ; They had no conclusion. | voice আর timing ভালো ছিল।
g | On Friday they will meet in the student ___. | café = cafe = caf | library শুক্রবার বন্ধ।
# x1d | 1 | 4 | The History of Paper | একটি lecture
A: Today I want to look at the history of a material that we use every day without thinking about it: paper.
A: Before paper existed, people wrote on many surfaces. In Egypt they used a plant that grew beside the river. In other places, people wrote on animal skin, which was strong but very expensive.
A: Paper as we know it was first made in China, about two thousand years ago. The first makers used old cloth, tree bark and even fishing nets. They mixed these with water, pressed the mixture flat and dried it in the sun.
A: For several centuries the method was kept secret. It then travelled slowly west along the trade routes, and it reached Europe in about the twelfth century. At first, some European rulers did not trust paper, because they thought it was weaker than skin.
A: The great change came with printing in the fifteenth century. Suddenly there was a huge demand for paper, and there was not enough cloth to make it. People collected old clothes from house to house, and the price of cloth rose.
A: The solution came in the nineteenth century, when factories learned to make paper from wood. Paper became cheap, and as a result, newspapers and school books reached ordinary families for the first time.
A: However, this success had a cost. Making paper from wood needs a lot of energy and a lot of water, and in some regions forests were cut down too quickly.
A: Today, more than half of the paper used in Europe is recycled. A paper fibre can be recycled about six times before it becomes too short to use.
A: And what of the future? Many people predicted that computers would create an office without paper. In fact, the use of office paper has fallen, but the use of packaging has grown, mainly because of online shopping. So paper, it seems, will be with us for a long time.
g | Animal skin was strong but ___. | expensive | strong but very expensive।
g | The first paper was made from tree bark, fishing nets and old ___. | cloth | old cloth, tree bark and even fishing nets।
g | The mixture was dried in the ___. | sun | dried it in the sun।
g | For centuries the method was kept ___. | secret | the method was kept secret।
g | Paper reached Europe in about the ___ century. | 12th = twelfth | reached Europe in about the twelfth century।
m | Why did some rulers not trust paper? | They thought it was weak. | It came from abroad. ; It cost too much. ; It was difficult to read. | weaker than skin।
g | In the nineteenth century, paper was made from ___. | wood | make paper from wood।
g | Making paper needs a lot of water and ___. | energy | a lot of energy and a lot of water।
g | A fibre can be recycled about ___ times. | 6 = six | about six times।
g | The use of ___ has grown because of online shopping. | packaging | the use of packaging has grown।
# x2a | 2 | 1 | Renting a Flat | ফোনে একজন বাসা ভাড়া নিতে চায়
A: Hello, Parkside Homes. Martin speaking.
B: Hi. I'm calling about the flat in Bridge Street. Is it still available?
A: I'm afraid that one has just gone. But we have a similar flat in Garden Street. Would you like to hear about it?
B: Yes, please.
A: It has two bedrooms, a small kitchen and a balcony. It's on the third floor, and there is a lift.
B: Sounds good. How much is the rent?
A: It's 650 pounds a month. That includes water, but not electricity.
B: OK. And is there a deposit?
A: Yes, 800 pounds. You get it back when you leave, if nothing is damaged.
B: I see. Is there any furniture?
A: There are beds and a sofa, but there's no desk. The last tenant took his own.
B: That's fine, I have a desk already. Is it far from the university?
A: About fifteen minutes by bus. The number 26 stops just outside.
B: Great. Are pets allowed? I have a cat.
A: Cats are fine. The owner doesn't accept dogs, though.
B: Good. When could I see it?
A: How about Wednesday at half past four?
B: I have a class on Wednesday afternoon. Could we do Saturday?
A: Yes, Saturday morning at ten is free.
B: Perfect. My name is Laura Bennett. That's B, E, double N, E, double T.
A: Thank you, Laura. Please bring a letter from your employer, or from your bank if you're a student.
B: I'm a student, so I'll get one from my bank.
g | The flat is in ___ Street. | Garden | Bridge Street এর বাসা আর নেই।
g | It is on the ___ floor. | 3rd = third | on the third floor।
g | The rent is £___ a month. | 650 = six hundred and fifty | 800 হলো deposit।
m | What does the rent include? | Water | Electricity ; Internet ; Parking | includes water, but not electricity।
m | Which piece of furniture is missing? | A desk | A bed ; A sofa ; A table | there's no desk।
g | The number ___ bus stops outside. | 26 = twenty-six = twenty six | The number 26।
g | The owner does not accept ___. | dogs = dog | Cats are fine, dogs নয়।
g | She will visit the flat on ___. | Saturday | Wednesday তে তার class আছে।
g | Her surname is ___. | Bennett | B-E-double N-E-double T।
g | She must bring a letter from her ___. | bank | student হলে bank থেকে।
# x2b | 2 | 2 | Volunteering at the Animal Shelter | নতুন volunteer দের জন্য পরিচিতি
A: Good evening, and thank you all for offering to help at Green Hill Animal Shelter. I'm Peter, the manager. I'd like to explain what we do and what we need from you.
A: The shelter opened nine years ago. At that time we only took cats, but today most of our animals are dogs. We also look after a few rabbits.
A: At the moment we have 64 animals, and we receive about five new ones every week. The most common reason is that the owner has moved to a smaller home.
A: As a volunteer, you'll be asked to give at least three hours a week. You can choose mornings or afternoons. We have enough people at weekends, so we really need help on Mondays.
A: Your main job will be walking the dogs. You won't have to give medicine, because our nurse does that. New volunteers always work with a partner for the first month.
A: What should you wear? Old clothes are best. We'll give you gloves and a green jacket, so visitors can see who you are.
A: Please remember one important rule. Never feed the animals yourself. Some of them have allergies, and the wrong food can make them very ill.
A: Training takes place next Thursday at six o'clock in the meeting room, which is behind the office. It takes two hours, and you'll receive a certificate at the end.
A: To join, please fill in the form on your chair. You must be over sixteen, and we need the name of one person who knows you well, such as a teacher.
g | The shelter opened ___ years ago. | 9 = nine | opened nine years ago।
m | Which animals are most common there now? | Dogs | Cats ; Rabbits ; Birds | আগে শুধু cats ছিল, এখন বেশি dogs।
g | The shelter has ___ animals at the moment. | 64 = sixty-four = sixty four | we have 64 animals।
m | Why do most animals come to the shelter? | The owner moved to a smaller home. | The owner became ill. ; The animal was lost. ; Food is expensive. | the owner has moved to a smaller home।
g | Volunteers give at least ___ hours a week. | 3 = three | at least three hours।
g | Help is most needed on ___. | Mondays = Monday | weekend এ যথেষ্ট মানুষ আছে।
m | What will volunteers mainly do? | Walk the dogs | Give medicine ; Clean the office ; Answer the phone | medicine দেয় nurse।
g | Volunteers receive gloves and a green ___. | jacket | gloves and a green jacket।
m | Why must volunteers not feed the animals? | Some animals have allergies. | Food costs too much. ; The animals may bite. ; The nurse is busy. | Some of them have allergies।
g | At the end of the training they get a ___. | certificate | you'll receive a certificate।
# x2c | 2 | 3 | Choosing a Work Placement | ছাত্রী শিক্ষকের সাথে কথা বলছে
A: Come in, Sofia. You wanted to talk about your work placement?
B: Yes, Dr Reed. I have two offers and I can't decide. One is from a large bank, and the other is from a small design company.
A: What attracts you to the bank?
B: Well, they pay more. But my friend worked there, and she said she mostly made copies. She didn't learn much.
A: That's often a problem in big firms. And the design company?
B: They only have eight employees, so I'd be able to work on real projects. The disadvantage is the journey. It takes over an hour by train.
A: Could you work from home on some days?
B: They said I could do that on Fridays.
A: That helps. Think about your final year, too. You want to write your dissertation on advertising, don't you?
B: Yes, on advertising for children. The design company makes toys and packaging, so I could collect data there.
A: Then it seems clear to me. The experience will be more valuable than the money.
B: I think you're right. I'll accept the design company. What do I need to do next?
A: First, send them an email today, because they need an answer by tomorrow. Then complete the placement form and bring it to me. I have to sign it.
B: And during the placement, do I have to write a report?
A: Not a full report. You keep a diary, and write something in it every week. At the end, you give a short talk of ten minutes.
B: Oh, I'm nervous about speaking in public.
A: Don't worry. We run a workshop about that in March. I'd advise you to come.
m | What is the advantage of the bank? | The pay is better. | It is near her home. ; The work is interesting. ; Her friend is there. | they pay more।
m | What did her friend say about the bank? | She learned very little. | She was paid late. ; She worked too many hours. ; She made good friends. | She didn't learn much।
g | The design company has ___ employees. | 8 = eight | only have eight employees।
m | What is the disadvantage of the design company? | The long journey | The low quality ; The office ; The hours | It takes over an hour by train।
g | She can work from home on ___. | Fridays = Friday | on Fridays।
g | Her dissertation is about ___ for children. | advertising | advertising for children।
g | The company makes packaging and ___. | toys | makes toys and packaging।
g | First, she must send an ___ today. | email = e-mail | send them an email today।
g | During the placement she keeps a ___. | diary | full report নয়, diary।
g | The workshop is in ___. | March | in March।
# x2d | 2 | 4 | How Bees Find Their Way | একটি lecture
A: Good afternoon. In this lecture we'll look at how honey bees find their way, and why this matters to us.
A: A honey bee can fly up to five kilometres from its home in search of flowers. For an insect with a brain smaller than a grain of rice, returning safely is a remarkable achievement.
A: So how do they do it? The most important guide is the sun. Bees know how the sun moves across the sky during the day, and they correct their direction as it moves.
A: What happens when it is cloudy? Bees can still see a pattern in the light of the sky which our eyes cannot see. In addition, they remember landmarks, such as a tall tree or a river.
A: Bees also share information. When a bee finds good flowers, it returns and performs a dance. The direction of the dance shows where the flowers are, and the length of the dance shows the distance. Other bees also learn the smell of the flowers from the dancer's body.
A: This was first explained by an Austrian scientist in the last century. At first, many of his colleagues did not believe him, but later experiments with small robots showed that he was right.
A: Why should we care? About one third of the food we eat depends on insects such as bees. Without them, we would have far less fruit, and it would cost more.
A: Unfortunately, bees are in trouble. Certain chemicals used on farms harm their memory, so they get lost and never return. A second problem is the loss of wild flowers, as fields become larger.
A: There are simple solutions. Farmers can leave a narrow strip of flowers around each field, and people in towns can grow plants on their balconies. Some cities have even put gardens on the roofs of bus stops.
A: Next week, we'll look at another traveller, the sea turtle.
g | A honey bee can fly up to ___ kilometres from home. | 5 = five | up to five kilometres।
g | The most important guide for bees is the ___. | sun | The most important guide is the sun।
m | What else do bees use as landmarks? | Trees and rivers | Roads and houses ; Stars ; Other insects | a tall tree or a river।
g | A bee performs a ___ to share information. | dance | performs a dance।
g | The length of it shows the ___ to the flowers. | distance | direction আলাদা, length দেখায় distance।
m | What proved that the scientist was right? | Experiments with robots | Old photographs ; A computer program ; Letters from farmers | later experiments with small robots।
g | Without bees we would have much less ___. | fruit | far less fruit।
g | Some farm chemicals damage the bees' ___. | memory | harm their memory।
g | Another problem is the loss of wild ___. | flowers | loss of wild flowers।
m | Where have some cities put gardens? | On bus stops | On bridges ; In schools ; Under roads | on the roofs of bus stops।
`;

const MORE_READING = `
# r7 | The Rise of Vertical Cities | পরীক্ষার মাপ
P For most of history, the height of buildings was limited by human legs. Few people were willing to climb more than five or six floors, and the rooms at the top were therefore the cheapest. In the early nineteenth century, a servant might live under the roof while the owner of the house enjoyed the first floor. Two inventions reversed this order. The safety lift, demonstrated in New York in the 1850s, made upper floors easy to reach, and the steel frame, developed some thirty years later, meant that walls no longer had to carry the weight of a building.
P The results were dramatic. Within a single generation, offices in Chicago and New York had risen from ten storeys to more than fifty. Companies soon discovered that height was also a form of advertising: a tower that could be seen from every street was worth more than any poster. Architects of the period admitted privately that several famous buildings were taller than economic sense required, and that some of their upper floors remained empty for years.
P Supporters of tall buildings today make a different argument. As the population of cities grows, they say, the alternative to building upwards is building outwards, over farmland and forest. Residents of dense districts tend to walk or use public transport, and an apartment surrounded by other apartments loses less heat than a detached house. On this view, the tower is not a symbol of wealth but a tool for protecting the countryside.
P The evidence, however, is mixed. A study of several hundred office buildings in Britain found that those with more than twenty floors used far more electricity per square metre than those with six floors or fewer. Exposed to stronger winds and more direct sun, tall buildings require more heating and more cooling, while lifts and pumps consume energy day and night. The materials matter too. Producing steel and concrete releases large quantities of carbon dioxide, and the higher the building, the more of both it needs for each square metre of usable space.
P There are social questions as well. Interviews with families in tower blocks suggest that children who live on high floors play outside less often, since parents cannot watch them from a window. Older residents may feel isolated when a lift breaks down. Yet surveys also show that many people are satisfied with life in a tower, particularly when the building is well managed and has shared spaces in which neighbours can meet. The design of the ground floor, it appears, may matter more than the number of floors above it.
P Some planners now recommend a middle path. Districts such as those in central Paris, where most buildings have between five and eight floors, house as many people per hectare as many areas of towers, because the buildings stand close together and the towers must be separated by wide spaces. Such districts need less energy, and shops at street level keep the pavements lively. The tower will not disappear, since in the most expensive locations it remains profitable. But the assumption that a modern city must be a tall one is no longer taken for granted.
W reverse = উল্টে দেওয়া ; storey = তলা ; dense = ঘনবসতিপূর্ণ ; detached house = আলাদা বাড়ি ; exposed to = উন্মুক্ত ; consume = খরচ করা ; isolated = বিচ্ছিন্ন ; profitable = লাভজনক ; take for granted = বিনা প্রশ্নে মেনে নেওয়া
m | Paragraph A এর heading কোনটি? | Inventions that changed the value of height | Why servants moved to cities ; The dangers of early lifts ; A new style of house | lift আর steel frame উপরের তলার দাম উল্টে দিয়েছে।
m | Paragraph B এর heading কোনটি? | Height as publicity | The cost of posters ; Life in Chicago ; Why offices closed | height was also a form of advertising।
m | Paragraph C এর heading কোনটি? | An environmental case for towers | The growth of farmland ; Problems with public transport ; Symbols of wealth | tool for protecting the countryside।
m | Paragraph D এর heading কোনটি? | The energy cost of building high | How wind power works ; A shortage of steel ; Britain's best offices | বেশি electricity, steel, concrete।
t | In the early nineteenth century, the top floor was the most expensive part of a house. | FALSE | rooms at the top were the cheapest।
t | Some upper floors in famous early towers were not used for years. | TRUE | some of their upper floors remained empty for years।
t | The British study included buildings in London only. | NOT GIVEN | several hundred office buildings in Britain, London এর কথা নেই।
t | Children on high floors tend to spend less time playing outdoors. | TRUE | play outside less often।
t | Most people who live in towers want to move out. | FALSE | many people are satisfied।
g | The steel frame meant that ___ did not have to support a building. (ONE WORD) | walls | walls no longer had to carry the weight।
g | Tall buildings are exposed to more sun and stronger ___. (ONE WORD) | winds = wind | Exposed to stronger winds and more direct sun।
g | Towers are more successful when they have shared ___ for neighbours. (ONE WORD) | spaces | shared spaces in which neighbours can meet।
m | Why can central Paris house as many people as areas of towers? | Its buildings are close together. | Its flats are very small. ; It has no shops. ; Its buildings are very new. | the buildings stand close together।
# r8 | Can Animals Count? | পরীক্ষার মাপ
P In the first years of the twentieth century, a horse named Hans became famous throughout Germany. His owner, a retired teacher, would ask him a question such as "What is three plus four?", and Hans would tap the ground with his foot seven times. Crowds were astonished, and a committee of experts could find no evidence of a trick. It was a young psychologist, Oskar Pfungst, who finally solved the puzzle. When the person asking did not know the answer, Hans failed. The horse was not calculating at all; he was watching people, whose bodies relaxed slightly when he reached the right number.
P The story of Hans made scientists cautious for decades. Any claim that an animal understood numbers was met with the suspicion that it had simply read human signals. Researchers therefore designed experiments in which no person was visible, and in which the size, shape and arrangement of objects changed each time. Under these conditions, an animal that chooses correctly must be responding to quantity itself.
P The results have been surprising. Newly hatched chicks, given a choice between two groups of objects hidden behind screens, walk towards the larger one, even when objects are moved from one screen to the other. Lions in Tanzania, hearing recorded roars, approach only if their own group outnumbers the strangers. Even bees can be trained to fly to a picture with a particular number of dots, although they rarely succeed with numbers above four.
P Such abilities have obvious advantages. An animal that can judge which tree holds more fruit saves energy, and one that can estimate the size of a rival group avoids dangerous fights. Some frogs use number in attracting a mate: males add notes to their calls, each trying to match or exceed the calls of a neighbour, until they run out of breath.
P It is important, however, to distinguish between two kinds of skill. For very small numbers, up to three or four, many species are precise. For larger quantities they rely on an approximate sense, which works well when the difference is great, as between ten and twenty, but poorly when it is small, as between ten and eleven. Humans share this approximate sense. Shown a crowd of dots for a moment, adults make the same type of error as monkeys.
P What appears to be unique to humans is the use of symbols. A child who has learned to count can tell that a hundred and one is more than a hundred, something that no animal has shown without long training. Even so, the case is not entirely closed. A few chimpanzees and one grey parrot have learned to connect written or spoken numbers with quantities. Whether they understand counting as a child does, or have merely memorised a set of links, remains a subject of lively debate.
W astonished = বিস্মিত ; suspicion = সন্দেহ ; arrangement = সাজানো ; hatch = ডিম ফুটে বের হওয়া ; outnumber = সংখ্যায় ছাড়িয়ে যাওয়া ; rival = প্রতিদ্বন্দ্বী ; exceed = ছাড়িয়ে যাওয়া ; approximate = আনুমানিক ; merely = শুধুমাত্র
t | Hans's owner had once worked as a teacher. | TRUE | a retired teacher।
t | The committee discovered how Hans found his answers. | FALSE | Pfungst সমাধান করেছে, committee কোনো চালাকি পায়নি।
t | Pfungst later worked with other horses. | NOT GIVEN | পরে কী করেছেন তা বলা নেই।
t | Hans gave wrong answers when the questioner did not know the answer. | TRUE | When the person asking did not know, Hans failed।
t | Bees usually succeed with numbers above four. | FALSE | rarely succeed with numbers above four।
m | Why did later experiments hide people from the animals? | To make sure the animals were not reading human signals | To protect the researchers ; To keep the animals calm ; To save money | suspicion that it had simply read human signals।
m | Which animals moved towards the larger group of objects? | Chicks | Lions ; Frogs ; Horses | Newly hatched chicks walk towards the larger one।
m | When do lions approach the sound of strangers? | When their own group is larger | When they are hungry ; When it is dark ; When the roars are quiet | only if their own group outnumbers the strangers।
g | Judging which tree has more fruit helps an animal to save ___. (ONE WORD) | energy | saves energy।
g | Male frogs add ___ to their calls to compete. (ONE WORD) | notes | males add notes to their calls।
g | For large quantities animals depend on an ___ sense. (ONE WORD) | approximate | rely on an approximate sense।
g | Only humans seem to use ___ for numbers naturally. (ONE WORD) | symbols | unique to humans is the use of symbols।
m | What does the writer say about the chimpanzees and the parrot? | It is not certain that they truly understand counting. | They count better than children. ; They learned without training. ; They proved the theory wrong. | remains a subject of lively debate।
# r9 | The Trouble with Choice | পরীক্ষার মাপ
P It is widely assumed that more choice is better. A shop with forty kinds of jam, one might think, must please more customers than a shop with six. Economists have traditionally supported this belief: extra options cannot do harm, since those who do not want them can ignore them. Over the last few decades, however, psychologists have begun to question whether the human mind works in this way.
P In the best-known experiment, researchers set up a tasting table in a Californian food store. On some days it offered twenty-four jams, on others only six. The larger display attracted more visitors, but only three per cent of them bought a jar. Of those who stopped at the smaller display, thirty per cent made a purchase. The abundance that drew people in seemed to prevent them from deciding.
P Several explanations have been offered. Comparing many alternatives demands effort, and people who are tired tend to postpone a decision or accept whatever is suggested. Moreover, each additional option increases the possibility of regret. Someone who chooses from two holidays can blame the travel company if the trip is a failure; someone who chooses from two hundred can only blame himself. Expectations also rise. When there are fifty styles of jeans, we expect to find a perfect pair, and a merely good pair becomes a disappointment.
P Psychologists distinguish between two types of decision maker. "Maximisers" examine every possibility in search of the best; "satisficers" stop as soon as they find something that meets their needs. A study of graduates looking for their first job found that maximisers obtained salaries about twenty per cent higher. Nevertheless, they were less happy with their positions and more anxious during the search. They had done better, but felt worse.
P The theory has not escaped criticism. When a group of researchers combined the results of fifty separate experiments, the average effect of extra choice was close to zero. In some cases more options reduced sales, while in others they increased them. The difference seems to depend on circumstances. Large selections cause problems chiefly when the options are difficult to compare, when customers have no clear preference beforehand, or when they are short of time. A coffee lover who knows exactly what she wants is not troubled by a long menu.
P These findings have practical value. Many websites now guide visitors with filters and a short list of recommendations rather than displaying everything at once. Some governments have applied the same principle to pensions: workers are placed in a sensible plan automatically, but remain free to leave it. Participation has risen sharply as a result. The lesson is not that choice should be taken away, but that it should be organised. For individuals, the advice is simpler still. Decide in advance what is good enough, and once you have found it, stop looking.
W assume = ধরে নেওয়া ; abundance = প্রাচুর্য ; purchase = কেনা ; postpone = পিছিয়ে দেওয়া ; regret = অনুশোচনা ; obtain = পাওয়া ; anxious = উদ্বিগ্ন ; criticism = সমালোচনা ; chiefly = প্রধানত ; beforehand = আগে থেকে ; pension = অবসর ভাতা
m | Paragraph C এর heading কোনটি? | Reasons why choice can be a burden | How to plan a holiday ; The price of jeans ; Why shops close | effort, regret, expectation এই তিন কারণ।
m | Paragraph D এর heading কোনটি? | Better results but less satisfaction | How graduates find jobs ; Why salaries are falling ; The happiest workers | They had done better, but felt worse।
m | Paragraph E এর heading কোনটি? | Doubts about the theory | A successful menu ; The history of shopping ; Advice for coffee lovers | The theory has not escaped criticism।
m | Paragraph F এর heading কোনটি? | Putting the research to use | A failure of government ; The end of choice ; Why websites are slow | These findings have practical value।
t | Economists used to think that extra options were harmful. | FALSE | extra options cannot do harm।
t | The larger jam display attracted more people. | TRUE | The larger display attracted more visitors।
t | The jams in the experiment were all made in California. | NOT GIVEN | দোকান California তে, জ্যাম কোথায় তৈরি বলা নেই।
t | Combining fifty experiments showed a strong negative effect of choice. | FALSE | close to zero।
t | Workers cannot leave the automatic pension plan. | FALSE | remain free to leave it।
g | At the smaller display, ___ per cent of visitors bought a jar. (NUMBER) | 30 = thirty | thirty per cent made a purchase।
g | More options increase the possibility of ___. (ONE WORD) | regret | each additional option increases the possibility of regret।
g | Maximisers earned about ___ per cent more. (NUMBER) | 20 = twenty | salaries about twenty per cent higher।
g | Websites help visitors with ___ and recommendations. (ONE WORD) | filters | guide visitors with filters।
m | What is the writer's advice to individuals? | Choose something that is good enough and stop. | Compare every possibility. ; Ask an expert. ; Avoid large shops. | Decide in advance what is good enough।
`;

SKILLS.push(
  { id: 'w4', icon: '📊', name: 'Writing Task 1: Bar chart', min: 150, bars: { unit: '%', groups: ['2005', '2020'], rows: [['Car', 40, 52], ['Bus', 35, 20], ['Bicycle', 15, 8], ['Train', 10, 20]] },
    task: 'The bar chart shows how people in one city travelled to work in 2005 and 2020.\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    tips: ['আগে বড় ছবি দেখো: কোনটা বেড়েছে, কোনটা কমেছে।', 'যেগুলো বেড়েছে এক অনুচ্ছেদে, যেগুলো কমেছে আরেকটায়।', 'সব সংখ্যা লেখা লাগে না, তবে মূলগুলো দাও।', 'একই শব্দ rose বারবার নয়: increased, climbed, doubled।'],
    use: ['The bar chart compares...', 'Overall, travel by car and train became more common, while...', 'fell from 35% to 20%', 'The proportion of ... doubled', 'By 2020, ... had overtaken ...'],
    model: 'The bar chart compares the ways in which residents of one city travelled to work in 2005 and 2020.\n\nOverall, travelling by car and by train became more common over the period, while the use of buses and bicycles declined. The car was the most popular form of transport in both years.\n\nIn 2005, 40% of commuters drove to work, and this figure had climbed to 52% by 2020, which means that more than half of all workers relied on a car. Train travel grew even faster in relative terms. Although only one in ten people went by train in 2005, the proportion had doubled to 20% fifteen years later.\n\nBy contrast, buses lost a large number of passengers. In 2005, they were almost as popular as cars, at 35%, but by 2020 the figure had fallen to 20%, exactly the same as that for trains. Cycling was the least common choice in the later year. The share of people who cycled dropped from 15% to just 8%, so it was almost halved.',
    check: ['Overall অনুচ্ছেদ আছে', 'বাড়া ও কমা আলাদা অনুচ্ছেদে', 'অন্তত দুইটা তুলনা আছে', 'কারণ বা মতামত লিখিনি'] },
  { id: 'w5', icon: '⚙️', name: 'Writing Task 1: Process', min: 150, task: 'The diagram shows how glass bottles are recycled.\n1. People put used bottles in a collection bin.\n2. A truck takes them to a recycling plant.\n3. The bottles are washed and sorted by colour.\n4. A machine breaks them into small pieces.\n5. The pieces are melted in a furnace at 1,500 degrees.\n6. Liquid glass is shaped into new bottles.\n7. The new bottles are filled and sold in shops.\nSummarise the information by selecting and reporting the main features.',
    tips: ['Process এ passive লাগে: are washed, is melted।', 'Present Simple এ লেখো।', 'Overall এ বলো কয়টা ধাপ, শুরু আর শেষ কোথায়।', 'ধাপ জোড়া দাও: first, next, after that, once, finally।'],
    use: ['The diagram illustrates how...', 'Overall, there are seven stages, beginning with... and ending with...', 'Once the bottles have been washed, they are...', 'before being melted', 'The cycle can then begin again.'],
    model: 'The diagram illustrates the process by which used glass bottles are recycled.\n\nOverall, there are seven main stages in the process, beginning with the collection of old bottles and ending with the sale of new ones in shops. It is a cycle, because the new bottles can be recycled again after they have been used.\n\nIn the first stage, used bottles are placed in a collection bin by members of the public. They are then taken by truck to a recycling plant, where they are washed and sorted according to their colour. After that, the clean bottles are broken into small pieces by a machine.\n\nIn the second half of the process, the glass is given a new form. The pieces are melted in a furnace at a temperature of 1,500 degrees, which turns them into liquid glass. While it is still hot, this liquid is shaped into new bottles. Finally, the bottles are filled and delivered to shops, where they are sold to customers, and the cycle can begin again.',
    check: ['অন্তত পাঁচটা passive ব্যবহার করেছি', 'সব ধাপ আছে', 'Overall এ শুরু আর শেষ বলেছি', 'ধাপের সংযোগ শব্দ আছে'] },
  { id: 'w6', icon: '🗺️', name: 'Writing Task 1: Map', min: 150, task: 'The two maps show the village of Marston in 1990 and today.\n1990: farmland in the north; a row of small shops in the centre; a car-free path along the river in the south; a primary school in the west.\nToday: a housing estate in the north; a supermarket in the centre; a road and a hotel along the river; the school is still there, with a new sports hall beside it.\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    tips: ['Overall এ বলো সবচেয়ে বড় পরিবর্তন: গ্রাম কি আরও আধুনিক হয়েছে?', 'Present Perfect passive দারুণ মানায়: has been replaced by।', 'দিক লেখো: in the north, to the west of, beside।', 'যা বদলায়নি সেটাও বলো।'],
    use: ['has been replaced by', 'has been converted into', 'was demolished to make way for', 'The only feature that has not changed is...', 'to the north of'],
    model: 'The two maps compare the village of Marston in 1990 with the village as it is today.\n\nOverall, Marston has become much more modern and more built up. Open land and small businesses have given way to houses and larger commercial buildings, and the primary school is the only main feature that has remained.\n\nThe most noticeable change is in the north of the village. In 1990, this area was farmland, but a housing estate has since been built there. In the centre, there used to be a row of small shops. These have been replaced by a single supermarket.\n\nThe south has also been developed. Thirty years ago, there was only a path along the river, and cars were not allowed on it. Today, the path has been turned into a road, and a hotel has been constructed beside the water. In the west, the school is still in its original position, although it has been extended by the addition of a new sports hall.',
    check: ['Overall অনুচ্ছেদ আছে', 'আগের জন্য Past, এখনের জন্য Present Perfect', 'দিক (north, centre) লিখেছি', 'যা বদলায়নি সেটা বলেছি'] },
  { id: 'w7', icon: '🧩', name: 'Writing Task 2: সমস্যা ও সমাধান', min: 250, task: 'In many cities, traffic congestion is becoming worse every year. What problems does this cause, and what measures could be taken to solve them?',
    tips: ['দুইটা প্রশ্ন, তাই দুইটা body: একটায় সমস্যা, একটায় সমাধান।', 'প্রতিটা সমাধান যেন উপরের একটা সমস্যার সাথে মেলে।', 'দুইটা সমস্যা ভালোভাবে বোঝানো, পাঁচটা নাম লেখার চেয়ে ভালো।', 'could, should, would দিয়ে সমাধান লেখো।'],
    use: ['One serious consequence is that...', 'This leads to...', 'The most effective measure would be to...', 'If governments invested in..., fewer people would...', 'A further step could be to...'],
    model: 'In many urban areas, the roads are more crowded every year. This essay will explain the main problems that traffic congestion creates and suggest some ways in which it could be reduced.\n\nThe most obvious problem is the loss of time. When a journey of five kilometres takes an hour, workers arrive late and tired, and companies become less productive. Congestion also harms public health. Cars that stand still with their engines running fill the air with smoke, which causes breathing problems, especially among children who live near main roads. In addition, ambulances are often trapped in traffic, and a delay of a few minutes can cost a life.\n\nFortunately, there are several practical measures that could improve the situation. The most effective one would be to invest in public transport. If buses and trains were frequent, clean and affordable, many people would leave their cars at home. Separate bus lanes are a cheap way to begin, since they allow a full bus to pass a long line of private cars. A further step would be to charge drivers who enter the city centre at busy times, as London has done, and to spend the money on better services. Finally, employers could allow their staff to start at different hours or to work from home, so that not everybody travels at the same moment.\n\nIn conclusion, congestion wastes time, damages health and puts lives at risk. However, if governments improve public transport and employers become more flexible, I believe that city roads can become far less crowded than they are today.',
    check: ['দুই প্রশ্নেরই উত্তর দিয়েছি', 'প্রতিটা সমস্যার ফল বুঝিয়েছি', 'সমাধানে could/would/should আছে', 'অন্তত একটা If বাক্য আছে'] },
  { id: 'w8', icon: '⚖️', name: 'Writing Task 2: সুবিধা ও অসুবিধা', min: 250, task: 'More and more people are working from home instead of travelling to an office. Do the advantages of this development outweigh the disadvantages?',
    tips: ['outweigh মানে কোনটা বেশি ভারী, তাই নিজের রায় দিতেই হবে।', 'Introduction এই রায়টা বলো।', 'দুর্বল দিকটা আগে, শক্ত দিকটা পরে লেখো।', 'Conclusion এ একই রায়।'],
    use: ['I believe that the benefits outweigh the drawbacks.', 'Admittedly, ...', 'Despite these drawbacks, ...', 'The greatest benefit is that...', 'On balance, ...'],
    model: 'Thanks to fast internet connections, a growing number of employees now work from home rather than in an office. Although this can cause some difficulties, I believe that the advantages are clearly greater than the disadvantages.\n\nAdmittedly, home working has some drawbacks. The first is loneliness. People who spend the whole day alone may miss the conversations that make office life enjoyable, and new employees in particular find it harder to learn from their colleagues. The second is that the line between work and private life can disappear. Some workers answer messages late at night, and those who live in small flats may not have a quiet place to concentrate.\n\nDespite these problems, the benefits are considerable. The greatest one is the time that is saved. A person who no longer spends two hours a day on a crowded bus can use that time for family, exercise or sleep, and is likely to be healthier and more productive as a result. Working from home also opens the job market to people who were previously excluded. For instance, a parent with a young child, or a person who uses a wheelchair, can accept a position in a distant city without having to move. Finally, companies can rent smaller offices, and fewer cars on the road means cleaner air for everyone.\n\nIn conclusion, although working from home may lead to loneliness and longer hours, these problems can be reduced by clear rules and by regular meetings. On balance, I am convinced that the savings in time and the new opportunities it creates are far more important.',
    check: ['Introduction এ রায় দিয়েছি', 'দুই দিকই লিখেছি', 'যে দিক মানি সেটা বেশি লম্বা', 'উদাহরণ দিয়েছি'] },
  { id: 'w9', icon: '❓', name: 'Writing Task 2: দুই প্রশ্ন', min: 250, task: 'Many young people today spend less time reading books than in the past. Why is this happening? Is this a positive or a negative development?',
    tips: ['প্রথম body: কারণ। দ্বিতীয় body: ভালো না খারাপ, আর কেন।', 'একটা প্রশ্ন বাদ গেলে Task Response এ নম্বর কমে।', 'কারণে because, since, as a result of ব্যবহার করো।', 'সবাই, সবসময় লিখবে না: many, often, tend to।'],
    use: ['The main reason for this trend is...', 'This is largely due to...', 'In my opinion, this is a negative development because...', 'Those who read regularly tend to...', 'For these reasons, ...'],
    model: 'It is often observed that young people read fewer books than earlier generations did. In my view, this is mainly the result of digital entertainment and heavy school work, and it is a negative development.\n\nThere are two main reasons for this trend. The first is that books now have to compete with smartphones. Short videos and games are designed to give a new reward every few seconds, whereas a novel asks the reader to be patient. After a tiring day, many teenagers naturally choose the easier option. The second reason is the pressure of examinations. Because students have to read so many textbooks for school, they begin to see reading as a duty, and they rarely open a book for pleasure.\n\nI believe that this change is harmful. To begin with, reading a long text trains the mind to concentrate, and this ability is needed in almost every serious job. A student who is used to messages of ten words may find it difficult to follow a long report. Furthermore, novels allow readers to see the world through the eyes of other people, which helps them to become more understanding. It is true that young people can also learn from videos and websites. However, such material is often short and simple, and it seldom explains a subject in depth.\n\nIn conclusion, screens and school pressure have pushed books out of the daily lives of many young people. Since reading develops both concentration and understanding, I consider this a worrying trend, and I think that parents and schools should give children time to read whatever they enjoy.',
    check: ['কারণ লিখেছি', 'ভালো না খারাপ পরিষ্কার বলেছি', 'প্রতিটা কারণের ব্যাখ্যা আছে', 'conclusion এ দুই উত্তরই আছে'] },
  { id: 's4', icon: '💬', name: 'Speaking Part 1: আরও বিষয়', min: 0, task: 'Do you enjoy cooking? Why or why not?\nWhat kind of music do you like?\nDo you prefer mornings or evenings?\nHow do you usually spend time with your friends?\nIs there anything you would like to change about your home?',
    tips: ['Prefer প্রশ্নে তুলনা করো: I prefer mornings to evenings because...।', 'অতীত আর এখন মেলাও: I used to..., but now...।', 'একটা উত্তর ২০ সেকেন্ডের মতো।', 'না বুঝলে বলো: Sorry, could you repeat that?'],
    use: ['I\'m quite keen on...', 'I used to..., but these days...', 'I\'d much rather... than...', 'If I could change one thing, it would be...'],
    model: 'To be honest, I\'m not a great cook, but I do enjoy it when I have time. I usually make rice and vegetables, and at weekends I help my mother with something special. As for music, I used to listen to pop songs, but these days I prefer quiet instrumental music because it helps me to study. If I could change one thing about my home, it would be my room. It\'s rather small, so I\'d love to have a bigger window and some more space for my books.',
    check: ['প্রতিটা উত্তরে কারণ আছে', 'used to বা prefer একবার বলেছি', 'record শুনে দেখেছি লম্বা বিরতি কোথায়'] },
  { id: 's5', icon: '🏞️', name: 'Speaking Part 2: একটা জায়গা', min: 0, task: 'Describe a place you visited that you would like to go back to.\nYou should say:\nwhere it is\nwhen you went there\nwhat you did there\nand explain why you would like to return.',
    tips: ['অতীতের ঘটনায় Past Simple, শেষে would like to।', 'চোখ, কান, নাক: কী দেখেছ, শুনেছ, গন্ধ পেয়েছ বলো।', 'এক মিনিটের আগে থেমে গেলে শেষ পয়েন্টে আরও বলো।', 'Fast নয়, স্বাভাবিক গতি।'],
    use: ['I\'d like to tell you about...', 'It\'s located in...', 'What struck me most was...', 'I\'d love to go back because...'],
    model: 'I\'d like to tell you about Srimangal, a small town in the north-east of Bangladesh which is famous for its tea gardens. I went there two years ago with three of my cousins, just after our exams had finished. We took an early train, and I remember that the whole place was covered in mist when we arrived. On the first day we hired bicycles and rode between the tea gardens. We stopped to talk to some of the workers, and one of them showed us how to pick the leaves. The next morning we walked through a forest with a guide, and we were lucky enough to see some monkeys. What struck me most was how quiet it was, because I live in a noisy city. I\'d love to go back because we only stayed for two days, so there are many places that we didn\'t see. Next time I\'d like to take my parents, as I think they would enjoy the fresh air even more than I did.',
    check: ['১ মিনিটে শুধু key word লিখেছি', 'অন্তত ১ মিনিট ৩০ সেকেন্ড বলেছি', 'চারটা পয়েন্টই আছে', 'Past tense ঠিক আছে'] },
  { id: 's6', icon: '🎁', name: 'Speaking Part 2: একটা জিনিস', min: 0, task: 'Describe something you own that is important to you.\nYou should say:\nwhat it is\nhow long you have had it\nhow you got it\nand explain why it is important to you.',
    tips: ['কতদিন ধরে আছে: I\'ve had it for..., Present Perfect।', 'জিনিসটা দেখতে কেমন বলো।', 'ছোট একটা গল্প বললে সময় সহজে ভরে।', 'শেষে অনুভূতি: It means a lot to me because...।'],
    use: ['I\'ve had it for about...', 'It was given to me by...', 'It may not look special, but...', 'I\'d be really upset if I lost it.'],
    model: 'I\'m going to talk about an old wristwatch that used to belong to my grandfather. I\'ve had it for about five years. It\'s quite simple: it has a brown leather strap and a white face, and the glass is a little scratched. My grandfather wore it every day when he worked as a teacher. He gave it to me on the day I passed my school exams. He told me that a good student is never late, and everybody laughed, because I was always late in those days. It isn\'t worth much money, and to be honest it sometimes runs a few minutes slow. But it means a lot to me because it reminds me of him, and of the time we spent together. Whenever I have an important exam or an interview, I wear it, and I feel calmer. If I ever lost it, I\'d be really upset, because nobody could replace it.',
    check: ['Present Perfect ব্যবহার করেছি', 'ছোট একটা গল্প আছে', 'অন্তত ১ মিনিট ৩০ সেকেন্ড', 'অনুভূতি বলেছি'] },
  { id: 's7', icon: '📱', name: 'Speaking Part 3: প্রযুক্তি', min: 0, task: 'How has technology changed the way people communicate?\nDo you think children should have their own phones?\nWill people read printed books in the future?\nWhat are the disadvantages of depending on technology?',
    tips: ['How has...changed: আগে ও এখন তুলনা করো।', 'Will প্রশ্নে: is likely to, might, I doubt that...।', 'দুই দিক দেখাও, তারপর মত।', 'উদাহরণ সাধারণ মানুষের, নিজের নয়।'],
    use: ['In the past, people..., whereas now...', 'It depends on the age of the child.', 'I doubt that ... will disappear completely.', 'One major drawback is...'],
    model: 'I think technology has made communication faster but perhaps less personal. In the past, people wrote letters or visited each other, whereas now we can send a message in a second. That\'s very useful for families who live in different countries. On the other hand, people sometimes sit at the same table and look at their phones. As for children, I think it depends on their age. A small child doesn\'t need a phone, but for a teenager who travels to school alone, it could be a matter of safety, as long as parents set some limits.',
    check: ['আগে-এখন তুলনা করেছি', 'ভবিষ্যতের প্রশ্নে might/likely বলেছি', 'প্রতি উত্তরে অন্তত ৪টা বাক্য'] },
  { id: 's8', icon: '🏁', name: 'Speaking Mock: তিন Part একসাথে', min: 0, task: 'Where are you from?\nWhat do you like to do in your free time?\nHow often do you eat out?\nDescribe a time when you learned something new. You should say what you learned, how you learned it, who helped you, and explain how you felt.\nWhy do some people stop learning after they leave school?\nIs it better to learn from a teacher or from the internet?\nHow will schools be different in the future?',
    tips: ['আসল পরীক্ষার মতো না থেমে শেষ করো, ১১ থেকে ১৪ মিনিট।', 'প্রতিটা প্রশ্ন 🔊 চেপে শুনে উত্তর দাও, পড়ে নয়।', 'ভুল হলে নিজে ঠিক করে এগিয়ে যাও, থামবে না।', 'record টা শিক্ষক বা ভালো English জানা কাউকে শোনাও।'],
    use: ['Well, let me think...', 'What I mean is...', 'That\'s a good question.', 'As I said before, ...'],
    model: 'I\'d like to talk about how I learned to ride a motorbike. My older brother taught me last winter in an empty field near our house. At first I was terrible at it. I kept stopping the engine, and once I fell into the mud, but my brother was very patient. He told me to practise for just twenty minutes every evening. After about two weeks, I was able to ride around the field without any help. I felt extremely proud, because I had been afraid of it for years. It also taught me that if you practise a little every day, even difficult things become easy.',
    check: ['সব প্রশ্নের উত্তর না থেমে দিয়েছি', 'পুরোটা record করেছি', 'শুনে অন্তত তিনটা ভুল লিখে রেখেছি'] });
