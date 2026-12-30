// Rebuilds the bundled art from open-licensed packages.
//   node tools/build-assets.mjs <folder-with-unpacked-packages>
// The folder must hold: noto/ (@iconify-json/noto, Apache-2.0), cflags/ (@iconify-json/circle-flags, MIT), ph/ (@iconify-json/ph, MIT), mdi/ (@iconify-json/mdi, Apache-2.0),
// qr/ (qrcode-generator, MIT), ort/ (onnxruntime-web 1.14.0, MIT), u2netp_h.onnx (U-2-Netp, Apache-2.0,
// weights stored in half precision), and optionally sdk/ (a folder where `npm i @anthropic-ai/sdk esbuild` was run). Nothing here is needed to run SmArt.
import { readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = resolve(process.argv[2] || '');
if (!process.argv[2]) { console.error('usage: node tools/build-assets.mjs <packages-folder>'); process.exit(1); }
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'app');
const json = p => JSON.parse(readFileSync(join(src, p), 'utf8'));
const noto = json('noto/package/icons.json'), ph = json('ph/package/icons.json');
const get = (set, name) => {
  const direct = set.icons[name]; if (direct) return direct;
  const al = set.aliases?.[name]; return al ? set.icons[al.parent] : null;
};
const tidy = b => b.replace(/(\d+\.\d{2})\d+/g, '$1').replace(/\s{2,}/g, ' ');
const missing = [];

// ------------------------------------------------------------------ stickers
const STICKERS = {
  festival: 'diya-lamp red-paper-lantern fireworks sparkler firecracker sparkles party-popper confetti-ball christmas-tree santa-claus mrs-claus snowman snowman-without-snow snowflake deer sled jack-o-lantern ghost bat spider-web crescent-moon star-and-crescent mosque kaaba hindu-temple om church latin-cross synagogue menorah star-of-david khanda wheel-of-dharma shinto-shrine moon-cake red-envelope dragon-face dragon tanabata-tree pine-decoration japanese-dolls carp-streamer wind-chime moon-viewing-ceremony nazar-amulet kite drum long-drum bell hatching-chick rabbit-face four-leaf-clover turkey prayer-beads amphora',
  party: 'birthday-cake shortcake cupcake balloon wrapped-gift pinata clinking-glasses clinking-beer-mugs bottle-with-popping-cork crown partying-face ribbon reminder-ribbon musical-notes musical-note microphone guitar trumpet violin saxophone headphone artist-palette performing-arts circus-tent ferris-wheel carousel-horse roller-coaster magic-wand joker clapper-board admission-tickets mirror-ball',
  love: 'red-heart sparkling-heart heart-with-arrow heart-with-ribbon growing-heart revolving-hearts two-hearts beating-heart pink-heart white-heart yellow-heart green-heart blue-heart purple-heart orange-heart love-letter kiss-mark ring couple-with-heart smiling-face-with-heart-eyes smiling-face-with-hearts heart-decoration heart-on-fire people-hugging heart-hands bride-with-veil person-with-veil',
  flowers: 'bouquet cherry-blossom white-flower lotus rosette rose hibiscus sunflower blossom tulip hyacinth seedling potted-plant evergreen-tree deciduous-tree palm-tree cactus sheaf-of-rice herb shamrock maple-leaf fallen-leaf leaf-fluttering-in-wind mushroom',
  people: 'baby child boy girl person man woman older-person old-man old-woman bearded-person woman-with-headscarf person-wearing-turban pregnant-woman baby-angel family person-in-tuxedo teddy-bear baby-bottle footprints student teacher health-worker farmer cook mechanic office-worker scientist technologist singer artist pilot astronaut firefighter police-officer construction-worker superhero woman-dancing man-dancing raising-hands clapping-hands folded-hands handshake thumbs-up waving-hand victory-hand ok-hand flexed-biceps person-in-lotus-position',
  faces: 'grinning-face-with-smiling-eyes beaming-face-with-smiling-eyes face-with-tears-of-joy smiling-face-with-smiling-eyes smiling-face-with-sunglasses star-struck winking-face face-blowing-a-kiss hugging-face thinking-face sleeping-face pleading-face loudly-crying-face exploding-head nerd-face cowboy-hat-face face-savoring-food zany-face saluting-face',
  memorial: 'candle dove white-heart wilted-flower headstone sunrise rainbow glowing-star feather hourglass-not-done infinity scroll',
  food: 'pizza hamburger french-fries hot-dog sandwich taco burrito stuffed-flatbread cooking shallow-pan-of-food pot-of-food bowl-with-spoon green-salad popcorn bento-box rice-ball cooked-rice curry-rice steaming-bowl spaghetti sushi fried-shrimp dumpling takeout-box crab lobster shrimp ice-cream soft-ice-cream shaved-ice doughnut cookie chocolate-bar candy lollipop custard honey-pot glass-of-milk hot-beverage teapot teacup-without-handle cup-with-straw bubble-tea tropical-drink grapes melon watermelon tangerine lemon banana pineapple mango red-apple green-apple pear peach cherries strawberry blueberries kiwi-fruit tomato coconut avocado eggplant potato carrot ear-of-corn hot-pepper bell-pepper cucumber leafy-green broccoli garlic onion peanuts bread croissant baguette-bread flatbread pretzel pancakes waffle cheese-wedge meat-on-bone poultry-leg cut-of-meat fish fork-and-knife-with-plate egg',
  shop: 'shopping-bags shopping-cart convenience-store department-store money-bag credit-card coin chart-increasing briefcase laptop mobile-phone desktop-computer printer camera camera-with-flash video-camera television radio light-bulb electric-plug battery wrench hammer hammer-and-wrench screwdriver nut-and-bolt toolbox gear paintbrush package delivery-truck automobile taxi bus motorcycle motor-scooter auto-rickshaw bicycle tractor airplane ship high-speed-train fuel-pump house house-with-garden office-building hospital bank hotel school factory key old-key door bed couch-and-lamp chair shower bathtub soap lotion-bottle sponge broom scissors barber-pole thread sewing-needle yarn t-shirt jeans dress sari kimono running-shoe high-heeled-shoe handbag gem-stone lipstick nail-polish glasses sunglasses watch pill syringe stethoscope tooth drop-of-blood adhesive-bandage microscope test-tube books open-book notebook pencil graduation-cap backpack globe-showing-asia-australia megaphone loudspeaker calendar alarm-clock round-pushpin telephone envelope-with-arrow memo',
  symbols: 'star trophy sports-medal 1st-place-medal military-medal hundred-points check-mark-button fire high-voltage rocket bullseye new-button free-button up-button sos-button warning prohibited no-smoking no-entry recycling-symbol peace-symbol exclamation-mark question-mark check-mark heart-exclamation dizzy collision',
  animals: 'peacock elephant lion tiger cow-face water-buffalo goat ewe rooster chicken baby-chick duck swan parrot owl eagle butterfly honeybee lady-beetle tropical-fish dolphin spouting-whale turtle dog-face cat-face panda bear koala fox monkey-face unicorn horse giraffe zebra camel kangaroo penguin chipmunk hedgehog snail t-rex sauropod flamingo',
  sky: 'sun sun-with-face full-moon cloud sun-behind-cloud water-wave sunset snow-capped-mountain globe-showing-europe-africa beach-with-umbrella umbrella-with-rain-drops droplet volcano camping',
  sport: 'cricket-game soccer-ball basketball volleyball tennis badminton field-hockey boxing-glove man-lifting-weights chess-pawn video-game running-shoe person-running person-swimming person-biking ping-pong bowling flying-disc skateboard'
};
const stickers = {}, cats = {};
for (const [cat, list] of Object.entries(STICKERS)) {
  cats[cat] = [];
  for (const n of list.split(' ')) {
    const i = get(noto, n); if (!i) { missing.push('noto:' + n); continue; }
    const w = i.width || noto.width || 128, h = i.height || noto.height || 128;
    stickers[n] = w === 128 && h === 128 ? tidy(i.body) : [w, h, tidy(i.body)];
    cats[cat].push(n);
  }
}
writeFileSync(join(root, 'js/data/stickers.js'), `/* Stickers: Noto Emoji artwork, (c) Google, Apache License 2.0. Built by tools/build-assets.mjs. */
(function(S){S.STICKERS=${JSON.stringify(stickers)};S.STICKER_CATS=${JSON.stringify(cats)};})(window.SmArt=window.SmArt||{});\n`);

// ------------------------------------------------------------------ flags (square art; the renderer clips to a circle, wave or card)
const cf = json('cflags/package/icons.json'), flags = {};
for (const [n, i] of Object.entries(cf.icons)) {
  if (!/^[a-z]{2}$/.test(n)) continue;
  flags[n.toUpperCase()] = tidy(i.body.replace(/<mask[\s\S]*?<\/mask>/, '').replace(/ mask="url\([^"]*\)"/, ''));
}
writeFileSync(join(root, 'js/data/flags.js'), `/* Flags: circle-flags, (c) HatScripts, MIT License. Built by tools/build-assets.mjs. */
(function(S){S.FLAGS=${JSON.stringify(flags)};})(window.SmArt=window.SmArt||{});\n`);

// ------------------------------------------------------------------ glyph icons (single colour, for boards and designs)
const GLYPHS = 'storefront shopping-bag shopping-cart basket pill first-aid-kit first-aid stethoscope tooth heartbeat eye eyeglasses syringe hospital bandaids flask microscope dna leaf plant tree flower flower-lotus flower-tulip clover carrot orange-slice cherries grains acorn cow fish bird dog cat paw-print egg shrimp coffee coffee-bean tea-bag beer-stein wine martini champagne pint-glass hamburger pizza bowl-food bowl-steam fork-knife cooking-pot chef-hat ice-cream cookie bread cake popcorn drop drop-half fire fire-simple t-shirt dress pants hoodie sneaker high-heel handbag watch diamond crown crown-simple scissors needle yarn hair-dryer paint-brush paint-roller palette pencil pen-nib notebook book book-open books graduation-cap student chalkboard-teacher backpack exam certificate printer camera aperture film-strip video-camera microphone-stage music-notes guitar headphones television monitor laptop desktop device-mobile phone sim-card wifi-high plug plugs lightbulb lightning battery-charging solar-panel fan snowflake thermometer washing-machine wrench hammer screwdriver toolbox gear gear-six nut engine tire car car-profile motorcycle bicycle scooter bus taxi truck train airplane-tilt boat gas-pump charging-station garage tractor shovel ladder wall house house-line buildings building-office factory warehouse bank vault coins money currency-inr currency-dollar currency-eur currency-gbp credit-card calculator chart-line-up chart-bar receipt invoice briefcase handshake scales gavel shield-check fingerprint lock-key key security-camera package gift confetti balloon campfire tent map-pin globe compass suitcase bed bathtub couch armchair lamp door swimming-pool barbell person-simple-run person-simple-tai-chi soccer-ball cricket basketball game-controller puzzle-piece baby baby-carriage users users-three user hands-praying hand-heart heart heart-straight star star-of-david star-and-crescent cross church mosque synagogue peace megaphone bell calendar clock envelope whatsapp-logo instagram-logo facebook-logo youtube-logo x-logo telegram-logo linkedin-logo qr-code at check-circle seal-check seal-percent percent tag tote trophy medal thumbs-up recycle trash broom hand-soap toilet toilet-paper shower cigarette cigarette-slash warning prohibit info question arrow-right arrow-left arrow-up arrow-down arrow-bend-up-right fire-extinguisher first-aid stairs elevator wheelchair speaker-simple-slash video car-battery sun moon moon-stars cloud rainbow mountains umbrella hourglass infinity bicycle vinyl-record code cpu robot rocket-launch lego anchor bone potted-plant avocado pepper chair blueprint hard-hat pipe crane-tower pipe-wrench squares-four'.split(' ');
const glyphs = {};
for (const n of [...new Set(GLYPHS)]) {
  const i = get(ph, n + '-fill'); if (!i) { missing.push('ph:' + n); continue; }
  glyphs[n] = tidy(i.body);
}
// Faith symbols Phosphor does not have, on a 24-unit grid.
const mdi = json('mdi/package/icons.json');
for (const n of 'om khanda dharmachakra menorah-fire temple-hindu temple-buddhist food-drumstick'.split(' ')) { const i = get(mdi, n); if (i) glyphs[n] = [24, tidy(i.body)]; else missing.push('mdi:' + n); }
writeFileSync(join(root, 'js/data/glyphs.js'), `/* Glyph icons: Phosphor Icons (fill), (c) Phosphor Icons, MIT License; seven symbols from Material Design Icons, (c) Pictogrammers, Apache License 2.0. Built by tools/build-assets.mjs. */
(function(S){S.GLYPHS=${JSON.stringify(glyphs)};})(window.SmArt=window.SmArt||{});\n`);

// ------------------------------------------------------------------ interface icons
const UI = 'users mask-happy tree paw-print cube fork-knife list-checks pencil-line seal-check google-drive-logo hard-drives hard-drive cloud push-pin arrows-in arrows-out-cardinal arrows-horizontal selection rocket-launch spinner trophy link-simple export image-broken swap broom lightbulb files wrench identification-card textbox film-strip gif bounding-box circle-half chat-teardrop-text push-pin-simple caret-double-right door-open flag hand-heart paint-roller pen-nib textbox images image image-square text-t text-aa shapes sticker smiley-sticker magic-wand sparkle eraser scissors crop faders sliders-horizontal palette paint-bucket paint-brush stack selection-all copy trash lock-simple lock-simple-open eye eye-slash arrow-counter-clockwise arrow-clockwise arrows-out arrows-out-simple magnifying-glass magnifying-glass-plus magnifying-glass-minus download-simple upload-simple floppy-disk share-network gear-six globe-hemisphere-east translate chat-circle-dots chats-circle paper-plane-right robot storefront calendar-dots calendar-star cake gift users-three plus minus x check caret-down caret-up caret-left caret-right dots-three-vertical dots-three list arrow-up arrow-down align-left align-center-horizontal align-right align-top align-center-vertical align-bottom text-align-left text-align-center text-align-right text-b text-italic text-underline text-h-one list-bullets quotes minus-circle flip-horizontal flip-vertical arrows-clockwise lightning star star-half heart link info warning warning-circle check-circle x-circle question house squares-four grid-four rows frame-corners resize corners-out file-pdf file-zip file-text file-image qr-code microphone stop play pause sun moon monitor device-mobile printer hash percent tag clock clock-counter-clockwise cloud-arrow-down cloud-slash user user-circle briefcase flower-lotus megaphone graduation-cap confetti hand-pointing hand cursor pencil-simple note-pencil markdown-logo tree-structure circles-three-plus drop circle square triangle polygon line-segment seal scan camera wall signpost map-pin map-trifold baby person person-simple-walk eyedropper shuffle arrow-square-out funnel sort-ascending database plug key bell heart-straight selection-plus unite intersect subtract magnet ruler gradient sidebar-simple phone clipboard-text table folder folder-open bookmark-simple caret-double-left'.split(' ');
const ui = {};
for (const n of [...new Set(UI)]) {
  const i = get(ph, n); if (!i) { missing.push('ph-ui:' + n); continue; }
  ui[n] = tidy(i.body);
}
writeFileSync(join(root, 'js/data/ui-icons.js'), `/* Interface icons: Phosphor Icons (regular), (c) Phosphor Icons, MIT License. Built by tools/build-assets.mjs. */
(function(S){S.UI_ICONS=${JSON.stringify(ui)};})(window.SmArt=window.SmArt||{});\n`);

// ------------------------------------------------------------------ QR + cut-out model
const qr = readFileSync(join(src, 'qr/package/dist/qrcode.js'), 'utf8');
writeFileSync(join(root, 'vendor/qrcode.js'), qr);
const ort = readFileSync(join(src, 'ort/package/dist/ort.wasm.min.js'), 'utf8').replace(/\/\/# sourceMappingURL=.*$/m, '');
const b64 = p => gzipSync(readFileSync(join(src, p)), { level: 9 }).toString('base64');
writeFileSync(join(root, 'vendor/cutout-ai.js'), `/* ONNX Runtime Web 1.14.0, (c) Microsoft, MIT License; U-2-Netp salient object model, Apache License 2.0.
   Loaded only when the person asks for automatic background removal. Built by tools/build-assets.mjs. */
${ort}
;(function(S){S.CUTOUT_AI={wasm:"${b64('ort/package/dist/ort-wasm-simd.wasm')}",model:"${b64('u2netp_h.onnx')}"};})(window.SmArt=window.SmArt||{});\n`);

// ------------------------------------------------------------------ the official Anthropic SDK as single files, so nothing needs installing
const sdk = join(src, 'sdk/node_modules'); if (existsSync(join(sdk, '@anthropic-ai/sdk'))) {
  const { buildSync } = createRequire(import.meta.url)(join(sdk, 'esbuild')), v = JSON.parse(readFileSync(join(sdk, '@anthropic-ai/sdk/package.json'), 'utf8')).version, note = `/* @anthropic-ai/sdk ${v}, (c) Anthropic, Apache License 2.0. Bundled by tools/build-assets.mjs. */`;
  const pack = (contents, outfile, o) => buildSync({ stdin: { contents, resolveDir: join(src, 'sdk') }, outfile, bundle: true, minify: true, legalComments: 'none', banner: { js: note }, logLevel: 'error', allowOverwrite: true, ...o });
  pack("import A from '@anthropic-ai/sdk'; globalThis.AnthropicSDK = A;", join(root, 'vendor/anthropic-sdk.js'), { format: 'iife', platform: 'browser' }); pack("export { default } from '@anthropic-ai/sdk';", join(root, '../lib/anthropic-sdk.mjs'), { format: 'esm', platform: 'node' });
}

for (const f of ['js/data/stickers.js', 'js/data/flags.js', 'js/data/glyphs.js', 'js/data/ui-icons.js', 'vendor/qrcode.js', 'vendor/cutout-ai.js'])
  console.log(f, (statSync(join(root, f)).size / 1024).toFixed(0) + ' KB');
console.log('stickers', Object.keys(stickers).length, 'flags', Object.keys(flags).length, 'glyphs', Object.keys(glyphs).length, 'ui', Object.keys(ui).length);
if (missing.length) console.log('missing:', missing.join(' '));
