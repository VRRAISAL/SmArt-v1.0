/* Greeting messages, all written for SmArt. English rows: keys | audience | message.
   A key is an occasion id or a phrase key. Other languages: language | key | message. */
(function (S) {
  const EN = `
birthday|all|May the year ahead bring you good health, kind people and plenty of reasons to smile.
birthday|all|Wishing you a day as bright and generous as you are. Have a wonderful birthday!
birthday|all|Another year wiser, another year loved. Here is to the best one yet.
birthday|kids|Hip hip hooray! Today is all about cake, games and you, our little star.
birthday|kids|May your day be full of balloons, giggles and extra icing!
birthday|kids|You are one year bigger, braver and more brilliant. Happy birthday, champ!
birthday|teens|New year, new level unlocked. Go make it legendary!
birthday|teens|Keep your playlist loud, your dreams louder. Happy birthday!
birthday|youth|Here is to bold plans, good friends and stories worth telling. Happy birthday!
birthday|youth|May this year open every door you have been knocking on.
birthday|adults|May your hard work be rewarded and your weekends be longer. Happy birthday!
birthday|adults|Thank you for being the person everyone can count on. Today, let us celebrate you.
birthday|elders|Your wisdom guides us and your warmth holds us together. Wishing you health and happiness.
birthday|elders|With love and respect on your special day. May peace and good health stay with you always.
birthday|seniors|Your life is a blessing to every one of us. May each day bring you comfort, health and joy.
birthday|seniors|We bow to your years, your patience and your love. Happy birthday, with all our respect.
bday1|kids|One year of tiny steps, big smiles and endless joy. Join us in loving our little one.
bday18|youth|Eighteen looks great on you. The world is yours to explore.
bday50|elders|Fifty golden years of love, courage and laughter. The best chapters are still ahead.
bday60|elders|Sixty years of a life well lived. May the next journey be your most peaceful and joyful.
bday80|seniors|Eighty years of blessings that have touched us all. We seek your blessings today and always.
belated|all|The date slipped by, but the love never does. Hope your birthday was wonderful!
staffbirthday|adults|Thank you for everything you bring to our team. Wishing you a very happy birthday from all of us.
anniversary|all|Two hearts, one beautiful journey. Wishing you many more years of love and laughter.
anniversary|all|May your love grow stronger with every sunrise you share.
anniversary|youth|To the couple who still make everyone believe in love: happy anniversary!
anniversary|elders|Your togetherness is a lesson and a blessing for the whole family. Happy anniversary.
silver|elders|Twenty-five years of holding hands through every season. Here is to the silver shine of true love.
golden|seniors|Fifty years, one promise, countless memories. Your love is pure gold.
wedding|all|May your home be filled with love, patience and laughter from this day on.
wedding|all|Two families, one joy. Wishing the newlyweds a lifetime of happiness.
wedding|elders|Our blessings are with you both. Walk together with trust and tenderness, always.
engagement|all|A promise made, a journey begun. Congratulations to the happy couple!
weddinginvite|all|With the blessings of our elders, we joyfully invite you to celebrate our wedding.
weddinginvite|all|Your presence is the finest gift. Please join us as two families become one.
love|all|You are my favourite hello and my hardest goodbye.
love|youth|Every love song makes sense because of you.
love|adults|In every ordinary day, you are my extraordinary.
valentine|all|My heart chose you long before today, and it would choose you again tomorrow.
missyou|all|Distance is only a number. You are always close to my heart.
babyshower|all|A little miracle is on the way. Come shower the parents-to-be with love and blessings.
newbaby|all|Ten tiny fingers, ten tiny toes, and more love than anyone can hold. Congratulations!
naming|all|Please join us with your blessings as we choose a beautiful name for our little one.
annaprashan|all|A first little spoonful, a lifetime of blessings. Please join us for the ceremony.
halfsaree|all|With joy in our hearts, we invite you to bless our daughter on her special day.
upanayana|all|Please grace the occasion with your presence and bless the young one on this sacred step.
housewarming|all|New walls, warm hearts and an open door. Please join us as we step into our new home.
baptism|all|With thankful hearts we invite you to share in this day of grace and blessing.
communion|all|Join us in prayer and celebration on this blessed day.
barmitzvah|all|With pride and joy we invite you to share this milestone with our family.
aqiqah|all|With gratitude to the Almighty, we invite you to celebrate the arrival of our little one.
quince|teens|Fifteen years of dreams, one unforgettable night. Come dance with us!
exam|teens|Trust your preparation, take a deep breath and write your best. We are proud of you already.
exam|all|Believe in yourself. Calm mind, clear thoughts, confident answers. All the best!
graduation|youth|You did it! Every late night led to this moment. The future is lucky to have you.
results|all|Hard work spoke, and the result is brilliant. Heartiest congratulations!
admission|all|A place to learn, grow and shine. Limited seats, so enrol today.
newjob|adults|New desk, new dreams. They are lucky to have you. Congratulations!
promotion|adults|You earned every bit of this. Congratulations on the well-deserved step up!
workanniv|adults|Thank you for the skill, spirit and smiles you bring to work each day.
welcomeaboard|adults|We are happy to have you with us. Let us build something great together.
employeemonth|adults|Your effort lifts the whole team. Thank you for leading by example.
farewell|all|You leave behind good work and great memories. We wish you every success ahead.
retirement|elders|You have given your best for years. Now may life give its best to you.
retirement|seniors|A career of honour, a future of rest and joy. Thank you for everything.
memory|all|Gone from our sight, never from our hearts. Your kindness still lights our way.
memory|all|Those we love never truly leave. They live in every good thing they taught us.
memory|elders|Your values are our strength and your memory our blessing. We remember you with love and gratitude.
peace|all|Our deepest condolences to the family. May the departed soul rest in peace.
peace|all|We share your sorrow and stand with you in prayer. May time bring you comfort.
condolence|all|There are no words for such a loss. Please know that you are in our thoughts and prayers.
obituary|all|With profound grief we inform you of the passing of our beloved one.
funeral|all|Family and friends are requested to join us in paying their last respects.
ceremony11|all|We request your presence to pray for the peace of the departed soul.
prayermeet|all|A prayer meeting will be held in loving memory. Please join us in remembrance.
deathanniv|all|Another year has passed, but you are missed every single day. Forever in our hearts.
deathanniv|elders|On this day we remember your love, your labour and your light. We bow to your memory.
thankscondolence|all|Your kind words and prayers gave us strength. Our family thanks you from the heart.
morning|all|A new morning, a fresh page. Write something kind today.
morning|all|Rise with gratitude, move with purpose and end the day with peace.
morning|elders|May your day begin with calm, good health and the blessings of the morning sun.
morning|kids|Wakey wakey, little sunshine! Let us make today super fun.
night|all|Let today rest. Tomorrow is waiting with something better.
night|kids|Close your eyes, count the stars and dream of flying. Sweet dreams!
night|elders|May your night be peaceful and your sleep be deep. Good night.
motivation|all|Small steps every day still take you far. Keep going.
motivation|teens|Do not wait to feel ready. Start, stumble, learn and shine.
motivation|adults|Discipline builds what motivation only dreams of.
quote|all|Be the reason someone believes in goodness today.
quote|all|Kindness costs nothing, yet it is the richest gift you can give.
thanks|all|Your kindness made all the difference. Thank you from the bottom of our hearts.
thanks|all|Small word, big feeling: thank you for being there.
customerthanks|all|Your trust built this business. Thank you for being part of our journey.
sorry|all|I value us more than being right. I am truly sorry.
getwell|all|Sending you healing thoughts and a big warm hug. Rest well and come back stronger.
getwell|kids|Even superheroes need rest! Get better soon, champ.
getwell|elders|Praying for your quick recovery and good health. Please take care.
congrats|all|Your effort, your win, our pride. Congratulations!
congrats|all|Dream big, work hard, celebrate loudly. You have earned it!
luck|all|You have prepared well. Now go and shine. All the best!
friendship|all|Good friends are the family we choose. So glad I chose you.
friendship|teens|Same jokes, same chaos, same us. Forever friends!
weekend|all|Slow mornings, good food and great company. Enjoy your weekend!
newyear|all|May the new year bring good health, new hopes and happy surprises to your home.
newyear|all|Twelve new chapters, 365 new chances. Make every one count.
newyear|kids|New year, new games, new adventures! Let us make it super fun.
newyear|elders|May the new year bless you with health, peace and the company of loved ones.
newyeareve|all|Raise a toast to the memories made and the magic to come.
festival|all|May this festival fill your home with light, laughter and togetherness.
festival|all|Wishing you and your family joy, good health and prosperity on this auspicious day.
sankranti|all|May the harvest fill your home with sweetness and your kites touch the sky.
lohri|all|May the Lohri fire burn away all worries and bring warmth to your home.
shivaratri|all|May Lord Shiva bless you with strength, wisdom and inner peace. Om Namah Shivaya.
holi|all|May your life be as colourful as the festival. Play safe, spread smiles!
holi|kids|Splash, laugh, repeat! Have the most colourful Holi ever.
ugadi|all|May the six tastes of Ugadi bring balance, joy and new beginnings to your life.
ramnavami|all|May the virtues of Sri Rama guide your path towards truth and kindness.
rakhi|all|A thread of love, a promise for life. Happy Raksha Bandhan to the best sibling!
janmashtami|all|May Lord Krishna's flute fill your life with love, music and happiness.
ganesh|all|May Lord Ganesha remove every obstacle and bless you with success. Ganapati Bappa Morya!
onam|all|May the colours of the pookalam and the spirit of Mahabali fill your home with joy.
bathukamma|all|May every flower of the Bathukamma bring beauty, health and happiness to your family.
navaratri|all|May the nine forms of Durga bless you with strength, courage and prosperity.
dussehra|all|May good triumph over every difficulty in your life. Happy Vijayadashami!
dhanteras|all|May prosperity, health and happiness enter your home and stay forever.
diwali|all|May the light of the lamps drive away every darkness and fill your life with prosperity.
diwali|all|Let us light lamps of love and share sweets of joy. A safe and sparkling Diwali to you!
diwali|kids|Lights, sweets and sparkling fun! Celebrate safely and shine bright.
diwali|elders|May Goddess Lakshmi bless your home with peace, health and abundance.
gurunanak|all|May the teachings of Guru Nanak Dev Ji light your path with truth, service and compassion.
buddha|all|May the light of the Buddha bring peace to your mind and kindness to your days.
ramadan|all|May this holy month bring you peace, patience and countless blessings.
eid|all|May Allah accept your prayers and fill your home with peace, happiness and prosperity.
eid|kids|Yummy treats, new clothes and lots of hugs. Eid Mubarak, little ones!
eidadha|all|May your sacrifice be accepted and your life be filled with faith and gratitude.
milad|all|May the life of the Prophet inspire us all towards mercy, honesty and kindness.
christmas|all|May your home glow with warmth, your table with plenty and your heart with peace.
christmas|kids|Jingle bells, cookies and presents! Santa says you have been wonderful.
christmas|elders|Wishing you a peaceful Christmas, surrounded by the people you love.
goodfriday|all|May the grace of the Lord give you strength, faith and peace on this holy day.
easter|all|He is risen! May this Easter renew your hope and fill your heart with joy.
lunarny|all|May good fortune knock on your door and happiness fill every room.
midautumn|all|Under the same full moon, wishing your family togetherness and joy.
songkran|all|May the cool water of the new year wash away worries and bring good luck.
nowruz|all|May the first day of spring bring renewal, health and happiness to your home.
hanukkah|all|May the lights of the menorah fill your home with miracles and joy.
halloween|kids|Trick or treat! Have a spook-tacular night, little monster.
halloween|all|Eat, drink and be scary. Have a frightfully fun night!
thanksgiving|all|Grateful for good food, good people and good memories. Happy Thanksgiving!
womensday|all|Here is to strong women. May we know them, raise them and be them.
mother|all|Every good thing in me began with you. Thank you, Mum.
mother|kids|You are the best cook, best friend and best mummy in the whole world!
mother|adults|You gave me roots and wings. Everything I am, I owe to you.
father|all|My first hero, my forever guide. Thank you, Dad.
father|kids|My dad is stronger than any superhero! I love you, Papa.
father|adults|You worked so we could dream. Thank you for every silent sacrifice.
childrensday|kids|You are our today and our tomorrow. Laugh loud, dream big and stay curious!
teachersday|all|You taught us more than lessons. You taught us to believe in ourselves.
grandparents|all|Your stories raised us and your blessings keep us. We love you.
eldersday|seniors|Honouring the hands that built our world and the hearts that still guide it.
labourday|all|Salute to every hand that builds, repairs, grows and serves.
doctorsday|all|Thank you for healing with skill and with heart.
yogaday|all|Breathe in calm, breathe out worry. One breath, one body, one world.
earthday|all|There is no planet B. Plant, protect and pass it on.
environmentday|all|One tree today is a hundred summers of shade tomorrow.
waterday|all|Every drop counts. Save water today so there is a tomorrow.
independence|all|Saluting the courage that gave us freedom. Let us keep our nation strong, kind and united.
independence|kids|Wave the flag high! Together we make our country shine.
republic|all|Honouring the Constitution that makes us one people, equal and free.
republic|kids|Many colours, many languages, one flag. Happy Republic Day!
ambedkar|all|Honouring the chief architect of our Constitution, who asked for equal respect for all.
gandhi|all|Truth and non-violence still light the way. Remembering Bapu today.
statehood|all|Proud of our land, our language and our people.
nation|all|Proud of our country and of the people who make it.
ashura|all|On this day we remember sacrifice, patience and standing up for what is right.
yomkippur|all|Wishing you a meaningful fast and a year sealed with health and peace.
armyday|all|Because of their watch, we sleep in peace. Salute to our brave soldiers.
opening|all|Our doors are open and our hearts are full. Come and be part of our beginning!
opening|all|With your blessings and support, we are starting something new. You are warmly invited.
offer|all|Big savings, limited time. Visit us today before the stock runs out!
offer|all|More value, less price. Because our customers deserve the best.
festivaloffer|all|Celebrate more and spend less with our special festival prices.
clearance|all|Everything must go! Best prices of the season on selected items.
newarrival|all|Fresh styles have landed. Be the first to pick your favourite.
launch|all|Made with care, built for you. Meet our newest creation.
hiring|all|- Freshers and experienced welcome\\n- Good salary and incentives\\n- Friendly workplace\\n- Walk in with your resume
bizanniv|all|Years of trust, thousands of smiles. Thank you for growing with us.
closed|all|We will be closed for the holiday and will reopen soon. Thank you for your understanding.
shifting|all|Same service, bigger space. Please visit us at our new address.
scanpay|all|All UPI apps accepted here
giftvoucher|all|A little treat for someone special. Present this voucher at the counter.
review|all|Your feedback helps us serve you better. Scan and tell us how we did.
event|all|An evening you will remember. Reserve your seat today.
webinar|all|Learn live from experts and get your questions answered.
invite|all|Your presence will make our celebration complete. Please join us with your family.
blooddonation|all|One donation can save up to three lives. Come, be someone's hero.
healthcamp|all|Free check-up and advice from experienced doctors. Bring your family.
vote|all|Your vote is your voice. Step out and make it count.
roadsafety|all|Wear a helmet, buckle up and slow down. Someone is waiting for you at home.
savewater|all|Close the tap, fix the leak, catch the rain.
planttrees|all|Plant it, water it, love it. Give the future some shade.
cleancity|all|Use the bin, skip the plastic and keep our streets proud.
donation|all|Your small help can become someone's big hope.
bhajan|all|Join us with your family for an evening of devotion, music and prasadam.
templefest|all|All devotees are invited to take part and receive the blessings of the Lord.
churchservice|all|Come as you are. There is a place for you here.
tournament|all|Bring your team, bring your cheer. Register before the last date.
cultural|all|Music, dance and drama by our talented artists. Free entry for all.
lostpet|all|Our family is missing a loved one. If you have seen our pet, please call us right away.
wishes|all|Wishing you happiness today and every day that follows.
wishes|elders|With warm regards and prayers for your good health and happiness.
welcome|all|We are so glad you are here.`;

  const OTHER = `
hi|birthday|आपका जीवन खुशियों, अच्छे स्वास्थ्य और सफलता से भरा रहे।
hi|anniversary|आप दोनों का साथ यूँ ही बना रहे और प्यार हर दिन बढ़ता रहे।
hi|wedding|नवदंपति को सुखी और समृद्ध जीवन की ढेरों शुभकामनाएँ।
hi|newyear|नया साल आपके घर में खुशियाँ, सेहत और समृद्धि लेकर आए।
hi|festival|यह त्योहार आपके घर में सुख, शांति और समृद्धि लाए।
hi|diwali|दीपों का यह पर्व आपके जीवन में सुख और समृद्धि का उजाला लाए।
hi|eid|अल्लाह आपकी दुआएँ कबूल करे और घर में खुशियाँ भर दे।
hi|christmas|यह क्रिसमस आपके परिवार में प्रेम और शांति लेकर आए।
hi|morning|नई सुबह, नई उम्मीद। आपका दिन मंगलमय हो।
hi|night|आज की थकान भूल जाइए, कल एक नई शुरुआत है।
hi|memory|आपकी यादें हमारे दिलों में सदा जीवित रहेंगी।
hi|peace|ईश्वर दिवंगत आत्मा को शांति और परिवार को दुख सहने की शक्ति दे।
hi|thanks|आपके स्नेह और सहयोग के लिए दिल से आभार।
hi|congrats|आपकी मेहनत रंग लाई। इस सफलता पर ढेरों बधाई!
hi|getwell|हम आपके जल्दी स्वस्थ होने की प्रार्थना करते हैं।
hi|mother|माँ, मेरी हर खुशी की शुरुआत आपसे है।
hi|father|पापा, आपके त्याग से ही मेरे सपने हैं। धन्यवाद।
hi|independence|देश के वीरों को नमन। आइए, भारत को और मज़बूत बनाएँ।
hi|opening|आपके आशीर्वाद से हम नई शुरुआत कर रहे हैं। आप सादर आमंत्रित हैं।
hi|offer|सीमित समय के लिए भारी छूट। आज ही पधारें!
hi|invite|आपकी उपस्थिति हमारी खुशी को दोगुना कर देगी। सपरिवार पधारें।
te|birthday|మీ జీవితం ఆనందం, ఆరోగ్యం, విజయాలతో నిండాలని కోరుకుంటున్నాము.
te|anniversary|మీ ఇద్దరి అనుబంధం కలకాలం ఇలాగే ఆనందంగా కొనసాగాలి.
te|wedding|నూతన వధూవరులకు సుఖసంతోషాలతో కూడిన జీవితం కలగాలి.
te|newyear|ఈ కొత్త సంవత్సరం మీ ఇంట ఆనందం, ఆరోగ్యం, ఐశ్వర్యం నింపాలి.
te|festival|ఈ పండుగ మీ ఇంట సుఖసంతోషాలు, శాంతి, సమృద్ధి తీసుకురావాలి.
te|diwali|దీపాల వెలుగు మీ జీవితంలో చీకట్లను తొలగించి ఆనందాన్ని నింపాలి.
te|eid|అల్లాహ్ మీ ప్రార్థనలను స్వీకరించి మీ ఇంట ఆనందం నింపాలి.
te|christmas|ఈ క్రిస్మస్ మీ కుటుంబానికి ప్రేమ, శాంతి, ఆనందం అందించాలి.
te|morning|కొత్త ఉదయం, కొత్త ఆశ. మీ రోజు శుభప్రదంగా సాగాలి.
te|night|ఈ రోజు అలసటను మరచి ప్రశాంతంగా నిద్రించండి.
te|memory|మీ జ్ఞాపకాలు మా హృదయాల్లో ఎప్పటికీ పదిలం.
te|peace|వారి పవిత్ర ఆత్మకు శాంతి చేకూరాలని భగవంతుని ప్రార్థిస్తున్నాము.
te|thanks|మీ ఆదరాభిమానాలకు హృదయపూర్వక కృతజ్ఞతలు.
te|congrats|మీ కృషికి తగిన ఫలితం దక్కింది. హృదయపూర్వక అభినందనలు!
te|getwell|మీరు త్వరగా కోలుకోవాలని మనస్ఫూర్తిగా కోరుకుంటున్నాము.
te|mother|అమ్మా, నా ప్రతి సంతోషానికి మూలం నీవే.
te|father|నాన్నా, నా తొలి హీరో మీరే. మీ త్యాగానికి వందనం.
te|independence|స్వాతంత్ర్య సమరయోధులకు వందనం. దేశ ఐక్యతను కాపాడుకుందాం.
te|opening|మీ ఆశీస్సులతో మా కొత్త ప్రయాణం మొదలవుతోంది. తప్పక విచ్చేయండి.
te|offer|పరిమిత కాలం భారీ తగ్గింపు. ఈరోజే విచ్చేయండి!
te|invite|మీ రాక మాకెంతో ఆనందం. సకుటుంబ సపరివార సమేతంగా విచ్చేయగలరు.
ta|birthday|உங்கள் வாழ்வு மகிழ்ச்சி, ஆரோக்கியம், வெற்றியால் நிறையட்டும்.
ta|anniversary|உங்கள் இருவரின் அன்பு என்றும் இனிமையாகத் தொடரட்டும்.
ta|wedding|மணமக்கள் எல்லா வளமும் பெற்று நீடூழி வாழ வாழ்த்துகிறோம்.
ta|newyear|புத்தாண்டு உங்கள் இல்லத்தில் மகிழ்ச்சியும் வளமும் கொண்டு வரட்டும்.
ta|festival|இந்தப் பண்டிகை உங்கள் இல்லத்தில் அமைதியும் மகிழ்ச்சியும் நிறைக்கட்டும்.
ta|diwali|தீப ஒளி உங்கள் வாழ்வில் இருளை நீக்கி மகிழ்ச்சியை நிறைக்கட்டும்.
ta|morning|புதிய காலை, புதிய நம்பிக்கை. இந்த நாள் இனிய நாளாகட்டும்.
ta|night|இன்றைய கவலைகளை மறந்து நிம்மதியாக உறங்குங்கள்.
ta|memory|உங்கள் நினைவுகள் என்றும் எங்கள் இதயங்களில் வாழும்.
ta|peace|அன்னாரின் ஆன்மா சாந்தியடைய இறைவனைப் பிரார்த்திக்கிறோம்.
ta|thanks|உங்கள் அன்புக்கும் ஆதரவுக்கும் மனமார்ந்த நன்றி.
ta|congrats|உங்கள் உழைப்பு வெற்றி பெற்றது. மனமார்ந்த வாழ்த்துகள்!
ta|getwell|நீங்கள் விரைவில் குணமடைய பிரார்த்திக்கிறோம்.
ta|opening|உங்கள் ஆசியுடன் புதிய தொடக்கம். அனைவரும் வருக!
ta|offer|குறுகிய கால சிறப்பு தள்ளுபடி. இன்றே வாருங்கள்!
ta|invite|தங்கள் குடும்பத்துடன் வருகை தந்து சிறப்பிக்க அன்புடன் அழைக்கிறோம்.
kn|birthday|ನಿಮ್ಮ ಜೀವನ ಸಂತೋಷ, ಆರೋಗ್ಯ ಮತ್ತು ಯಶಸ್ಸಿನಿಂದ ತುಂಬಿರಲಿ.
kn|anniversary|ನಿಮ್ಮಿಬ್ಬರ ಪ್ರೀತಿ ಸದಾ ಹೀಗೆಯೇ ಬೆಳೆಯುತ್ತಿರಲಿ.
kn|wedding|ನವದಂಪತಿಗಳಿಗೆ ಸುಖ ಸಮೃದ್ಧಿಯ ಜೀವನ ಲಭಿಸಲಿ.
kn|newyear|ಹೊಸ ವರ್ಷ ನಿಮ್ಮ ಮನೆಗೆ ಸಂತೋಷ ಮತ್ತು ಸಮೃದ್ಧಿ ತರಲಿ.
kn|festival|ಈ ಹಬ್ಬ ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಸುಖ, ಶಾಂತಿ, ಸಮೃದ್ಧಿ ತುಂಬಲಿ.
kn|diwali|ದೀಪಗಳ ಬೆಳಕು ನಿಮ್ಮ ಬಾಳಿನ ಕತ್ತಲೆಯನ್ನು ಅಳಿಸಿ ಸಂತೋಷ ತುಂಬಲಿ.
kn|morning|ಹೊಸ ಬೆಳಗು, ಹೊಸ ಭರವಸೆ. ನಿಮ್ಮ ದಿನ ಶುಭವಾಗಿರಲಿ.
kn|memory|ನಿಮ್ಮ ನೆನಪು ನಮ್ಮ ಹೃದಯದಲ್ಲಿ ಸದಾ ಹಸಿರಾಗಿರುತ್ತದೆ.
kn|peace|ಮೃತರ ಆತ್ಮಕ್ಕೆ ಶಾಂತಿ ಸಿಗಲೆಂದು ಭಗವಂತನಲ್ಲಿ ಪ್ರಾರ್ಥಿಸುತ್ತೇವೆ.
kn|thanks|ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ಸಹಕಾರಕ್ಕೆ ಹೃತ್ಪೂರ್ವಕ ಧನ್ಯವಾದಗಳು.
kn|congrats|ನಿಮ್ಮ ಶ್ರಮಕ್ಕೆ ತಕ್ಕ ಫಲ ಸಿಕ್ಕಿದೆ. ಹಾರ್ದಿಕ ಅಭಿನಂದನೆಗಳು!
kn|opening|ನಿಮ್ಮ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ಹೊಸ ಆರಂಭ. ಎಲ್ಲರಿಗೂ ಆದರದ ಸ್ವಾಗತ.
kn|offer|ಸೀಮಿತ ಅವಧಿಗೆ ಭಾರಿ ರಿಯಾಯಿತಿ. ಇಂದೇ ಭೇಟಿ ನೀಡಿ!
kn|invite|ತಾವು ಕುಟುಂಬ ಸಮೇತ ಆಗಮಿಸಿ ಆಶೀರ್ವದಿಸಬೇಕೆಂದು ಕೋರುತ್ತೇವೆ.
ml|birthday|നിങ്ങളുടെ ജീവിതം സന്തോഷവും ആരോഗ്യവും വിജയവും കൊണ്ട് നിറയട്ടെ.
ml|anniversary|നിങ്ങളുടെ സ്നേഹം എന്നും ഇതുപോലെ വളരട്ടെ.
ml|wedding|നവദമ്പതികൾക്ക് സന്തോഷവും സമൃദ്ധിയും നിറഞ്ഞ ജീവിതം നേരുന്നു.
ml|newyear|പുതുവർഷം നിങ്ങളുടെ വീട്ടിൽ സന്തോഷവും സമൃദ്ധിയും നിറയ്ക്കട്ടെ.
ml|festival|ഈ ഉത്സവം നിങ്ങളുടെ വീട്ടിൽ സന്തോഷവും സമാധാനവും നിറയ്ക്കട്ടെ.
ml|onam|സമൃദ്ധിയുടെയും ഒരുമയുടെയും ഓണാശംസകൾ നേരുന്നു.
ml|memory|നിങ്ങളുടെ ഓർമ്മകൾ എന്നും ഞങ്ങളുടെ ഹൃദയത്തിൽ ജീവിക്കും.
ml|peace|പരേതാത്മാവിന് നിത്യശാന്തി നേരുന്നു.
ml|thanks|നിങ്ങളുടെ സ്നേഹത്തിനും പിന്തുണയ്ക്കും ഹൃദയം നിറഞ്ഞ നന്ദി.
ml|congrats|നിങ്ങളുടെ അധ്വാനത്തിന് അർഹമായ വിജയം. അഭിനന്ദനങ്ങൾ!
ml|opening|നിങ്ങളുടെ അനുഗ്രഹത്തോടെ പുതിയ തുടക്കം. ഏവർക്കും സ്വാഗതം.
ml|offer|പരിമിത കാലത്തേക്ക് വൻ വിലക്കുറവ്. ഇന്നുതന്നെ സന്ദർശിക്കൂ!
ml|invite|കുടുംബസമേതം പങ്കെടുക്കാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു.
mr|birthday|आपले आयुष्य आनंद, आरोग्य आणि यशाने भरलेले राहो.
mr|anniversary|तुमची साथ अशीच आयुष्यभर बहरत राहो.
mr|wedding|नवदांपत्याला सुखी आणि समृद्ध संसाराच्या शुभेच्छा.
mr|newyear|नवीन वर्ष आपल्या घरात सुख, आरोग्य आणि समृद्धी घेऊन येवो.
mr|festival|हा सण आपल्या घरात सुख, शांती आणि समृद्धी घेऊन येवो.
mr|diwali|दिव्यांचा हा सण आपल्या जीवनात आनंदाचा प्रकाश पसरवो.
mr|memory|आपल्या आठवणी आमच्या हृदयात सदैव जिवंत राहतील.
mr|peace|दिवंगत आत्म्यास चिरशांती लाभो, हीच ईश्वरचरणी प्रार्थना.
mr|thanks|आपल्या प्रेम आणि सहकार्याबद्दल मनःपूर्वक आभार.
mr|congrats|मेहनतीचे फळ मिळाले. मनःपूर्वक अभिनंदन!
mr|opening|आपल्या आशीर्वादाने नवी सुरुवात. आपण सर्वांनी अवश्य यावे.
mr|offer|मर्यादित काळासाठी भरघोस सूट. आजच भेट द्या!
mr|invite|आपण सहकुटुंब सहपरिवार उपस्थित राहावे, ही नम्र विनंती.
gu|birthday|તમારું જીવન આનંદ, આરોગ્ય અને સફળતાથી ભરેલું રહે.
gu|anniversary|તમારા બંનેનો સાથ હંમેશા આમ જ ખીલતો રહે.
gu|newyear|નવું વર્ષ તમારા ઘરમાં સુખ, શાંતિ અને સમૃદ્ધિ લાવે.
gu|festival|આ તહેવાર તમારા ઘરમાં સુખ, શાંતિ અને સમૃદ્ધિ લાવે.
gu|diwali|દીવાઓનો પ્રકાશ તમારા જીવનમાં ખુશીઓ ફેલાવે.
gu|memory|તમારી યાદો અમારા હૃદયમાં સદાય જીવંત રહેશે.
gu|peace|પ્રભુ દિવંગત આત્માને શાંતિ અને પરિવારને શક્તિ આપે.
gu|thanks|તમારા પ્રેમ અને સહકાર બદલ હૃદયપૂર્વક આભાર.
gu|congrats|તમારી મહેનત રંગ લાવી. હાર્દિક અભિનંદન!
gu|opening|તમારા આશીર્વાદથી નવી શરૂઆત. આપ સૌને ભાવભર્યું આમંત્રણ.
gu|offer|મર્યાદિત સમય માટે મોટી છૂટ. આજે જ પધારો!
gu|invite|આપ સપરિવાર પધારી અમારી ખુશીમાં સહભાગી થશો.
bn|birthday|আপনার জীবন আনন্দ, সুস্বাস্থ্য আর সাফল্যে ভরে উঠুক।
bn|anniversary|আপনাদের ভালোবাসা প্রতিদিন আরও গভীর হোক।
bn|newyear|নতুন বছর আপনার ঘরে সুখ, শান্তি ও সমৃদ্ধি বয়ে আনুক।
bn|festival|এই উৎসব আপনার ঘরে আনন্দ, শান্তি ও সমৃদ্ধি বয়ে আনুক।
bn|eid|ঈদের আনন্দে ভরে উঠুক আপনার ঘর ও মন।
bn|memory|আপনার স্মৃতি আমাদের হৃদয়ে চিরদিন বেঁচে থাকবে।
bn|peace|প্রয়াতের আত্মার চিরশান্তি কামনা করি।
bn|thanks|আপনার ভালোবাসা ও সহযোগিতার জন্য আন্তরিক ধন্যবাদ।
bn|congrats|আপনার পরিশ্রম সফল হয়েছে। আন্তরিক অভিনন্দন!
bn|opening|আপনাদের আশীর্বাদে নতুন পথচলা। সবাইকে সাদর আমন্ত্রণ।
bn|offer|সীমিত সময়ের জন্য বিশাল ছাড়। আজই আসুন!
bn|invite|সপরিবারে উপস্থিত থেকে আমাদের আনন্দ ভাগ করে নিন।
pa|birthday|ਤੁਹਾਡੀ ਜ਼ਿੰਦਗੀ ਖੁਸ਼ੀਆਂ, ਤੰਦਰੁਸਤੀ ਅਤੇ ਕਾਮਯਾਬੀ ਨਾਲ ਭਰੀ ਰਹੇ।
pa|anniversary|ਤੁਹਾਡਾ ਸਾਥ ਤੇ ਪਿਆਰ ਹਮੇਸ਼ਾ ਬਣਿਆ ਰਹੇ।
pa|newyear|ਨਵਾਂ ਸਾਲ ਤੁਹਾਡੇ ਘਰ ਖੁਸ਼ੀਆਂ ਤੇ ਤਰੱਕੀ ਲੈ ਕੇ ਆਵੇ।
pa|festival|ਇਹ ਤਿਉਹਾਰ ਤੁਹਾਡੇ ਘਰ ਖੁਸ਼ੀਆਂ ਤੇ ਖੇੜੇ ਲੈ ਕੇ ਆਵੇ।
pa|memory|ਤੁਹਾਡੀਆਂ ਯਾਦਾਂ ਸਾਡੇ ਦਿਲਾਂ ਵਿੱਚ ਹਮੇਸ਼ਾ ਜਿਉਂਦੀਆਂ ਰਹਿਣਗੀਆਂ।
pa|thanks|ਤੁਹਾਡੇ ਪਿਆਰ ਅਤੇ ਸਹਿਯੋਗ ਲਈ ਦਿਲੋਂ ਧੰਨਵਾਦ।
pa|opening|ਤੁਹਾਡੀਆਂ ਅਸੀਸਾਂ ਨਾਲ ਨਵੀਂ ਸ਼ੁਰੂਆਤ। ਸਾਰਿਆਂ ਨੂੰ ਨਿੱਘਾ ਸੱਦਾ।
pa|offer|ਸੀਮਤ ਸਮੇਂ ਲਈ ਭਾਰੀ ਛੋਟ। ਅੱਜ ਹੀ ਆਓ!
pa|invite|ਪਰਿਵਾਰ ਸਮੇਤ ਆ ਕੇ ਸਾਡੀ ਖੁਸ਼ੀ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ।
or|birthday|ଆପଣଙ୍କ ଜୀବନ ଆନନ୍ଦ, ସ୍ୱାସ୍ଥ୍ୟ ଓ ସଫଳତାରେ ଭରିଉଠୁ।
or|newyear|ନୂଆ ବର୍ଷ ଆପଣଙ୍କ ଘରେ ସୁଖ ଓ ସମୃଦ୍ଧି ଆଣୁ।
or|festival|ଏହି ପର୍ବ ଆପଣଙ୍କ ଘରେ ସୁଖ, ଶାନ୍ତି ଓ ସମୃଦ୍ଧି ଆଣୁ।
or|memory|ଆପଣଙ୍କ ସ୍ମୃତି ଆମ ହୃଦୟରେ ସବୁଦିନ ବଞ୍ଚି ରହିବ।
or|thanks|ଆପଣଙ୍କ ସ୍ନେହ ଓ ସହଯୋଗ ପାଇଁ ଆନ୍ତରିକ ଧନ୍ୟବାଦ।
or|invite|ସପରିବାର ଯୋଗଦାନ କରିବା ପାଇଁ ସାଦର ନିମନ୍ତ୍ରଣ।
ur|birthday|آپ کی زندگی خوشیوں، صحت اور کامیابی سے بھری رہے۔
ur|anniversary|آپ دونوں کا ساتھ ہمیشہ یوں ہی قائم رہے۔
ur|newyear|نیا سال آپ کے گھر میں خوشیاں اور برکتیں لائے۔
ur|festival|یہ تہوار آپ کے گھر میں خوشی، امن اور برکت لائے۔
ur|eid|اللہ آپ کی دعائیں قبول فرمائے اور گھر خوشیوں سے بھر دے۔
ur|memory|آپ کی یادیں ہمارے دلوں میں ہمیشہ زندہ رہیں گی۔
ur|thanks|آپ کی محبت اور تعاون کا دل سے شکریہ۔
ur|opening|آپ کی دعاؤں کے ساتھ ایک نئی شروعات۔ آپ سب مدعو ہیں۔
ur|offer|محدود وقت کے لیے بڑی رعایت۔ آج ہی تشریف لائیں!
ur|invite|اہلِ خانہ کے ساتھ تشریف لا کر ہماری خوشی دوبالا کریں۔
ne|birthday|तपाईंको जीवन खुसी, स्वास्थ्य र सफलताले भरियोस्।
ne|newyear|नयाँ वर्षले तपाईंको घरमा सुख, शान्ति र समृद्धि ल्याओस्।
ne|festival|यस चाडले तपाईंको घरमा सुख, शान्ति र समृद्धि ल्याओस्।
ne|memory|तपाईंको सम्झना हाम्रो हृदयमा सधैं जीवित रहनेछ।
ne|thanks|तपाईंको माया र साथका लागि हार्दिक धन्यवाद।
ne|invite|सपरिवार उपस्थित भई हाम्रो खुसीमा सहभागी हुनुहोस्।
es|birthday|Que este nuevo año te traiga salud, alegría y muchos motivos para sonreír.
es|anniversary|Que su amor siga creciendo con cada amanecer compartido.
es|newyear|Que el año nuevo llene tu hogar de salud, paz y nuevas ilusiones.
es|festival|Que esta fiesta llene tu hogar de luz, risas y unión.
es|christmas|Que tu hogar brille con calor, paz y la compañía de los tuyos.
es|memory|Te fuiste de nuestra vista, pero nunca de nuestro corazón.
es|thanks|Tu cariño marcó la diferencia. Gracias de todo corazón.
es|congrats|Tu esfuerzo, tu logro, nuestro orgullo. ¡Felicidades!
es|opening|Abrimos nuestras puertas y queremos celebrarlo contigo. ¡Te esperamos!
es|offer|Grandes descuentos por tiempo limitado. ¡Visítanos hoy!
es|invite|Tu presencia hará completa nuestra celebración. Te esperamos con tu familia.
fr|birthday|Que cette nouvelle année t'apporte santé, joie et mille raisons de sourire.
fr|anniversary|Que votre amour grandisse à chaque lever de soleil partagé.
fr|newyear|Que la nouvelle année remplisse votre maison de santé, de paix et d'espoir.
fr|festival|Que cette fête apporte lumière, rires et chaleur à votre foyer.
fr|christmas|Que votre maison rayonne de chaleur, de paix et de tendresse.
fr|memory|Loin de nos yeux, jamais loin de nos cœurs.
fr|thanks|Votre gentillesse a tout changé. Merci du fond du cœur.
fr|opening|Nos portes s'ouvrent ! Venez partager ce beau commencement avec nous.
fr|offer|De belles remises pour une durée limitée. Passez nous voir !
fr|invite|Votre présence rendra la fête complète. Venez en famille !
de|birthday|Möge das neue Lebensjahr dir Gesundheit, Freude und viele schöne Momente bringen.
de|anniversary|Möge eure Liebe mit jedem gemeinsamen Morgen wachsen.
de|newyear|Möge das neue Jahr Gesundheit, Frieden und neue Hoffnung bringen.
de|festival|Möge dieses Fest euer Zuhause mit Licht, Lachen und Nähe erfüllen.
de|christmas|Wärme, Frieden und Zeit mit den Liebsten: ein gesegnetes Weihnachtsfest.
de|memory|Du bist nicht mehr da, wo du warst, aber überall, wo wir sind.
de|thanks|Deine Freundlichkeit hat viel bewirkt. Danke von Herzen.
de|opening|Wir öffnen unsere Türen und freuen uns auf Sie!
de|offer|Große Rabatte für kurze Zeit. Kommen Sie heute vorbei!
de|invite|Feiern Sie mit uns. Wir freuen uns auf Sie und Ihre Familie.
pt|birthday|Que este novo ano traga saúde, alegria e muitos motivos para sorrir.
pt|anniversary|Que o amor de vocês cresça a cada novo amanhecer.
pt|newyear|Que o ano novo encha a sua casa de saúde, paz e esperança.
pt|festival|Que esta festa encha o seu lar de luz, risos e união.
pt|christmas|Que o seu lar brilhe com calor, paz e carinho.
pt|memory|Longe dos olhos, para sempre no coração.
pt|thanks|O seu carinho fez toda a diferença. Obrigado de coração.
pt|opening|Abrimos as portas e queremos celebrar com você. Esperamos por você!
pt|offer|Grandes descontos por tempo limitado. Visite-nos hoje!
pt|invite|A sua presença tornará a nossa festa completa. Venha com a família!
it|birthday|Che il nuovo anno ti porti salute, gioia e tanti motivi per sorridere.
it|newyear|Che il nuovo anno porti salute, pace e nuove speranze nella tua casa.
it|christmas|Che la tua casa risplenda di calore, pace e affetto.
it|memory|Lontano dagli occhi, per sempre nel cuore.
it|invite|La vostra presenza renderà completa la nostra festa. Vi aspettiamo!
ru|birthday|Пусть новый год жизни принесёт здоровье, радость и много поводов для улыбки.
ru|anniversary|Пусть ваша любовь крепнет с каждым новым рассветом.
ru|newyear|Пусть новый год принесёт в ваш дом здоровье, мир и новые надежды.
ru|festival|Пусть этот праздник наполнит ваш дом светом, смехом и теплом.
ru|memory|Вы навсегда в наших сердцах.
ru|thanks|Ваша доброта многое изменила. Спасибо от всего сердца.
ru|opening|Мы открываемся! Будем рады видеть вас среди первых гостей.
ru|offer|Большие скидки, только ограниченное время. Приходите сегодня!
ru|invite|Ваше присутствие сделает наш праздник полным. Ждём вас с семьёй!
ar|birthday|نتمنى لك عامًا مليئًا بالصحة والسعادة والنجاح.
ar|anniversary|دام حبكما ينمو مع كل شروق جديد.
ar|newyear|نتمنى أن يحمل العام الجديد لبيتكم الصحة والسلام والأمل.
ar|festival|نتمنى أن يملأ هذا العيد بيتكم نورًا وفرحًا ومودة.
ar|eid|تقبل الله منا ومنكم صالح الأعمال، وأعاده عليكم باليمن والبركات.
ar|memory|رحلتم عن أعيننا وبقيتم في قلوبنا.
ar|thanks|لطفكم صنع فرقًا كبيرًا. شكرًا من القلب.
ar|opening|نفتح أبوابنا ويسعدنا أن تشاركونا هذه البداية.
ar|offer|خصومات كبيرة لفترة محدودة. زورونا اليوم!
ar|invite|حضوركم يكمل فرحتنا. ندعوكم مع عائلتكم الكريمة.
tr|birthday|Yeni yaşın sana sağlık, mutluluk ve bol gülümseme getirsin.
tr|newyear|Yeni yıl evinize sağlık, huzur ve umut getirsin.
tr|festival|Bu bayram evinize ışık, neşe ve birlik getirsin.
tr|memory|Gözümüzden uzak, gönlümüzde her zaman.
tr|opening|Kapılarımızı açıyoruz. Bu güzel başlangıçta sizi de aramızda görmek isteriz.
tr|invite|Varlığınız sevincimizi tamamlayacak. Ailenizle bekliyoruz.
zh|birthday|愿新的一岁带给你健康、快乐和许多笑容。
zh|anniversary|愿你们的爱情随着每个清晨一起成长。
zh|newyear|愿新的一年为您的家带来健康、平安与好运。
zh|festival|愿这个节日让您的家充满光明、欢笑与团圆。
zh|memory|您虽已离去，却永远活在我们心中。
zh|thanks|您的善意意义重大，衷心感谢。
zh|opening|新店开张，诚邀您前来同庆！
zh|offer|限时大优惠，欢迎今日光临！
zh|invite|您的光临将使我们的庆典更加圆满，诚邀阖家参加。
ja|birthday|健康と笑顔にあふれた素敵な一年になりますように。
ja|newyear|新しい年が皆さまにとって健やかで幸せな一年となりますように。
ja|festival|光と笑顔に包まれた、あたたかな一日になりますように。
ja|memory|いつまでも私たちの心の中に。
ja|thanks|あたたかいお心づかいに、心より感謝いたします。
ja|opening|新しいお店がオープンします。皆さまのお越しをお待ちしております。
ja|offer|期間限定のお得なセール。ぜひお立ち寄りください！
ja|invite|ご家族そろってのお越しを心よりお待ちしております。
ko|birthday|건강과 웃음이 가득한 한 해가 되길 바랍니다.
ko|newyear|새해에는 가정에 건강과 평안, 행복이 가득하길 바랍니다.
ko|festival|따뜻한 빛과 웃음이 가득한 명절 보내세요.
ko|memory|언제나 우리 마음속에 함께합니다.
ko|invite|가족과 함께 오셔서 자리를 빛내 주세요.
id|birthday|Semoga usia baru membawa kesehatan, kebahagiaan, dan banyak senyuman.
id|anniversary|Semoga cinta kalian tumbuh bersama setiap matahari terbit.
id|newyear|Semoga tahun baru membawa kesehatan, kedamaian, dan harapan baru.
id|festival|Semoga hari raya ini mengisi rumah Anda dengan cahaya dan kebersamaan.
id|eid|Mohon maaf lahir dan batin. Semoga penuh berkah dan kebahagiaan.
id|memory|Jauh di mata, selalu di hati.
id|thanks|Kebaikan Anda sangat berarti. Terima kasih dari lubuk hati.
id|opening|Pintu kami telah dibuka. Mari rayakan awal baru ini bersama kami!
id|offer|Diskon besar untuk waktu terbatas. Kunjungi kami hari ini!
id|invite|Kehadiran Anda akan melengkapi kebahagiaan kami. Datanglah bersama keluarga.
sw|birthday|Mwaka huu mpya wa maisha yako ulete afya, furaha na tabasamu nyingi.
sw|newyear|Mwaka mpya ulete afya, amani na matumaini mapya nyumbani kwako.
sw|festival|Sikukuu hii ijaze nyumba yako kwa nuru, vicheko na umoja.
sw|memory|Umetoka machoni petu, lakini hautatoka mioyoni mwetu.
sw|opening|Milango yetu iko wazi. Karibu tusherehekee mwanzo huu pamoja!
sw|invite|Uwepo wako utakamilisha furaha yetu. Karibu na familia yako.
vi|birthday|Chúc bạn tuổi mới nhiều sức khỏe, niềm vui và thật nhiều nụ cười.
vi|newyear|Chúc năm mới mang đến cho gia đình bạn sức khỏe, bình an và hy vọng.
vi|invite|Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi.
th|birthday|ขอให้ปีนี้เต็มไปด้วยสุขภาพที่ดี ความสุข และรอยยิ้ม
th|newyear|ขอให้ปีใหม่นำสุขภาพ ความสงบสุข และความหวังมาสู่ครอบครัวของคุณ
th|invite|ขอเชิญมาร่วมเป็นเกียรติและแบ่งปันความสุขกับเรา`;

  const M = { en: {} };
  for (const l of EN.trim().split('\n')) { const [k, a, t] = l.split('|'); (M.en[k] = M.en[k] || []).push({ a, t: t.replace(/\\\\n|\\n/g, '\n') }); }
  for (const l of OTHER.trim().split('\n')) { const i = l.indexOf('|'), j = l.indexOf('|', i + 1), g = l.slice(0, i), k = l.slice(i + 1, j); M[g] = M[g] || {}; (M[g][k] = M[g][k] || []).push({ a: 'all', t: l.slice(j + 1) }); }
  S.MESSAGES = M;
  S.MESSAGE_LANGS = Object.keys(M);

  /* Messages that suit an occasion in a language, best fit for the age group first. */
  S.messagesFor = (occId, lang, audience = 'all', day = '') => {
    const o = S.OCC[occId] || {}, set = M[lang] || {}, nation = o.date === 'country' ? (/Republic|Constitution/.test(day) ? 'republic' : /^Gandhi/.test(day) ? 'gandhi' : /^Ambedkar/.test(day) ? 'ambedkar' : !day || /Independence|Freedom|Liberation/.test(day) ? 'independence' : 'nation') : o.date === 'region' ? 'statehood' : '';
    /* National days have words of their own kind; days of mourning and working days never borrow cheerful or customer lines. */
    const keys = nation ? [nation] : (S.quietDay(occId) && o.phrase !== 'memory') || (o.date && /^(thanks|wishes)$/.test(o.phrase || '') && o.id !== 'thanksgiving') ? [occId] : [occId, o.phrase, o.group === 'Festivals' ? 'festival' : '', o.group === 'Remembrance' ? 'memory' : ''].filter(Boolean);
    const out = [], seen = new Set();
    for (const k of keys) for (const m of set[k] || []) if (!seen.has(m.t)) { seen.add(m.t); out.push(m); }
    const rank = m => (m.a === audience ? 0 : m.a === 'all' ? 1 : 2);
    return out.sort((x, y) => rank(x) - rank(y));
  };
})(window.SmArt = window.SmArt || {});
