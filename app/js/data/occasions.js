/* Occasions: id | name | group | subgroup | date rule | where | phrase | look | search words | extra (num=50; title=..)
   Date rules: 1225 fixed · n5-0-2 second Sunday of May · e-2 days from Easter · o0 Orthodox Easter ·
   i10-1 Islamic · c1-1 Chinese · h7-15 Hebrew (Nisan = 1) · p1-1 Persian · t:diwali computed table.
   Per-country rules: "IN:0905,CN:0910,*:1005". Where: country codes, * for everywhere. */
(function (S) {
  const T = `
birthday|Birthday|Birthdays|Any age|||birthday|birthday|bday janmadin puttinaroju pirandhanaal cumpleaños anniversaire
bday1|First birthday|Birthdays|Kids|||birthday|kids|1st one year baby|num=1
bdaykids|Kids birthday|Birthdays|Kids|||birthday|kids|child son daughter
bdayteen|Teen birthday|Birthdays|Young|||birthday|pop|thirteen sixteen sweet 16
bday18|18th birthday|Birthdays|Young|||birthday|pop|eighteen adult|num=18
bday21|21st birthday|Birthdays|Young|||birthday|pop|twenty one|num=21
bday30|30th birthday|Birthdays|Milestones|||birthday|party|thirty|num=30
bday40|40th birthday|Birthdays|Milestones|||birthday|party|forty|num=40
bday50|50th birthday|Birthdays|Milestones|||birthday|gold|fifty golden|num=50
bday60|60th birthday (Shashti Poorthi)|Birthdays|Elders|||birthday|gold|sixty shashtipoorthi shashtiabdapoorthi|num=60
bday75|75th birthday|Birthdays|Elders|||birthday|gold|seventy five|num=75
bday80|80th birthday (Sathabhishekam)|Birthdays|Elders|||birthday|gold|eighty sathabhishekam|num=80
bday100|100th birthday|Birthdays|Elders|||birthday|gold|hundred century centenary|num=100
belated|Belated birthday|Birthdays|Any age|||birthday|birthday|late missed|title=Belated Happy Birthday
engagement|Engagement|Love and marriage|Milestones|||congrats|wedding|ring nischitartham sagai roka
weddinginvite|Wedding invitation|Love and marriage|Wedding|||invite|wedding|marriage shaadi pelli kalyanam vivaham nikah lagna|kind=invite
wedding|Wedding wishes|Love and marriage|Wedding|||wedding|wedding|marriage married couple newlywed
anniversary|Wedding anniversary|Love and marriage|Anniversary|||anniversary|wedding|marriage day pelli roju saalgirah
silver|Silver jubilee (25 years)|Love and marriage|Anniversary|||anniversary|silver|twenty five|num=25
golden|Golden jubilee (50 years)|Love and marriage|Anniversary|||anniversary|gold|fifty|num=50
valentine|Valentine's Day|Love and marriage|Love|0214|*|love|love|valentines romance|title=Happy Valentine's Day
roseday|Rose Day|Love and marriage|Love|0207|IN,PK,BD|love|love|valentine week|title=Happy Rose Day
proposeday|Propose Day|Love and marriage|Love|0208|IN,PK,BD|love|love|valentine week|title=Happy Propose Day
promiseday|Promise Day|Love and marriage|Love|0211|IN,PK,BD|love|love|valentine week|title=Happy Promise Day
missyou|Miss you|Love and marriage|Love|||love|love|missing|title=Missing You
babyshower|Baby shower|Family ceremonies|Baby|||invite|baby|seemantham godh bharai valaikappu shrimantham|title=Baby Shower;kind=invite
newbaby|New baby|Family ceremonies|Baby|||congrats|baby|newborn born boy girl|title=Welcome, Little One
naming|Naming ceremony|Family ceremonies|Baby|||invite|baby|namkaran barasala cradle namakarana|title=Naming Ceremony;kind=invite
annaprashan|First rice ceremony|Family ceremonies|Baby|||invite|baby|annaprashana choroonu mukhe bhaat|title=Annaprashana;kind=invite
halfsaree|Half-saree function|Family ceremonies|Growing up|||invite|hindu|voni ritu kala samskaram langa voni|title=Half-Saree Function;kind=invite
upanayana|Thread ceremony|Family ceremonies|Growing up|||invite|hindu|upanayanam janeu vadugu munj|title=Upanayanam;kind=invite
housewarming|Housewarming|Family ceremonies|Home|||invite|hindu|gruhapravesam griha pravesh new home house|title=Housewarming;kind=invite
baptism|Baptism|Family ceremonies|Growing up|||invite|christian|christening|title=Holy Baptism;kind=invite
communion|First communion|Family ceremonies|Growing up|||invite|christian|confirmation|title=First Holy Communion;kind=invite
barmitzvah|Bar / Bat Mitzvah|Family ceremonies|Growing up|||invite|jewish|bat|title=Mazel Tov;kind=invite
aqiqah|Aqiqah|Family ceremonies|Baby|||invite|muslim|aqeeqah baby|title=Aqiqah;kind=invite
quince|Quinceañera|Family ceremonies|Growing up|||invite|pop|fifteen quince|title=Mis Quince Años;num=15;kind=invite
exam|Exam wishes|Study and career|Study|||luck|school|exams test all the best
graduation|Graduation|Study and career|Study|||congrats|school|degree convocation passed
results|Results and rank|Study and career|Study|||congrats|school|topper marks rank
admission|Admissions open|Study and career|School|||welcome|school|school college coaching|title=Admissions Open;kind=offer
newjob|New job|Study and career|Work|||congrats|work|joining
promotion|Promotion|Study and career|Work|||congrats|work|promoted
workanniv|Work anniversary|Study and career|Work|||congrats|work|service years employee|title=Happy Work Anniversary
welcomeaboard|Welcome aboard|Study and career|Work|||welcome|work|new employee joining|title=Welcome Aboard
employeemonth|Employee of the month|Study and career|Work|||congrats|work|star performer award|title=Employee of the Month
farewell|Farewell|Study and career|Work|||luck|work|goodbye leaving|title=Farewell and Best Wishes
retirement|Retirement|Study and career|Work|||wishes|gold|retired|title=Happy Retirement
condolence|Condolence|Remembrance|Condolence|||peace|memorial|sympathy sorry loss death died|kind=memorial
tribute|Tribute|Remembrance|Tribute|||memory|memorial|shraddhanjali nivali anjali homage tribute|kind=memorial
obituary|Obituary notice|Remembrance|Notice|||memory|memorial|passed away death news|title=Obituary;kind=memorial
funeral|Funeral / last rites|Remembrance|Notice|||memory|memorial|antim cremation burial service|title=Funeral Service;kind=memorial
ceremony11|11th / 13th day ceremony|Remembrance|Ceremony|||memory|memorial|dasha dina karma pedda karma tehravin tervi vaikunta samaradhana|title=Vaikunta Samaradhana;kind=memorial
fortieth|40th day prayer|Remembrance|Ceremony|||memory|memorial|chaliswan forty arbaeen|title=40th Day Prayer;kind=memorial
monthlyremember|Monthly remembrance|Remembrance|Ceremony|||memory|memorial|masikam maasikam month|kind=memorial
deathanniv|Death anniversary|Remembrance|Anniversary|||memory|memorial|vardhanti varshikam punyatithi barsi death day ninaivu naal|kind=memorial
prayermeet|Prayer meeting|Remembrance|Ceremony|||memory|memorial|prarthana sabha|title=Prayer Meeting;kind=memorial
thankscondolence|Thanks for condolences|Remembrance|Condolence|||thanks|memorial|gratitude support|kind=memorial
allsouls|All Souls' Day|Remembrance|Anniversary|1102|*|memory|memorial|souls|kind=memorial
goodmorning|Good morning|Everyday wishes|Daily|||morning|morning|subah shubhodayam kaalai
goodnight|Good night|Everyday wishes|Daily|||night|night|shubh ratri
motivation|Motivation|Everyday wishes|Thoughts|||luck|motivation|inspire success quote|title=Keep Going;kind=quote
quote|Quote of the day|Everyday wishes|Thoughts|||wishes|motivation|thought suvichar proverb|title=Thought for the Day;kind=quote
thankyou|Thank you|Everyday wishes|Kind words|||thanks|floral|thanks gratitude dhanyavad
sorry|Sorry|Everyday wishes|Kind words|||wishes|floral|apology forgive|title=I'm Sorry
getwell|Get well soon|Everyday wishes|Kind words|||getwell|care|health recovery hospital
congrats|Congratulations|Everyday wishes|Kind words|||congrats|party|badhai abhinandan success winner
goodluck|Good luck|Everyday wishes|Kind words|||luck|motivation|all the best
friendship|Friendship Day|Everyday wishes|Friends|IN:n8-0-1,US:n8-0-1,MY:n8-0-1,AE:n8-0-1,BD:n8-0-1,*:0730|*|wishes|pop|friends dosti|title=Happy Friendship Day
weekend|Happy weekend|Everyday wishes|Daily|||wishes|morning|sunday saturday|title=Happy Weekend
newyear|New Year|Festivals|World|0101|*|newyear|newyear|happy new year 2027 january
newyeareve|New Year's Eve|Festivals|World|1231|*|newyear|newyear|party countdown|title=New Year's Eve
lohri|Lohri|Festivals|Hindu and Sikh|0113|IN|festival|bonfire|bonfire punjab|title=Happy Lohri
sankranti|Makar Sankranti / Pongal|Festivals|Hindu|t:sankranti|IN,NP,LK,SG,MY|festival|harvest|pongal uttarayan maghi bihu kites sankranthi|title=Happy Pongal and Sankranti
vasant|Vasant Panchami|Festivals|Hindu|t:vasant|IN,NP,BD|festival|hindu|saraswati puja basant|title=Happy Vasant Panchami
shivaratri|Maha Shivaratri|Festivals|Hindu|t:shivaratri|IN,NP,MU|festival|shiva|shiva shivratri|title=Happy Maha Shivaratri
holi|Holi|Festivals|Hindu|t:holi|IN,NP,BD,MU,FJ,GY,TT,SR|festival|holi|colours dhulandi|title=Happy Holi
ugadi|Ugadi / Gudi Padwa|Festivals|Hindu|t:ugadi|IN,MU|festival|hindu|telugu kannada marathi new year yugadi cheti chand|title=Happy Ugadi
ramnavami|Rama Navami|Festivals|Hindu|t:ramnavami|IN,NP,MU|festival|hindu|sri rama|title=Happy Sri Rama Navami
hanuman|Hanuman Jayanti|Festivals|Hindu|t:hanuman|IN,NP|festival|hindu|anjaneya|title=Happy Hanuman Jayanti
baisakhi|Baisakhi|Festivals|Hindu and Sikh|t:vaisakhi|IN|festival|harvest|vaisakhi sikh new year|title=Happy Baisakhi
puthandu|Tamil New Year (Puthandu)|Festivals|Hindu|t:vaisakhi|IN,LK,SG,MY|newyear|hindu|tamil varusha pirappu|title=Happy Tamil New Year
vishu|Vishu|Festivals|Hindu|t:vishu|IN|festival|harvest|kerala new year kani|title=Happy Vishu
bihu|Bohag Bihu|Festivals|Hindu|0414|IN|festival|harvest|assam rongali|title=Happy Bihu
pohela|Bengali New Year|Festivals|South Asia|BD:0414,IN:t:pohela|BD,IN|newyear|hindu|pohela boishakh poila|title=Shubho Noboborsho
sinhalany|Sinhala and Tamil New Year|Festivals|South Asia|0414|LK|newyear|harvest|avurudu|title=Suba Aluth Avuruddak Wewa
akshaya|Akshaya Tritiya|Festivals|Hindu|t:akshaya|IN,NP|festival|gold|gold buying|title=Happy Akshaya Tritiya
rathyatra|Rath Yatra|Festivals|Hindu|t:rathyatra|IN|festival|hindu|jagannath puri|title=Happy Rath Yatra
guru|Guru Purnima|Festivals|Hindu|t:guru|IN,NP|festival|hindu|teacher vyasa|title=Happy Guru Purnima
nagpanchami|Nag Panchami|Festivals|Hindu|t:nagpanchami|IN,NP|festival|shiva|naga chavithi|title=Happy Nag Panchami
varalakshmi|Varalakshmi Vratam|Festivals|Hindu|t:varalakshmi|IN|festival|hindu|varamahalakshmi lakshmi|title=Happy Varalakshmi Vratam
rakhi|Raksha Bandhan|Festivals|Hindu|t:rakhi|IN,NP,MU,FJ|festival|rakhi|rakhi brother sister|title=Happy Raksha Bandhan
janmashtami|Krishna Janmashtami|Festivals|Hindu|t:janmashtami|IN,NP,BD,FJ|festival|krishna|krishna gokulashtami dahi handi|title=Happy Janmashtami
ganesh|Ganesh Chaturthi|Festivals|Hindu|t:ganesh|IN,NP,MU|festival|hindu|vinayaka chavithi ganapati|title=Happy Ganesh Chaturthi
onam|Onam|Festivals|Hindu|t:onam|IN,AE|festival|onam|kerala thiruvonam mahabali|title=Happy Onam
mahalaya|Mahalaya / Pitru Amavasya|Remembrance|Anniversary|t:mahalaya|IN,NP,BD|memory|memorial|pitru paksha ancestors shraddh|kind=memorial
bathukamma|Bathukamma|Festivals|Hindu|t:navaratri|IN|festival|onam|telangana flowers|title=Happy Bathukamma
navaratri|Navaratri|Festivals|Hindu|t:navaratri|IN,NP|festival|navaratri|garba dandiya durga|title=Happy Navaratri
durgapuja|Durga Puja|Festivals|Hindu|t:durgashtami|IN,BD,NP|festival|navaratri|ashtami pujo|title=Happy Durga Puja
dussehra|Dussehra / Vijayadashami|Festivals|Hindu|t:dussehra|IN,NP|festival|navaratri|dasara vijaya dashami dashain|title=Happy Dussehra
karva|Karva Chauth|Festivals|Hindu|t:karva|IN|festival|love|husband wife moon|title=Happy Karva Chauth
dhanteras|Dhanteras|Festivals|Hindu|t:dhanteras|IN,NP|festival|gold|dhanatrayodashi gold|title=Happy Dhanteras
diwali|Diwali|Festivals|Hindu|t:diwali|IN,NP,LK,SG,MY,MU,FJ,GY,TT,SR,GB,CA,US,AU|diwali|diwali|deepavali dipawali lights tihar
govardhan|Govardhan Puja|Festivals|Hindu|t:govardhan|IN|festival|krishna|annakut|title=Happy Govardhan Puja
bhaidooj|Bhai Dooj|Festivals|Hindu|t:bhaidooj|IN,NP|festival|rakhi|bhai tika bhau beej brother|title=Happy Bhai Dooj
chhath|Chhath Puja|Festivals|Hindu|t:chhath|IN,NP|festival|sun|sun bihar|title=Happy Chhath Puja
gurunanak|Guru Nanak Jayanti|Festivals|Sikh|t:gurunanak|IN,PK,CA,GB|festival|sikh|gurpurab|title=Happy Gurpurab
mahavir|Mahavir Jayanti|Festivals|Jain|t:mahavir|IN|festival|lotus|jain|title=Happy Mahavir Jayanti
buddha|Buddha Purnima / Vesak|Festivals|Buddhist|KR:c4-8,HK:c4-8,MO:c4-8,*:t:buddha|IN,NP,LK,BT,TH,MM,KH,SG,MY,VN,KR,ID|festival|lotus|vesak wesak buddha|title=Happy Buddha Purnima
losar|Losar|Festivals|Buddhist|c1-1|BT,NP,IN,CN|newyear|lotus|tibetan new year|title=Tashi Delek
ramadan|Ramadan|Festivals|Muslim|i9-1|*|festival|muslim|ramzan roza fasting|title=Ramadan Kareem
eidfitr|Eid al-Fitr|Festivals|Muslim|i10-1|*|eid|muslim|ramzan eid idul fitri hari raya aidilfitri
eidadha|Eid al-Adha (Bakrid)|Festivals|Muslim|i12-10|*|eid|muslim|bakrid qurbani idul adha hajj
muharram|Islamic New Year|Festivals|Muslim|i1-1|*|newyear|muslim|hijri muharram|title=Happy Islamic New Year
ashura|Ashura|Festivals|Muslim|i1-10|IQ,IR,PK,BD,IN,BH,LB|festival|muslim|muharram|title=Day of Ashura
milad|Milad un-Nabi|Festivals|Muslim|i3-12|*|festival|muslim|mawlid eid milad prophet birthday|title=Eid Milad-un-Nabi Mubarak
christmas|Christmas|Festivals|Christian|1225|*|christmas|christmas|xmas noel santa navidad
goodfriday|Good Friday|Festivals|Christian|e-2|*|peace|christian|holy week|title=Blessed Good Friday
easter|Easter|Festivals|Christian|e0|*|festival|easter|resurrection eggs|title=Happy Easter
orthchristmas|Orthodox Christmas|Festivals|Christian|0107|RU,UA,RS,BY,GE,MK,EG,ET,MD|christmas|christmas|january 7
ortheaster|Orthodox Easter|Festivals|Christian|o0|GR,CY,RU,UA,RS,RO,BG,GE,MK,EG,ET,MD,BY|festival|easter|pascha|title=Happy Easter
epiphany|Three Kings' Day|Festivals|Christian|0106|ES,MX,AR,IT,PL,DE,AT|festival|christmas|epiphany reyes|title=Happy Three Kings' Day
lunarny|Lunar New Year|Festivals|East Asian|c1-1|CN,TW,HK,MO,SG,MY,VN,KR,ID,PH,US,CA,AU,GB|newyear|lunar|chinese new year spring festival tet seollal cny
lantern|Lantern Festival|Festivals|East Asian|c1-15|CN,TW,HK,MO,SG,MY|festival|lunar|yuanxiao|title=Happy Lantern Festival
dragonboat|Dragon Boat Festival|Festivals|East Asian|c5-5|CN,TW,HK,MO,SG|festival|lunar|duanwu|title=Happy Dragon Boat Festival
midautumn|Mid-Autumn Festival|Festivals|East Asian|c8-15|CN,TW,HK,MO,SG,MY,VN,KR|festival|moon|mooncake chuseok moon trung thu|title=Happy Mid-Autumn Festival
songkran|Songkran|Festivals|Southeast Asian|0413|TH,LA,KH,MM|newyear|water|thai new year water|title=Happy Songkran
nowruz|Nowruz|Festivals|Central and West Asian|p1-1|IR,AF,TJ,UZ,TM,KZ,KG,AZ,IQ,TR,AL,GE|newyear|floral|persian new year navroz|title=Nowruz Mubarak
roshhashanah|Rosh Hashanah|Festivals|Jewish|h7-1|IL,US,GB,FR,CA|newyear|jewish|jewish new year|title=Shana Tova
yomkippur|Yom Kippur|Festivals|Jewish|h7-10|IL,US,GB,FR,CA|festival|jewish|atonement|title=G'mar Chatima Tova
hanukkah|Hanukkah|Festivals|Jewish|h9-25|IL,US,GB,FR,CA|festival|jewish|chanukah menorah|title=Happy Hanukkah
passover|Passover|Festivals|Jewish|h1-15|IL,US,GB,FR,CA|festival|jewish|pesach|title=Chag Pesach Sameach
halloween|Halloween|Festivals|World|1031|US,CA,GB,IE,AU,NZ|festival|halloween|spooky pumpkin|title=Happy Halloween
thanksgiving|Thanksgiving|Festivals|World|US:n11-4-4,CA:n10-1-2,BR:n11-4-4,LR:n11-4-1|US,CA,LR,BR|thanks|autumn|turkey gratitude|title=Happy Thanksgiving
stpatrick|St Patrick's Day|Festivals|World|0317|IE,US,GB,CA,AU|festival|nature|irish shamrock|title=Happy St Patrick's Day
muertos|Día de los Muertos|Festivals|World|1102|MX,US,GT|memory|muertos|day of the dead|title=Día de los Muertos
carnival|Carnival|Festivals|World|e-47|BR,TT,IT,ES,DE,PT,US|festival|pop|mardi gras carnaval|title=Happy Carnival
kwanzaa|Kwanzaa|Festivals|World|1226|US|festival|autumn|african american|title=Joyous Kwanzaa
enkutatash|Ethiopian New Year|Festivals|African|0911|ET,ER|newyear|floral|enkutatash|title=Melkam Addis Amet
timkat|Timkat|Festivals|African|0119|ET,ER|festival|christian|epiphany|title=Happy Timkat
womensday|International Women's Day|Special days|People|0308|*|wishes|floral|women mahila|title=Happy Women's Day
mothersday|Mother's Day|Special days|Family|GB:e-21,IE:e-21,FR:n5-0--1,SE:n5-0--1,AR:n10-0-3,TH:0812,EG:0321,AE:0321,SA:0321,JO:0321,KW:0321,QA:0321,LB:0321,IQ:0321,MX:0510,GT:0510,SV:0510,ES:n5-0-1,PT:n5-0-1,HU:n5-0-1,ID:1222,PL:0526,RU:n11-0--1,NP:t:akshaya-3,NO:n2-0-2,*:n5-0-2|*|mother|floral|mom mum amma maa
fathersday|Father's Day|Special days|Family|NP:t:pola,AU:n9-0-1,NZ:n9-0-1,ES:0319,IT:0319,PT:0319,HR:0319,BR:n8-0-2,DE:e39,TH:1205,TW:0808,RU:n10-0-3,NO:n11-0-2,SE:n11-0-2,FI:n11-0-2,IS:n11-0-2,EE:n11-0-2,EG:0621,AE:0621,JO:0621,LB:0621,*:n6-0-3|*|father|work|dad nanna appa papa
childrensday|Children's Day|Special days|Family|IN:1114,JP:0505,KR:0505,CN:0601,RU:0601,PL:0601,TR:0423,TH:n1-6-2,BR:1012,MX:0430,PK:1120,*:1120|*|wishes|kids|bal diwas kids nehru|title=Happy Children's Day
teachersday|Teachers' Day|Special days|People|IN:0905,CN:0910,TW:0928,KR:0515,VN:1120,TH:0116,MY:0516,SG:n9-5-1,ID:1125,TR:1124,AE:1005,US:n5-2-1,BR:1015,MX:0515,AR:0911,LK:1006,*:1005|*|wishes|school|guru teacher|title=Happy Teachers' Day
grandparents|Grandparents' Day|Special days|Family|US:n9-0-2,CA:n9-0-2,GB:n10-0-1,PL:0121,AU:n10-0-4,*:n9-0-2|*|wishes|floral|grandmother grandfather nani dadi ajji|title=Happy Grandparents' Day
eldersday|Day of Older Persons|Special days|People|1001|*|wishes|gold|senior citizens elders|title=Respect Our Elders
daughtersday|Daughters' Day|Special days|Family|IN:n9-0-4,*:0925|IN,US|wishes|floral|beti daughter|title=Happy Daughters' Day
siblings|Siblings Day|Special days|Family|0410|US,CA,IN|wishes|pop|brother sister|title=Happy Siblings Day
mensday|International Men's Day|Special days|People|1119|*|wishes|work|men|title=Happy Men's Day
youthday|Youth Day|Special days|People|IN:0112,CN:0504,ZA:0616,*:0812|*|wishes|pop|vivekananda young|title=Happy Youth Day
labourday|Labour Day|Special days|People|US:n9-1-1,CA:n9-1-1,AU:n10-1-1,NZ:n10-1-4,*:0501|*|wishes|work|may day workers|title=Happy Labour Day
doctorsday|Doctors' Day|Special days|People|IN:0701,US:0330,*:0330|IN,US,AU,CA|thanks|care|doctor|title=Happy Doctors' Day
nursesday|Nurses' Day|Special days|People|0512|*|thanks|care|nurse|title=Happy Nurses' Day
engineersday|Engineers' Day|Special days|People|IN:0915,PK:0110,BD:0507,*:0304|IN,PK,BD|wishes|work|visvesvaraya|title=Happy Engineers' Day
farmersday|Farmers' Day|Special days|People|IN:1223,US:1012,GH:n12-5-1,*:1223|IN,US,GH,PK|thanks|harvest|kisan diwas|title=Happy Farmers' Day
armyday|Army Day|Special days|People|IN:0115,PK:0906,*:0115|IN,PK|thanks|patriotic|soldiers jawan|title=Salute to Our Army
sportsday|National Sports Day|Special days|Awareness|0829|IN|wishes|motivation|dhyan chand|title=Happy Sports Day
hindidiwas|Hindi Diwas|Special days|Culture|0914|IN|wishes|hindu|hindi language|title=Hindi Diwas
motherlanguage|Mother Language Day|Special days|Culture|0221|*|wishes|motivation|language|title=Mother Language Day
constitutionday|Constitution Day|Special days|Culture|IN:1126,US:0917,*:1126|IN,US|wishes|patriotic|samvidhan|title=Constitution Day
scienceday|Science Day|Special days|Awareness|IN:0228,*:1110|IN|wishes|school|raman|title=National Science Day
bookday|World Book Day|Special days|Culture|0423|*|wishes|school|reading books|title=World Book Day
musicday|World Music Day|Special days|Culture|0621|*|wishes|pop|music|title=World Music Day
photographyday|World Photography Day|Special days|Culture|0819|*|wishes|work|camera photo|title=World Photography Day
yogaday|International Day of Yoga|Special days|Health|0621|*|wishes|lotus|yoga wellness|title=International Yoga Day
healthday|World Health Day|Special days|Health|0407|*|wishes|care|health|title=World Health Day
heartday|World Heart Day|Special days|Health|0929|*|wishes|care|cardio|title=World Heart Day
cancerday|World Cancer Day|Special days|Health|0204|*|wishes|care|cancer|title=World Cancer Day
notobacco|World No Tobacco Day|Special days|Health|0531|*|wishes|care|smoking|title=Say No to Tobacco
mentalhealth|World Mental Health Day|Special days|Health|1010|*|wishes|care|mind|title=World Mental Health Day
earthday|Earth Day|Special days|Nature|0422|*|wishes|nature|planet|title=Happy Earth Day
environmentday|World Environment Day|Special days|Nature|0605|*|wishes|nature|trees green|title=World Environment Day
waterday|World Water Day|Special days|Nature|0322|*|wishes|water|save water|title=World Water Day
wildlifeday|World Wildlife Day|Special days|Nature|0303|*|wishes|nature|animals|title=World Wildlife Day
peaceday|Day of Peace|Special days|Awareness|0921|*|wishes|lotus|peace|title=International Day of Peace
humanrights|Human Rights Day|Special days|Awareness|1210|*|wishes|motivation|rights|title=Human Rights Day
tourismday|World Tourism Day|Special days|Awareness|0927|*|wishes|water|travel|title=World Tourism Day
nationalday|National / Independence Day|Special days|Nation|country|*|independence|patriotic|independence republic flag national
statehood|State formation day|Special days|Nation|region|*|wishes|patriotic|formation rajyotsava state|title=State Formation Day
opening|Grand opening|Business|Announce|||opening|opening|inauguration new shop launch|kind=invite
offer|Special offer|Business|Offers|||offer|sale|discount sale percent off|kind=offer
festivaloffer|Festival offer|Business|Offers|||offer|sale|season discount|title=Festival Offer;kind=offer
clearance|Clearance sale|Business|Offers|||offer|sale|stock end of season|title=Clearance Sale;kind=offer
newarrival|New arrivals|Business|Offers|||offer|fashion|collection stock|title=New Arrivals;kind=offer
launch|Product launch|Business|Announce|||offer|work|new product introducing|title=Introducing;kind=offer
hiring|We are hiring|Business|People|||welcome|work|job vacancy staff wanted|title=We Are Hiring;kind=list
bizanniv|Business anniversary|Business|Announce|||thanks|gold|years celebrating|title=Celebrating Years of Trust
customerthanks|Thank you, customers|Business|Customers|||thanks|floral|client appreciation
staffbirthday|Employee birthday|Business|People|||birthday|party|staff team colleague
closed|Holiday notice|Business|Notice|||wishes|work|closed leave not open|title=We Are Closed;kind=list
shifting|We have moved|Business|Notice|||welcome|work|relocation new address shifted|title=We Have Moved;kind=list
menu|Menu|Business|Lists|||welcome|food|restaurant price food card|title=Menu;kind=menu
pricelist|Price list|Business|Lists|||welcome|work|rate card services|title=Price List;kind=menu
scanpay|Scan and pay|Business|Notice|||thanks|work|upi qr payment|title=Scan and Pay;kind=qr
giftvoucher|Gift voucher|Business|Offers|||offer|gold|coupon|title=Gift Voucher;kind=offer
review|Rate us|Business|Customers|||thanks|work|feedback review stars|title=Love Our Service? Rate Us;kind=qr
event|Event|Business|Events|||invite|pop|seminar workshop show concert|title=You're Invited;kind=invite
webinar|Webinar|Business|Events|||invite|work|online class live|title=Free Webinar;kind=invite
blooddonation|Blood donation camp|Community|Health|||invite|care|blood camp donate|title=Donate Blood, Save Lives;kind=invite
healthcamp|Free health camp|Community|Health|||invite|care|medical checkup eye|title=Free Health Camp;kind=invite
vote|Vote awareness|Community|Civic|||wishes|patriotic|election voting|title=Your Vote, Your Voice
campaign|Campaign poster|Community|Civic|||wishes|patriotic|election candidate leader|title=Vote For Progress
roadsafety|Road safety|Community|Awareness|||wishes|motivation|helmet seat belt|title=Drive Safe, Reach Home
savewater|Save water|Community|Awareness|||wishes|water|rain|title=Save Water, Save Life
planttrees|Plant a tree|Community|Awareness|||wishes|nature|green vanam|title=Plant a Tree Today
cleancity|Keep it clean|Community|Awareness|||wishes|nature|swachh cleanliness|title=Clean Streets, Healthy Lives
donation|Donation drive|Community|Awareness|||invite|care|charity help fund|title=Give a Little, Help a Lot;kind=invite
bhajan|Devotional programme|Community|Faith|||invite|hindu|satsang bhajan pooja|title=Devotional Programme;kind=invite
templefest|Temple festival|Community|Faith|||invite|hindu|jatara brahmotsavam urs|title=Temple Festival;kind=invite
churchservice|Church service|Community|Faith|||invite|christian|sunday prayer|title=Join Us in Prayer;kind=invite
tournament|Sports tournament|Community|Events|||invite|motivation|cricket kabaddi match league|title=Cricket Tournament;kind=invite
cultural|Cultural programme|Community|Events|||invite|navaratri|dance music annual day|title=Cultural Evening;kind=invite
lostpet|Lost pet|Community|Notice|||thanks|motivation|missing dog cat|title=Missing: Please Help;kind=list`;

  const O = {}, LIST = [];
  for (const line of T.trim().split('\n')) {
    const [id, name, group, sub, date, where, phrase, look, words, extra] = line.split('|');
    const o = { id, name, group, sub, date: date || '', where: where ? where.split(',') : [], phrase, look, words: words || '' };
    for (const kv of (extra || '').split(';').filter(Boolean)) { const i = kv.indexOf('='); o[kv.slice(0, i)] = kv.slice(i + 1); }
    O[id] = o; LIST.push(o);
  }
  S.OCC = O; S.OCC_LIST = LIST;
  S.OCC_GROUPS = [...new Set(LIST.map(o => o.group))];

  /* Who the design is for. `size` scales message text, `style` picks the lettering. */
  S.AUDIENCES = [
    { id: 'all', name: 'Everyone', hint: '', size: 1, style: '' },
    { id: 'kids', name: 'Kids', hint: 'up to 9', size: 1.12, style: 'kids' },
    { id: 'teens', name: 'Teens', hint: '10 to 17', size: 1, style: 'display' },
    { id: 'youth', name: 'Young adults', hint: '18 to 29', size: 1, style: 'display' },
    { id: 'adults', name: 'Adults', hint: '30 to 49', size: 1, style: '' },
    { id: 'elders', name: 'Elders', hint: '50 to 69', size: 1.12, style: 'serif' },
    { id: 'seniors', name: 'Seniors', hint: '70 and over', size: 1.22, style: 'serif' }
  ];
  S.RELATIONS = ['Mother', 'Father', 'Wife', 'Husband', 'Son', 'Daughter', 'Brother', 'Sister', 'Grandmother', 'Grandfather', 'Friend', 'Colleague', 'Boss', 'Teacher', 'Customer', 'Neighbour', 'Uncle', 'Aunt', 'Cousin', 'Couple', 'Team'];
})(window.SmArt = window.SmArt || {});
