/* What festivals and national days are called, and how each language greets them. Used for calendar pages, lists and headings.
   Rows: occasion id, or the English title of a national day | names in the order of the languages.
   A blank means "no wording we are confident of": the English name is shown. Corrections from native speakers are welcome. */
(function (S) {
  const SOUTH = 'hi te ta kn ml mr gu bn pa or ne ur'.split(' ');
  const A = `
newyear|नव वर्ष|నూతన సంవత్సరం|புத்தாண்டு|ಹೊಸ ವರ್ಷ|പുതുവത്സരം|नववर्ष|નવું વર્ષ|ইংরেজি নববর্ষ|ਨਵਾਂ ਸਾਲ|ନୂଆ ବର୍ଷ|अङ्ग्रेजी नयाँ वर्ष|نیا سال
lohri|लोहड़ी||||||||ਲੋਹੜੀ|||
sankranti|मकर संक्रांति|సంక్రాంతి|பொங்கல்|ಮಕರ ಸಂಕ್ರಾಂತಿ|മകരസംക്രാന്തി|मकर संक्रांती|ઉત્તરાયણ|পৌষ সংক্রান্তি|ਮਾਘੀ|ମକର ସଂକ୍ରାନ୍ତି|माघे संक्रान्ति|مکر سنکرانتی
vasant|वसंत पंचमी|వసంత పంచమి|வசந்த பஞ்சமி|ವಸಂತ ಪಂಚಮಿ|വസന്ത പഞ്ചമി|वसंत पंचमी|વસંત પંચમી|সরস্বতী পূজা|ਬਸੰਤ ਪੰਚਮੀ|ସରସ୍ୱତୀ ପୂଜା|सरस्वती पूजा|بسنت پنچمی
shivaratri|महाशिवरात्रि|మహా శివరాత్రి|மகா சிவராத்திரி|ಮಹಾ ಶಿವರಾತ್ರಿ|മഹാ ശിവരാത്രി|महाशिवरात्री|મહાશિવરાત્રિ|মহাশিবরাত্রি|ਮਹਾਸ਼ਿਵਰਾਤਰੀ|ମହାଶିବରାତ୍ରି|महाशिवरात्रि|مہا شیوراتری
holi|होली|హోలీ|ஹோலி|ಹೋಳಿ|ഹോളി|धुलिवंदन|ધૂળેટી|দোলযাত্রা|ਹੋਲੀ|ହୋଲି|फागु पूर्णिमा|ہولی
ugadi|नव संवत्सर|ఉగాది|யுகாதி|ಯುಗಾದಿ|ഉഗാദി|गुढीपाडवा|ગુડી પડવો|||||اگادی
ramnavami|राम नवमी|శ్రీరామ నవమి|ராம நவமி|ಶ್ರೀರಾಮ ನವಮಿ|ശ്രീരാമനവമി|रामनवमी|રામનવમી|রামনবমী|ਰਾਮ ਨੌਮੀ|ରାମନବମୀ|राम नवमी|رام نومی
mahavir|महावीर जयंती|మహావీర్ జయంతి|மகாவீர் ஜெயந்தி|ಮಹಾವೀರ ಜಯಂತಿ|മഹാവീര ജയന്തി|महावीर जयंती|મહાવીર જયંતી|মহাবীর জয়ন্তী|ਮਹਾਵੀਰ ਜਯੰਤੀ|ମହାବୀର ଜୟନ୍ତୀ||مہاویر جینتی
hanuman|हनुमान जयंती|హనుమాన్ జయంతి||||हनुमान जयंती|હનુમાન જયંતી|হনুমান জয়ন্তী|ਹਨੂੰਮਾਨ ਜਯੰਤੀ|||ہنومان جینتی
baisakhi|बैसाखी||||||||ਵਿਸਾਖੀ|||بیساکھی
puthandu|||தமிழ்ப் புத்தாண்டு|||||||||
vishu|||||വിഷു|||||||
pohela||||||||পয়লা বৈশাখ||||
akshaya|अक्षय तृतीया|అక్షయ తృతీయ|அட்சய திருதியை|ಅಕ್ಷಯ ತೃತೀಯ|അക്ഷയതൃതീയ|अक्षय तृतीया|અખા ત્રીજ|অক্ষয় তৃতীয়া|ਅਕਸ਼ੈ ਤ੍ਰਿਤੀਆ|ଅକ୍ଷୟ ତୃତୀୟା|अक्षय तृतीया|
buddha|बुद्ध पूर्णिमा|బుద్ధ పూర్ణిమ|புத்த பூர்ணிமா|ಬುದ್ಧ ಪೂರ್ಣಿಮಾ|ബുദ്ധപൂർണ്ണിമ|बुद्ध पौर्णिमा|બુદ્ધ પૂર્ણિમા|বুদ্ধ পূর্ণিমা|ਬੁੱਧ ਪੂਰਨਿਮਾ|ବୁଦ୍ଧ ପୂର୍ଣ୍ଣିମା|बुद्ध जयन्ती|بدھ پورنیما
rathyatra|रथ यात्रा|రథయాత్ర|ரத யாத்திரை|ರಥಯಾತ್ರೆ|രഥയാത്ര|रथयात्रा|રથયાત્રા|রথযাত্রা|ਰੱਥ ਯਾਤਰਾ|ରଥଯାତ୍ରା||
guru|गुरु पूर्णिमा|గురు పూర్ణిమ|குரு பூர்ணிமா|ಗುರು ಪೂರ್ಣಿಮಾ|ഗുരുപൂർണ്ണിമ|गुरुपौर्णिमा|ગુરુ પૂર્ણિમા|গুরু পূর্ণিমা|ਗੁਰੂ ਪੂਰਨਿਮਾ|ଗୁରୁ ପୂର୍ଣ୍ଣିମା|गुरु पूर्णिमा|
nagpanchami|नाग पंचमी|నాగ పంచమి|நாக பஞ்சமி|ನಾಗರ ಪಂಚಮಿ||नागपंचमी|||ਨਾਗ ਪੰਚਮੀ|ନାଗ ପଞ୍ଚମୀ|नाग पञ्चमी|
varalakshmi||వరలక్ష్మీ వ్రతం|வரலட்சுமி விரதம்|ವರಮಹಾಲಕ್ಷ್ಮಿ ವ್ರತ||||||||
rakhi|रक्षाबंधन|రాఖీ పౌర్ణమి|ரக்ஷா பந்தன்|ರಕ್ಷಾಬಂಧನ|രക്ഷാബന്ധൻ|रक्षाबंधन|રક્ષાબંધન|রাখিবন্ধন|ਰੱਖੜੀ|ରକ୍ଷାବନ୍ଧନ|जनै पूर्णिमा|رکشا بندھن
janmashtami|जन्माष्टमी|శ్రీకృష్ణ జన్మాష్టమి|கிருஷ்ண ஜெயந்தி|ಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ|ശ്രീകൃഷ്ണ ജയന്തി|जन्माष्टमी|જન્માષ્ટમી|জন্মাষ্টমী|ਜਨਮ ਅਸ਼ਟਮੀ|ଜନ୍ମାଷ୍ଟମୀ|श्रीकृष्ण जन्माष्टमी|جنم اشٹمی
ganesh|गणेश चतुर्थी|వినాయక చవితి|விநாயகர் சதுர்த்தி|ಗಣೇಶ ಚತುರ್ಥಿ|വിനായക ചതുർത്ഥി|गणेश चतुर्थी|ગણેશ ચતુર્થી|গণেশ চতুর্থী|ਗਣੇਸ਼ ਚਤੁਰਥੀ|ଗଣେଶ ଚତୁର୍ଥୀ||گنیش چترتھی
onam|ओणम|ఓనం|ஓணம்|ಓಣಂ|തിരുവോണം|ओणम||||||اونم
mahalaya|पितृ अमावस्या|మహాలయ అమావాస్య|மஹாளய அமாவாசை|ಮಹಾಲಯ ಅಮಾವಾಸ್ಯೆ||सर्वपित्री अमावस्या|સર્વપિતૃ અમાસ|মহালয়া||ମହାଳୟା||
bathukamma||బతుకమ్మ||||||||||بتکماں
navaratri|नवरात्रि|దేవీ నవరాత్రులు|நவராத்திரி|ನವರಾತ್ರಿ|നവരാത്രി|घटस्थापना|નવરાત્રી||ਨਰਾਤੇ|ନବରାତ୍ରି|घटस्थापना|نوراتری
durgapuja|दुर्गा अष्टमी|దుర్గాష్టమి|துர்காஷ்டமி|ದುರ್ಗಾಷ್ಟಮಿ|ദുർഗ്ഗാഷ്ടമി|दुर्गाष्टमी|દુર્ગાષ્ટમી|মহাষ্টমী|ਦੁਰਗਾ ਅਸ਼ਟਮੀ|ଦୁର୍ଗାଷ୍ଟମୀ|महाअष्टमी|درگا پوجا
dussehra|दशहरा|దసరా|விஜயதசமி|ವಿಜಯದಶಮಿ|വിജയദശമി|दसरा|દશેરા|বিজয়া দশমী|ਦੁਸਹਿਰਾ|ଦଶହରା|विजया दशमी|دسہرہ
karva|करवा चौथ||||||||ਕਰਵਾ ਚੌਥ|||
dhanteras|धनतेरस|ధన త్రయోదశి|தன திரயோதசி|ಧನ ತ್ರಯೋದಶಿ||धनत्रयोदशी|ધનતેરસ|ধনতেরাস|ਧਨਤੇਰਸ|ଧନତେରସ||دھن تیرس
diwali|दीपावली|దీపావళి|தீபாவளி|ದೀಪಾವಳಿ|ദീപാവലി|दिवाळी|દિવાળી|দীপাবলি|ਦੀਵਾਲੀ|ଦୀପାବଳି|लक्ष्मी पूजा|دیوالی
govardhan|गोवर्धन पूजा|||ಬಲಿಪಾಡ್ಯಮಿ||दिवाळी पाडवा|બેસતું વર્ષ||ਗੋਵਰਧਨ ਪੂਜਾ|||
bhaidooj|भाई दूज|||||भाऊबीज|ભાઈબીજ|ভাইফোঁটা|ਭਾਈ ਦੂਜ||भाइटीका|بھائی دوج
chhath|छठ पूजा||||||||||छठ पर्व|
gurunanak|गुरु नानक जयंती|గురునానక్ జయంతి|குருநானக் ஜெயந்தி|ಗುರುನಾನಕ್ ಜಯಂತಿ|ഗുരുനാനാക്ക് ജയന്തി|गुरु नानक जयंती|ગુરુ નાનક જયંતી|গুরু নানক জয়ন্তী|ਗੁਰਪੁਰਬ|ଗୁରୁ ନାନକ ଜୟନ୍ତୀ||گرو نانک جینتی
eidfitr|ईद-उल-फ़ित्र|రంజాన్|ரம்ஜான்|ರಂಜಾನ್|ചെറിയ പെരുന്നാൾ|रमजान ईद|રમઝાન ઈદ|ঈদুল ফিতর|ਈਦ-ਉਲ-ਫ਼ਿਤਰ|ଇଦ୍-ଉଲ୍-ଫିତର୍|इद|عید الفطر
eidadha|बकरीद|బక్రీద్|பக்ரீத்|ಬಕ್ರೀದ್|ബക്രീദ്|बकरी ईद|બકરી ઈદ|ঈদুল আজহা|ਬਕਰੀਦ|ବକ୍ରିଦ୍|बकर इद|عید الاضحیٰ
muharram||||||||হিজরি নববর্ষ||||نیا اسلامی سال
ashura|मुहर्रम|మొహర్రం|மொஹரம்|ಮೊಹರಂ|മുഹറം|मोहरम|મોહરમ|মহরম|ਮੁਹੱਰਮ|ମହରମ||عاشورہ
milad|मिलाद-उन-नबी|మిలాద్ ఉన్ నబీ|மிலாது நபி|ಈದ್ ಮಿಲಾದ್|നബിദിനം|ईद-ए-मिलाद|ઈદ-એ-મિલાદ|ঈদে মিলাদুন্নবী|ਮਿਲਾਦ-ਉਨ-ਨਬੀ|ମିଲାଦ୍-ଉନ୍-ନବୀ||عید میلاد النبی
ramadan|रमज़ान|రంజాన్ మాసం|ரமலான்|ರಂಜಾನ್ ಮಾಸ|റമദാൻ|रमजान|રમઝાન|রমজান|ਰਮਜ਼ਾਨ|ରମଜାନ|रमजान|رمضان
goodfriday|गुड फ्राइडे|గుడ్ ఫ్రైడే|புனித வெள்ளி|ಗುಡ್ ಫ್ರೈಡೇ|ദുഃഖവെള്ളി|गुड फ्रायडे|ગુડ ફ્રાઈડે|গুড ফ্রাইডে|ਗੁੱਡ ਫਰਾਈਡੇ|ଗୁଡ୍ ଫ୍ରାଇଡେ|गुड फ्राइडे|گڈ فرائیڈے
easter|ईस्टर|ఈస్టర్|ஈஸ்டர்|ಈಸ್ಟರ್|ഈസ്റ്റർ|ईस्टर|ઈસ્ટર|ইস্টার|ਈਸਟਰ|ଇଷ୍ଟର|इस्टर|ایسٹر
christmas|क्रिसमस|క్రిస్మస్|கிறிஸ்துமஸ்|ಕ್ರಿಸ್ಮಸ್|ക്രിസ്മസ്|नाताळ|નાતાલ|বড়দিন|ਕ੍ਰਿਸਮਸ|ବଡ଼ଦିନ|क्रिसमस|کرسمس
womensday|महिला दिवस|మహిళా దినోత్సవం|மகளிர் தினம்|ಮಹಿಳಾ ದಿನಾಚರಣೆ|വനിതാ ദിനം|महिला दिन|મહિલા દિવસ|নারী দিবস|ਮਹਿਲਾ ਦਿਵਸ|ମହିଳା ଦିବସ|नारी दिवस|یومِ خواتین
mothersday|मातृ दिवस|మాతృ దినోత్సవం|அன்னையர் தினம்|ತಾಯಂದಿರ ದಿನ|മാതൃദിനം|मातृदिन|માતૃ દિવસ|মাতৃ দিবস|ਮਾਂ ਦਿਵਸ|ମାତୃ ଦିବସ|आमाको मुख हेर्ने दिन|یومِ مادر
fathersday|पितृ दिवस|పితృ దినోత్సవం|தந்தையர் தினம்|ತಂದೆಯಂದಿರ ದಿನ|പിതൃദിനം|पितृदिन|પિતૃ દિવસ|পিতৃ দিবস|ਪਿਤਾ ਦਿਵਸ|ପିତୃ ଦିବସ|बुबाको मुख हेर्ने दिन|یومِ پدر
childrensday|बाल दिवस|బాలల దినోత్సవం|குழந்தைகள் தினம்|ಮಕ್ಕಳ ದಿನಾಚರಣೆ|ശിശുദിനം|बालदिन|બાળ દિવસ|শিশু দিবস|ਬਾਲ ਦਿਵਸ|ଶିଶୁ ଦିବସ|बाल दिवस|یومِ اطفال
teachersday|शिक्षक दिवस|ఉపాధ్యాయ దినోత్సవం|ஆசிரியர் தினம்|ಶಿಕ್ಷಕರ ದಿನಾಚರಣೆ|അധ്യാപക ദിനം|शिक्षक दिन|શિક્ષક દિવસ|শিক্ষক দিবস|ਅਧਿਆਪਕ ਦਿਵਸ|ଶିକ୍ଷକ ଦିବସ|शिक्षक दिवस|یومِ اساتذہ
labourday|श्रमिक दिवस|మే డే|உழைப்பாளர் தினம்|ಕಾರ್ಮಿಕರ ದಿನಾಚರಣೆ|തൊഴിലാളി ദിനം|कामगार दिन|શ્રમિક દિવસ|মে দিবস|ਮਜ਼ਦੂਰ ਦਿਵਸ|ଶ୍ରମିକ ଦିବସ|मजदुर दिवस|یومِ مزدور
friendship|मित्रता दिवस|స్నేహితుల దినోత్సవం|நண்பர்கள் தினம்|ಸ್ನೇಹಿತರ ದಿನ|സൗഹൃദ ദിനം|मैत्री दिन|મિત્રતા દિવસ|বন্ধু দিবস|ਦੋਸਤੀ ਦਿਵਸ|ବନ୍ଧୁତା ଦିବସ|मित्रता दिवस|یومِ دوستی
valentine|वैलेंटाइन डे|ప్రేమికుల రోజు|காதலர் தினம்|ಪ್ರೇಮಿಗಳ ದಿನ|പ്രണയദിനം|व्हॅलेंटाईन डे|વેલેન્ટાઇન ડે|ভালোবাসা দিবস|ਵੈਲੇਨਟਾਈਨ ਡੇ|ପ୍ରେମ ଦିବସ|प्रणय दिवस|ویلنٹائن ڈے
doctorsday|चिकित्सक दिवस|వైద్యుల దినోత్సవం|மருத்துவர்கள் தினம்|ವೈದ್ಯರ ದಿನಾಚರಣೆ|ഡോക്ടേഴ്സ് ദിനം|डॉक्टर्स दिन|ડૉક્ટર દિવસ|চিকিৎসক দিবস|ਡਾਕਟਰ ਦਿਵਸ|ଡାକ୍ତର ଦିବସ||یومِ ڈاکٹرز
engineersday|अभियंता दिवस|ఇంజనీర్ల దినోత్సవం|பொறியாளர்கள் தினம்|ಎಂಜಿನಿಯರ್ ದಿನಾಚರಣೆ|എഞ്ചിനീയേഴ്സ് ദിനം|अभियंता दिन|એન્જિનિયર દિવસ|প্রকৌশলী দিবস|ਇੰਜੀਨੀਅਰ ਦਿਵਸ|ଇଞ୍ଜିନିୟର ଦିବସ||
farmersday|किसान दिवस|రైతు దినోత్సవం|விவசாயிகள் தினம்|ರೈತರ ದಿನಾಚರಣೆ|കർഷക ദിനം|शेतकरी दिन|કિસાન દિવસ|কৃষক দিবস|ਕਿਸਾਨ ਦਿਵਸ|କୃଷକ ଦିବସ||یومِ کسان
armyday|सेना दिवस|సైనిక దినోత్సవం|ராணுவ தினம்|ಸೇನಾ ದಿನಾಚರಣೆ|കരസേനാ ദിനം|सैन्य दिन|સેના દિવસ|সেনা দিবস|ਫ਼ੌਜ ਦਿਵਸ|ସେନା ଦିବସ||
sportsday|राष्ट्रीय खेल दिवस|జాతీయ క్రీడా దినోత్సవం|தேசிய விளையாட்டு தினம்|ರಾಷ್ಟ್ರೀಯ ಕ್ರೀಡಾ ದಿನ|ദേശീയ കായികദിനം|राष्ट्रीय क्रीडा दिन|રાષ્ટ્રીય ખેલ દિવસ|জাতীয় ক্রীড়া দিবস|ਰਾਸ਼ਟਰੀ ਖੇਡ ਦਿਵਸ|ଜାତୀୟ କ୍ରୀଡ଼ା ଦିବସ||
hindidiwas|हिंदी दिवस|||||हिंदी दिन|હિન્દી દિવસ|||||
constitutionday|संविधान दिवस|రాజ్యాంగ దినోత్సవం|அரசியலமைப்பு தினம்|ಸಂವಿಧಾನ ದಿನ|ഭരണഘടനാ ദിനം|संविधान दिन|બંધારણ દિવસ|সংবিধান দিবস|ਸੰਵਿਧਾਨ ਦਿਵਸ|ସମ୍ବିଧାନ ଦିବସ|संविधान दिवस|یومِ دستور
scienceday|राष्ट्रीय विज्ञान दिवस|జాతీయ సైన్స్ దినోత్సవం|தேசிய அறிவியல் தினம்|ರಾಷ್ಟ್ರೀಯ ವಿಜ್ಞಾನ ದಿನ|ദേശീയ ശാസ്ത്രദിനം|राष्ट्रीय विज्ञान दिन|રાષ્ટ્રીય વિજ્ઞાન દિવસ|জাতীয় বিজ্ঞান দিবস|ਰਾਸ਼ਟਰੀ ਵਿਗਿਆਨ ਦਿਵਸ|ଜାତୀୟ ବିଜ୍ଞାନ ଦିବସ||
daughtersday|बेटी दिवस|కుమార్తెల దినోత్సవం|மகள்கள் தினம்|ಹೆಣ್ಣುಮಕ್ಕಳ ದಿನ|പെൺമക്കളുടെ ദിനം|कन्या दिन|દીકરી દિવસ|কন্যা দিবস|ਧੀ ਦਿਵਸ|କନ୍ୟା ଦିବସ||
yogaday|योग दिवस|యోగా దినోత్సవం|யோகா தினம்|ಯೋಗ ದಿನಾಚರಣೆ|യോഗാ ദിനം|योग दिन|યોગ દિવસ|যোগ দিবস|ਯੋਗ ਦਿਵਸ|ଯୋଗ ଦିବସ|योग दिवस|یومِ یوگا
environmentday|पर्यावरण दिवस|పర్యావరణ దినోత్సవం|சுற்றுச்சூழல் தினம்|ಪರಿಸರ ದಿನಾಚರಣೆ|പരിസ്ഥിതി ദിനം|पर्यावरण दिन|પર્યાવરણ દિવસ|পরিবেশ দিবস|ਵਾਤਾਵਰਣ ਦਿਵਸ|ପରିବେଶ ଦିବସ|वातावरण दिवस|یومِ ماحولیات
earthday|पृथ्वी दिवस|ధరిత్రీ దినోత్సవం|புவி தினம்|ಭೂಮಿ ದಿನ|ഭൗമദിനം|वसुंधरा दिन|પૃથ્વી દિવસ|ধরিত্রী দিবস|ਧਰਤੀ ਦਿਵਸ|ପୃଥିବୀ ଦିବସ|पृथ्वी दिवस|یومِ ارض
healthday|विश्व स्वास्थ्य दिवस|ప్రపంచ ఆరోగ్య దినోత్సవం|உலக சுகாதார தினம்|ವಿಶ್ವ ಆರೋಗ್ಯ ದಿನ|ലോകാരോഗ്യ ദിനം|जागतिक आरोग्य दिन|વિશ્વ આરોગ્ય દિવસ|বিশ্ব স্বাস্থ্য দিবস|ਵਿਸ਼ਵ ਸਿਹਤ ਦਿਵਸ|ବିଶ୍ୱ ସ୍ୱାସ୍ଥ୍ୟ ଦିବସ|विश्व स्वास्थ्य दिवस|عالمی یومِ صحت
waterday|विश्व जल दिवस|ప్రపంచ జల దినోత్సవం|உலக தண்ணீர் தினம்|ವಿಶ್ವ ಜಲ ದಿನ|ലോക ജലദിനം|जागतिक जल दिन|વિશ્વ જળ દિવસ|বিশ্ব জল দিবস|ਵਿਸ਼ਵ ਜਲ ਦਿਵਸ|ବିଶ୍ୱ ଜଳ ଦିବସ|विश्व पानी दिवस|عالمی یومِ آب
nursesday|नर्स दिवस|నర్సుల దినోత్సవం|செவிலியர் தினம்|ದಾದಿಯರ ದಿನ|നഴ്സസ് ദിനം|परिचारिका दिन|નર્સ દિવસ|নার্স দিবস|ਨਰਸ ਦਿਵਸ|ନର୍ସ ଦିବସ|नर्स दिवस|
heartday|विश्व हृदय दिवस|ప్రపంచ హృదయ దినోత్సవం|உலக இதய தினம்|ವಿಶ್ವ ಹೃದಯ ದಿನ|ലോക ഹൃദയദിനം|जागतिक हृदय दिन|વિશ્વ હૃદય દિવસ|বিশ্ব হার্ট দিবস|ਵਿਸ਼ਵ ਦਿਲ ਦਿਵਸ|ବିଶ୍ୱ ହୃଦୟ ଦିବସ|विश्व मुटु दिवस|
cancerday|विश्व कैंसर दिवस|ప్రపంచ క్యాన్సర్ దినోత్సవం|உலக புற்றுநோய் தினம்|ವಿಶ್ವ ಕ್ಯಾನ್ಸರ್ ದಿನ|ലോക കാൻസർ ദിനം|जागतिक कर्करोग दिन|વિશ્વ કેન્સર દિવસ|বিশ্ব ক্যান্সার দিবস|ਵਿਸ਼ਵ ਕੈਂਸਰ ਦਿਵਸ|ବିଶ୍ୱ କର୍କଟ ଦିବସ|विश्व क्यान्सर दिवस|
notobacco|विश्व तंबाकू निषेध दिवस|ప్రపంచ పొగాకు వ్యతిరేక దినోత్సవం|உலக புகையிலை ஒழிப்பு தினம்|ವಿಶ್ವ ತಂಬಾಕು ರಹಿತ ದಿನ|ലോക പുകയില വിരുദ്ധ ദിനം|जागतिक तंबाखू विरोधी दिन|વિશ્વ તમાકુ નિષેધ દિવસ|বিশ্ব তামাকমুক্ত দিবস|ਵਿਸ਼ਵ ਤੰਬਾਕੂ ਵਿਰੋਧੀ ਦਿਵਸ|ବିଶ୍ୱ ତମାଖୁ ନିଷେଧ ଦିବସ|विश्व धूम्रपान रहित दिवस|
youthday|राष्ट्रीय युवा दिवस|జాతీయ యువజన దినోత్సవం|தேசிய இளைஞர் தினம்|ರಾಷ್ಟ್ರೀಯ ಯುವ ದಿನ|ദേശീയ യുവജന ദിനം|राष्ट्रीय युवा दिन|રાષ્ટ્રીય યુવા દિવસ|জাতীয় যুব দিবস|ਰਾਸ਼ਟਰੀ ਯੁਵਾ ਦਿਵਸ|ଜାତୀୟ ଯୁବ ଦିବସ||یومِ نوجوانان
eldersday|वृद्धजन दिवस|వృద్ధుల దినోత్సవం|முதியோர் தினம்|ಹಿರಿಯ ನಾಗರಿಕರ ದಿನ|വയോജന ദിനം|ज्येष्ठ नागरिक दिन|વડીલ દિવસ|প্রবীণ দিবস|ਬਜ਼ੁਰਗ ਦਿਵਸ|ବୟୋଜ୍ୟେଷ୍ଠ ଦିବସ|ज्येष्ठ नागरिक दिवस|
motherlanguage|मातृभाषा दिवस|మాతృభాషా దినోత్సవం|தாய்மொழி தினம்|ಮಾತೃಭಾಷಾ ದಿನ|മാതൃഭാഷാ ദിനം|मातृभाषा दिन|માતૃભાષા દિવસ|মাতৃভাষা দিবস|ਮਾਂ ਬੋਲੀ ਦਿਵਸ|ମାତୃଭାଷା ଦିବସ|मातृभाषा दिवस|یومِ مادری زبان
tourismday|विश्व पर्यटन दिवस|ప్రపంచ పర్యాటక దినోత్సవం|உலக சுற்றுலா தினம்|ವಿಶ್ವ ಪ್ರವಾಸೋದ್ಯಮ ದಿನ|ലോക വിനോദസഞ്ചാര ദിനം|जागतिक पर्यटन दिन|વિશ્વ પ્રવાસન દિવસ|বিশ্ব পর্যটন দিবস|ਵਿਸ਼ਵ ਸੈਰ-ਸਪਾਟਾ ਦਿਵਸ|ବିଶ୍ୱ ପର୍ଯ୍ୟଟନ ଦିବସ|विश्व पर्यटन दिवस|
bookday|विश्व पुस्तक दिवस|ప్రపంచ పుస్తక దినోత్సవం|உலக புத்தக தினம்|ವಿಶ್ವ ಪುಸ್ತಕ ದಿನ|ലോക പുസ്തക ദിനം|जागतिक पुस्तक दिन|વિશ્વ પુસ્તક દિવસ|বিশ্ব বই দিবস|ਵਿਸ਼ਵ ਪੁਸਤਕ ਦਿਵਸ|ବିଶ୍ୱ ପୁସ୍ତକ ଦିବସ|विश्व पुस्तक दिवस|
Republic Day|गणतंत्र दिवस|గణతంత్ర దినోత్సవం|குடியரசு தினம்|ಗಣರಾಜ್ಯೋತ್ಸವ|റിപ്പബ്ലിക് ദിനം|प्रजासत्ताक दिन|પ્રજાસત્તાક દિવસ|প্রজাতন্ত্র দিবস|ਗਣਤੰਤਰ ਦਿਵਸ|ସାଧାରଣତନ୍ତ୍ର ଦିବସ|गणतन्त्र दिवस|یومِ جمہوریہ
Independence Day|स्वतंत्रता दिवस|స్వాతంత్ర్య దినోత్సవం|சுதந்திர தினம்|ಸ್ವಾತಂತ್ರ್ಯ ದಿನಾಚರಣೆ|സ്വാതന്ത്ര്യദിനം|स्वातंत्र्य दिन|સ્વતંત્રતા દિવસ|স্বাধীনতা দিবস|ਆਜ਼ਾਦੀ ਦਿਵਸ|ସ୍ୱାଧୀନତା ଦିବସ|स्वतन्त्रता दिवस|یومِ آزادی
Ambedkar Jayanti|अंबेडकर जयंती|అంబేద్కర్ జయంతి|அம்பேத்கர் ஜெயந்தி|ಅಂಬೇಡ್ಕರ್ ಜಯಂತಿ|അംബേദ്കർ ജയന്തി|आंबेडकर जयंती|આંબેડકર જયંતી|আম্বেদকর জয়ন্তী|ਅੰਬੇਡਕਰ ਜਯੰਤੀ|ଆମ୍ବେଦକର ଜୟନ୍ତୀ||امبیڈکر جینتی
Gandhi Jayanti|गांधी जयंती|గాంధీ జయంతి|காந்தி ஜெயந்தி|ಗಾಂಧಿ ಜಯಂತಿ|ഗാന്ധി ജയന്തി|गांधी जयंती|ગાંધી જયંતી|গান্ধী জয়ন্তী|ਗਾਂਧੀ ਜਯੰਤੀ|ଗାନ୍ଧୀ ଜୟନ୍ତୀ||گاندھی جینتی
Victory Day||||||||বিজয় দিবস||||
Language Martyrs' Day||||||||শহীদ দিবস||||
Constitution Day|||||||||||संविधान दिवस|
Pakistan Day||||||||||||یومِ پاکستان
Telangana Formation Day|तेलंगाना स्थापना दिवस|తెలంగాణ అవతరణ దినోత్సవం||||||||||یومِ تاسیس تلنگانہ
Andhra Pradesh Formation Day|आंध्र प्रदेश स्थापना दिवस|ఆంధ్రప్రదేశ్ అవతరణ దినోత్సవం||||||||||
Tamil Nadu Day|||தமிழ்நாடு நாள்|||||||||
Kannada Rajyotsava||||ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ||||||||
Kerala Piravi|||||കേരളപ്പിറവി|||||||
Maharashtra Day|महाराष्ट्र दिवस|||||महाराष्ट्र दिन||||||
Gujarat Day|गुजरात दिवस||||||ગુજરાત સ્થાપના દિવસ|||||
Punjab Day|पंजाब दिवस||||||||ਪੰਜਾਬ ਦਿਵਸ|||
Utkal Divas||||||||||ଉତ୍କଳ ଦିବସ||
Bihar Diwas|बिहार दिवस|||||||||||
Rajasthan Diwas|राजस्थान दिवस|||||||||||
Uttar Pradesh Diwas|उत्तर प्रदेश दिवस|||||||||||
Madhya Pradesh Foundation Day|मध्य प्रदेश स्थापना दिवस|||||||||||
Haryana Day|हरियाणा दिवस|||||||||||
Himachal Statehood Day|हिमाचल पूर्ण राज्यत्व दिवस|||||||||||
Chhattisgarh Foundation Day|छत्तीसगढ़ स्थापना दिवस|||||||||||
Jharkhand Foundation Day|झारखंड स्थापना दिवस|||||||||||
Uttarakhand Foundation Day|उत्तराखंड स्थापना दिवस|||||||||||`;

  const WORLD = 'es fr de pt it nl ru uk pl tr ar fa zh ja ko id ms vi th sw'.split(' ');
  const W = `
newyear|Año Nuevo|Nouvel An|Neujahr|Ano-Novo|Capodanno|Nieuwjaarsdag|Новый год|Новий рік|Nowy Rok|Yılbaşı|رأس السنة|سال نو میلادی|元旦|元日|새해 첫날|Tahun Baru|Tahun Baru|Tết Dương lịch|วันขึ้นปีใหม่|Mwaka Mpya
christmas|Navidad|Noël|Weihnachten|Natal|Natale|Kerstmis|Рождество|Різдво|Boże Narodzenie|Noel|عيد الميلاد|کریسمس|圣诞节|クリスマス|크리스마스|Natal|Krismas|Giáng sinh|วันคริสต์มาส|Krismasi
easter|Pascua|Pâques|Ostern|Páscoa|Pasqua|Pasen|Пасха|Великдень|Wielkanoc|Paskalya|عيد الفصح|عید پاک|复活节|イースター|부활절|Paskah|Easter|Phục sinh|วันอีสเตอร์|Pasaka
goodfriday|Viernes Santo|Vendredi saint|Karfreitag|Sexta-feira Santa|Venerdì santo|Goede Vrijdag|Страстная пятница|Страсна п’ятниця|Wielki Piątek|Kutsal Cuma|الجمعة العظيمة|آدینهٔ نیک|耶稣受难日|聖金曜日|성금요일|Jumat Agung|Jumaat Agung|Thứ Sáu Tuần Thánh|วันศุกร์ประเสริฐ|Ijumaa Kuu
eidfitr|Eid al-Fitr|Aïd el-Fitr|Zuckerfest|Eid al-Fitr|Eid al-Fitr|Suikerfeest|Ураза-байрам|Рамазан-байрам|Id al-Fitr|Ramazan Bayramı|عيد الفطر|عید فطر|开斋节|イード・アル＝フィトル|이드 알피트르|Idulfitri|Hari Raya Aidilfitri|Eid al-Fitr|วันอีดิลฟิตริ|Idd ul-Fitr
eidadha|Eid al-Adha|Aïd el-Adha|Opferfest|Eid al-Adha|Eid al-Adha|Offerfeest|Курбан-байрам|Курбан-байрам|Id al-Adha|Kurban Bayramı|عيد الأضحى|عید قربان|古尔邦节|イード・アル＝アドハー|이드 알아드하|Iduladha|Hari Raya Aidiladha|Eid al-Adha|วันอีดิลอัฎฮา|Idd ul-Adha
muharram|Año Nuevo islámico|Nouvel An musulman|Islamisches Neujahr|Ano-Novo Islâmico|Capodanno islamico|Islamitisch Nieuwjaar||||Hicri Yılbaşı|رأس السنة الهجرية|سال نو قمری||||Tahun Baru Islam|Awal Muharram|||
milad|Mawlid|Mawlid|Mawlid|Mawlid|Mawlid|Mawlid|Маулид|Мавлід|Maulid|Mevlit Kandili|المولد النبوي||圣纪节|||Maulid Nabi|Maulidur Rasul||วันเมาลิดนบี|Maulidi
ashura|Ashura|Achoura|Aschura|Ashura|Ashura|Asjoera|Ашура|Ашура|Aszura|Aşure Günü|عاشوراء|عاشورا||||Hari Asyura|Hari Asyura|||Ashura
ramadan|Ramadán|Ramadan|Ramadan|Ramadã|Ramadan|Ramadan|Рамадан|Рамадан|Ramadan|Ramazan|رمضان|رمضان|斋月|ラマダーン|라마단|Ramadan|Ramadan|Ramadan|เดือนรอมฎอน|Ramadhani
womensday|Día de la Mujer|Journée des femmes|Frauentag|Dia da Mulher|Festa della donna|Vrouwendag|Женский день|Жіночий день|Dzień Kobiet|Kadınlar Günü|يوم المرأة|روز جهانی زن|妇女节|国際女性デー|여성의 날|Hari Perempuan|Hari Wanita|Quốc tế Phụ nữ|วันสตรีสากล|Siku ya Wanawake
mothersday|Día de la Madre|Fête des Mères|Muttertag|Dia das Mães|Festa della mamma|Moederdag|День матери|День матері|Dzień Matki|Anneler Günü|عيد الأم||母亲节|母の日|어머니날|Hari Ibu|Hari Ibu|Ngày của Mẹ|วันแม่|Siku ya Mama
fathersday|Día del Padre|Fête des Pères|Vatertag|Dia dos Pais|Festa del papà|Vaderdag|День отца|День батька|Dzień Ojca|Babalar Günü|عيد الأب||父亲节|父の日|아버지의 날|Hari Ayah|Hari Bapa|Ngày của Cha|วันพ่อ|Siku ya Baba
childrensday|Día del Niño|Journée de l’enfance|Kindertag|Dia das Crianças|Giornata dei bambini|Kinderdag|День защиты детей|День захисту дітей|Dzień Dziecka|Çocuk Bayramı|يوم الطفل|روز کودک|儿童节|こどもの日|어린이날|Hari Anak|Hari Kanak-Kanak|Ngày Thiếu nhi|วันเด็ก|Siku ya Watoto
teachersday|Día del Maestro|Journée des enseignants|Lehrertag|Dia dos Professores|Giornata degli insegnanti|Dag van de leraar|День учителя|День вчителя|Dzień Nauczyciela|Öğretmenler Günü|يوم المعلم|روز جهانی معلم|教师节|教師の日|스승의 날|Hari Guru|Hari Guru|Ngày Nhà giáo|วันครู|Siku ya Walimu
labourday|Día del Trabajo|Fête du Travail|Tag der Arbeit|Dia do Trabalhador|Festa del lavoro|Dag van de Arbeid|Праздник труда|День праці|Święto Pracy|İşçi Bayramı|عيد العمال|روز کارگر|劳动节|メーデー|근로자의 날|Hari Buruh|Hari Pekerja|Quốc tế Lao động|วันแรงงาน|Siku ya Wafanyakazi
valentine|San Valentín|Saint-Valentin|Valentinstag|São Valentim|San Valentino|Valentijnsdag|День святого Валентина|День святого Валентина|Walentynki|Sevgililer Günü|عيد الحب|روز عشق|情人节|バレンタインデー|밸런타인데이|Hari Valentine|Hari Valentine|Lễ Tình nhân|วันวาเลนไทน์|Siku ya Wapendanao
halloween|Halloween|Halloween|Halloween|Halloween|Halloween|Halloween|Хэллоуин|Гелловін|Halloween|Cadılar Bayramı|هالوين|هالووین|万圣节|ハロウィン|핼러윈|Halloween|Halloween|Halloween|วันฮาโลวีน|Halloween
lunarny|Año Nuevo chino|Nouvel An chinois|Chinesisches Neujahr|Ano-Novo Chinês|Capodanno cinese|Chinees Nieuwjaar|Китайский Новый год|Китайський Новий рік|Chiński Nowy Rok|Çin Yeni Yılı|رأس السنة الصينية|سال نو چینی|春节|旧正月|설날|Imlek|Tahun Baru Cina|Tết Nguyên đán|วันตรุษจีน|Mwaka Mpya wa Kichina
midautumn|Fiesta del Medio Otoño|Fête de la Mi-automne|Mittherbstfest||||||||||中秋节|中秋の名月|추석||Perayaan Kuih Bulan|Tết Trung thu|วันไหว้พระจันทร์|
dragonboat|||||||||||||端午节|||||||
lantern|||||||||||||元宵节||정월 대보름|Cap Go Meh|Chap Goh Mei|Tết Nguyên tiêu||
songkran|||||||||||||||||||วันสงกรานต์|
buddha||||||||||||||||Hari Waisak|Hari Wesak|Lễ Phật đản|วันวิสาขบูชา|
diwali|Diwali|Divali|Diwali|Diwali|Diwali|Divali|Дивали|Дівалі|Diwali|Diwali|ديوالي|دیوالی|排灯节|ディワリ|디왈리|Deepavali|Deepavali|Diwali|ดีปาวลี|Diwali
epiphany|Día de Reyes|Épiphanie|Heilige Drei Könige|Dia de Reis|Epifania|Driekoningen|||Trzech Króli|||||||||||
carnival|Carnaval|Carnaval|Karneval|Carnaval|Carnevale|Carnaval|||Karnawał|||||||||||
muertos|Día de Muertos|||||||||||||||||||
thanksgiving|Día de Acción de Gracias|||Dia de Ação de Graças||||||||||||||||
Independence Day|Día de la Independencia|Fête de l’indépendance|Unabhängigkeitstag|Dia da Independência|Festa dell’indipendenza|Onafhankelijkheidsdag|День независимости|День Незалежності|Święto Niepodległości|Bağımsızlık Günü|عيد الاستقلال|روز استقلال|独立日|独立記念日|독립기념일|Hari Kemerdekaan|Hari Kemerdekaan|Ngày Độc lập|วันประกาศอิสรภาพ|Siku ya Uhuru
Republic Day|Día de la República|Fête de la République|Tag der Republik|Dia da República|Festa della Repubblica|Dag van de Republiek|День республики|День республіки|Dzień Republiki|Cumhuriyet Bayramı|عيد الجمهورية|روز جمهوری|共和国日|共和国記念日|공화국의 날|Hari Republik|Hari Republik|Ngày Cộng hòa|วันสาธารณรัฐ|Siku ya Jamhuri
National Day|Fiesta Nacional|Fête nationale|Nationalfeiertag|Dia Nacional|Festa nazionale|Nationale feestdag|Национальный праздник|Національне свято|Święto Narodowe|Ulusal Bayram|اليوم الوطني|روز ملی|国庆节|建国記念日|국경일|Hari Nasional|Hari Kebangsaan|Quốc khánh|วันชาติ|Siku ya Taifa
Constitution Day|Día de la Constitución|Jour de la Constitution|Tag der Verfassung|Dia da Constituição|Festa della Costituzione|Dag van de Grondwet|День Конституции|День Конституції|Święto Konstytucji|Anayasa Günü|عيد الدستور|روز قانون اساسی|宪法日|憲法記念日|제헌절|Hari Konstitusi|Hari Perlembagaan|Ngày Hiến pháp|วันรัฐธรรมนูญ|Siku ya Katiba
Revolution Day|Día de la Revolución|Fête de la Révolution|||||||||عيد الثورة|پیروزی انقلاب||||||||
Victory Day|||||||День Победы|День Перемоги||||||||||||
Liberation Day|||||Festa della Liberazione|Bevrijdingsdag|||||||||광복절|||||
German Unity Day|||Tag der Deutschen Einheit|||||||||||||||||
Bastille Day||Fête nationale||||||||||||||||||
Russia Day|||||||День России|||||||||||||
King's Day||||||Koningsdag||||||||||||||
Portugal Day||||Dia de Portugal||||||||||||||||
Freedom Day||||Dia da Liberdade||||||||||||||||
Founding Day|||||||||||يوم التأسيس|||||||||
Throne Day|||||||||||عيد العرش|||||||||
Unity Day|||||||||||عيد الوحدة|||||||||
National Foundation Day||||||||||||||建国記念の日|개천절|||||
Hangul Day|||||||||||||||한글날|||||
Merdeka Day|||||||||||||||||Hari Merdeka|||
Malaysia Day|||||||||||||||||Hari Malaysia|||
Reunification Day||||||||||||||||||Ngày Thống nhất||
Establishment Day|||||||||||||特区成立纪念日|||||||
Union Day||||||||||||||||||||Sikukuu ya Muungano
Madaraka Day||||||||||||||||||||Siku ya Madaraka
Jamhuri Day||||||||||||||||||||Siku ya Jamhuri`;

  /* Easter and Good Friday where they matter most: greeting | the day's own name. */
  const EASTER = `el:Καλό Πάσχα|Μεγάλη Παρασκευή;sv:Glad påsk|Långfredagen;da:God påske|Langfredag;no:God påske|Langfredag;fi:Hyvää pääsiäistä|Pitkäperjantai;hu:Áldott húsvétot|Nagypéntek;cs:Veselé Velikonoce|Velký pátek;sk:Veselú Veľkú noc|Veľký piatok;ro:Paște fericit|Vinerea Mare;bg:Честит Великден|Разпети петък;sr:Срећан Ускрс|Велики петак;hr:Sretan Uskrs|Veliki petak;bs:Sretan Uskrs|Veliki petak;sl:Vesela velika noč|Veliki petek;et:Häid lihavõttepühi|Suur reede;lv:Priecīgas Lieldienas|Lielā piektdiena;lt:Su šventomis Velykomis|Didysis penktadienis;pl:Wesołego Alleluja|Wielki Piątek;ru:Со Светлой Пасхой|Страстная пятница;uk:Зі світлим Великоднем|Страсна п’ятниця;be:Са Светлым Вялікаднем|Вялікая пятніца;mk:Среќен Велигден|Велики Петок;sq:Gëzuar Pashkët|E Premtja e Madhe;ca:Bona Pasqua|Divendres Sant;eu:Pazko zoriontsu|Ostiral Santua;ga:Cáisc shona|Aoine an Chéasta;cy:Pasg Hapus|Dydd Gwener y Groglith;mt:L-Għid it-Tajjeb|Il-Ġimgħa l-Kbira;is:Gleðilega páska|Föstudagurinn langi;af:Geseënde Paasfees|Goeie Vrydag;fil:Maligayang Pasko ng Pagkabuhay|Biyernes Santo;hy:Շնորհավոր Սուրբ Զատիկ|Ավագ ուրբաթ;ka:გილოცავთ აღდგომას|წითელი პარასკევი;am:መልካም ፋሲካ|ስቅለት;de:Frohe Ostern|Karfreitag;fr:Joyeuses Pâques|Vendredi saint;it:Buona Pasqua|Venerdì santo;nl:Vrolijk Pasen|Goede Vrijdag;pt:Feliz Páscoa|Sexta-feira Santa;es:Feliz Pascua|Viernes Santo`;

  const N = {}, G = {};
  for (const [text, langs] of [[A, SOUTH], [W, WORLD]]) for (const line of text.trim().split('\n')) { const c = line.split('|'), o = (N[c[0]] = N[c[0]] || {}); langs.forEach((l, i) => { if (c[i + 1]) o[l] = c[i + 1]; }); }
  G.easter = {}; for (const e of EASTER.split(';')) { const i = e.indexOf(':'), l = e.slice(0, i), [hello, day] = e.slice(i + 1).split('|'); G.easter[l] = hello; N.goodfriday[l] = day; }
  Object.assign(N, { ortheaster: N.easter, orthchristmas: N.christmas, newyeareve: {} }); G.ortheaster = G.easter;
  G.ramadan = { ar: 'رمضان كريم', fa: 'رمضان مبارک', ur: 'رمضان مبارک', tr: 'Hoş geldin Ramazan', id: 'Selamat Menunaikan Ibadah Puasa', ms: 'Selamat Berpuasa', fr: 'Bon Ramadan', de: 'Gesegneten Ramadan', nl: 'Gezegende Ramadan', it: 'Buon Ramadan', bn: 'রমজান মোবারক', hi: 'रमज़ान मुबारक', te: 'రంజాన్ మాస శుభాకాంక్షలు', ta: 'ரமலான் வாழ்த்துகள்', kn: 'ರಂಜಾನ್ ಶುಭಾಶಯಗಳು', ml: 'റമദാൻ മുബാറക്', sw: 'Ramadhani Njema' };
  G.midautumn = { zh: '中秋节快乐', ko: '즐거운 추석 보내세요', vi: 'Chúc mừng Tết Trung thu' }; G.govardhan = { gu: 'નૂતન વર્ષાભિનંદન' }; G.dragonboat = { zh: '端午安康' }; G.muertos = { es: 'Día de Muertos' };
  S.DAY_NAMES = N;

  /* Days of mourning or reflection: named, never wished "happy". */
  const QUIET = new Set(['goodfriday', 'ashura', 'yomkippur', 'allsouls', 'mahalaya', 'notobacco', 'cancerday', 'mentalhealth', 'humanrights', 'peaceday', 'buddha:th', "Language Martyrs' Day", 'Anzac Day', 'Veterans Day', 'Gandhi Jayanti', 'Adwa Victory Day', 'Ohi Day', 'Great Union Day', 'Restoration of the State Day', 'Triumph of the Revolution', 'State Foundation Day', 'Proclamation Day', 'Separation Day', 'Independent State Day', 'Founding Day', 'Establishment Day']);
  S.quietDay = (key, lang) => QUIET.has(key) || QUIET.has(key + ':' + lang);

  /* How a language turns the name of a day into a greeting. */
  const HELLO = {
    hi: n => n + ' की शुभकामनाएँ', te: n => n.replace(/దినోత్సవం$/, 'దినోత్సవ') + ' శుభాకాంక్షలు', ta: n => n.replace(/(தின|விரத)ம்$/, '$1') + ' வாழ்த்துகள்', kn: n => n + (/(ಣೆ|ತ್ರೆ)$/.test(n) ? 'ಯ' : /(ದಿನ|ತ್ಸವ)$/.test(n) ? 'ದ' : '') + ' ಶುಭಾಶಯಗಳು', ml: n => (/ദിനം$/.test(n) ? n.replace(/ദിനം$/, 'ദിനാശംസകൾ') : n + ' ആശംസകൾ'),
    mr: n => (/दिन$/.test(n) ? n + 'ाच्या' : /वा$/.test(n) ? n.replace(/वा$/, 'व्याच्या') : /ा$/.test(n) ? n.replace(/ा$/, 'ेच्या') : n + 'च्या') + ' शुभेच्छा', gu: n => n + 'ની શુભેચ્છાઓ', bn: n => (/দিবস$/.test(n) ? n + 'ের শুভেচ্ছা' : 'শুভ ' + n), pa: n => n + ' ਦੀਆਂ ਵਧਾਈਆਂ', or: n => n + (/୍$/.test(n) ? ' ଶୁଭେଚ୍ଛା' : 'ର ଶୁଭେଚ୍ଛା'), ne: n => n + 'को शुभकामना', ur: n => n + ' مبارک', fa: n => n + ' مبارک',
    es: n => 'Feliz ' + n, pt: n => 'Feliz ' + n, it: n => (/^(Festa|Giornata|Epifania)/.test(n) ? 'Buona ' : 'Buon ') + n, fr: n => (/^(Fête|Saint|Journée|Épiphanie)/.test(n) ? 'Bonne ' : 'Joyeux ') + n, de: n => (/(tag$|^Tag )/.test(n) ? 'Alles Gute zum ' + n : n), nl: n => (/(dag$|^Dag |festdag$)/.test(n) ? 'Fijne ' + n : n), tr: n => n + ' kutlu olsun', id: n => 'Selamat ' + n, ms: n => 'Selamat ' + n, vi: n => 'Chúc mừng ' + n, zh: n => (/节$/.test(n) ? n + '快乐' : n), th: n => 'สุขสันต์' + n, sw: n => 'Heri ya ' + n
  };
  const base = l => String(l || 'en').split('-')[0], from = (row, lang) => (row ? (lang === 'zh-TW' ? '' : row[lang] || row[base(lang)] || '') : '');
  /* The day's name in a language, or its English name. `title` is what a country calls its own day, such as "Republic Day". */
  S.dayName = (key, lang, title) => from(N[title || key], lang) || title || (S.OCC[key] || { name: key }).name;
  S.dayNamed = (key, lang) => !!from(N[key], lang);
  /* A heading for the day in a language, or '' when we have no name for it there. */
  S.dayHello = (key, lang, title) => { const k = title || key, own = from(G[k], lang); if (own) return own; const n = from(N[k], lang); return !n ? '' : S.quietDay(k, base(lang)) || !HELLO[base(lang)] ? n : HELLO[base(lang)](n); };

  /* Festivals kept mainly by the people of some languages: an Indian calendar shows them only for those (* = also in English for the whole country). */
  S.KEPT_BY = { lohri: '* hi pa doi ks', baisakhi: '* hi pa doi', puthandu: 'ta', vishu: 'ml', bihu: 'as', pohela: 'bn', ugadi: '* te kn mr kok tcy gu hi', varalakshmi: 'te kn ta', onam: '* ml', bathukamma: 'te', hanuman: '* hi te mr gu pa bn', nagpanchami: '* hi te kn mr ta pa or', karva: '* hi pa', govardhan: 'hi mr gu kn pa', bhaidooj: '* hi mr gu bn pa', chhath: '* hi mai bho mag', hindidiwas: 'hi mr gu', durgapuja: '* hi te kn ml mr gu bn pa or as ne', losar: 'bo', siblings: '' };
  /* The festival of the year for each language: it leads its month's page. */
  S.HOME_DAYS = { te: 'ugadi bathukamma', kn: 'ugadi dussehra', mr: 'ganesh ugadi', ml: 'onam vishu', ta: 'sankranti puthandu', bn: 'durgapuja pohela', pa: 'baisakhi gurunanak', gu: 'navaratri', or: 'rathyatra', as: 'bihu', hi: 'holi chhath', ur: 'eidfitr eidadha' };
  /* More days that calendars in a language print: date rule | name. "!" takes the place of another day's name. */
  const L = `te|t:sankranti-1|భోగి|t:sankranti+1|కనుమ|t:rathasaptami|రథ సప్తమి|t:ashadhi|తొలి ఏకాదశి|t:pola|పొలాల అమావాస్య|t:dussehra-1|మహర్నవమి|t:naraka|నరక చతుర్దశి|!t:gurunanak|కార్తీక పౌర్ణమి
kn|t:rathasaptami|ರಥ ಸಪ್ತಮಿ|t:dussehra-1|ಆಯುಧ ಪೂಜೆ|t:naraka|ನರಕ ಚತುರ್ದಶಿ
ta|t:sankranti-1|போகி|t:sankranti+1|மாட்டுப் பொங்கல்|t:sankranti+2|காணும் பொங்கல்|t:dussehra-1|ஆயுத பூஜை|t:chhath|கந்த சஷ்டி
ml|t:onam-1|ഒന്നാം ഓണം|t:onam+1|മൂന്നാം ഓണം|t:dussehra-1|മഹാനവമി
mr|t:ashadhi|आषाढी एकादशी|t:pola|पोळा|t:holika|होळी|t:naraka|नरक चतुर्दशी
gu|t:sankranti+1|વાસી ઉત્તરાયણ|t:holika|હોળી|t:naraka|કાળી ચૌદસ|!t:gurunanak|દેવ દિવાળી
hi|t:holika|होलिका दहन|t:dussehra-1|महानवमी|t:naraka|नरक चतुर्दशी
bn|t:durgashtami-1|মহাসপ্তমী|t:dussehra-1|মহানবমী
pa|t:holi+1|ਹੋਲਾ ਮਹੱਲਾ
or|!t:raja|ରଜ ସଂକ୍ରାନ୍ତି|t:ganesh+1|ନୂଆଖାଇ|!t:gurunanak|କାର୍ତ୍ତିକ ପୂର୍ଣ୍ଣିମା`;
  S.LOCAL_DAYS = {}; for (const line of L.split('\n')) { const c = line.split('|'), d = (S.LOCAL_DAYS[c[0]] = []); for (let i = 1; i < c.length; i += 2) d.push([c[i], c[i + 1]]); }
})(window.SmArt = window.SmArt || {});
