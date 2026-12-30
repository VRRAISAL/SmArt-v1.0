/* Colour sets and looks. A look says which scenes, colours and lettering suit an occasion.
   Colour row: name | ground | ground 2 (for gradients) | ink | a | b | c | d */
(function (S) {
  const T = `
party|#fff6e9||#2b1b3d|#ff3d68|#ffb400|#12b5a6|#3a7bff
partynight|#2a1458|#4b2288|#ffffff|#ff5f97|#ffd23f|#35d0ba|#6aa8ff
bubble|#ffe3ec||#5b1140|#f0317a|#ffb703|#5ec8e5|#a06cd5
sky|#cfeeff|#eefaff|#113a5c|#ff6a3d|#ffca28|#29a3d7|#66bb6a
jungle|#e8f6dc||#1c3b2a|#f06a22|#ffc83d|#2f9e5b|#2b7a9b
pop|#ffdf2b||#17131f|#ff2f6d|#00a7e1|#17131f|#ffffff
popmag|#f0246a|#d6006d|#ffffff|#ffdf2b|#17131f|#00c2d1|#ffffff
lime|#d9f04a||#141a10|#ff3d68|#141a10|#1f7ae0|#ffffff
gold|#1d1a2b|#2d2440|#fbe9bf|#e3b04b|#f6dc92|#8f2a45|#fff6db
royal|#5a0f2e|#7d1840|#ffeccb|#e9b04a|#ffd98a|#8e1d46|#fff5df
ivorygold|#fffaf0||#4a2b12|#a8741a|#e2bb62|#8e1d46|#2f6b55
blush|#fdeef0||#5e1f36|#d6456e|#f3a9b8|#c9972f|#5f8f6b
rosewood|#7b1e3a|#5b1029|#ffe9ea|#ffb3c1|#e9b45d|#f7d6dc|#ffffff
sage|#edf2e8||#2b3d30|#5f8258|#d99a6c|#c9b458|#b85c5c
marigold|#ffb61e||#5c1030|#c2183f|#ff7a00|#0f766e|#fff4d6
haldi|#fff0c4||#6b1232|#d81e5b|#f59e0b|#1f8a5b|#ff6b00
kumkum|#8f1230|#6b0b26|#fff0d0|#ffb52e|#ff7b2f|#f7d774|#ffffff
peacock|#064e5b|#04343f|#eafaf6|#f3b33d|#19b5a5|#7ed0c6|#e6577b
midnight|#14163a|#33246b|#fff4d8|#ffc64b|#ff6b8b|#5cc8ff|#9b8cff
diya|#3c0d2b|#6e1636|#fff0cf|#ffb52e|#e4572e|#f7d774|#ff8fab
emerald|#0b4a45|#082c33|#fdf3d7|#e8b84a|#2aa198|#ffe2a0|#ffffff
mintcrescent|#e3f2ea||#0c4038|#0f7a66|#cfa036|#7fbfa8|#ffffff
violet|#33205e|#1c1240|#fdf1d6|#f0c05a|#9c7be0|#ffd98a|#ffffff
berry|#8c1626|#650c1a|#fff6ea|#f0c868|#1f6b4a|#ffffff|#f3b5a5
pine|#0f4434|#08291f|#fdf6e6|#e04848|#e9c15d|#ffffff|#8cc3a8
frost|#bfe0f2|#eef8fd|#14344f|#c23440|#2c7a5a|#ffffff|#e0b04a
lunar|#b3111c|#7d0a14|#ffe9b8|#f6b93b|#7d0a14|#ffd98a|#ffffff
blossom|#fdf1f3||#5a1a2b|#d4202a|#f48fb1|#c9972f|#5a3a2e
lotusdawn|#fdf0e3|#fbdcd6|#57334b|#c94f7f|#f0a35c|#5a9b84|#ffffff
serene|#e6f1ee||#27443f|#3f8577|#e3a857|#d9678f|#ffffff
saffron|#ff9326|#ff7a1a|#3a1404|#ffffff|#7a1f0b|#ffd27a|#1c4f8f
khalsa|#123a73|#0b2550|#fff3dc|#ff9a1f|#ffd27a|#4d8fd6|#ffffff
holi|#ffffff||#3b1466|#e6007e|#ffb800|#00a0df|#39b54a
krishna|#0e3a66|#0b2550|#fff2cf|#f4b740|#18a999|#6fd0c5|#ffffff
shiva|#1d2b53|#3c4f86|#f3f6ff|#cfd8ff|#f0b94d|#7f93d6|#ffffff
harvest|#fff1cc||#5a2a0a|#d9480f|#e9a820|#4c8c3f|#8f1d3c
kerala|#fffdf4||#4c2a10|#b87d12|#e4572e|#3f8f3a|#ffd23f
calm|#f4f3ef||#2d2f33|#8a7442|#b9b4a5|#6b7a74|#ffffff
solemn|#1f2226|#2c3036|#f2efe8|#c9b27a|#6d7278|#a9b0ae|#ffffff
lilywhite|#e9eeea||#26352e|#5e7f6e|#b89b55|#c9d4cd|#ffffff
dawn|#ffd9a8|#ff9e80|#4a1d2f|#b8325f|#ffb52e|#ffffff|#c2447a
daybreak|#fff3d1|#ffe0a3|#4b3415|#d96a00|#ffce45|#6fbf73|#4aa8e0
night|#101a3f|#2a2e6e|#eef1ff|#ffd76a|#8da2ff|#b7c4ff|#ffffff
signal|#f4f4f2||#14171c|#e8251a|#14171c|#cfd4d8|#ffffff
cobalt|#1238d6|#0b27a0|#ffffff|#ffe45c|#7fa2ff|#ff5a4f|#ffffff
ink|#111214|#26272c|#ffffff|#ffe600|#ffffff|#ff3d68|#8b8f98
cleanblue|#ffffff||#0d2b52|#0a6ebd|#19b5a5|#e6f1fa|#ffb400
care|#e9f6f4||#0b3f45|#0b8793|#ff6f61|#bfe5e1|#ffffff
salered|#e4002b|#b80022|#ffffff|#ffe600|#111111|#ff6a3d|#ffffff
saleyellow|#ffe600||#111111|#e4002b|#111111|#ffffff|#00a0df
salenight|#17121f|#3a1236|#ffffff|#ff2f6d|#ffe600|#7b46c9|#ffffff
leafgreen|#e7f4df||#173a22|#2f7d3a|#f2b632|#9ccc83|#2b6cb0
deepgreen|#12492f|#0a2f1e|#f1fae4|#b8df83|#f2c14e|#3b8f45|#ffffff
aqua|#d7f1f7||#0b3a52|#0b7fae|#19b5a5|#7fd1e8|#ffb400
deepsea|#0a3d62|#062740|#eaf8ff|#5fcdf0|#ffd166|#1f7fb0|#ffffff
chalk|#244a3c|#1a382d|#fbfaf0|#ffd75e|#ff9b85|#9ad9b8|#ffffff
notebook|#fffdf3||#1f3c88|#e63946|#f4a300|#1f8a70|#6a4c93
chai|#3b2417|#25150c|#fbead2|#e6a15a|#c65d3b|#8f6b4e|#ffffff
cream|#fff5e4||#4a1c10|#d62828|#f77f00|#2a7f4f|#ffffff
spook|#2b1640|#4a1f5c|#ffe9c7|#ff7a1a|#8bd450|#7b46c9|#ffffff
autumn|#f9ead2||#4b2412|#c8511b|#e0a030|#7a8b3a|#8f2d2d
muertos|#2a0f45|#16082b|#fff3e0|#ff8c1a|#ff3d8b|#19c6b8|#ffd23f
babyblue|#e1f1fb||#264a66|#3f8fc2|#f7b267|#9fd3c7|#f4a6b8
babypink|#fdebf0||#6a2f48|#d95f88|#f7c873|#9ed2c6|#b79ced
silver|#e9ebee|#f7f8fa|#23283a|#6d7688|#a9b1c0|#c23b5a|#ffffff
grocer|#0f7a3d|#0a5c2d|#ffffff|#ffd21f|#e8251a|#ffffff|#0b3f20
leaf|#1f6b3a|#134a27|#ffffff|#ffd84d|#a6d96a|#ffffff|#0d331b
boardsky|#0b6fb8|#084f86|#ffffff|#ffe14d|#7fd1f5|#ffffff|#052f52
chilli|#c8102e|#8f0b20|#ffffff|#ffd21f|#ffffff|#1b1b1b|#5c0614
sea|#0a5c8a|#063c5c|#ffffff|#5fe0e6|#ffd166|#ffffff|#042a41
mithai|#b3124a|#7c0a32|#fff3d6|#ffc838|#ff7a1a|#ffffff|#520520
bake|#5b2f1a|#3a1c0e|#fff0d9|#ffb84d|#e4572e|#ffffff|#26110a
spice|#a01c14|#6b0f0a|#fff2d8|#ffb300|#ffffff|#1f1209|#470805
boardpop|#e6007e|#a8005c|#ffffff|#ffe600|#00a0df|#111111|#5c0033
cafe|#2f2019|#1a110d|#f7e6d0|#d9a066|#c65d3b|#ffffff|#0f0906
fruit|#ff6a13|#d64a00|#ffffff|#fff04d|#2f9e44|#ffffff|#6b2500
medic|#ffffff|#eef7f6|#0b3f45|#0b8f5a|#d92d2d|#0a6ebd|#e3f3f0
silk|#7a0f46|#4e082c|#ffe9c9|#f0b83c|#ff6fa3|#ffffff|#33041c
rose|#b3265e|#7d1640|#ffffff|#ffd3df|#ffcf5c|#ffffff|#530d2a
boardink|#17181c|#2b2d34|#ffffff|#ffcf2e|#e8251a|#ffffff|#000000
boardroyal|#1c1236|#35205e|#ffe9b0|#e9b84a|#c23b5a|#ffffff|#0c0719
power|#111111|#2a2a2a|#ffffff|#ffd400|#e8251a|#ffffff|#000000
tech|#0b1f4b|#071230|#ffffff|#19c8ff|#7cf29c|#ffffff|#040a1c
build|#f2a900|#d98f00|#17181c|#17181c|#c8102e|#ffffff|#8a5a00
wood|#4a2c17|#2f1a0c|#ffeccc|#e0a458|#7fb069|#ffffff|#1c0f06
corporate|#0d2b52|#071a35|#ffffff|#3fa9f5|#ffb400|#ffffff|#040f20
scholar|#123c8c|#0b2760|#ffffff|#ffcf2e|#e8251a|#ffffff|#071839
toy|#ffd21f|#ffb800|#17324d|#e8251a|#1f7ae0|#ffffff|#a86f00
cmyk|#ffffff|#f3f3f3|#111111|#e6007e|#00a0df|#ffe600|#dcdcdc
temple|#8a1c0e|#5a0f06|#ffeec2|#ffb52e|#ff7a1a|#ffffff|#3b0803`;
  const P = {};
  for (const l of T.trim().split('\n')) { const [name, bg, bg2, ink, a, b, c, d] = l.split('|'); P[name] = { name, bg, bg2: bg2 || bg, ink, a, b, c, d, dark: S.color.lum(bg) < .24, soft: S.color.mix(ink, bg, .28) }; }
  S.PALETTES = P;
  S.palette = p => (typeof p === 'object' && p ? { ...p, bg2: p.bg2 || p.bg, dark: S.color.lum(p.bg) < .24, soft: p.soft || S.color.mix(p.ink, p.bg, .28) } : P[p] || P.party);
  /* A full colour set from one or two brand colours. */
  S.paletteFrom = (main, second) => { const C = S.color, dark = C.lum(main) < .4, b = second || C.mix(main, '#ffc83d', .75); return S.palette({ name: 'brand', bg: main, bg2: C.dark(main, .28), ink: dark ? '#ffffff' : '#15161a', a: C.contrast(main, b) > 2.2 ? b : dark ? '#ffd84d' : '#15161a', b: dark ? C.light(main, .55) : C.dark(main, .45), c: dark ? '#ffffff' : '#ffffff', d: C.dark(main, .55) }); };

  /* Metal fills for lettering and lines. */
  S.FOILS = {
    gold: { type: 'linear', angle: 78, stops: [[0, '#fff4c9'], [.3, '#f3c654'], [.5, '#c48a1c'], [.68, '#f9dc7e'], [1, '#e2ab3a']] }, golddark: { type: 'linear', angle: 78, stops: [[0, '#c9952b'], [.4, '#8a5c0e'], [.62, '#d8a83c'], [1, '#8f6212']] },
    silver: { type: 'linear', angle: 78, stops: [[0, '#ffffff'], [.35, '#c6ccd6'], [.52, '#8b93a3'], [.7, '#eef1f5'], [1, '#b4bbc7']] }, silverdark: { type: 'linear', angle: 78, stops: [[0, '#8d95a5'], [.45, '#4d5566'], [.62, '#a7afbd'], [1, '#5b6375']] }, rose: { type: 'linear', angle: 78, stops: [[0, '#ffe5dc'], [.35, '#eaa491'], [.52, '#b86b5b'], [.7, '#f8cdbf'], [1, '#d98d7c']] }, copper: { type: 'linear', angle: 78, stops: [[0, '#ffd9b0'], [.35, '#d98b4a'], [.52, '#94501f'], [.7, '#f0b57c'], [1, '#c07333']] },
    sunset: { type: 'linear', angle: 90, stops: [[0, '#ffd23f'], [.55, '#ff6b35'], [1, '#d6006d']] }, ocean: { type: 'linear', angle: 90, stops: [[0, '#7ee8fa'], [.6, '#1f8fd6'], [1, '#12357e']] }, candy: { type: 'linear', angle: 20, stops: [[0, '#ff3d8b'], [.5, '#ffb703'], [1, '#19c6b8']] }, leaf: { type: 'linear', angle: 90, stops: [[0, '#c7f27a'], [1, '#1f8a4c']] }
  };

  /* look: scenes | colours | title style | mood | stickers | icons for patterns */
  const L = `
birthday|balloons,confetti,burstparty,cakes|party,bubble,sky,partynight,popmag|kids|fun|birthday-cake balloon party-popper wrapped-gift cupcake partying-face clinking-glasses|balloon gift cake confetti star heart
kids|balloons,cakes,cloudland,confetti|sky,bubble,jungle,party|kids|fun|teddy-bear birthday-cake balloon unicorn lollipop cupcake rainbow rocket kite t-rex|balloon star rocket gift ice-cream puzzle-piece
pop|burstparty,confetti,bold,halftone|pop,popmag,lime,partynight|display|bold|party-popper musical-notes headphone star-struck fire hundred-points microphone smiling-face-with-sunglasses|music-notes star lightning heart confetti
party|confetti,burstparty,fireworks,gilded|partynight,party,gold,popmag|display|bold|clinking-glasses bottle-with-popping-cork party-popper birthday-cake crown trophy|star confetti crown wine champagne
gold|gilded,floral,mandala,frame|gold,royal,ivorygold,emerald|serif|royal|crown bouquet clinking-glasses birthday-cake glowing-star|crown star diamond
silver|gilded,floral,frame|silver,midnight,blush|serif|royal|ring bouquet clinking-glasses white-heart|heart star diamond
wedding|floral,wreath,mandala,toran,gilded|blush,ivorygold,royal,rosewood,sage|script|royal|ring bouquet heart-with-ribbon couple-with-heart dove lotus|heart flower-lotus flower
love|hearts,floral,wreath,bold|blush,rosewood,bubble,popmag|script|love|red-heart rose love-letter heart-with-arrow two-hearts teddy-bear kiss-mark|heart heart-straight
baby|cloudland,wreath,balloons|babyblue,babypink,sage,sky|kids|soft|baby teddy-bear baby-bottle footprints hatching-chick balloon baby-angel|baby baby-carriage star heart
hindu|toran,mandala,templeview,rangoli,diyas|haldi,kumkum,marigold,royal,peacock|display|festive|diya-lamp lotus hindu-temple peacock elephant bell coconut folded-hands|om flower-lotus
diwali|diyas,toran,rangoli,fireworks|diya,midnight,kumkum,peacock|display|festive|diya-lamp fireworks sparkler red-paper-lantern wrapped-gift sparkles|flower-lotus star
navaratri|mandala,toran,rangoli,templeview|kumkum,marigold,royal,peacock|display|festive|drum lotus lion diya-lamp hibiscus|flower-lotus star
rakhi|mandala,floral,toran|haldi,blush,marigold,peacock|display|festive|wrapped-gift lotus ribbon heart-with-ribbon|flower-lotus heart
shiva|moonrise,mandala,templeview|shiva,peacock,midnight|display|calm|crescent-moon om snow-capped-mountain bell|om moon
krishna|feathers,mandala,moonrise|krishna,peacock,haldi|display|festive|peacock pot-of-food cow-face lotus|flower-lotus
holi|splash,burstparty,confetti|holi,pop,haldi|kids|fun|droplet balloon partying-face|drop heart star
onam|pookalam,palms,toran|kerala,haldi,marigold|display|festive|hibiscus sunflower lotus elephant|flower flower-lotus
harvest|harvest,sunny,toran|harvest,haldi,leafgreen,saffron|display|festive|sheaf-of-rice kite sun cow-face pot-of-food coconut|grains sun flower
bonfire|bonfire,fireworks|chai,midnight,kumkum|display|festive|fire peanuts drum|fire
sun|sunny,harvest,diyas|saffron,dawn,haldi|display|festive|sun sunrise banana|sun
sikh|emblem:khanda,floral,mandala|khalsa,saffron,ivorygold|display|calm|khanda folded-hands|khanda
muslim|crescent,lanternnight,mandala|emerald,violet,mintcrescent,midnight|serif|royal|mosque crescent-moon star-and-crescent red-paper-lantern prayer-beads|star-and-crescent mosque
christian|emblem:cross,floral,sunny|ivorygold,lilywhite,krishna|serif|calm|church dove latin-cross bell candle|cross church
christmas|snow,baubles,frame|berry,pine,frost|script|festive|christmas-tree santa-claus wrapped-gift snowman bell deer snowflake|star snowflake gift
easter|floral,sunny,cloudland|leafgreen,babypink,ivorygold|serif|soft|rabbit-face hatching-chick egg tulip latin-cross|egg flower-tulip
jewish|emblem:star-of-david,gilded,frame|cleanblue,krishna,gold|serif|calm|star-of-david menorah bread|star-of-david
lunar|blossom,paperlanterns,mandala|lunar,blossom,gold|display|festive|red-envelope dragon moon-cake red-paper-lantern firecracker|star flower
moon|moonrise,paperlanterns|midnight,violet,lunar|serif|calm|full-moon moon-cake red-paper-lantern rabbit-face|moon star
lotus|lotuspond,emblem:dharmachakra,moonrise|lotusdawn,serene,krishna|serif|calm|lotus person-in-lotus-position dove peace-symbol|flower-lotus
newyear|fireworks,confetti,gilded,bold|midnight,gold,partynight,cobalt|display|bold|party-popper clinking-glasses fireworks sparkles alarm-clock|star confetti champagne
halloween|halloween|spook|display|fun|jack-o-lantern ghost bat spider-web candy|moon
autumn|leafy,harvest,frame|autumn,harvest|serif|soft|maple-leaf fallen-leaf turkey sheaf-of-rice sunflower|leaf acorn
muertos|floral,mandala,papelpicado|muertos|display|festive|candle rose blossom|flower
patriotic|flag,flagtop,bold|cleanblue,ivorygold,midnight|display|bold|star trophy|star flag
floral|floral,wreath,leafy,blossom|blush,sage,ivorygold,babypink|script|soft|bouquet tulip cherry-blossom rose sunflower|flower flower-tulip
care|pattern,bold,geo|care,cleanblue,sky|body|modern|health-worker stethoscope red-heart pill drop-of-blood adhesive-bandage|heartbeat first-aid pill stethoscope heart
work|geo,bold,pattern,gilded|signal,cobalt,ink,cleanblue|body|modern|trophy rocket briefcase chart-increasing handshake bullseye|briefcase trophy rocket-launch star
school|chalkboard,pattern,notebook|chalk,notebook,sky,cobalt|kids|fun|graduation-cap books pencil school trophy globe-showing-asia-australia microscope|pencil book-open graduation-cap globe star flask
memorial|serene,candles,lilies,frame|calm,solemn,lilywhite|serif|memorial|candle dove white-flower lotus|flower-lotus
morning|sunrise,sunny,leafy|dawn,daybreak,sky,leafgreen|script|soft|sun hot-beverage sunflower tulip butterfly|sun coffee flower
night|moonrise,starry|night,midnight,violet|script|soft|crescent-moon glowing-star sleeping-face|moon star
motivation|bold,sunrise,geo,halftone|ink,cobalt,pop,dawn,signal|display|bold|rocket fire trophy flexed-biceps bullseye snow-capped-mountain|lightning star rocket-launch
nature|leafy,palms,sunrise|leafgreen,deepgreen,serene|serif|soft|deciduous-tree seedling herb globe-showing-europe-africa butterfly|leaf tree plant
water|waves,sunny,geo|aqua,deepsea|display|soft|droplet water-wave dolphin beach-with-umbrella|drop
opening|burstparty,toran,confetti,gilded|marigold,popmag,gold,cobalt,haldi|display|bold|party-popper confetti-ball shopping-bags ribbon|storefront confetti star
sale|sale,bold,halftone,pattern|salered,saleyellow,salenight,popmag|display|sale|shopping-bags fire money-bag megaphone|seal-percent tag shopping-bag percent
fashion|bold,floral,geo|ink,blush,rosewood,sage|serif|modern|dress sari handbag high-heeled-shoe lipstick sunglasses|dress handbag diamond high-heel
food|pattern,bold,geo|cream,chai,leafgreen,salered|display|modern|pot-of-food curry-rice pizza hamburger cooked-rice hot-beverage|fork-knife bowl-steam pizza coffee chef-hat hamburger`;
  S.LOOKS = {};
  for (const l of L.trim().split('\n')) { const [id, scenes, pals, title, mood, stick, icons] = l.split('|'); S.LOOKS[id] = { id, scenes: scenes.split(','), pals: pals.split(','), title, mood, stickers: stick.split(' '), icons: icons.split(' ') }; }
})(window.SmArt = window.SmArt || {});
