// IELTS Listening spelling words. Format: word = other accepted spelling | বাংলা অর্থ
// "## X" starts a new topic.
const LIS_RAW = `
## Days
Monday | সোমবার
Tuesday | মঙ্গলবার
Wednesday | বুধবার
Thursday | বৃহস্পতিবার
Friday | শুক্রবার
Saturday | শনিবার
Sunday | রবিবার
weekdays | সপ্তাহের কর্মদিবস
weekend | সপ্তাহান্ত, ছুটির দিন
## Months
January | জানুয়ারি
February | ফেব্রুয়ারি
March | মার্চ
April | এপ্রিল
May | মে
June | জুন
July | জুলাই
August | আগস্ট
September | সেপ্টেম্বর
October | অক্টোবর
November | নভেম্বর
December | ডিসেম্বর
## Money
cash | নগদ টাকা
debit | খরচ, অ্যাকাউন্ট থেকে কাটা টাকা
credit card | ক্রেডিট কার্ড
cheque = check | ব্যাংকের চেক
in advance | অগ্রিম, আগে থেকে
annual fee | বার্ষিক ফি
monthly membership | মাসিক সদস্যপদ
interest rate | সুদের হার
deposit | জমা, জামানত
tuition fees | পড়ার খরচ, টিউশন ফি
poverty | দারিদ্র্য
bank statement | ব্যাংকের হিসাব বিবরণী
money management | অর্থ ব্যবস্থাপনা
current account | চলতি হিসাব
student account | ছাত্রদের ব্যাংক হিসাব
withdraw | টাকা তোলা, প্রত্যাহার করা
low-risk investment | কম ঝুঁকির বিনিয়োগ
mortgage | বন্ধকী ঋণ
grace period | অতিরিক্ত ছাড়ের সময়
budget deficit | বাজেট ঘাটতি
retail voucher | কেনাকাটার ভাউচার
coupon | কুপন
counterfeit money | জাল টাকা
public money | সরকারি অর্থ, জনগণের টাকা
taxpayers' money = taxpayer's money | করদাতাদের টাকা
debt | ঋণ, দেনা
interest-free credit | সুদমুক্ত ঋণ
purchase | কেনা, ক্রয়
partial refund | আংশিক টাকা ফেরত
annuity | বার্ষিক ভাতা
non-refundable = nonrefundable | অফেরতযোগ্য
MasterCard = master card | মাস্টারকার্ড
VISA | ভিসা (কার্ড)
distribution costs | বিতরণ খরচ
income | আয়
finance department | অর্থ বিভাগ
family finances | পরিবারের আর্থিক অবস্থা
duty-free store | শুল্কমুক্ত দোকান
## Subjects
science | বিজ্ঞান
politics | রাজনীতি
history | ইতিহাস
biology | জীববিজ্ঞান
architecture | স্থাপত্যবিদ্যা
law | আইন
geography | ভূগোল
archaeology = archeology | প্রত্নতত্ত্ব
literature | সাহিত্য
business management | ব্যবসায় ব্যবস্থাপনা
agriculture | কৃষি
statistics | পরিসংখ্যান
mathematics | গণিত
logic | যুক্তিবিদ্যা
physics | পদার্থবিজ্ঞান
psychology | মনোবিজ্ঞান
anthropology | নৃবিজ্ঞান
economics | অর্থনীতি
philosophy | দর্শন
performing arts | পরিবেশন শিল্পকলা (নাচ, গান, নাটক)
visual arts | দৃশ্যশিল্প (আঁকা, ভাস্কর্য)
chemistry | রসায়ন
humanities | মানবিক বিদ্যা
## Study
course outline | কোর্সের রূপরেখা
group discussion | দলীয় আলোচনা
handout | ক্লাসে দেওয়া কাগজ, নোট
written work | লিখিত কাজ
report writing | প্রতিবেদন লেখা
research | গবেষণা
proofreading | লেখার ভুল সংশোধন
experiment | পরীক্ষা-নিরীক্ষা
experience | অভিজ্ঞতা
reference | তথ্যসূত্র, সুপারিশ
textbook | পাঠ্যবই
dictionary | অভিধান
laptop | ল্যাপটপ
printer | প্রিন্টার
student advisor = student adviser | ছাত্র উপদেষ্টা
teamwork | দলগত কাজ
module | পাঠ্যক্রমের অংশ, মডিউল
topic | বিষয়
assessment | মূল্যায়ন
library | গ্রন্থাগার
department | বিভাগ
computer centre = computer center | কম্পিউটার কেন্দ্র
classroom | শ্রেণিকক্ষ
lecture | বক্তৃতা, ক্লাস লেকচার
tutor | গৃহশিক্ষক, টিউটর
main hall | প্রধান হলঘর
attendance | উপস্থিতি
deadline | শেষ সময়সীমা
give a talk | বক্তব্য দেওয়া
speech | ভাষণ
computer laboratory | কম্পিউটার ল্যাব
certificate | সনদপত্র
diploma | ডিপ্লোমা
placement test | স্তর নির্ধারণী পরীক্ষা
overseas students | বিদেশি শিক্ষার্থী
full-time = fulltime | পূর্ণকালীন
facilities | সুযোগ-সুবিধা
college | কলেজ
dining room | খাবার ঘর
specialist | বিশেষজ্ঞ
knowledge | জ্ঞান
international | আন্তর্জাতিক
accommodation | থাকার জায়গা
home stay = homestay | স্থানীয় পরিবারের সাথে থাকা
primary | প্রাথমিক
secondary | মাধ্যমিক, গৌণ
intermediate | মধ্যবর্তী স্তরের
media room | মিডিয়া কক্ষ
resources room | শিক্ষা উপকরণের কক্ষ
staff | কর্মীবৃন্দ
commencement | শুরু, সমাবর্তন
dissertation | গবেষণাপত্র, থিসিস
leaflet | প্রচারপত্র, লিফলেট
faculty | অনুষদ
pupils | ছাত্রছাত্রী
pencil | পেন্সিল
feedback | মতামত, প্রতিক্রিয়া
tasks | কাজসমূহ
outcomes | ফলাফল
advanced | উচ্চতর, উন্নত
introductory | প্রারম্ভিক, পরিচিতিমূলক
extra background | অতিরিক্ত পটভূমি
higher education | উচ্চশিক্ষা
guidelines | নির্দেশিকা
post-secondary = postsecondary | মাধ্যমিকের পরবর্তী
supervisor | তত্ত্বাবধায়ক
bachelor's degree | স্নাতক ডিগ্রি
compound | যৌগ, যৌগিক
vocabulary | শব্দভাণ্ডার
student support services | ছাত্র সহায়তা সেবা
student retention | শিক্ষার্থী ধরে রাখা
publication | প্রকাশনা
foreign students | বিদেশি ছাত্রছাত্রী
schedule | সময়সূচি
school reunion | স্কুলের পুনর্মিলনী
registrar's office | রেজিস্ট্রারের অফিস
stationery | কাগজ-কলম ইত্যাদি লেখার সামগ্রী
## Marketing
catalogue = catalog | পণ্যের তালিকা, ক্যাটালগ
interview | সাক্ষাৎকার
newsletter | সংবাদপত্রিকা, নিউজলেটার
competition | প্রতিযোগিতা
TV program = TV programme | টিভি অনুষ্ঠান
strategies | কৌশলসমূহ
research method | গবেষণা পদ্ধতি
entertainment industry | বিনোদন শিল্প
leadership | নেতৃত্ব
management | ব্যবস্থাপনা
display | প্রদর্শন
products | পণ্যসমূহ
customer | ক্রেতা, গ্রাহক
special offer | বিশেষ ছাড়
collecting data | তথ্য সংগ্রহ
questionnaire | প্রশ্নমালা
survey | জরিপ
mass media | গণমাধ্যম
statistic | পরিসংখ্যানের একটি তথ্য
profit margin | লাভের হার
poll | ভোট, জনমত জরিপ
business card | ব্যবসায়িক কার্ড
training | প্রশিক্ষণ
trainee | প্রশিক্ষণার্থী
merchandise | বিক্রয়ের পণ্য
manufacture | উৎপাদন করা
recruitment | কর্মী নিয়োগ
## Health
yoga | যোগব্যায়াম
tai-chi | তাই চি (চীনা ব্যায়াম)
keep-fit | শরীর ফিট রাখার ব্যায়াম
salad bar | সালাদ বার
vegetarian | নিরামিষভোজী
outdoor activities | বাইরের কার্যকলাপ
leisure time | অবসর সময়
disease | রোগ
meal | এক বেলার খাবার
protein | আমিষ, প্রোটিন
balanced diet | সুষম খাদ্য
food pyramid | খাদ্য পিরামিড
vitamin | ভিটামিন
carbohydrates | শর্করা
rice | চাল, ভাত
pasta | পাস্তা
potatoes | আলু
pizza | পিৎজা
tomatoes | টমেটো
bread | রুটি, পাউরুটি
cereals | শস্যজাতীয় খাবার
minerals | খনিজ পদার্থ
zinc | দস্তা, জিংক
meat | মাংস
seafood | সামুদ্রিক খাবার
eggs | ডিম
beans | শিম, মটরশুঁটি জাতীয় দানা
milk | দুধ
cheese | পনির
yoghurt = yogurt | দই
fruit | ফল
vegetables | শাকসবজি
citrus fruits | লেবুজাতীয় ফল
green pepper | সবুজ ক্যাপসিকাম
blackcurrant | কালো কিশমিশ জাতীয় ফল
nuts | বাদাম
egg yolk | ডিমের কুসুম
liver | কলিজা, যকৃৎ
medicine | ওষুধ
treatment | চিকিৎসা
remedy | প্রতিকার
nursing care | নার্সিং সেবা
nursery | শিশু পরিচর্যা কেন্দ্র, নার্সারি
regular exercise | নিয়মিত ব্যায়াম
## Nature
field | মাঠ
footbridge | পায়ে হাঁটার সেতু
environment | পরিবেশ
waterfall | জলপ্রপাত
river | নদী
mountain | পর্বত
forest | বন
village | গ্রাম
coast | উপকূল
reef | প্রবাল প্রাচীর
lake | হ্রদ
valley | উপত্যকা
hill | ছোট পাহাড়
cliff | খাড়া পাহাড়ের কিনারা
island | দ্বীপ
peninsula | উপদ্বীপ
earthquake | ভূমিকম্প
avalanche | তুষারধস
tornado | টর্নেডো
typhoon | টাইফুন, প্রবল ঘূর্ণিঝড়
desertification | মরুকরণ
volcano | আগ্নেয়গিরি
disaster | দুর্যোগ
catastrophe | মহাবিপর্যয়
erosion | ক্ষয়
landslides | ভূমিধস
storm | ঝড়
flood | বন্যা
hurricane | হারিকেন, প্রচণ্ড ঘূর্ণিঝড়
pond | পুকুর
jungle | জঙ্গল
oasis | মরূদ্যান
dam | বাঁধ
canyon | গভীর গিরিখাত
## Environment
greenhouse effect | গ্রিনহাউস প্রভাব
acid rain | অম্লবৃষ্টি
global warming | বৈশ্বিক উষ্ণায়ন
carbon dioxide | কার্বন ডাই অক্সাইড
burning fossil fuels | জীবাশ্ম জ্বালানি পোড়ানো
exhaust fumes | গাড়ির ধোঁয়া
deforestation | বন উজাড়
nitrogen oxide | নাইট্রোজেন অক্সাইড
smog | ধোঁয়াশা
climate | জলবায়ু
pollution | দূষণ
temperature | তাপমাত্রা
power plants | বিদ্যুৎ কেন্দ্র
landfill | ময়লা ফেলার ভাগাড়
cattle | গবাদি পশু
wind turbine | বায়ুকল
solar power | সৌরশক্তি
hydroelectric power | জলবিদ্যুৎ
renewable | নবায়নযোগ্য
source of energy | শক্তির উৎস
reliable | নির্ভরযোগ্য
solar panels | সৌর প্যানেল
environmentally friendly | পরিবেশবান্ধব
oxygen | অক্সিজেন
chemical-free | রাসায়নিকমুক্ত
desert | মরুভূমি
degradation | অবক্ষয়
vegetation | গাছপালা, উদ্ভিদ
sea level | সমুদ্রপৃষ্ঠের উচ্চতা
ocean currents | সমুদ্রস্রোত
soil conditioner | মাটির গুণ বাড়ানোর উপাদান
coal | কয়লা
fossil fuels | জীবাশ্ম জ্বালানি
firewood | জ্বালানি কাঠ
drought | খরা
contaminated | দূষিত
## Animals
birds of prey | শিকারি পাখি
seabirds = sea birds | সামুদ্রিক পাখি
poultry and game | হাঁস-মুরগি ও শিকারের পশুপাখি
mammals | স্তন্যপায়ী প্রাণী
cetacean | তিমি জাতীয় প্রাণী
whale | তিমি
primates | বানর ও মানুষ জাতীয় প্রাণী
rodents | ইঁদুর জাতীয় প্রাণী
fish | মাছ
amphibian | উভচর প্রাণী
reptile | সরীসৃপ
insects | পোকামাকড়
octopus | অক্টোপাস
phylum | পর্ব (জীবের শ্রেণিবিন্যাস)
class | শ্রেণি
order | বর্গ, ক্রম
family | পরিবার, গোত্র
genus | গণ (জীবের শ্রেণিবিন্যাস)
species | প্রজাতি
livestock | গৃহপালিত পশু
creature | জীব, প্রাণী
lion | সিংহ
penguin | পেঙ্গুইন
## Plants
mushroom | মাশরুম
fungus | ছত্রাক
leaves | পাতা
seed | বীজ
core | মূল অংশ, ফলের মাঝের শক্ত অংশ
bark | গাছের ছাল
trunk | গাছের কাণ্ড
twig | সরু ডাল
branch | শাখা, ডাল
flower | ফুল
stem | ডাঁটা, কাণ্ড
roots | শিকড়
cluster | গুচ্ছ, থোকা
fertilizer = fertiliser | সার
## Continents
South America | দক্ষিণ আমেরিকা
North America | উত্তর আমেরিকা
Africa | আফ্রিকা
Asia | এশিয়া
Europe | ইউরোপ
Australia | অস্ট্রেলিয়া
Antarctica | অ্যান্টার্কটিকা
## Countries
Egypt | মিশর
Mexico | মেক্সিকো
France | ফ্রান্স
Indonesia | ইন্দোনেশিয়া
Turkey | তুরস্ক
England | ইংল্যান্ড
Germany | জার্মানি
China | চীন
Greece | গ্রিস
Brazil | ব্রাজিল
India | ভারত
North Korea | উত্তর কোরিয়া
Malaysia | মালয়েশিয়া
New Zealand | নিউজিল্যান্ড
Nigeria | নাইজেরিয়া
Pakistan | পাকিস্তান
Singapore | সিঙ্গাপুর
Switzerland | সুইজারল্যান্ড
United Kingdom | যুক্তরাজ্য
Italy | ইতালি
the Dominican Republic | ডোমিনিকান প্রজাতন্ত্র
the Philippines | ফিলিপাইন
Denmark | ডেনমার্ক
## Languages
linguistics | ভাষাবিজ্ঞান
bilingual | দ্বিভাষী
trilingual | ত্রিভাষী
polyglot | বহুভাষী ব্যক্তি
Portuguese | পর্তুগিজ
Mandarin | ম্যান্ডারিন (চীনা ভাষা)
Bengali | বাংলা ভাষা
Chinese | চীনা
Hindi | হিন্দি
Russian | রুশ
Japanese | জাপানি
German | জার্মান
Punjabi | পাঞ্জাবি
Thai | থাই
Persian | ফারসি
Filipino | ফিলিপিনো
French | ফরাসি
Italian | ইতালীয়
Greek | গ্রিক
## Buildings
dome | গম্বুজ
palace | রাজপ্রাসাদ
fort | দুর্গ
castle | প্রাচীন দুর্গ-প্রাসাদ
glasshouse | কাচের ঘর
pyramid | পিরামিড
log cabin | কাঠের গুঁড়ির ঘর
lighthouse | বাতিঘর
hut | কুঁড়েঘর
skyscraper | আকাশচুম্বী ভবন
sculpture | ভাস্কর্য
## Homes
semi-detached house | এক দেয়াল যুক্ত জোড়া বাড়ি
duplex | দুই তলা বা দুই পরিবারের বাড়ি
terraced house | সারিবদ্ধ যুক্ত বাড়ি
town house = townhouse | শহরের সরু বহুতল বাড়ি
row house | সারির মধ্যে একটি বাড়ি
bungalow | একতলা বাড়ি, বাংলো
thatched cottage | খড়ের চালের কুটির
mobile home | ভ্রাম্যমাণ ঘর
houseboat | বসবাসের নৌকা
block of flats | ফ্ল্যাট বাড়ির ভবন
apartment building | অ্যাপার্টমেন্ট ভবন
condominium | নিজস্ব মালিকানার ফ্ল্যাট
chimney | চিমনি
bedroom | শোবার ঘর
basement | ভূগর্ভস্থ তলা
landlord | বাড়িওয়ালা
tenant | ভাড়াটিয়া
rent | ভাড়া
lease | ইজারা, ভাড়ার চুক্তি
neighborhood = neighbourhood | পাড়া, এলাকা
suburb | শহরতলি
sofa | সোফা
coffee table | কফি টেবিল
dormitory | ছাত্রাবাস
storey = story | ভবনের তলা
kitchen | রান্নাঘর
refrigerator | ফ্রিজ
microwave | মাইক্রোওয়েভ
ground floor | নিচতলা
oven | চুলা, ওভেন
hallway | করিডোর, প্রবেশপথ
insurance | বিমা
## City
cities | শহরগুলো
street | রাস্তা
lane | গলি, রাস্তার লেন
city centre = city center | শহরের কেন্দ্র
central station | কেন্দ্রীয় স্টেশন
car park | গাড়ি রাখার জায়গা
department store | বড় বিপণিবিতান
bridge | সেতু
temple | মন্দির
embassy | দূতাবাস
road system | সড়ক ব্যবস্থা
hospital | হাসপাতাল
garden | বাগান
avenue | প্রশস্ত রাস্তা, অ্যাভিনিউ
## Workplaces
clinic | ক্লিনিক
dentist | দাঁতের ডাক্তার
reception | অভ্যর্থনা
appointment | সাক্ষাতের নির্ধারিত সময়
staff selection | কর্মী বাছাই
colleague | সহকর্মী
workshop | কর্মশালা
showroom | প্রদর্শনী কক্ষ, শোরুম
information desk | তথ্যকেন্দ্র
employer | নিয়োগকর্তা
employment | কর্মসংস্থান
unemployed | বেকার
technical cooperation | কারিগরি সহযোগিতা
team leaders | দলনেতা
stress | মানসিক চাপ
ability | সামর্থ্য
vision | দৃষ্টি, দূরদৃষ্টি
confidence | আত্মবিশ্বাস
employee | কর্মচারী
internship | শিক্ষানবিশি, ইন্টার্নশিপ
## Qualities
reasonable | যুক্তিসঙ্গত
satisfactory | সন্তোষজনক
dangerous | বিপজ্জনক
safe | নিরাপদ
strongly recommended | জোরালোভাবে সুপারিশকৃত
poor quality | নিম্নমান
satisfied | সন্তুষ্ট
disappointed | হতাশ
efficient | দক্ষ
luxurious | বিলাসবহুল
colored = coloured | রঙিন
spotted | ফোঁটা ফোঁটা দাগওয়ালা
striped | ডোরাকাটা
expensive | দামি
cheap | সস্তা
## Touring
guided tour | গাইডসহ ভ্রমণ
ticket office | টিকিট কাউন্টার
souvenir | স্মৃতিচিহ্ন, স্যুভেনির
trip | ভ্রমণ
guest | অতিথি
reservation | আগাম বুকিং
view | দৃশ্য
culture | সংস্কৃতি
memorable | স্মরণীয়
single room | একজনের কক্ষ
double-bedded room | দুজনের বিছানার কক্ষ
picnic | বনভোজন
tourist attraction | পর্যটন আকর্ষণ
hostel | হোস্টেল
suite | হোটেলের একাধিক ঘরের কক্ষ
aquarium | অ্যাকুয়ারিয়াম
## Verbs
train | প্রশিক্ষণ দেওয়া, রেলগাড়ি
develop | উন্নত করা, বিকশিত হওয়া
collect | সংগ্রহ করা
supervise | তত্ত্বাবধান করা
mark | চিহ্নিত করা, নম্বর দেওয়া
edit | সম্পাদনা করা
revise | সংশোধন করা, পড়া ঝালিয়ে নেওয়া
exhibit | প্রদর্শন করা
donate | দান করা
surpass | ছাড়িয়ে যাওয়া
register | নিবন্ধন করা
support | সমর্থন করা, সহায়তা করা
hunt | শিকার করা
persuade | রাজি করানো
concentrate | মনোযোগ দেওয়া
discuss | আলোচনা করা
suggest | পরামর্শ দেওয়া
arrange | আয়োজন করা, সাজানো
borrow | ধার নেওয়া
immigrate | অন্য দেশে এসে বসবাস করা
review | পর্যালোচনা করা
learn | শেখা
touch | স্পর্শ করা
## Adjectives
energetic | উদ্যমী
social | সামাজিক
ancient | প্রাচীন
necessary | প্রয়োজনীয়
fantastic | চমৎকার
exciting | উত্তেজনাপূর্ণ
fabulous | দারুণ, অসাধারণ
dull | নিস্তেজ, একঘেয়ে
comfortable | আরামদায়ক
convenient | সুবিধাজনক
suitable | উপযুক্ত
affordable | সাধ্যের মধ্যে
voluntary | স্বেচ্ছামূলক
mandatory | বাধ্যতামূলক (আইনত)
compulsory | বাধ্যতামূলক, আবশ্যিক
temporary | অস্থায়ী
permanent | স্থায়ী
immense | বিশাল, প্রচুর
vast | বিস্তীর্ণ
salty | লবণাক্ত
extinct | বিলুপ্ত
vulnerable | ঝুঁকিপূর্ণ, দুর্বল
pessimistic | হতাশাবাদী
optimistic | আশাবাদী
realistic | বাস্তবসম্মত
practical | ব্যবহারিক
knowledgeable | জ্ঞানী
flexible | নমনীয়
confident | আত্মবিশ্বাসী
Western | পশ্চিমা
intensive | নিবিড়
tranquil | শান্ত
spectacular | দর্শনীয়
intact | অক্ষত
various | বিভিন্ন
## Hobbies
orienteering | মানচিত্র দেখে পথ খোঁজার খেলা
caving | গুহা অভিযান
spelunking | গুহা অন্বেষণ (আমেরিকান শব্দ)
archery | তীরন্দাজি
ice skating | বরফে স্কেটিং
scuba-diving | অক্সিজেন নিয়ে পানির নিচে ডুব
snorkeling = snorkelling | নল দিয়ে শ্বাস নিয়ে পানিতে ভাসা
skateboarding | স্কেটবোর্ড চালানো
bowls | ঘাসে বল গড়ানোর খেলা
darts | ডার্ট ছোড়ার খেলা
golf | গলফ
billiards | বিলিয়ার্ড
photography | আলোকচিত্রগ্রহণ
painting | ছবি আঁকা
pottery | মৃৎশিল্প
woodcarving = wood carving | কাঠ খোদাই
gardening | বাগান করা
stamp collection | ডাকটিকিট সংগ্রহ
embroidery | সূচিকর্ম
climbing | পাহাড়ে চড়া, আরোহণ
chess | দাবা
parachute | প্যারাশুট
## Sports
cricket | ক্রিকেট
baseball | বেসবল
basketball | বাস্কেটবল
rugby | রাগবি
soccer | ফুটবল
American football | আমেরিকান ফুটবল
hockey | হকি
swimming | সাঁতার
tennis | টেনিস
squash | স্কোয়াশ
badminton | ব্যাডমিন্টন
ping-pong | টেবিল টেনিস
court | খেলার কোর্ট, আদালত
pitch | খেলার মাঠ, ক্রিকেট পিচ
stadium | স্টেডিয়াম
team | দল
the discus | চাকতি নিক্ষেপ
the javelin | বর্শা নিক্ষেপ
the hammer | হাতুড়ি নিক্ষেপ
the high jump | উচ্চ লাফ
horse racing | ঘোড়দৌড়
show jumping | ঘোড়ায় চড়ে বাধা টপকানো
polo | পোলো
cycling | সাইকেল চালানো
gymnasium | ব্যায়ামাগার
athlete | ক্রীড়াবিদ
gym | জিম
extreme sports | ঝুঁকিপূর্ণ রোমাঞ্চকর খেলা
paragliding | প্যারাগ্লাইডিং
hang-gliding | ডানাওয়ালা কাঠামোয় ঝুলে ওড়া
skydiving | বিমান থেকে ঝাঁপ
abseiling | দড়ি বেয়ে পাহাড় থেকে নামা
snowboarding | বরফে বোর্ড চালানো
bungee jumping | দড়ি বেঁধে উঁচু থেকে লাফ
surfing | ঢেউয়ে সার্ফিং
windsurfing | পালওয়ালা বোর্ডে সার্ফিং
jet-skiing | জেট স্কি চালানো
bodyboarding | শুয়ে ছোট বোর্ডে ঢেউয়ে চড়া
white-water rafting | খরস্রোতা নদীতে ভেলা চালানো
kitesurfing = kite surfing | ঘুড়ির টানে সার্ফিং
mountain biking | পাহাড়ে সাইকেল চালানো
jogging | ধীরে দৌড়ানো
press-up | বুকডন (ব্রিটিশ শব্দ)
push-up | বুকডন (আমেরিকান শব্দ)
barbell | ভারোত্তোলনের রড
treadmill | ট্রেডমিল
judo | জুডো
recreation | বিনোদন
snooker | স্নুকার
walking | হাঁটা
championship | চ্যাম্পিয়নশিপ
canoeing | ক্যানু চালানো
refreshment | হালকা খাবার ও পানীয়
## Shapes
square | বর্গাকার
rectangular | আয়তাকার
triangular | ত্রিভুজাকার
polygon | বহুভুজ
oval | ডিম্বাকার
spherical | গোলকাকার
spiral | সর্পিল, পেঁচানো
circular | বৃত্তাকার
curved | বাঁকানো
cylindrical | নলাকার, বেলনাকার
## Measurement
width | প্রস্থ
length | দৈর্ঘ্য
altitude | সমুদ্রপৃষ্ঠ থেকে উচ্চতা
imperial system | ব্রিটিশ পরিমাপ পদ্ধতি (ইঞ্চি, পাউন্ড)
metric system | মেট্রিক পদ্ধতি
mass | ভর
depth | গভীরতা
breadth | চওড়া, প্রশস্ততা
height | উচ্চতা
three dimensions | ত্রিমাত্রা
frequency | কম্পাঙ্ক, কতবার ঘটে
## Transport
cargo plane | মালবাহী বিমান
shipment | মালের চালান
container ship | কন্টেইনার জাহাজ
boat | নৌকা
lifeboat | উদ্ধারকারী নৌকা
ferry | ফেরি
hovercraft | হোভারক্রাফট
hydrofoil | পানির উপর ভেসে চলা দ্রুত নৌযান
liner | বড় যাত্রীবাহী জাহাজ
canal boat | খালের নৌকা
narrowboat = narrow boat | সরু লম্বা নৌকা
dinghy sailing | ছোট পালের নৌকা চালানো
sailboat | পালতোলা নৌকা
paddle steamer | চাকাওয়ালা স্টিমার
cabin cruiser | কেবিনওয়ালা মোটরবোট
rowing boat | বৈঠা বাওয়া নৌকা (ব্রিটিশ শব্দ)
rowboat | বৈঠা বাওয়া নৌকা (আমেরিকান শব্দ)
kayak | কায়াক
canoe | ক্যানু, সরু ডিঙি
punt | লগি দিয়ে চালানো চ্যাপ্টা নৌকা
gondola | ভেনিসের গন্ডোলা নৌকা
aircraft | উড়োজাহাজ
helicopter | হেলিকপ্টার
seaplane | পানিতে নামতে পারা বিমান
airship | গ্যাসভরা উড়োযান
hot-air balloon | গরম বাতাসের বেলুন
airport | বিমানবন্দর
crew | জাহাজ বা বিমানের কর্মীদল
passenger | যাত্রী
platform | প্ল্যাটফর্ম
hire a car | গাড়ি ভাড়া করা
automobile | মোটরগাড়ি
## Vehicles
double-decker bus | দোতলা বাস
single-decker | একতলা বাস
minibus | মিনিবাস
school bus | স্কুল বাস
coach | দূরপাল্লার বাস, প্রশিক্ষক
truck | ট্রাক
tanker | তেল বা তরলবাহী গাড়ি
van | ভ্যান
lorry | মালবাহী ট্রাক (ব্রিটিশ শব্দ)
transporter | ভারী বাহন পরিবহনকারী গাড়ি
forklift truck | মাল তোলার গাড়ি
tow truck | নষ্ট গাড়ি টানার ট্রাক
breakdown truck | বিকল গাড়ি উদ্ধারের ট্রাক
pickup = pick-up | পিকআপ ট্রাক
jeep | জিপ
caravan | গাড়ির পেছনে টানা চলমান ঘর
camper | থাকার ব্যবস্থাসহ গাড়ি
tractor | ট্রাক্টর
taxi | ট্যাক্সি
cab | ভাড়ার গাড়ি, ক্যাব
tram | ট্রাম
underground | পাতাল রেল (ব্রিটিশ শব্দ), ভূগর্ভস্থ
subway | পাতাল রেল (আমেরিকান শব্দ)
steam train | বাষ্পচালিত ট্রেন
freight train | মালবাহী ট্রেন
goods train | মালগাড়ি (ব্রিটিশ শব্দ)
## Weather
humid | আর্দ্র
hot | গরম
sticky | আঠালো, ভ্যাপসা
breeze | মৃদু বাতাস
chilly | বেশ ঠান্ডা, শীত শীত
cold | ঠান্ডা
cool | শীতল
dry | শুষ্ক
dusty | ধুলাময়
freezing | হিমশীতল
warm | উষ্ণ
wet | ভেজা
weather forecast | আবহাওয়ার পূর্বাভাস
antenna | অ্যান্টেনা
moisture | আর্দ্রতা, জলীয় ভাব
## Places
local library | স্থানীয় গ্রন্থাগার
swimming pool | সুইমিং পুল
cafeteria | ক্যাফেটেরিয়া
cottage | কুটির
parliament | সংসদ
restaurant | রেস্তোরাঁ
canteen | ক্যান্টিন
cafe | ক্যাফে, কফির দোকান
bookshop | বইয়ের দোকান
sports centre = sports center | ক্রীড়া কেন্দ্র
city council | নগর পরিষদ
dance studio | নাচের স্টুডিও
park | পার্ক, উদ্যান
conversation club | কথোপকথন ক্লাব
kindergarten | কিন্ডারগার্টেন
## Equipment
helmet | হেলমেট
light | আলো, বাতি
musical instrument | বাদ্যযন্ত্র
cassette | ক্যাসেট
silicon chip | সিলিকন চিপ
digital monitor | ডিজিটাল মনিটর
gadget | ছোট যন্ত্র, গ্যাজেট
device | যন্ত্র
screen | পর্দা, স্ক্রিন
brakes | গাড়ির ব্রেক
wheels | চাকা
mechanical pencil | মেকানিক্যাল পেন্সিল
disk = disc | ডিস্ক
backpack | পিঠে নেওয়ার ব্যাগ
## Arts & Media
opera | অপেরা, গীতিনাট্য
orchestra | অর্কেস্ট্রা, বাদকদল
concert | কনসার্ট
symphony | সিম্ফনি
the press | সংবাদমাধ্যম
conductor | বাদকদল পরিচালক, কন্ডাক্টর
vocalist | কণ্ঠশিল্পী
audience | দর্শক-শ্রোতা
festival | উৎসব
carnival | কার্নিভাল, আনন্দমেলা
exhibition | প্রদর্শনী
classical music | শাস্ত্রীয় সংগীত
theatre = theater | নাট্যশালা
cinemas | সিনেমা হল
art gallery | চিত্রশালা
museum | জাদুঘর
ballet | ব্যালে নাচ
television | টেলিভিশন
radio | রেডিও
graphics | গ্রাফিক্স, চিত্রলেখ
newspaper | খবরের কাগজ
## Materials
fur | পশুর লোম
metal | ধাতু
steel | ইস্পাত
aluminum = aluminium | অ্যালুমিনিয়াম
copper | তামা
rubber | রাবার
plastic | প্লাস্টিক
ceramics | সিরামিক, চীনামাটির জিনিস
glass | কাচ
cement | সিমেন্ট
stone | পাথর
textile | বস্ত্র
cotton | তুলা, সুতি
fabric | কাপড়
wool | পশম, উল
leather | চামড়া
bone | হাড়
paper | কাগজ
lumber | চেরাই করা কাঠ
wood | কাঠ
glue | আঠা
composite | মিশ্র উপাদান
fiberglass = fibreglass | ফাইবারগ্লাস
concrete | কংক্রিট
wax | মোম
silver | রুপা
gold | সোনা
feather | পালক
## Jobs
occupation | পেশা
profession | বৃত্তি, শিক্ষানির্ভর পেশা
designer | নকশাকার
decorator | সজ্জাকর
architect | স্থপতি
engineer | প্রকৌশলী
manager | ব্যবস্থাপক
waitress | নারী ওয়েটার
waiter | ওয়েটার
teacher | শিক্ষক
vacancy | শূন্য পদ, খালি জায়গা
professor | অধ্যাপক
psychologist | মনোবিজ্ঞানী
volunteer | স্বেচ্ছাসেবক
freelance | স্বাধীন পেশাজীবী, ফ্রিল্যান্স
secretary | সচিব
craftsman | কারিগর
work experience | কাজের অভিজ্ঞতা
curriculum vitae | জীবনবৃত্তান্ত, সিভি
mail address | ডাক ঠিকানা
receptionist | অভ্যর্থনাকর্মী
pilot | বিমানচালক
guard | প্রহরী
flight attendant | বিমানের কেবিন ক্রু
lecturer | প্রভাষক
office assistant | অফিস সহকারী
clerk | কেরানি
accountant | হিসাবরক্ষক
cashier | ক্যাশিয়ার
captain | অধিনায়ক, জাহাজ বা বিমানের প্রধান
## Colours
blue | নীল
white | সাদা
orange | কমলা
green | সবুজ
grey = gray | ধূসর
black | কালো
red | লাল
yellow | হলুদ
purple | বেগুনি
brown | বাদামি
pink | গোলাপি
## Time
three times | তিনবার
three times per week | সপ্তাহে তিনবার
a gap year | পড়ালেখার মাঝে এক বছরের বিরতি
part-time = parttime | খণ্ডকালীন
midday | দুপুর
midnight | মধ্যরাত
millennium | সহস্রাব্দ
century | শতাব্দী
decade | দশক
fortnight | দুই সপ্তাহ
## Other
passport photo | পাসপোর্ট সাইজের ছবি
state | রাষ্ট্র, অবস্থা
government | সরকার
individual | ব্যক্তি, স্বতন্ত্র
variety | বৈচিত্র্য
private sector | বেসরকারি খাত
practice = practise | অনুশীলন
gender | লিঙ্গ
creativity | সৃজনশীলতা
original inhabitant | আদি বাসিন্দা
indigenous | আদিবাসী, দেশজ
demonstration | বিক্ষোভ, প্রদর্শন
strike | ধর্মঘট
entrance | প্রবেশপথ
circuit | সার্কিট, বর্তনী
guarantee | নিশ্চয়তা, গ্যারান্টি
dialogue = dialog | সংলাপ
commerce | বাণিজ্য
carriage | ঘোড়ার গাড়ি, রেলের বগি
narrative | বর্ণনা, কাহিনি
chocolate | চকলেট
satellite | উপগ্রহ, স্যাটেলাইট
decision | সিদ্ধান্ত
prototype | প্রাথমিক নমুনা
attitude | মনোভাব
daily routine | দৈনন্দিন রুটিন
personal fulfillment = personal fulfilment | ব্যক্তিগত পরিতৃপ্তি
activity | কার্যকলাপ
recipient | প্রাপক, গ্রহীতা
ultrasound | আল্ট্রাসাউন্ড
pedestrian safety | পথচারীর নিরাপত্তা
traffic jams | যানজট
procedures | কার্যপদ্ধতি
creation | সৃষ্টি
prize | পুরস্কার
junior | কনিষ্ঠ
senior | জ্যেষ্ঠ
opportunity | সুযোগ
driving license = driving licence | গাড়ি চালানোর লাইসেন্স
process | প্রক্রিয়া
literary | সাহিত্য বিষয়ক
man-made | মানুষের তৈরি
republicans | প্রজাতন্ত্রী, রিপাবলিকান
umbrella | ছাতা
frequently updated | ঘন ঘন হালনাগাদ করা
waiting list | অপেক্ষমাণ তালিকা
sewer systems | পয়ঃনিষ্কাশন ব্যবস্থা
liberal democracy | উদার গণতন্ত্র
democrats | গণতন্ত্রী, ডেমোক্র্যাট
lunar calendar | চন্দ্র পঞ্জিকা
libertarian | ব্যক্তিস্বাধীনতাবাদী
burger | বার্গার
videos | ভিডিও
nature conservation | প্রকৃতি সংরক্ষণ
life expectancy | গড় আয়ু
fund-raising event = fundraising event | তহবিল সংগ্রহের অনুষ্ঠান
magnet | চুম্বক
dialect | আঞ্চলিক ভাষা
ramification | পরিণতি, জটিল প্রভাব
straight | সোজা
farewell | বিদায়
welfare | কল্যাণ
encyclopedia = encyclopaedia | বিশ্বকোষ
evolution | বিবর্তন
revolution | বিপ্লব
illiteracy | নিরক্ষরতা
robot | রোবট
proficiency | দক্ষতা, পারদর্শিতা
sufficient | পর্যাপ্ত
`;

// sounds the same as another word (steel/steal), so the test shows the Bangla meaning too
const LIS_SOUND = new Set(`cheque cereals meat bread field whale core flower roots seed leaves storey lane suite view guest bowls court team mass
  crew brakes light fur steel metal wood glue blue red wax practice prize straight stationery chilly wet dam poll coast rice cash debt cab state
  strike train grey white law boat height minerals`.split(/\s+/));

const LISTEN = (() => {
  const out = []; let letter = '';
  for (const line of LIS_RAW.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (t.startsWith('## ')) { letter = t.slice(3); continue; }
    const [left, bn = ''] = t.split(' | ');
    const [word, ...alt] = left.split(' = ').map(s => s.trim());
    out.push({ id: out.length, letter, word, alt, syn: [], bn: bn.trim(), same: LIS_SOUND.has(word) });
  }
  return out;
})();
