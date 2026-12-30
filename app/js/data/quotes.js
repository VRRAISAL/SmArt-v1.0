/* Sayings for quote pictures. "By" is given only where the source is certain and out of copyright; "proverb" marks old unsigned sayings;
   lines without a name were written for SmArt. Row: topics | words | by */
(function (S) {
  const Q = {
    en: `kindness|No act of kindness, no matter how small, is ever wasted.|Aesop
work success|Slow but steady wins the race.|Aesop
work success|Well done is better than well said.|Benjamin Franklin
health|An ounce of prevention is worth a pound of cure.|Benjamin Franklin
health morning|Early to bed and early to rise, makes a man healthy, wealthy and wise.|Benjamin Franklin
hope|Hope is the thing with feathers that perches in the soul.|Emily Dickinson
hope nature|If winter comes, can spring be far behind?|Percy Bysshe Shelley
beauty art|A thing of beauty is a joy for ever.|John Keats
love|Love all, trust a few, do wrong to none.|William Shakespeare
love|Love looks not with the eyes, but with the mind.|William Shakespeare
life|All the world’s a stage, and all the men and women merely players.|William Shakespeare
truth|This above all: to thine own self be true.|William Shakespeare
love memory|’Tis better to have loved and lost than never to have loved at all.|Alfred, Lord Tennyson
courage success|To strive, to seek, to find, and not to yield.|Alfred, Lord Tennyson
courage freedom|Where the mind is without fear and the head is held high.|Rabindranath Tagore
courage success|Arise! Awake! And stop not till the goal is reached.|Swami Vivekananda
courage|The only thing we have to fear is fear itself.|Franklin D. Roosevelt
nature|I wandered lonely as a cloud that floats on high o’er vales and hills.|William Wordsworth
work promise|The woods are lovely, dark and deep, but I have promises to keep.|Robert Frost
journey success|A journey of a thousand miles begins with a single step.|Laozi
learning|Practice makes perfect.|proverb
friendship|A friend in need is a friend indeed.|proverb
hope|Every cloud has a silver lining.|proverb
work|Many hands make light work.|proverb
time|A stitch in time saves nine.|proverb
friendship|A true friend hears the words you did not say.|
friendship|Good friends turn a small tea into a long evening.|
friendship|Distance is only a number when the friendship is real.|
friendship|We grew older. Our jokes did not.|
success work|Dream it. Plan it. Do it. Then help someone else do it.|
success work|Big results are small efforts that nobody saw.|
success|The first customer believed in you. Work for the next hundred.|
success courage|You do not need a perfect start. You need today.|
success learning|Lose once and you learn twice.|
success work|Let your work be loud and your words be kind.|
mother|My first home had a heartbeat. It was my mother.|
mother|A mother remembers your first step and never tires of the rest.|
mother|Before I had words, she already understood me.|
father|A father says little, carries much and never keeps count.|
father|His hands were rough so that my path could be smooth.|
family|Family is where the noise feels like peace.|
family|One table, many plates, one heart.|
brother sister|We fought over everything, except standing up for each other.|
wife husband love|I would choose you again, on the busiest Monday of my life.|
love|Love is remembering how the other one takes their tea.|
love|You are my favourite ordinary day.|
life|Collect mornings, not things.|
life|Be the person your grandmother is proud of.|
life|Smile first. The world is shy.|
life time|One day or day one. You decide.|
life|Simple food, honest work, sound sleep.|
teacher learning|A teacher lights a lamp and never asks how far the light has gone.|
learning|Read a page a day and the year becomes a library.|
learning kids|Ask one more question. That is how clever people are made.|
kids|You are small, but your ideas are not.|
kids|Try, giggle, try again.|
kindness|Speak gently. Everyone is carrying something.|
kindness|Leave a place a little better, and a person a little lighter.|
nature|Plant a tree whose shade you may never sit in.|
nature|The river does not hurry, yet it reaches the sea.|
nature water|Save the drop today, or search for it tomorrow.|
health|Your body listens to everything your habits say.|
health|A walk, a laugh, a glass of water. Begin there.|
courage|Be brave for one minute more.|
courage|Fear knocked. Hope opened the door. Nobody was there.|
morning|Good morning. The day has not met anyone like you yet.|
morning|New sun, clean page, same strong you.|
night|Put the day down. It will manage without you till morning.|
faith peace|When you cannot see the path, hold on to the prayer.|
faith|God counts the tears that nobody noticed.|
peace|Peace begins when we stop needing to win.|
memory|Gone from our sight, never from our table.|
memory|Some lamps go out, and still the room stays bright.|
business|Honest weight, fair price, warm smile.|
business|People come for the product and return for the person.|
women|She was told she could not, so she quietly did.|
elders|Grey hair is a library with a smile.|
festival|Light one lamp for your home and one for your neighbour.|`,
    sa: `truth|सत्यमेव जयते|मुण्डकोपनिषद्
family world peace|वसुधैव कुटुम्बकम्|महोपनिषद्
learning|विद्या ददाति विनयम्|हितोपदेश
work success|कर्मण्येवाधिकारस्ते मा फलेषु कदाचन|भगवद्गीता
mother father teacher|मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव|तैत्तिरीयोपनिषद्
work yoga health|योगः कर्मसु कौशलम्|भगवद्गीता
hope faith|तमसो मा ज्योतिर्गमय|बृहदारण्यकोपनिषद्
peace|सर्वे भवन्तु सुखिनः । सर्वे सन्तु निरामयाः|`,
    hi: `time work|काल करे सो आज कर, आज करे सो अब।|कबीर
work hope|धीरे-धीरे रे मना, धीरे सब कुछ होय।|कबीर
life kindness|बुरा जो देखन मैं चला, बुरा न मिलिया कोय।|कबीर
love learning|ढाई आखर प्रेम का, पढ़े सो पंडित होय।|कबीर
success|जहाँ चाह, वहाँ राह।|proverb
friendship family|एकता में बल है।|proverb
health|पहला सुख निरोगी काया।|proverb
work|कर्म ही पूजा है।|proverb
work success|बूँद-बूँद से घड़ा भरता है।|proverb`,
    te: `work success|కష్టే ఫలి|proverb
friendship family|ఐకమత్యమే మహాబలం|proverb
health|ఆరోగ్యమే మహాభాగ్యం|proverb
country people|దేశమంటే మట్టి కాదోయ్, దేశమంటే మనుషులోయ్|గురజాడ అప్పారావు
work success|సాధనమున పనులు సమకూరు ధరలోన|వేమన
kindness|మానవ సేవే మాధవ సేవ|proverb`,
    ta: `world peace family|யாதும் ஊரே யாவரும் கேளிர்|கணியன் பூங்குன்றனார்
learning|கற்க கசடறக் கற்பவை கற்றபின் நிற்க அதற்குத் தக|திருக்குறள் 391
work success|முயற்சி திருவினை ஆக்கும்|திருக்குறள் 616
love faith|அன்பே சிவம்|திருமூலர்
friendship family|ஒற்றுமையே வலிமை|proverb`,
    kn: `work|ಕಾಯಕವೇ ಕೈಲಾಸ|ಬಸವಣ್ಣ
kindness faith|ದಯವೇ ಧರ್ಮದ ಮೂಲವಯ್ಯಾ|ಬಸವಣ್ಣ
health|ಆರೋಗ್ಯವೇ ಭಾಗ್ಯ|proverb`,
    ml: `friendship family|ഐക്യമത്യം മഹാബലം|proverb
health|ആരോഗ്യമാണ് ഏറ്റവും വലിയ സമ്പത്ത്|proverb`,
    mr: `friendship kindness|एकमेकां साहाय्य करू, अवघे धरू सुपंथ|संत तुकाराम
work success|प्रयत्नांती परमेश्वर|proverb
nature|वृक्षवल्ली आम्हां सोयरीं वनचरें|संत तुकाराम`,
    gu: `peace family|સંપ ત્યાં જંપ|proverb
health|પહેલું સુખ તે જાતે નર્યા|proverb`,
    bn: `people peace|সবার উপরে মানুষ সত্য, তাহার উপরে নাই|চণ্ডীদাস
friendship family|একতাই বল|proverb
courage|চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির|রবীন্দ্রনাথ ঠাকুর`,
    pa: `faith success|ਮਨਿ ਜੀਤੈ ਜਗੁ ਜੀਤੁ|ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ
work kindness|ਕਿਰਤ ਕਰੋ, ਨਾਮ ਜਪੋ, ਵੰਡ ਛਕੋ|`,
    ur: `courage success|ہمتِ مرداں، مددِ خدا|proverb
friendship family|اتفاق میں برکت ہے|proverb`,
    ar: `hope faith|الصبر مفتاح الفرج|proverb
work success|من جدّ وجد، ومن زرع حصد|proverb
time|الوقت كالسيف إن لم تقطعه قطعك|proverb`,
    fa: `learning|توانا بود هر که دانا بود|فردوسی
people peace|بنی‌آدم اعضای یکدیگرند|سعدی`,
    es: `success courage|Querer es poder.|proverb
friendship|Quien tiene un amigo, tiene un tesoro.|proverb`,
    fr: `work success|Petit à petit, l’oiseau fait son nid.|proverb
success|Vouloir, c’est pouvoir.|proverb`,
    de: `learning work|Übung macht den Meister.|proverb
time|Morgenstund hat Gold im Mund.|proverb`,
    pt: `work success|Água mole em pedra dura, tanto bate até que fura.|proverb`,
    it: `work life|Chi va piano va sano e va lontano.|proverb`,
    ru: `friendship|Старый друг лучше новых двух.|proverb
work|Без труда не вытащишь и рыбку из пруда.|proverb`,
    tr: `work success|Damlaya damlaya göl olur.|proverb`,
    zh: `journey success|千里之行，始于足下。|老子
learning|三人行，必有我师焉。|孔子
success|有志者事竟成|proverb`,
    ja: `courage success|七転び八起き|proverb
friendship life|一期一会|proverb
work|継続は力なり|proverb`,
    ko: `success|시작이 반이다|proverb
friendship family|백지장도 맞들면 낫다|proverb`,
    id: `work success|Sedikit demi sedikit, lama-lama menjadi bukit.|proverb`,
    sw: `work success|Haba na haba hujaza kibaba.|proverb`,
    vi: `work success|Có công mài sắt, có ngày nên kim.|proverb`,
    th: `work success|ความพยายามอยู่ที่ไหน ความสำเร็จอยู่ที่นั่น|proverb`
  };
  const all = Object.entries(Q).flatMap(([lang, t]) => t.split('\n').map(l => { const [topics, words, by] = l.split('|'); return { lang, topics: topics.split(' '), t: words, by: by === 'proverb' ? '' : by || '', old: by === 'proverb' }; }));
  S.QUOTES = all; S.QUOTE_TOPICS = [...new Set(all.filter(q => q.lang === 'en').flatMap(q => q.topics))];
  /* Best matches first: the person's language, then Sanskrit for Indian readers, then English. */
  S.quotesFor = (q = '', lang = 'en', aud) => {
    const w = q.toLowerCase().split(/[^a-z\p{L}]+/u).filter(x => x.length > 2), alias = { friends: 'friendship', friend: 'friendship', mom: 'mother', mum: 'mother', amma: 'mother', dad: 'father', motivation: 'success', inspiration: 'success', hard: 'work', study: 'learning', education: 'learning', god: 'faith', prayer: 'faith', brave: 'courage', happy: 'life', happiness: 'life', trees: 'nature', death: 'memory', miss: 'memory', shop: 'business', good: 'morning', child: 'kids', children: 'kids', woman: 'women' }, T = w.flatMap(x => [x, alias[x]]).filter(Boolean), indic = ['hi', 'te', 'ta', 'kn', 'ml', 'mr', 'gu', 'bn', 'pa', 'or', 'ne', 'sa', 'as'].includes(lang);
    const score = x => (x.lang === lang ? 40 : x.lang === 'sa' && indic ? 24 : x.lang === 'en' ? 20 : -99) + (T.length ? (x.topics.some(t => T.includes(t)) ? 30 : 0) + (x.by && T.some(t => x.by.toLowerCase().includes(t)) ? 60 : 0) + (T.some(t => x.t.toLowerCase().includes(t)) ? 14 : 0) : 0) + (aud === 'kids' && x.topics.includes('kids') ? 20 : 0) - (S.hash(x.t + q) % 10) / 2; return all.map(x => [score(x), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  };
})(window.SmArt = window.SmArt || {});
