/* The app in a real browser, through the helper and its strict page rules. Needs Playwright: npm i -D playwright (skipped without it). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { helper } from './run-helper.mjs';
import { standIns } from './stand-ins.mjs';

let pw = null; try { pw = createRequire(import.meta.url)('playwright'); } catch (e) { /* not installed */ }
const skip = pw ? false : 'Playwright is not installed';
async function app(t, { env = {}, settings = {}, context = {} } = {}) {
  const h = await helper(env), b = await pw.chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, ...context }), p = await ctx.newPage(), faults = []; t.after(async () => { await b.close(); await h.stop(); });
  /* Lettering and online pictures come from the internet, which a test must not depend on. */
  await ctx.route(u => !/^(localhost|127\.0\.0\.1)$/.test(u.hostname), r => r.abort()); p.on('pageerror', e => faults.push(e.message + '\n' + e.stack)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) faults.push(m.text()); });
  await ctx.addInitScript(s => { if (!localStorage.getItem('smart.settings')) { localStorage.setItem('smart.settings', JSON.stringify({ seen: true, country: 'IN', region: 'Telangana', ...s })); localStorage.setItem('smart.askedFolder', 'true'); } }, settings);
  await p.goto(h.url); await p.waitForSelector('#app.ready', { timeout: 30000 }); await p.waitForFunction(() => SmArt.Helper.on, null, { timeout: 10000 }); return { h, p, faults, run: (f, a) => p.evaluate(f, a) };
}
const files = async (dir, pre = '') => (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map(e => (e.isDirectory() ? files(path.join(dir, e.name), pre + e.name + '/') : [pre + e.name])))).flat();

test('a design can be edited, undone, restyled, resized and saved', { skip }, async t => {
  const { h, p, faults, run } = await app(t), title = () => run(() => SmArt.wordsOf(SmArt.App.layer('title'))), box = p.locator('.ins .field', { hasText: 'Heading' }).locator('input,textarea');
  await p.locator('.ins .chip', { hasText: String(new Date().getFullYear() + 3) }).first().click().catch(() => {}); await box.fill('Happy new year friends'); assert.equal(await title(), 'Happy new year friends');
  await p.locator('.top .ico[title="Undo"]').click(); assert.notEqual(await title(), 'Happy new year friends'); await p.locator('.top .ico[title="Redo"]').click(); assert.equal(await title(), 'Happy new year friends');
  await p.locator('.ins .btn', { hasText: 'Other looks' }).click(); await p.locator('.dialog .thumb.ready').nth(2).click(); await p.waitForTimeout(600); assert.equal(await title(), 'Happy new year friends', 'a new look keeps the typed words');
  await p.locator('.btn.size').click(); await p.locator('.sizebox input').fill('shop board 10'); await p.locator('.sizes button', { hasText: '10 × 4 ft' }).first().click(); await p.waitForFunction(() => SmArt.App.size.id === 'board-10x4', null, { timeout: 8000 }); await p.keyboard.press('Escape'); await p.keyboard.press('Control+s');
  for (let i = 0; i < 60 && (await files(h.folder)).length < 2; i++) await p.waitForTimeout(100); const made = await files(h.folder); assert.ok(made.some(f => /Shop board.*\.png$/.test(f)), made.join()); const copy = made.find(f => /\.smart\.json$/.test(f)); assert.ok(copy);
  await run(async f => { SmArt.App.open(await SmArt.Project.unpack(await (await SmArt.Folder.read(f)).text())); }, copy); assert.equal(await run(() => SmArt.App.size.id), 'board-10x4', 'the real size is remembered'); assert.deepEqual(faults, []);
});

test('slow internet holds nobody up, and lettering that comes late is put in place', { skip }, async t => {
  const h = await helper(), b = await pw.chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), p = await ctx.newPage(); t.after(async () => { await b.close(); await h.stop(); });
  /* The lettering server takes the question and says nothing, until told to. Then every family is an ordinary letter of this computer. */
  let open; const gate = new Promise(r => { open = r; }); await ctx.route(u => u.hostname === 'fonts.googleapis.com', async r => { await gate; const f = decodeURIComponent(new URL(r.request().url()).search).match(/family=([^:&]+)/)[1].replace(/\+/g, ' '); await r.fulfill({ contentType: 'text/css', headers: { 'access-control-allow-origin': '*' }, body: `@font-face{font-family:"${f}";font-weight:100 900;src:local("DejaVu Sans Mono"),local("Liberation Mono"),local("Courier New"),local("Consolas")}` }).catch(() => {}); }); await ctx.route(u => !/^(localhost|127\.0\.0\.1|fonts\.googleapis\.com)$/.test(u.hostname), r => r.abort());
  await ctx.addInitScript(() => { if (!localStorage.getItem('smart.settings')) localStorage.setItem('smart.settings', JSON.stringify({ seen: true, country: 'IN' })); }); const t0 = Date.now(); await p.goto(h.url, { waitUntil: 'commit' }); await p.waitForSelector('#app.ready', { timeout: 15000 }); assert.ok(Date.now() - t0 < 9000, `open after ${Date.now() - t0} ms`);
  const t1 = Date.now(); await p.evaluate(async () => { const { sp, size } = SmArt.Actions.brief({ occ: 'birthday' }); SmArt.App.open(await SmArt.Design.build(sp), { size }); }); assert.ok(Date.now() - t1 < 2500, `a card in ${Date.now() - t1} ms`);
  const look = () => p.evaluate(() => { const c = document.querySelector('.stage canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 40) h = (h * 31 + d[i]) | 0; return h; }); await p.waitForTimeout(400); const before = await look(); assert.equal(await p.evaluate(() => SmArt.Fonts.offline), true); open(); await p.waitForFunction(() => !SmArt.Fonts.offline, null, { timeout: 8000 }); await p.waitForTimeout(700); assert.notEqual(await look(), before, 'the page is drawn again with the right letters');
});

test('a folder whose drive is away is announced, and comes back by itself', { skip }, async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'smart-drive-')), home = path.join(dir, 'SmArt v1.0'); t.after(() => fs.rm(dir, { recursive: true, force: true })); const { p, faults, run } = await app(t, { env: { SMART_FOLDER: '', SMART_HOME: home } }), box = p.locator('.dialog', { hasText: 'not there at the moment' }); await box.waitFor();
  await box.locator('.btn', { hasText: 'Later' }).click(); await fs.mkdir(path.join(home, 'Images'), { recursive: true }); await fs.writeFile(path.join(home, 'Images', 'Rose_01.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')); await p.locator('.toast', { hasText: 'is back' }).waitFor({ timeout: 9000 });
  assert.deepEqual(await run(async () => [SmArt.Folder.name, (await SmArt.Folder.images()).map(f => f.name)]), ['Images', ['Rose_01.png']]); assert.deepEqual(faults, []);
});

test('a busy picture site is asked again, and nobody waits for it in vain', { skip }, async t => {
  const { p, faults, run } = await app(t), asked = [], page = n => ({ query: { pages: { [n]: { pageid: n, index: 1, title: `File:Lotus ${n}.jpg`, imageinfo: [{ mime: 'image/jpeg', width: 900, height: 600, url: `https://upload.wikimedia.org/${n}.jpg`, thumburl: `https://upload.wikimedia.org/500px-${n}.jpg`, extmetadata: {} }] } } } }), busy = { error: { code: 'cirrussearch-too-busy-error', info: 'Search is currently too busy. Please try again later.' } };
  /* Wikimedia Commons turns the first question away unreadably, is busy at the second and answers the third. The Art Institute is away for good. */
  const say = (r, body, status = 200, headers = {}) => r.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'retry-after', ...headers }, body: JSON.stringify(body) }); await p.route('https://commons.wikimedia.org/**', r => { asked.push(r.request().headers()['api-user-agent']); return asked.length === 1 ? r.abort() : say(r, asked.length < 3 ? busy : page(7)); }); let art = 0; await p.route('https://api.artic.edu/**', r => { art++; return say(r, {}, 500); });
  const got = await run(async () => { SmArt.Search.second = 20; const parts = [], waits = [], t = performance.now(), l = await SmArt.Search.images('lotus', { ids: ['commons', 'artic'], onPart: (s, l, e) => parts.push([s.id, l.length, e || '']), onWait: s => waits.push(s.id) }); return { parts: Object.fromEntries(parts.map(x => [x[0], x.slice(1)])), waits: waits.sort(), titles: l.map(i => i.title), ms: performance.now() - t }; });
  assert.deepEqual(got.titles, ['Lotus 7']); assert.deepEqual(got.waits, ['artic', 'commons', 'commons']); assert.equal(art, 2, 'one more try after a hiccup'); assert.match(got.parts.artic[1], /not answering/); assert.ok(got.ms > 280, 'five and ten “seconds” between the questions'); assert.match(asked[0], /^SmArt\/[\d.]+ \(https:\/\/\S+\)$/, 'it says who it is'); assert.equal(asked[1], undefined, 'and leaves that out when it was turned away');
  /* A long pause is not waited for, and neither is one that nobody needs any more. */
  asked.length = 0; await p.unroute('https://commons.wikimedia.org/**'); await p.route('https://commons.wikimedia.org/**', r => { asked.push(1); return say(r, {}, 429, { 'retry-after': '600' }); }); assert.match(await run(async () => { let e = ''; await SmArt.Search.images('lotus', { ids: ['commons'], onPart: (s, l, x) => { e = x; } }); return e; }), /10 minutes/); assert.equal(asked.length, 1);
  await p.unroute('https://commons.wikimedia.org/**'); await p.route('https://commons.wikimedia.org/**', r => { asked.push(1); return say(r, busy); }); assert.match(await run(async () => { let e = ''; await SmArt.Search.images('lotus', { ids: ['commons'], alive: () => false, onPart: (s, l, x) => { e = x; } }); return e; }), /very busy/); assert.equal(asked.length, 2);
  assert.deepEqual(faults.filter(f => !/500|429/.test(f)), []);
});

test('the assistant understands plain requests without an AI', { skip }, async t => {
  const { p, faults, run } = await app(t); await p.locator('.rail button', { hasText: 'Assistant' }).click(); const say = async x => { await p.locator('.compose textarea').fill(x); await p.keyboard.press('Enter'); await p.waitForFunction(() => { const b = [...document.querySelectorAll('.talk .say-bot')].pop(); return b && !b.querySelector('.spin') && b.children.length; }, null, { timeout: 15000 }); await p.waitForTimeout(150); }, now = () => run(() => ({ occ: SmArt.App.doc.spec.occ, lang: SmArt.App.doc.spec.lang, c: SmArt.App.doc.spec.content, vis: SmArt.App.doc.spec.vis }));
  await say('Diwali card in Telugu for Lakshmi Stores with 20% off'); assert.deepEqual(await now().then(x => [x.occ, x.lang, x.c.offer]), ['diwali', 'te', '20% OFF']); assert.ok(await run(() => SmArt.App.doc.layers.some(l => l.id === 'offer')), 'the offer is on the card');
  await say('translate to Hindi'); assert.equal((await now()).lang, 'hi'); await say('make it gold'); await say('quote images about success'); assert.ok(await p.locator('.talk .pics .pic').count() > 5); await say('shop board for a bakery named Sweet Corner'); assert.equal(await run(() => SmArt.App.doc.spec.board.names[0].t), 'Sweet Corner'); assert.deepEqual(faults, []);
  /* Naming a new thing makes it, even with its size; only words about the open design change that one. */
  const read = s => run(s => { const a = SmArt.Brain.understand(s, { doc: SmArt.App.doc, settings: { langs: ['te', 'hi', 'en'] } }).actions[0] || {}; return [a.do, a.w || a.card || a.occ || a.id || ''].join(' ').trim(); }, s);
  for (const [say, does] of [['shop board for a bakery named Sweet Corner 10x4 feet', 'board 10'], ['visiting card for Meera Rao, architect', 'card visiting'], ['diwali card for whatsapp status', 'design diwali'], ['fit it for whatsapp status', 'size wa-status'], ['this design for youtube thumbnail', 'size yt-thumb'], ['resize to 6x3 feet', 'size 6']]) assert.equal(await read(say), does, say);
});

test('an AI can plan the work, use added tools and paint', { skip }, async t => {
  const s = await standIns(); t.after(s.close); const { p, faults, run } = await app(t, { env: { AI_NAME: 'Pretend', AI_BASE_URL: s.url + '/v1', AI_MODEL: 'pretend-1', AI_API_KEY: 'test-key', AI_IMAGE_MODEL: 'paint-1' } }); await p.locator('.rail button', { hasText: 'Assistant' }).click(); const say = async x => { await p.locator('.compose textarea').fill(x); await p.keyboard.press('Enter'); };
  await say('a farewell card for Imran'); await p.waitForFunction(() => (SmArt.App.doc.spec || {}).occ === 'farewell', null, { timeout: 15000 }); assert.equal(await p.locator('.talk .say-bot strong').first().innerText(), 'Here is your card.');
  await run(u => SmArt.Mcp.set({ add: { name: 'Numbers', url: u } }), s.url + '/tools'); await p.waitForTimeout(300); await say('add 40 and 2'); await p.waitForFunction(() => /The tool says 42/.test(document.querySelector('.talk').innerText), null, { timeout: 15000 }); await say('/paint a brass lamp'); await p.locator('.painted img').waitFor({ timeout: 15000 }); assert.deepEqual(faults, []);
});

test('every occasion makes a readable design', { skip }, async t => {
  const { faults, run } = await app(t), r = await run(async () => { const S = SmArt, L = ['te', 'en', 'hi', 'ta', 'ur', 'bn', 'ar', 'es'], Z = ['ig-post', 'wa-status', 'fb-cover', 'a4', 'flex-6x3'], bad = []; let lost = 0; for (const [i, o] of S.OCC_LIST.entries()) { const s = S.size(Z[i % Z.length]), p = S.sizeDoc(s); try { const d = await S.Design.build(S.Design.variants({ occ: o.id, lang: L[i % L.length], w: p.w, h: p.h, country: 'IN', aud: 'all', content: { name: 'Lakshmi Devi' } }, 1, i)[0]); if (!d.layers.some(l => l.kind === 'text')) bad.push(o.id + ' has no words'); if (S.Check.lost(d, S.Check.ground(d)) >= 3) lost++; } catch (e) { bad.push(o.id + ' ' + e.message); } } return { n: S.OCC_LIST.length, bad, lost }; });
  assert.ok(r.n > 200); assert.deepEqual(r.bad, []); assert.ok(r.lost <= r.n * .04, `${r.lost} of ${r.n} designs have letters lost on the picture`); assert.deepEqual(faults, []);
});

test('days carry their own names, and a calendar prints them', { skip }, async t => {
  const { h, p, faults, run } = await app(t), r = await run(async () => {
    const S = SmArt, H = (occ, lang, day, country = 'IN') => S.headline(occ, lang, [], { country, region: 'Telangana', day }).text, ask = q => { const a = S.Brain.understand(q, { settings: S.App.settings || { country: 'IN', langs: ['te', 'en'] } }).actions[0] || {}; return [a.occ, a.day].join('|'); }, M = (y, m, cc, rg, l) => S.Calendar.month(y, m, cc, rg, l);
    const id = await S.Design.build({ card: 'idcard', board: S.Brand.board({}), w: 540, h: 860 }), ph = id.layers.find(l => l.id === 'photo'), c = await S.Export.paint(id, 540, 860), q = c.getContext('2d').getImageData(Math.round(ph.x + ph.w / 2), Math.round(ph.y + ph.h / 2), 1, 1).data, page = await S.Design.build({ card: 'calendar', month: { y: 2027, m: 0 }, board: S.Brand.board({}), w: 936, h: 1368, lang: 'te', country: 'IN', region: 'Telangana' });
    return { republic: [H('nationalday', 'te', 'Republic Day'), H('nationalday', 'en', 'Republic Day')], free: H('nationalday', 'en', 'Independence Day'), state: H('statehood', 'te', 'Telangana Formation Day'), friday: [H('goodfriday', 'es', '', 'MX'), H('goodfriday', 'ar', '', 'EG')], sad: S.messagesFor('ashura', 'hi').map(m => m.t).concat(S.messagesFor('goodfriday', 'te').map(m => m.t)), asks: [ask('independence day poster'), ask('Republic Day card in Telugu'), ask('birthday card for Ravi')],
      jan: M(2027, 0, 'IN', 'Telangana', 'te'), kerala: M(2027, 3, 'IN', 'Kerala', 'ml')[15], usa: Object.values(M(2027, 2, 'US', '', 'en')).join(), tint: [...q].slice(0, 3), greeting: (page.layers.find(l => l.role === 'greeting') || {}).text, slot: page.layers.find(l => l.id === 'photo').empty, note: (await S.Check.run(id)).filter(x => /still empty/.test(x.text)).length };
  });
  assert.match(r.republic[0], /^గణతంత్ర దినోత్సవ/); assert.equal(r.republic[1], 'Happy Republic Day'); assert.equal(r.free, 'Happy Independence Day'); assert.match(r.state, /^తెలంగాణ అవతరణ/); assert.deepEqual(r.friday, ['Viernes Santo', 'الجمعة العظيمة']); assert.equal(r.sad.length, 2, 'solemn days have only their own words');
  assert.deepEqual(r.asks, ['nationalday|Independence Day', 'nationalday|Republic Day', 'birthday|']); assert.deepEqual([14, 15, 16, 26].map(d => !!r.jan[d]), [true, true, true, true]); assert.equal(r.kerala, 'വിഷു'); assert.doesNotMatch(r.usa, /Eid/); assert.deepEqual(r.tint, [217, 220, 225], 'an empty photo place is plain in a finished file'); assert.match(r.greeting, /సంక్రాంతి/); assert.equal(r.slot, 'none'); assert.equal(r.note, 1);
  await run(() => { window.made = SmArt.Output.months({ y: 2027, lang: 'te', board: SmArt.Brand.board({}), size: SmArt.size('calendar'), photos: [] }); }); await p.locator('.dialog footer .btn.pri').click(); await run(() => window.made); const pdf = (await files(h.folder)).find(f => /Calendar 2027.*\.pdf$/.test(f)); assert.ok(pdf); assert.equal((await fs.readFile(path.join(h.folder, pdf), 'latin1')).match(/\/Type\s*\/Page\b/g).length, 12); assert.deepEqual(faults, []);
});

test('every file type can be made', { skip }, async t => {
  const { faults, run } = await app(t), r = await run(async () => { const out = []; for (const k of SmArt.Export.allTypes()) { if (k.format === 'avif' && SmArt.Encode.avifOk === false) continue; const f = await SmArt.Export.file(SmArt.App.doc, { ...k, size: SmArt.size('ig-post'), motion: 'none' }), u = new Uint8Array(await f.blob.slice(0, 12).arrayBuffer()); out.push([k.format, k.depth, f.blob.size, String.fromCharCode(...u)]); } return out; }), sign = { png: /^\x89PNG/, jpg: /^\xff\xd8/, webp: /^RIFF....WEBP/s, gif: /^GIF8/, tiff: /^(II\*|MM)/, pdf: /^%PDF/, psd: /^8BPS/, bmp: /^BM/, svg: /^<(\?xml|svg)/, avif: /^....ftyp/s, ico: /^\0\0\x01\0/ };
  assert.ok(r.length > 25, r.length + ' files'); for (const [f, d, size, head] of r) { assert.ok(size > 100, `${f} ${d} is empty`); if (sign[f]) assert.match(head, sign[f], `${f} ${d}`); } assert.deepEqual(faults, []);
});

test('photos can be brought in, cut out, turned into art and found again', { skip }, async t => {
  const { h, faults, run, p } = await app(t), r = await run(async () => { const c = SmArt.canvas(400, 400), x = c.getContext('2d'); x.fillStyle = '#9ec7e8'; x.fillRect(0, 0, 400, 400); x.fillStyle = '#c0392b'; x.beginPath(); x.arc(200, 210, 120, 0, 7); x.fill(); const id = await SmArt.Assets.addCanvas(c, 'ball.png'), cut = await SmArt.Cutout.remove(id, () => {}), a = SmArt.Assets.get(cut.id), k = SmArt.canvas(a.w, a.h), y = k.getContext('2d'); y.drawImage(a.img, 0, 0); for (const f of SmArt.ArtFx.list) await SmArt.ArtFx.canvas(id, f.id, { text: 'LOVE' }, 120); for (const f of SmArt.PhotoFx.list) await SmArt.PhotoFx.canvas(id, f.id, 120, {}); await SmArt.Pictures.keep(id, 'Test'); return { corner: y.getImageData(1, 1, 1, 1).data[3], mid: y.getImageData(a.w >> 1, a.h >> 1, 1, 1).data[3] }; });
  assert.ok(r.corner < 40 && r.mid > 200, JSON.stringify(r)); assert.ok((await files(h.folder)).some(f => /^Saved pictures\/Test\/ball/.test(f))); await p.locator('.rail button', { hasText: 'My pictures' }).click(); await p.locator('.panel .pics .pic').first().waitFor(); assert.deepEqual(faults, []);
});

test('pictures already in the folder show at once, in sets made from their names', { skip }, async t => {
  const { h, faults, p } = await app(t), png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'); await fs.mkdir(h.folder, { recursive: true });
  for (const n of ['RedRose_01', 'RedRose_02', 'RedRose_03', 'Sunset_01', 'Sunset_02', 'Garden party_Day', 'Garden party_Day T2026', 'IMG_2031', 'IMG_2032', 'one of a kind']) await fs.writeFile(path.join(h.folder, n + '.png'), png);
  await p.locator('.rail button', { hasText: 'My pictures' }).click(); await p.locator('.panel .chip', { hasText: 'Red Rose · 3' }).waitFor(); const chips = await p.locator('.panel .chip').allInnerTexts(); assert.deepEqual(chips.slice(-5), ['All', 'Red Rose · 3', 'Camera · 2', 'Garden party · 2', 'Sunset · 2']);
  assert.equal(await p.locator('.panel .pics .pic').count(), 10); await p.locator('.panel .chip', { hasText: 'Sunset' }).click(); assert.equal(await p.locator('.panel .pics .pic').count(), 2); await p.locator('.panel .btn', { hasText: 'Choose all' }).click(); assert.ok(await p.locator('.panel .btn', { hasText: 'Make greetings' }).isVisible()); assert.deepEqual(faults, []);
});

test('it works on a phone, in the dark and in other languages', { skip }, async t => {
  const { p, faults, run } = await app(t, { settings: { ui: 'ar', theme: 'dark' }, context: { ...pw.devices['Pixel 5'] } }); assert.ok(await run(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scrolling'); assert.equal(await run(() => document.documentElement.dir), 'rtl'); await p.locator('.rail button').nth(1).tap(); assert.ok(await p.locator('.panel').isVisible()); await p.locator('.panel .thumb').first().waitFor(); await run(() => SmArt.Easy.open()); await p.locator('.tiles button').first().tap(); assert.ok(await p.locator('.easy .form').isVisible());
  const T = await run(() => Object.entries(SmArt.UI_TEXT).filter(([k, v]) => k !== 'en' && SmArt.UI_KEYS.some(x => !v[x])).map(x => x[0])); assert.deepEqual(T, []); assert.deepEqual(faults, []);
});
