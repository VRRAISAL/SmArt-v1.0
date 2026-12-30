/* Kinds of photography. Each row steers the online search, what a picture maker is asked to paint, and a small preview scene;
   techniques and styles with an effect can also be tried on the person's own photo.
   id | name | what it is | search words | asked of a picture maker | preview: ground, ground 2, stickers | effect */
(function (S) {
  const T = {
    Genres: `
portrait|Portrait|One person, their face and mood|portrait person|close portrait, eyes in sharp focus, soft window light|#e9c7a8,#a9714b,woman|
family|Family|People together, close and relaxed|happy family together|warm family photograph outdoors, natural smiles|#bfe3c0,#6fa66f,family house-with-garden|
baby|Baby|Newborns and first milestones|baby newborn|newborn wrapped in soft blanket, pastel light|#fde3ea,#e9a9bd,baby teddy-bear|
wedding|Wedding|The day, the couple, the details|wedding couple ceremony|wedding couple, golden light, shallow depth of field|#fbe7ec,#d88aa0,couple-with-heart bouquet|
event|Event|Parties, functions and stages|event crowd celebration|lively event with stage lights and crowd|#3b1f5e,#8f3a8f,party-popper microphone|
festival|Festival|Lights, colours and rituals|festival celebration|festival lights and colours, joyful crowd|#5a0f2e,#c8501e,diya-lamp sparkler|
street|Street|Everyday life as it happens|street life city people|candid street scene, strong shadows, passers-by|#c9b79c,#6f6250,bicycle auto-rickshaw|
documentary|Documentary|True stories told in pictures|documentary people work|honest documentary photograph, available light|#a9a294,#4d4a44,person-wearing-turban books|
news|News|One frame that explains an event|press news event|photojournalism, decisive moment, wide angle|#b8c1c9,#4c5964,television camera|
travel|Travel|Places, people and roads|travel landmark|travel photograph of a famous place at sunrise|#8fd0ef,#f3b562,airplane globe-showing-asia-australia|
landscape|Landscape|Wide land under a big sky|landscape mountains valley|wide landscape, layered hills, dramatic sky|#8cc6ea,#5a9a55,snow-capped-mountain evergreen-tree|
sea|Sea and coast|Water, waves and shore|sea coast waves|seascape with smooth waves and rocks at dawn|#7cc6e0,#1d6f9c,ship water-wave|
nature|Nature|Plants, weather and quiet places|forest nature green|quiet forest with light through the leaves|#bfe3a6,#2f7a3f,deciduous-tree herb|
flower|Flowers|Petals, colour and pattern|flower close up|single flower close up, soft background|#f7d9e6,#79b47a,lotus|
wildlife|Wildlife|Wild animals where they live|wildlife animal wild|wild animal in its habitat, long lens, eye contact|#e6c98a,#8a6a2d,tiger|
bird|Birds|Feathers, flight and patience|bird flying|bird in flight, wings spread, clean sky|#a9d8f2,#5f9fc8,peacock|
pet|Pets|Animals of the house, with character|pet dog cat portrait|playful pet portrait, bright eyes, studio colour|#ffd98a,#f0a040,dog-face cat-face|
food|Food|Dishes that make you hungry|food dish table|plated food from above, side light, fresh herbs|#f0d2a6,#b5651d,curry-rice|
product|Product|One item, clean and exact|product studio white background|product on seamless background, softbox light, crisp edges|#f1f2f5,#b9c2cf,lipstick|
still|Still life|Objects arranged with care|still life objects|still life on a wooden table, painterly light|#8a6f5a,#3a2a22,amphora tangerine|
fashion|Fashion|Clothes, attitude and shape|fashion model clothing|fashion photograph, bold pose, strong colour|#e8d5f5,#8a4fb0,sari high-heeled-shoe|
beauty|Beauty|Skin, make-up and hair|beauty makeup face|beauty close up, even light, clean skin tones|#fbd5d5,#d98383,nail-polish lipstick|
sport|Sport|Speed, effort and winning|sport action athlete|athlete in motion, frozen at the peak, stadium light|#a7e0a0,#2e8b3d,cricket-game soccer-ball|
adventure|Adventure|Climbs, rides and open air|adventure outdoor climbing|adventurer on a ridge, vast view, morning mist|#b9d4e8,#6a7f8f,camping backpack|
architecture|Architecture|Buildings, lines and light|architecture building|modern building, clean lines, blue sky|#cfe0ee,#7d8fa3,office-building hotel|
interior|Interiors and homes|Rooms and houses to show or sell|interior living room|bright interior, wide lens, tidy room|#f2e6d5,#c2a581,couch-and-lamp|
city|City|Skylines and busy streets|city skyline|city skyline at dusk, lit windows|#ffb48a,#3a3f73,office-building department-store|
heritage|Heritage|Temples, forts and old towns|temple fort heritage monument|ancient temple, carved stone, early light|#f4c27a,#9a5b2a,hindu-temple|
night|Night|The world after dark|night lights city|night scene, glowing lights, deep blue sky|#141a45,#3c2f6b,crescent-moon house|
astro|Night sky|Stars, moon and planets|milky way stars night sky|milky way over a dark horizon, sharp stars|#0b1030,#27205a,full-moon glowing-star|
aerial|From the air|Drone and aeroplane views|aerial drone view|aerial view straight down, patterns of land|#9ccf8a,#4f8f5a,airplane|
underwater|Under water|Fish, divers and blue light|underwater fish coral|underwater scene, sun rays, coral and fish|#3fb6d8,#0a4f86,tropical-fish dolphin|
weather|Weather|Storms, rain, snow and mist|storm rain lightning|dramatic storm clouds, single beam of light|#8a97a8,#39434f,cloud high-voltage|
vehicle|Cars and bikes|Machines, shine and speed|car motorcycle|car on an open road, low angle, glossy paint|#d5dbe3,#4a5564,automobile motorcycle|
music|Music and stage|Performers and stage light|concert singer stage|singer on stage, coloured haze, backlight|#4a1360,#c02a8a,guitar musical-notes|
business|Business|Teams, offices and leaders|business team office|professional team in a bright office|#dfe8f2,#5d7fa8,briefcase handshake|
farm|Farm and village|Fields, harvest and village days|farm village harvest field|farmer in a green field at harvest, soft sun|#f7d774,#6c9a3b,tractor sheaf-of-rice|
science|Science|Tiny, technical and exact|science laboratory microscope|scientific close up, precise detail, dark field|#cfeae6,#2f7f7a,microscope|
fineart|Fine art|A picture made as art|fine art photography|fine art photograph, simple form, gallery mood|#e6e2da,#8f8878,artist-palette|
abstract|Abstract|Shape and colour without a subject|abstract pattern colour|abstract shapes of light and colour|#ff8fa3,#5b5bd6,candy|`,
    Styles: `
candid|Candid|Unposed, caught as it happened|candid|candid unposed moment, natural light|#ffe3b8,#f3a65a,person-running|normal
minimal|Minimal|One subject, lots of empty space|minimal simple|minimal composition, single subject, large empty space|#f3f3f1,#dcdcd8,balloon|minimal
bw|Black and white|Only light, shade and form|black and white|black and white photograph, rich greys|#dddddd,#333333,camera|bw
vintage|Vintage film|Old film colours and grain|vintage film retro|vintage film look, faded colour, soft grain|#e8cfa0,#8c6a3f,radio|film
highkey|High key|Very bright and airy|high key bright white|high key, bright white background, almost no shadow|#ffffff,#e8eef5,feather|highkey
lowkey|Low key|Mostly dark, one light|low key dark portrait|low key, dark background, single side light|#1a1a1f,#4a3a2a,candle|lowkey
moody|Moody|Deep, quiet, cool colours|moody dark forest|moody muted colours, mist, cool shadows|#44535c,#1f2a30,evergreen-tree owl|moody
airy|Bright and airy|Soft light and pale colours|bright airy light|bright and airy, pastel, soft window light|#fdf6ee,#f4d9d0,tulip|airy
vivid|Vivid colour|Strong colour, high energy|vibrant colourful|vivid saturated colours, bold contrast|#ff5fa2,#ffc83d,rainbow|vivid
pastel|Pastel|Gentle, chalky colours|pastel colours|pastel palette, gentle light|#fbd9e5,#cfe4f7,cupcake|pastel
cinema|Cinematic|Looks like a film scene|cinematic film scene|cinematic still, teal and amber grading, widescreen|#0f3a4c,#d98a4e,clapper-board|cinema
surreal|Surreal|Dreamlike and impossible|surreal dream|surreal dreamlike scene, floating objects|#b6a4f0,#f6b3d0,spouting-whale balloon|dream
flatlay|Flat lay|Things arranged and shot from above|flat lay objects top view|flat lay from directly above, tidy arrangement|#f1e3d3,#d9bfa3,watch glasses|normal
mono|One colour|Everything in shades of one colour|monochrome colour|monochrome, shades of a single colour|#bcd4ff,#2d4fae,blue-heart|mono`,
    Techniques: `
long|Long exposure|Moving things turn to silk|long exposure light trails|long exposure, silky water, light trails|#1b2350,#f08a3c,automobile|trails
bokeh|Soft background|Sharp subject, blurred lights behind|bokeh background blur|shallow depth of field, creamy bokeh lights|#3a2a55,#e39a5b,clinking-glasses|bokeh
panning|Panning|Subject sharp, background streaked|panning motion cyclist|panning shot, streaked background, sharp subject|#b5cbd8,#6f8796,person-biking|panning
freeze|Freeze frame|Fast action stopped dead|high speed splash|high speed photograph, frozen splash, droplets|#d7eefa,#58a6d0,droplet|crisp
double|Double exposure|Two pictures in one|double exposure|double exposure, silhouette filled with a forest|#e9ede9,#5a7a68,evergreen-tree|double
hdr|HDR|Detail in both dark and bright parts|hdr landscape|high dynamic range, detail in shadows and sky|#ffb566,#2f5d8a,sunset|hdr
panorama|Panorama|A very wide view|panorama wide view|ultra wide panorama|#a6d3ee,#6f9f6a,snow-capped-mountain|wide
lightpaint|Light painting|Drawing with a torch in the dark|light painting|light painting, glowing trails in darkness|#0c0f26,#2a1a4a,light-bulb|paint
golden|Golden hour|Low warm sun before evening|golden hour sunlight|golden hour, low warm sun, long shadows|#ffcf7d,#e8803a,sunrise|golden
blue|Blue hour|Deep blue just after sunset|blue hour city|blue hour, deep blue sky, first lights|#5b7fd0,#1b2a63,ship|blue
backlight|Backlight|Light from behind, glowing edges|backlit sun flare|backlit subject, rim light, gentle flare|#ffe2a8,#c97b3b,sun|flare
silhouette|Silhouette|A dark shape on a bright sky|silhouette sunset|silhouette against a glowing sky|#ffb35c,#7a2a4a,camel|silhouette
tilt|Tilt-shift|Real places that look like toys|tilt shift miniature|tilt shift miniature effect, tiny town|#b8dfa8,#7fb0d8,house bus|tilt
macro|Macro|Tiny things, very large|macro close up insect|extreme macro, tiny details, soft background|#d9efb0,#7fae4a,lady-beetle|macro
infrared|Infrared|White leaves and dark skies|infrared trees|infrared photograph, white foliage, dark sky|#f3d7e2,#5d3a5a,deciduous-tree|infrared
reflection|Reflection|A mirror in water or glass|reflection water mirror|perfect reflection in still water|#a8d8ea,#3f7ea0,swan|mirror
splittone|Split tone|One colour in shade, one in light|split toning|split toned photograph, warm light and cool shade|#2a4a6a,#f0b080,crescent-moon|split
startrail|Star trails|Stars drawn as circles|star trails|star trails circling over a dark hill|#0a0f2c,#1e2b5a,star|stars
weatherfx|Rain and mist|Weather that sets the mood|rain mist window|rain on a window, soft lights behind|#7f93a6,#46586a,umbrella-with-rain-drops|rain
symmetry|Symmetry|Both sides match exactly|symmetry architecture|perfect symmetry, centred composition|#eadcc6,#a98b63,kaaba|symmetry`
  };
  S.PHOTO_TYPES = Object.entries(T).flatMap(([group, t]) => t.trim().split('\n').map(l => { const [id, name, gist, find, ask, look, fx] = l.split('|'), p = look.split(','); return { id, name, gist, group, find, ask, a: p[0], b: p[1], stickers: (p[2] || '').split(' ').filter(Boolean), fx: fx || '' }; }));
  S.photoType = id => S.PHOTO_TYPES.find(t => t.id === id);
  /* A preview for every kind: the subject in its own light, seen through a camera's viewfinder. */
  S.photoPreview = async (id, size = 220) => {
    const t = S.photoType(id), w = size, h = Math.round(size * .75), cv = S.canvas(w, h), c = cv.getContext('2d', { willReadFrequently: true }), g = c.createLinearGradient(0, 0, 0, h), r = S.rng(S.hash(id)); g.addColorStop(0, t.a); g.addColorStop(1, t.b); c.fillStyle = g; c.fillRect(0, 0, w, h); const dark = S.color.lum(t.b) < .2;
    for (let i = 0; i < 9; i++) { const R = h * (.05 + r() * .16), x = r() * w, y = r() * h * .75, q = c.createRadialGradient(x, y, R * .5, x, y, R); q.addColorStop(0, S.color.alpha(S.color.light(t.a, .55), dark ? .3 : .34)); q.addColorStop(1, S.color.alpha(t.a, 0)); c.fillStyle = q; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); } c.fillStyle = S.color.alpha(S.color.dark(t.b, .35), .35); c.beginPath(); c.ellipse(w / 2, h * 1.02, w * .72, h * .26, 0, 0, 7); c.fill();
    const L = (await Promise.all(t.stickers.map(n => S.stickerImage(n)))).filter(Boolean); L.forEach((im, i) => { const s = h * (L.length > 1 ? (i ? .4 : .62) : .7), x = L.length > 1 ? (i ? w * .7 : w * .36) : w / 2; c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = s * .1; c.shadowOffsetY = s * .04; c.drawImage(im, x - s / 2, h * .9 - s * (i ? .92 : 1), s, s); c.restore(); }); let out = cv; if (t.fx && S.PhotoFx) out = await S.PhotoFx.apply(cv, t.fx, { small: true });
    const o = S.canvas(w, h), k = o.getContext('2d'); k.drawImage(out, (w - out.width * Math.max(w / out.width, h / out.height)) / 2, (h - out.height * Math.max(w / out.width, h / out.height)) / 2, out.width * Math.max(w / out.width, h / out.height), out.height * Math.max(w / out.width, h / out.height)); k.strokeStyle = 'rgba(255,255,255,.85)'; k.lineWidth = Math.max(1, size / 160); const m = h * .07, e = h * .12; for (const [x, y, sx, sy] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) { k.beginPath(); k.moveTo(x + sx * e, y); k.lineTo(x, y); k.lineTo(x, y + sy * e); k.stroke(); } return o;
  };
})(window.SmArt = window.SmArt || {});
