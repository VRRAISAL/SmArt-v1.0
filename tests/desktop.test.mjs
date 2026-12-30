/* The desktop program: its window, downloads, printing, restarts and the door for other apps.
   SMART_EXE is the program: the installed SmArt.exe, or an Electron that opens dist/stage (SMART_STAGE=1).
   Without it these tests are skipped. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { HOME } from './run-helper.mjs';

const EXE = process.env.SMART_EXE, STAGE = process.env.SMART_STAGE ? ['--no-sandbox', path.join(HOME, 'dist', 'stage')] : [], need = createRequire(import.meta.url); let pw; try { pw = need('playwright'); } catch (e) { try { pw = need('playwright-core'); } catch (x) { /* skipped below */ } }
const skip = !EXE ? 'SMART_EXE is not set' : !pw ? 'Playwright is not installed' : false, sleep = ms => new Promise(r => setTimeout(r, ms)), limit = ms => new Promise(r => { setTimeout(r, ms).unref(); }), port = () => 20000 + Math.floor(Math.random() * 20000);
/* SMART_TALK=<file> writes down every step, for a computer nobody can look at. */
const T0 = Date.now(), talk = (...a) => { if (process.env.SMART_TALK) appendFileSync(process.env.SMART_TALK, `${((Date.now() - T0) / 1000).toFixed(1)} s  ${a.join(' ')}\n`); };
const clean = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(ANTHROPIC|ZAI|OLLAMA|LMSTUDIO|AI|SD|SMART)_|^(NODE_OPTIONS|PORT)$/.test(k)));
const until = async (fn, ms = 20000, why = 'It took too long') => { const end = Date.now() + ms; for (;;) { const v = await Promise.resolve().then(fn).catch(() => null); if (v) return v; if (Date.now() > end) throw new Error(why); await sleep(150); } };

async function place(t) { const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'smart-desktop-')), home = path.join(dir, 'SmArt v1.0'), data = path.join(dir, 'data'); await fs.mkdir(path.join(home, 'Images'), { recursive: true }); await fs.mkdir(data); /* Windows does not let go of files in use: first the program ends, then the folder goes. */ const stop = []; t.after(async () => { for (const f of stop) await f(); await sleep(300); await fs.rm(dir, { recursive: true, force: true }).catch(() => {}); }); return { dir, home, data, stop }; }
async function start(t, at, args = [], env = {}) {
  const cdp = port(), p = spawn(EXE, [...STAGE, `--remote-debugging-port=${cdp}`, `--data=${at.data}`, `--home=${at.home}`, ...args], { env: { ...clean(), OLLAMA_URL: 'http://127.0.0.1:9', LMSTUDIO_URL: 'http://127.0.0.1:9', SD_URL: 'http://127.0.0.1:9', ...env }, stdio: ['ignore', 'pipe', 'pipe'] }); let said = ''; for (const s of [p.stdout, p.stderr]) s.on('data', d => { said += d; });
  talk('started', p.pid, EXE); p.once('error', e => talk('error', e.message)); const gone = new Promise(r => p.once('exit', (c, s) => { talk('ended', c, s); r(); })); let b = null; at.stop.push(async () => { talk('tidy up'); if (b) await Promise.race([b.close().catch(() => {}), limit(3000)]); if (p.exitCode === null && p.signalCode === null) { p.kill(); await Promise.race([gone, limit(5000)]); } }); /* An attempt that comes a moment too early never returns, so each one gets a short time. */ b = await until(() => pw.chromium.connectOverCDP(`http://127.0.0.1:${cdp}`, { noDefaults: true, timeout: 4000 }), 30000, 'The program did not open.\n' + said); const page = await until(() => b.contexts()[0].pages()[0]); talk('connected', page.url()); page.setDefaultTimeout(25000); await page.waitForFunction(() => window.SmArt && SmArt.App && SmArt.App.doc && SmArt.Helper.on); await page.evaluate(() => SmArt.saveSettings({ seen: true })); const close = page.locator('.scrim .btn.pri'); if (await close.count()) await close.first().click(); talk('ready');
  /* Asks the program to close, as Windows does. */
  const quit = async () => { b.newBrowserCDPSession().then(s => s.send('Browser.close')).catch(() => {}); const how = await Promise.race([gone.then(() => 'by itself'), limit(9000)]); await b.close().catch(() => {}); if (p.exitCode === null && p.signalCode === null) p.kill(); await gone; return how; };
  return { p, page, b, quit, said: () => said };
}

test('the window opens with your pictures, and the page stays locked in', { skip, timeout: 110000 }, async t => {
  const at = await place(t); await fs.writeFile(path.join(at.home, 'Images', 'Rose_01.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')); const { page } = await start(t, at);
  const r = await page.evaluate(async () => ({ at: location.href, node: typeof process + typeof require + typeof module, title: document.title, folder: SmArt.Folder.name, files: (await SmArt.Folder.images(true)).map(f => f.name), pick: SmArt.Folder.canPick(), keys: Object.keys(smartDesktop).sort() })); assert.equal(r.at, 'http://localhost:4870/'); assert.equal(r.node, 'undefined'.repeat(3)); assert.equal(r.folder, 'Images'); assert.deepEqual(r.files, ['Rose_01.png']); assert.equal(r.pick, false); talk('page read');
  /* Neither another site nor another program can take the window's place. */
  assert.equal(await page.evaluate(() => window.open('https://example.com/') === null), true); await page.evaluate(() => { location.href = 'http://127.0.0.1:9/'; }); await sleep(700); assert.equal(page.url(), 'http://localhost:4870/'); talk('stayed');
  assert.equal(await page.evaluate(() => navigator.permissions.query({ name: 'camera' }).then(x => x.state, () => 'denied')), 'denied'); assert.equal(await page.evaluate(() => new Promise(r => { navigator.geolocation.getCurrentPosition(() => r('told'), () => r('no')); setTimeout(() => r('no'), 3000); })), 'no');
  talk('permissions'); assert.match(await page.evaluate(() => smartDesktop.print('x', new Uint8Array([77, 90, 1, 2, 3, 4])).then(() => 'taken', e => e.message)), /could not be prepared/, 'only a PDF is ever opened');
});

test('downloads and printing', { skip, timeout: 110000 }, async t => {
  const at = await place(t), { page } = await start(t, at), inDownloads = () => fs.readdir(path.join(at.data, 'Downloads')).catch(() => []);
  for (let i = 0; i < 2; i++) { await page.evaluate(() => SmArt.deliver(new Blob(['hello']), 'My card: 1/2?.txt')); } const two = (await inDownloads()).sort(); assert.equal(two.length, 2, 'a second one never replaces the first'); assert.match(two[0], /^My card.* \(2\)\.txt$/); assert.ok(two.every(n => !/[:/?]/.test(n))); await page.locator('.toast', { hasText: 'Saved in Downloads' }).first().waitFor();
  await page.evaluate(() => SmArt.Output.open()); await page.locator('.out .btn', { hasText: /^Download$/ }).click(); await until(async () => (await inDownloads()).some(n => /\.png$/.test(n)), 30000, 'The picture did not arrive in Downloads');
  await page.evaluate(() => SmArt.Output.open()); await page.locator('.out .btn', { hasText: 'Print' }).click(); await page.locator('.toast', { hasText: 'PDF reader' }).waitFor({ timeout: 40000 });
});

test('settings and the open design are there again after a restart', { skip, timeout: 110000 }, async t => {
  const at = await place(t), one = await start(t, at); await one.page.evaluate(async () => { SmArt.saveSettings({ country: 'IN', region: 'Telangana', place: 'Hyderabad' }); const { sp, size } = SmArt.Actions.brief({ occ: 'birthday', lang: 'te' }); SmArt.App.open(await SmArt.Design.build(sp), { size }); SmArt.App.change('Name', d => { d.name = 'Kept over night'; }); }); assert.equal(await one.quit(), 'by itself', 'the program closes');
  const two = await start(t, at), r = await two.page.evaluate(async () => ({ place: SmArt.settings.place, drafts: (await SmArt.Drafts.list()).map(d => d.name) })); assert.equal(r.place, 'Hyderabad'); assert.ok(r.drafts.includes('Kept over night'), 'closing the window keeps the design: ' + r.drafts); assert.ok(JSON.parse(await fs.readFile(path.join(at.data, 'window.json'), 'utf8')).width > 300);
});

test('a busy address, a second start and other AI apps', { skip, timeout: 110000 }, async t => {
  const busy = http.createServer((q, r) => r.end('somebody else')); await new Promise(r => busy.listen(4870, '127.0.0.1', r).on('error', r)); t.after(() => busy.close()); const at = await place(t), { page } = await start(t, at); assert.equal(page.url(), 'http://localhost:4870/', 'the page keeps its address, and so its settings');
  const j = await page.evaluate(async () => { await SmArt.Mcp.set({ share: true }); const r = await fetch('/api/connect', { headers: { 'x-smart': SmArt.Helper.token } }); return r.json(); }); assert.notEqual(j.port, 4870); assert.equal(j.env.ELECTRON_RUN_AS_NODE, '1');
  /* Exactly what the settings page tells other apps to start. */
  const mcp = spawn(j.command, [j.script, '--mcp'], { env: { ...clean(), ...j.env }, stdio: ['pipe', 'pipe', 'pipe'] }); t.after(() => mcp.kill()); let out = ''; mcp.stdout.on('data', d => { out += d; }); const lines = () => out.trim().split('\n').filter(Boolean).map(x => JSON.parse(x)), send = m => mcp.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
  send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } }); send({ id: 2, method: 'tools/list' }); send({ id: 3, method: 'tools/call', params: { name: 'smart_make', arguments: { request: 'Birthday card for Ravi' } } }); const done = await until(() => lines().find(x => x.id === 3), 45000, 'No answer for the other app: ' + out.slice(0, 300)); assert.equal(done.result.isError, false, JSON.stringify(done).slice(0, 300)); assert.ok(done.result.content.some(c => c.type === 'image')); assert.ok(lines().find(x => x.id === 2).result.tools.length >= 6);
  /* Started once more, the program hands over to the open window and ends. */
  const again = spawn(EXE, [...STAGE, `--data=${at.data}`, `--home=${at.home}`], { env: clean(), stdio: 'ignore' }), code = await Promise.race([new Promise(r => again.once('exit', r)), limit(15000).then(() => 'still running')]); assert.notEqual(code, 'still running');
});

test('opening SmArt, making and saving a card contacts Google Fonts and nobody else', { skip, timeout: 110000 }, async t => {
  /* A proxy that only writes down where the program wants to go, and lets nothing through. */
  const seen = new Set(), s = http.createServer((q, r) => { seen.add(new URL(q.url, 'http://' + q.headers.host).host); r.writeHead(403).end(); }); s.on('connect', (q, c) => { seen.add(q.url); c.on('error', () => {}); c.end('HTTP/1.1 403 Forbidden\r\n\r\n'); }); await new Promise(r => s.listen(0, '127.0.0.1', r)); t.after(() => { s.closeAllConnections(); s.close(); });
  const at = await place(t), { page } = await start(t, at, [`--proxy-server=127.0.0.1:${s.address().port}`]); await page.evaluate(async () => { const { sp, size } = SmArt.Actions.brief({ occ: 'diwali', lang: 'te' }); SmArt.App.open(await SmArt.Design.build(sp), { size }); await SmArt.Output.quickSave(); }); await sleep(6000);
  assert.deepEqual([...seen].filter(h => !/^fonts\.(googleapis|gstatic)\.com(:443)?$/.test(h)), []); assert.ok(seen.size, 'the proxy was used'); assert.ok((await fs.readdir(path.join(at.home, 'Images'))).some(n => /\.png$/.test(n)), 'it works without internet too');
});

test('the check of this computer finds no fault and writes its report', { skip, timeout: 110000 }, async t => {
  const at = await place(t), { page } = await start(t, at); await page.evaluate(() => SmArt.Settings.open('pc')); await page.locator('.spage .btn', { hasText: 'Check this computer' }).click(); await page.locator('.spage', { hasText: 'Everything works on this computer.' }).waitFor({ timeout: 110000 }); const files = await fs.readdir(path.join(at.home, 'Reports')); assert.ok(files.some(f => /\.txt$/.test(f)) && files.some(f => /\.png$/.test(f)), files.join());
  const text = await fs.readFile(path.join(at.home, 'Reports', files.find(f => /\.txt$/.test(f))), 'utf8'); assert.match(text, /Everything works/); assert.ok(!text.includes(os.homedir()), 'no personal path in the report');
});
