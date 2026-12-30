/* Languages, scripts and the fonts that draw them.
   One line per language: code | English name | own name | script | family group
   Script decides direction and fonts. Codes are BCP 47. */
(function (S) {
  const LIST = `
en|English|English|Latn|World
hi|Hindi|हिन्दी|Deva|India
te|Telugu|తెలుగు|Telu|India
ta|Tamil|தமிழ்|Taml|India
kn|Kannada|ಕನ್ನಡ|Knda|India
ml|Malayalam|മലയാളം|Mlym|India
mr|Marathi|मराठी|Deva|India
gu|Gujarati|ગુજરાતી|Gujr|India
bn|Bengali|বাংলা|Beng|India
pa|Punjabi|ਪੰਜਾਬੀ|Guru|India
or|Odia|ଓଡ଼ିଆ|Orya|India
as|Assamese|অসমীয়া|Beng|India
ur|Urdu|اردو|Aran|India
sa|Sanskrit|संस्कृतम्|Deva|India
kok|Konkani|कोंकणी|Deva|India
mai|Maithili|मैथिली|Deva|India
doi|Dogri|डोगरी|Deva|India
ks|Kashmiri|کٲشُر|Aran|India
sd|Sindhi|سنڌي|Arab|India
mni|Manipuri (Meitei)|ꯃꯩꯇꯩꯂꯣꯟ|Mtei|India
sat|Santali|ᱥᱟᱱᱛᱟᱲᱤ|Olck|India
brx|Bodo|बड़ो|Deva|India
bho|Bhojpuri|भोजपुरी|Deva|India
raj|Rajasthani|राजस्थानी|Deva|India
awa|Awadhi|अवधी|Deva|India
mag|Magahi|मगही|Deva|India
hne|Chhattisgarhi|छत्तीसगढ़ी|Deva|India
bgc|Haryanvi|हरियाणवी|Deva|India
gbm|Garhwali|गढ़वाली|Deva|India
kfy|Kumaoni|कुमाऊँनी|Deva|India
tcy|Tulu|ತುಳು|Knda|India
lus|Mizo|Mizo ṭawng|Latn|India
kha|Khasi|Ka Ktien Khasi|Latn|India
grt|Garo|A·chikku|Latn|India
nag|Nagamese|Nagamese|Latn|India
ne|Nepali|नेपाली|Deva|South Asia
new|Newari|नेपाल भाषा|Deva|South Asia
si|Sinhala|සිංහල|Sinh|South Asia
dv|Dhivehi|ދިވެހި|Thaa|South Asia
dz|Dzongkha|རྫོང་ཁ|Tibt|South Asia
bo|Tibetan|བོད་སྐད་|Tibt|South Asia
pnb|Punjabi (Shahmukhi)|پنجابی|Aran|South Asia
skr|Saraiki|سرائیکی|Aran|South Asia
bal|Balochi|بلوچی|Arab|South Asia
ps|Pashto|پښتو|Arab|South Asia
prs|Dari|دری|Arab|South Asia
fa|Persian|فارسی|Arab|Middle East
ar|Arabic|العربية|Arab|Middle East
he|Hebrew|עברית|Hebr|Middle East
yi|Yiddish|ייִדיש|Hebr|Middle East
tr|Turkish|Türkçe|Latn|Middle East
ku|Kurdish (Kurmanji)|Kurdî|Latn|Middle East
ckb|Kurdish (Sorani)|کوردی|Arab|Middle East
az|Azerbaijani|Azərbaycanca|Latn|Central Asia
hy|Armenian|Հայերեն|Armn|Central Asia
ka|Georgian|ქართული|Geor|Central Asia
kk|Kazakh|Қазақша|Cyrl|Central Asia
ky|Kyrgyz|Кыргызча|Cyrl|Central Asia
uz|Uzbek|Oʻzbekcha|Latn|Central Asia
tk|Turkmen|Türkmençe|Latn|Central Asia
tg|Tajik|Тоҷикӣ|Cyrl|Central Asia
ug|Uyghur|ئۇيغۇرچە|Arab|Central Asia
mn|Mongolian|Монгол|Cyrl|Central Asia
tt|Tatar|Татарча|Cyrl|Central Asia
ba|Bashkir|Башҡортса|Cyrl|Central Asia
es|Spanish|Español|Latn|Europe
fr|French|Français|Latn|Europe
de|German|Deutsch|Latn|Europe
it|Italian|Italiano|Latn|Europe
pt|Portuguese|Português|Latn|Europe
nl|Dutch|Nederlands|Latn|Europe
pl|Polish|Polski|Latn|Europe
ru|Russian|Русский|Cyrl|Europe
uk|Ukrainian|Українська|Cyrl|Europe
be|Belarusian|Беларуская|Cyrl|Europe
cs|Czech|Čeština|Latn|Europe
sk|Slovak|Slovenčina|Latn|Europe
hu|Hungarian|Magyar|Latn|Europe
ro|Romanian|Română|Latn|Europe
bg|Bulgarian|Български|Cyrl|Europe
sr|Serbian|Српски|Cyrl|Europe
hr|Croatian|Hrvatski|Latn|Europe
bs|Bosnian|Bosanski|Latn|Europe
sl|Slovenian|Slovenščina|Latn|Europe
mk|Macedonian|Македонски|Cyrl|Europe
sq|Albanian|Shqip|Latn|Europe
el|Greek|Ελληνικά|Grek|Europe
da|Danish|Dansk|Latn|Europe
sv|Swedish|Svenska|Latn|Europe
no|Norwegian|Norsk|Latn|Europe
fi|Finnish|Suomi|Latn|Europe
is|Icelandic|Íslenska|Latn|Europe
fo|Faroese|Føroyskt|Latn|Europe
et|Estonian|Eesti|Latn|Europe
lv|Latvian|Latviešu|Latn|Europe
lt|Lithuanian|Lietuvių|Latn|Europe
ga|Irish|Gaeilge|Latn|Europe
gd|Scottish Gaelic|Gàidhlig|Latn|Europe
cy|Welsh|Cymraeg|Latn|Europe
br|Breton|Brezhoneg|Latn|Europe
mt|Maltese|Malti|Latn|Europe
lb|Luxembourgish|Lëtzebuergesch|Latn|Europe
fy|Frisian|Frysk|Latn|Europe
ca|Catalan|Català|Latn|Europe
gl|Galician|Galego|Latn|Europe
eu|Basque|Euskara|Latn|Europe
oc|Occitan|Occitan|Latn|Europe
co|Corsican|Corsu|Latn|Europe
la|Latin|Latina|Latn|Europe
eo|Esperanto|Esperanto|Latn|World
zh|Chinese (Simplified)|简体中文|Hans|East Asia
zh-TW|Chinese (Traditional)|繁體中文|Hant|East Asia
yue|Cantonese|粵語|Hant|East Asia
ja|Japanese|日本語|Jpan|East Asia
ko|Korean|한국어|Kore|East Asia
vi|Vietnamese|Tiếng Việt|Latn|Southeast Asia
th|Thai|ไทย|Thai|Southeast Asia
lo|Lao|ລາວ|Laoo|Southeast Asia
km|Khmer|ខ្មែរ|Khmr|Southeast Asia
my|Burmese|မြန်မာ|Mymr|Southeast Asia
id|Indonesian|Bahasa Indonesia|Latn|Southeast Asia
ms|Malay|Bahasa Melayu|Latn|Southeast Asia
jv|Javanese|Basa Jawa|Latn|Southeast Asia
su|Sundanese|Basa Sunda|Latn|Southeast Asia
ban|Balinese|Basa Bali|Latn|Southeast Asia
fil|Filipino|Filipino|Latn|Southeast Asia
ceb|Cebuano|Cebuano|Latn|Southeast Asia
ilo|Ilocano|Ilokano|Latn|Southeast Asia
hil|Hiligaynon|Hiligaynon|Latn|Southeast Asia
tet|Tetum|Tetun|Latn|Southeast Asia
sw|Swahili|Kiswahili|Latn|Africa
am|Amharic|አማርኛ|Ethi|Africa
ti|Tigrinya|ትግርኛ|Ethi|Africa
om|Oromo|Afaan Oromoo|Latn|Africa
so|Somali|Soomaali|Latn|Africa
ha|Hausa|Hausa|Latn|Africa
yo|Yoruba|Yorùbá|Latn|Africa
ig|Igbo|Igbo|Latn|Africa
zu|Zulu|isiZulu|Latn|Africa
xh|Xhosa|isiXhosa|Latn|Africa
st|Sesotho|Sesotho|Latn|Africa
tn|Setswana|Setswana|Latn|Africa
nso|Sepedi|Sepedi|Latn|Africa
ts|Tsonga|Xitsonga|Latn|Africa
ve|Venda|Tshivenḓa|Latn|Africa
ss|Swati|siSwati|Latn|Africa
af|Afrikaans|Afrikaans|Latn|Africa
sn|Shona|chiShona|Latn|Africa
ny|Chichewa|Chichewa|Latn|Africa
rw|Kinyarwanda|Ikinyarwanda|Latn|Africa
rn|Kirundi|Ikirundi|Latn|Africa
lg|Luganda|Luganda|Latn|Africa
ln|Lingala|Lingála|Latn|Africa
mg|Malagasy|Malagasy|Latn|Africa
wo|Wolof|Wolof|Latn|Africa
ff|Fula|Fulfulde|Latn|Africa
bm|Bambara|Bamanankan|Latn|Africa
ee|Ewe|Eʋegbe|Latn|Africa
ak|Twi|Twi|Latn|Africa
zgh|Tamazight|ⵜⴰⵎⴰⵣⵉⵖⵜ|Tfng|Africa
ht|Haitian Creole|Kreyòl ayisyen|Latn|Americas
qu|Quechua|Runasimi|Latn|Americas
gn|Guarani|Avañe'ẽ|Latn|Americas
ay|Aymara|Aymar aru|Latn|Americas
mi|Māori|Te Reo Māori|Latn|Pacific
sm|Samoan|Gagana Sāmoa|Latn|Pacific
to|Tongan|Lea faka-Tonga|Latn|Pacific
fj|Fijian|Na Vosa Vakaviti|Latn|Pacific
haw|Hawaiian|ʻŌlelo Hawaiʻi|Latn|Pacific
tpi|Tok Pisin|Tok Pisin|Latn|Pacific`;

  /* Languages whose built-in wording is worth a look by a native speaker before printing. */
  const CHECK = new Set(('ks mni sat brx raj awa mag hne bgc gbm kfy tcy lus kha grt nag new dv dz bo skr bal ug tt ba fo gd br fy oc co la ' +
    'ban hil tet ti om so ig st tn nso ts ve ss sn ny rw rn lg ln mg wo ff bm ee ak zgh qu gn ay sm to fj haw tpi ckb ku tk doi mai kok sa sd pnb').split(' '));

  const RTL = new Set(['Arab', 'Aran', 'Hebr', 'Thaa']);
  const LANGS = LIST.trim().split('\n').map(l => {
    const [code, en, own, script, group] = l.split('|');
    return { code, en, own, script, group, rtl: RTL.has(script), check: CHECK.has(code) };
  });
  const BY = Object.fromEntries(LANGS.map(l => [l.code, l]));

  /* Fonts per script and style. The first is the default for that style; all are on Google Fonts under open licences.
     Styles: display (loud title), sign (shop boards), serif (formal), script (handwritten), kids (rounded), body (text). */
  const F = {
    Latn: {
      display: ['Anton', 'Alfa Slab One', 'Bebas Neue', 'Righteous', 'Shrikhand', 'Syne', 'Unbounded', 'Archivo Black'],
      sign: ['Bungee', 'Anek Latin', 'Oswald', 'Passion One', 'Teko', 'Racing Sans One', 'Rubik Mono One', 'Black Ops One'],
      serif: ['Playfair Display', 'DM Serif Display', 'Cinzel', 'Cormorant Garamond', 'Yeseva One', 'Abril Fatface', 'Marcellus'],
      script: ['Great Vibes', 'Pacifico', 'Dancing Script', 'Lobster', 'Sacramento', 'Satisfy', 'Kaushan Script', 'Parisienne'],
      kids: ['Baloo 2', 'Fredoka', 'Chewy', 'Luckiest Guy', 'Bubblegum Sans', 'Sniglet', 'Lilita One'],
      body: ['Anek Latin', 'Poppins', 'Montserrat', 'Mukta', 'Nunito', 'Caveat', 'Roboto Condensed']
    },
    Deva: {
      display: ['Modak', 'Baloo 2', 'Rozha One', 'Khand', 'Teko', 'Yatra One', 'Jaini'],
      sign: ['Anek Devanagari', 'Khand', 'Teko', 'Baloo 2', 'Palanquin Dark', 'Yatra One'],
      serif: ['Rozha One', 'Tiro Devanagari Hindi', 'Gotu', 'Martel', 'Noto Serif Devanagari', 'Jaini'],
      script: ['Kalam', 'Amita', 'Tillana', 'Dekko', 'Yatra One'],
      kids: ['Baloo 2', 'Modak', 'Kurale', 'Tillana'],
      body: ['Anek Devanagari', 'Mukta', 'Poppins', 'Hind', 'Noto Sans Devanagari']
    },
    Telu: {
      display: ['Ramabhadra', 'Baloo Tammudu 2', 'Ravi Prakash', 'Dhurjati', 'Lakki Reddy'],
      sign: ['Ramabhadra', 'Anek Telugu', 'Baloo Tammudu 2', 'Tenali Ramakrishna', 'NTR'],
      serif: ['Suranna', 'Tiro Telugu', 'Sree Krushnadevaraya', 'Peddana', 'Noto Serif Telugu', 'Ramaraja'],
      script: ['Timmana', 'Lakki Reddy', 'Gurajada', 'Suravaram', 'Tenali Ramakrishna'],
      kids: ['Baloo Tammudu 2', 'Lakki Reddy', 'Ravi Prakash', 'Timmana'],
      body: ['Anek Telugu', 'Mandali', 'NTR', 'Mallanna', 'Noto Sans Telugu', 'Hind Guntur']
    },
    Taml: {
      display: ['Baloo Thambi 2', 'Coiny', 'Anek Tamil', 'Catamaran', 'Mukta Malar'],
      sign: ['Anek Tamil', 'Baloo Thambi 2', 'Catamaran', 'Mukta Malar'],
      serif: ['Tiro Tamil', 'Noto Serif Tamil', 'Arima'],
      script: ['Kavivanar', 'Arima', 'Meera Inimai'],
      kids: ['Baloo Thambi 2', 'Coiny', 'Kavivanar'],
      body: ['Anek Tamil', 'Hind Madurai', 'Mukta Malar', 'Pavanam', 'Noto Sans Tamil']
    },
    Knda: {
      display: ['Baloo Tamma 2', 'Anek Kannada', 'Akaya Kanadaka'], sign: ['Anek Kannada', 'Baloo Tamma 2'],
      serif: ['Tiro Kannada', 'Noto Serif Kannada', 'Benne'], script: ['Akaya Kanadaka', 'Hubballi', 'Benne'],
      kids: ['Baloo Tamma 2', 'Akaya Kanadaka'], body: ['Anek Kannada', 'Hind Mysuru', 'Hubballi', 'Noto Sans Kannada']
    },
    Mlym: {
      display: ['Baloo Chettan 2', 'Anek Malayalam', 'Gayathri'], sign: ['Anek Malayalam', 'Baloo Chettan 2'],
      serif: ['Noto Serif Malayalam', 'Gayathri'], script: ['Chilanka', 'Gayathri'],
      kids: ['Baloo Chettan 2', 'Chilanka'], body: ['Anek Malayalam', 'Manjari', 'Noto Sans Malayalam']
    },
    Beng: {
      display: ['Baloo Da 2', 'Galada', 'Anek Bangla', 'Atma'], sign: ['Anek Bangla', 'Baloo Da 2', 'Hind Siliguri'],
      serif: ['Tiro Bangla', 'Noto Serif Bengali'], script: ['Galada', 'Atma', 'Mina'],
      kids: ['Baloo Da 2', 'Atma'], body: ['Anek Bangla', 'Hind Siliguri', 'Mina', 'Noto Sans Bengali']
    },
    Gujr: {
      display: ['Shrikhand', 'Mogra', 'Baloo Bhai 2', 'Kumar One'], sign: ['Anek Gujarati', 'Baloo Bhai 2', 'Kumar One', 'Mogra'],
      serif: ['Rasa', 'Noto Serif Gujarati', 'Kumar One'], script: ['Farsan', 'Shrikhand', 'Mogra'],
      kids: ['Baloo Bhai 2', 'Mogra'], body: ['Anek Gujarati', 'Mukta Vaani', 'Hind Vadodara', 'Noto Sans Gujarati']
    },
    Guru: {
      display: ['Langar', 'Baloo Paaji 2', 'Anek Gurmukhi'], sign: ['Anek Gurmukhi', 'Baloo Paaji 2', 'Langar'],
      serif: ['Tiro Gurmukhi', 'Noto Serif Gurmukhi'], script: ['Langar', 'Baloo Paaji 2'],
      kids: ['Baloo Paaji 2', 'Langar'], body: ['Anek Gurmukhi', 'Mukta Mahee', 'Noto Sans Gurmukhi']
    },
    Orya: {
      display: ['Baloo Bhaina 2', 'Anek Odia'], sign: ['Anek Odia', 'Baloo Bhaina 2'], serif: ['Noto Serif Oriya', 'Anek Odia'],
      script: ['Baloo Bhaina 2'], kids: ['Baloo Bhaina 2'], body: ['Anek Odia', 'Noto Sans Oriya']
    },
    Sinh: {
      display: ['Gemunu Libre', 'Abhaya Libre', 'Stick No Bills'], sign: ['Gemunu Libre', 'Stick No Bills'], serif: ['Abhaya Libre', 'Noto Serif Sinhala'],
      script: ['Yaldevi', 'Abhaya Libre'], kids: ['Yaldevi', 'Gemunu Libre'], body: ['Noto Sans Sinhala', 'Yaldevi', 'Abhaya Libre']
    },
    Arab: {
      display: ['Lalezar', 'Rakkas', 'Reem Kufi', 'Changa'], sign: ['Lalezar', 'Cairo', 'Changa', 'Reem Kufi'],
      serif: ['Amiri', 'El Messiri', 'Scheherazade New', 'Noto Naskh Arabic'], script: ['Aref Ruqaa', 'Rakkas', 'Mirza', 'Lemonada'],
      kids: ['Baloo Bhaijaan 2', 'Lemonada', 'Lalezar'], body: ['Cairo', 'Tajawal', 'Noto Naskh Arabic', 'Vazirmatn', 'Scheherazade New']
    },
    Aran: {
      display: ['Gulzar', 'Noto Nastaliq Urdu', 'Lalezar'], sign: ['Noto Nastaliq Urdu', 'Gulzar', 'Lalezar'], serif: ['Noto Nastaliq Urdu', 'Gulzar'],
      script: ['Gulzar', 'Noto Nastaliq Urdu'], kids: ['Gulzar', 'Baloo Bhaijaan 2'], body: ['Noto Nastaliq Urdu', 'Gulzar', 'Noto Naskh Arabic']
    },
    Hebr: {
      display: ['Secular One', 'Karantina', 'Rubik'], sign: ['Secular One', 'Heebo', 'Rubik'], serif: ['Suez One', 'Frank Ruhl Libre', 'David Libre'],
      script: ['Bellefair', 'Amatic SC'], kids: ['Varela Round', 'Fredoka', 'Secular One'], body: ['Heebo', 'Assistant', 'Rubik']
    },
    Thaa: { display: ['Noto Sans Thaana'], sign: ['Noto Sans Thaana'], serif: ['Noto Sans Thaana'], script: ['Noto Sans Thaana'], kids: ['Noto Sans Thaana'], body: ['Noto Sans Thaana'] },
    Tibt: { display: ['Jomolhari', 'Noto Serif Tibetan'], sign: ['Noto Serif Tibetan'], serif: ['Noto Serif Tibetan', 'Jomolhari'], script: ['Jomolhari'], kids: ['Noto Serif Tibetan'], body: ['Noto Serif Tibetan', 'Jomolhari'] },
    Mtei: { display: ['Noto Sans Meetei Mayek'], sign: ['Noto Sans Meetei Mayek'], serif: ['Noto Sans Meetei Mayek'], script: ['Noto Sans Meetei Mayek'], kids: ['Noto Sans Meetei Mayek'], body: ['Noto Sans Meetei Mayek'] },
    Olck: { display: ['Noto Sans Ol Chiki'], sign: ['Noto Sans Ol Chiki'], serif: ['Noto Sans Ol Chiki'], script: ['Noto Sans Ol Chiki'], kids: ['Noto Sans Ol Chiki'], body: ['Noto Sans Ol Chiki'] },
    Tfng: { display: ['Noto Sans Tifinagh'], sign: ['Noto Sans Tifinagh'], serif: ['Noto Sans Tifinagh'], script: ['Noto Sans Tifinagh'], kids: ['Noto Sans Tifinagh'], body: ['Noto Sans Tifinagh'] },
    Ethi: { display: ['Noto Sans Ethiopic', 'Abyssinica SIL'], sign: ['Noto Sans Ethiopic'], serif: ['Noto Serif Ethiopic', 'Abyssinica SIL'], script: ['Abyssinica SIL'], kids: ['Noto Sans Ethiopic'], body: ['Noto Sans Ethiopic', 'Noto Serif Ethiopic'] },
    Armn: { display: ['Noto Sans Armenian'], sign: ['Noto Sans Armenian'], serif: ['Noto Serif Armenian'], script: ['Noto Serif Armenian'], kids: ['Noto Sans Armenian'], body: ['Noto Sans Armenian', 'Noto Serif Armenian'] },
    Geor: { display: ['Noto Sans Georgian'], sign: ['Noto Sans Georgian'], serif: ['Noto Serif Georgian'], script: ['Noto Serif Georgian'], kids: ['Noto Sans Georgian'], body: ['Noto Sans Georgian', 'Noto Serif Georgian'] },
    Cyrl: {
      display: ['Rubik Mono One', 'Alfa Slab One', 'Russo One', 'Unbounded', 'Oswald', 'Dela Gothic One'], sign: ['Oswald', 'Russo One', 'Rubik Mono One', 'Rubik'],
      serif: ['Playfair Display', 'Yeseva One', 'Prata', 'Cormorant Garamond'], script: ['Lobster', 'Pacifico', 'Marck Script', 'Caveat', 'Great Vibes'],
      kids: ['Comfortaa', 'Balsamiq Sans', 'Rubik'], body: ['Montserrat', 'Rubik', 'Roboto Condensed', 'Nunito']
    },
    Grek: {
      display: ['Alfa Slab One', 'Comfortaa', 'Dela Gothic One', 'Roboto Condensed'], sign: ['Roboto Condensed', 'Comfortaa', 'Fira Sans'], serif: ['GFS Didot', 'Playfair Display', 'Noto Serif'],
      script: ['Comforter Brush', 'Mynerve', 'GFS Didot'], kids: ['Comfortaa', 'Mynerve'], body: ['Fira Sans', 'Roboto Condensed', 'Noto Sans']
    },
    Thai: {
      display: ['Kanit', 'Chonburi', 'Pattaya', 'Mitr'], sign: ['Kanit', 'Mitr', 'Prompt'], serif: ['Chonburi', 'Trirong', 'Noto Serif Thai'],
      script: ['Charm', 'Sriracha', 'Pattaya', 'Srisakdi'], kids: ['Itim', 'Mali', 'Sriracha'], body: ['Prompt', 'Sarabun', 'Kanit', 'Noto Sans Thai']
    },
    Laoo: { display: ['Noto Sans Lao'], sign: ['Noto Sans Lao'], serif: ['Noto Serif Lao'], script: ['Noto Serif Lao'], kids: ['Noto Sans Lao'], body: ['Noto Sans Lao', 'Noto Serif Lao'] },
    Khmr: { display: ['Moul', 'Koulen', 'Bokor'], sign: ['Koulen', 'Moul', 'Battambang'], serif: ['Hanuman', 'Noto Serif Khmer'], script: ['Fasthand', 'Moul'], kids: ['Battambang', 'Koulen'], body: ['Battambang', 'Hanuman', 'Noto Sans Khmer'] },
    Mymr: { display: ['Padauk', 'Noto Sans Myanmar'], sign: ['Padauk', 'Noto Sans Myanmar'], serif: ['Noto Serif Myanmar', 'Padauk'], script: ['Padauk'], kids: ['Padauk'], body: ['Noto Sans Myanmar', 'Padauk'] },
    Hans: {
      display: ['ZCOOL KuaiLe', 'ZCOOL QingKe HuangYou', 'Noto Sans SC'], sign: ['Noto Sans SC', 'ZCOOL QingKe HuangYou'], serif: ['ZCOOL XiaoWei', 'Noto Serif SC'],
      script: ['Ma Shan Zheng', 'Zhi Mang Xing', 'Liu Jian Mao Cao', 'Long Cang'], kids: ['ZCOOL KuaiLe'], body: ['Noto Sans SC', 'Noto Serif SC']
    },
    Hant: { display: ['Noto Sans TC', 'Cactus Classical Serif', 'Chocolate Classical Sans'], sign: ['Noto Sans TC'], serif: ['Noto Serif TC', 'Cactus Classical Serif'], script: ['LXGW WenKai TC', 'Noto Serif TC'], kids: ['LXGW WenKai TC', 'Noto Sans TC'], body: ['Noto Sans TC', 'Noto Serif TC'] },
    Jpan: {
      display: ['Dela Gothic One', 'RocknRoll One', 'Reggae One', 'Noto Sans JP'], sign: ['Dela Gothic One', 'Noto Sans JP', 'M PLUS 1p'], serif: ['Shippori Mincho', 'Kaisei Decol', 'Noto Serif JP'],
      script: ['Yuji Syuku', 'Yusei Magic', 'Klee One'], kids: ['Mochiy Pop One', 'Hachi Maru Pop', 'Yusei Magic'], body: ['Noto Sans JP', 'M PLUS Rounded 1c', 'Zen Maru Gothic']
    },
    Kore: {
      display: ['Black Han Sans', 'Do Hyeon', 'Jua'], sign: ['Do Hyeon', 'Black Han Sans', 'Noto Sans KR'], serif: ['Song Myung', 'Nanum Myeongjo', 'Noto Serif KR'],
      script: ['Nanum Pen Script', 'Gaegu', 'East Sea Dokdo'], kids: ['Jua', 'Gaegu', 'Cute Font'], body: ['Noto Sans KR', 'Nanum Gothic', 'Gowun Dodum']
    }
  };
  /* Weights worth asking for where the family has them; others load at 400. */
  const W = {
    'Anek Latin': '100..800', 'Anek Devanagari': '100..800', 'Anek Telugu': '100..800', 'Anek Tamil': '100..800', 'Anek Kannada': '100..800', 'Anek Malayalam': '100..800',
    'Anek Bangla': '100..800', 'Anek Gujarati': '100..800', 'Anek Gurmukhi': '100..800', 'Anek Odia': '100..800', 'Baloo 2': '400..800', 'Baloo Tammudu 2': '400..800',
    'Baloo Thambi 2': '400..800', 'Baloo Tamma 2': '400..800', 'Baloo Chettan 2': '400..800', 'Baloo Da 2': '400..800', 'Baloo Bhai 2': '400..800', 'Baloo Paaji 2': '400..800',
    'Baloo Bhaina 2': '400..800', 'Baloo Bhaijaan 2': '400..800', 'Playfair Display': '400..900', 'Montserrat': '100..900', 'Oswald': '200..700', 'Dancing Script': '400..700', 'Caveat': '400..700',
    'Fredoka': '300..700', 'Syne': '400..800', 'Unbounded': '200..900', 'Cinzel': '400..900', 'Nunito': '200..1000', 'Roboto Condensed': '100..900', 'Teko': '300..700', 'Rubik': '300..900',
    'Cairo': '200..1000', 'Changa': '200..800', 'Reem Kufi': '400..700', 'El Messiri': '400..700', 'Lemonada': '300..700', 'Vazirmatn': '100..900', 'Noto Naskh Arabic': '400..700', 'Noto Nastaliq Urdu': '400..700',
    'Heebo': '100..900', 'Assistant': '200..800', 'Frank Ruhl Libre': '300..900', 'Karantina': '300;400;700', 'Catamaran': '100..900', 'Arima': '100..700', 'Comfortaa': '300..700',
    'Poppins': '400;600;700;800', 'Mukta': '400;600;700;800', 'Khand': '400;600;700', 'Hind': '400;600;700', 'Palanquin Dark': '400;600;700', 'Martel': '400;700;900', 'Kalam': '400;700', 'Amita': '400;700', 'Tillana': '400;600;800',
    'Hind Madurai': '400;600;700', 'Mukta Malar': '400;600;800', 'Hind Siliguri': '400;600;700', 'Atma': '400;600;700', 'Mina': '400;700', 'Rasa': '300..700', 'Mukta Vaani': '400;600;800', 'Hind Vadodara': '400;600;700', 'Mukta Mahee': '400;600;800',
    'Hind Guntur': '400;600;700', 'Hind Mysuru': '400;600;700', 'Gemunu Libre': '200..800', 'Stick No Bills': '200..800', 'Abhaya Libre': '400;600;800', 'Yaldevi': '200..700', 'Manjari': '400;700', 'Gayathri': '400;700',
    'Cormorant Garamond': '300..700', 'Kanit': '400;600;800', 'Mitr': '400;600;700', 'Prompt': '400;600;800', 'Sarabun': '400;600;800', 'Trirong': '400;700', 'Charm': '400;700', 'Mali': '400;600;700', 'Battambang': '400;700;900', 'Hanuman': '100..900',
    'Padauk': '400;700', 'Tajawal': '400;700;900', 'Amiri': '400;700', 'Scheherazade New': '400;700', 'Aref Ruqaa': '400;700', 'Mirza': '400;600;700', 'Fira Sans': '400;600;800', 'Balsamiq Sans': '400;700', 'M PLUS 1p': '400;700;900', 'M PLUS Rounded 1c': '400;700;900',
    'Shippori Mincho': '400;600;800', 'Kaisei Decol': '400;700', 'Klee One': '400;600', 'Zen Maru Gothic': '400;700;900', 'Nanum Myeongjo': '400;700;800', 'Nanum Gothic': '400;700;800', 'Gaegu': '400;700', 'LXGW WenKai TC': '400;700', 'David Libre': '400;700', 'Passion One': '400;700;900', 'Sniglet': '400;800'
  };
  for (const n of ['Devanagari', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Bengali', 'Gujarati', 'Gurmukhi', 'Oriya', 'Sinhala', 'Thaana', 'Meetei Mayek', 'Ol Chiki', 'Ethiopic', 'Armenian', 'Georgian', 'Lao', 'Khmer', 'Thai', 'Myanmar', 'SC', 'TC', 'JP', 'KR', ''])
    for (const k of ['Sans', 'Serif']) { const f = `Noto ${k}${n ? ' ' + n : ''}`; if (!W[f]) W[f] = n === 'Myanmar' ? '400;700' : (k === 'Sans' && n === 'Oriya') || (k === 'Serif' && n === 'Oriya') ? '400..700' : k === 'Serif' && ['SC', 'TC', 'JP', 'KR'].includes(n) ? '200..900' : n === 'Thaana' || n === 'Meetei Mayek' ? '100..900' : n === 'Ol Chiki' ? '400..700' : '100..900'; }

  /* Curated extra Latin faces for the font picker (beyond the style lists above). */
  const EXTRA_LATN = ['Limelight', 'Monoton', 'Bungee Shade', 'Bungee Inline', 'Rye', 'Special Elite', 'Tilt Neon', 'Fascinate Inline', 'Faster One', 'Creepster', 'Mountains of Christmas', 'Permanent Marker', 'Rock Salt', 'Josefin Sans', 'Raleway', 'Lora', 'Merriweather', 'Bodoni Moda', 'Italiana', 'Tangerine', 'Allura', 'Alex Brush', 'Amatic SC', 'Orbitron', 'Audiowide', 'Press Start 2P', 'Concert One', 'Paytone One', 'Titan One', 'Changa One'];

  S.LANGS = LANGS;
  S.lang = code => BY[code] || BY[String(code).split('-')[0]] || BY.en;
  S.FONTS = F; S.FONT_WEIGHTS = W; S.FONTS_EXTRA = EXTRA_LATN;
  /* Font for a language and style; `pick` walks the alternatives so designs vary. */
  S.fontFor = (lang, style = 'body', pick = 0) => {
    const set = F[S.lang(lang).script] || F.Latn, list = set[style] || set.body; return list[pick % list.length];
  };
  /* Which script a piece of text is mostly written in: used to choose a fallback font for typed text. */
  const RANGES = [['Deva', /[\u0900-\u097F]/g], ['Beng', /[\u0980-\u09FF]/g], ['Guru', /[\u0A00-\u0A7F]/g], ['Gujr', /[\u0A80-\u0AFF]/g], ['Orya', /[\u0B00-\u0B7F]/g], ['Taml', /[\u0B80-\u0BFF]/g], ['Telu', /[\u0C00-\u0C7F]/g],
    ['Knda', /[\u0C80-\u0CFF]/g], ['Mlym', /[\u0D00-\u0D7F]/g], ['Sinh', /[\u0D80-\u0DFF]/g], ['Thai', /[\u0E00-\u0E7F]/g], ['Laoo', /[\u0E80-\u0EFF]/g], ['Tibt', /[\u0F00-\u0FFF]/g], ['Mymr', /[\u1000-\u109F]/g], ['Geor', /[\u10A0-\u10FF]/g],
    ['Ethi', /[\u1200-\u137F]/g], ['Khmr', /[\u1780-\u17FF]/g], ['Olck', /[\u1C50-\u1C7F]/g], ['Tfng', /[\u2D30-\u2D7F]/g], ['Mtei', /[\uABC0-\uABFF]/g], ['Thaa', /[\u0780-\u07BF]/g], ['Arab', /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/g],
    ['Hebr', /[\u0590-\u05FF]/g], ['Armn', /[\u0530-\u058F]/g], ['Cyrl', /[\u0400-\u04FF]/g], ['Grek', /[\u0370-\u03FF]/g], ['Kore', /[\uAC00-\uD7AF]/g], ['Jpan', /[\u3040-\u30FF]/g], ['Hans', /[\u4E00-\u9FFF]/g], ['Latn', /[A-Za-z\u00C0-\u024F]/g]];
  S.scriptOf = text => { let best = 'Latn', n = 0; for (const [s, r] of RANGES) { const c = (String(text).match(r) || []).length; if (c > n) { n = c; best = s; } } return best; };
  /* The full stops shared by the Indian scripts say nothing about which script a text is in. */
  S.scriptsIn = text => { const t = String(text).replace(/[\u0964\u0965]/g, ''); return RANGES.filter(([, r]) => { r.lastIndex = 0; return r.test(t); }).map(x => x[0]); };
  S.isRTL = text => ['Arab', 'Hebr', 'Thaa'].includes(S.scriptOf(text));
})(window.SmArt = window.SmArt || {});
