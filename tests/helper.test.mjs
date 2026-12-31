/* The helper program: files, safety, AI and the API and MCP doors. Run with: npm test */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { helper, HOME } from './run-helper.mjs';
import { standIns } from './stand-ins.mjs';

const raw = (url, headers, method = 'GET') => new Promise((ok, no) => { const u = new URL(url), r = http.request({ host: '127.0.0.1', port: u.port, path: u.pathname + u.search, method, headers }, res => { let b = ''; res.on('data', d => { b += d; }); res.on('end', () => ok({ status: res.statusCode, body: b })); }); r.on('error', no); r.end(); });
const file = p => '/api/folder/file?path=' + encodeURIComponent(p);

test('every part says the same version', async () => {
  const read = f => fs.readFile(path.join(HOME, f), 'utf8'), v = JSON.parse(await read('package.json')).version; assert.equal(v, '1.0.1', 'the owner keeps this number'); for (const f of ['server.mjs', 'lib/mcp.mjs', 'app/js/core/util.js']) assert.ok((await read(f)).includes(`'${v}'`), `${f} says another version than ${v}`);
  for (const f of ['desktop/package.json', 'desktop/package-lock.json']) assert.equal(JSON.parse(await read(f)).version, v, f); for (const f of ['README.md', 'SECURITY.md']) for (const m of (await read(f)).matchAll(/SmArt-Setup-([\d.]+)\.exe/g)) assert.equal(m[1], v, `${f} names another installer`);
});

test('files are saved, listed, read back and only moved to the trash', async t => {
  const h = await helper(); t.after(h.stop);
  assert.equal((await h.call(file('దీపావళి/కార్డు 1.png'), { method: 'PUT', body: new Uint8Array([1, 2, 3]) })).status, 200); const l = await (await h.call('/api/folder')).json(); assert.deepEqual(l.map(f => [f.path, f.size]), [['దీపావళి/కార్డు 1.png', 3]]);
  assert.deepEqual([...new Uint8Array(await (await h.call(file('దీపావళి/కార్డు 1.png'))).arrayBuffer())], [1, 2, 3]); assert.equal((await h.call(file('దీపావళి/కార్డు 1.png'), { method: 'DELETE' })).status, 200); assert.equal((await (await h.call('/api/folder')).json()).length, 0); assert.equal((await fs.readdir(path.join(h.folder, '_SmArt trash'))).length, 1);
});

test('a picture folder made beside the app is used by itself', async t => {
  const home = path.join(await fs.mkdtemp(path.join(os.tmpdir(), 'smart-home-')), 'SmArt v1.0'); t.after(() => fs.rm(path.dirname(home), { recursive: true, force: true })); for (const n of ['server.mjs', 'lib', 'app/index.html']) await fs.cp(path.join(HOME, n), path.join(home, n), { recursive: true });
  const where = async () => { const h = await helper({ SMART_FOLDER: '' }, [], home), j = await (await h.call('/api/hello', { headers: { 'x-smart-hello': '1' } })).json(), l = await (await h.call('/api/folder')).json(); await h.stop(); return [j.folder.name, l.map(f => f.path)]; };
  assert.deepEqual(await where(), ['SmArt-Folder', []]); await fs.mkdir(path.join(home, 'Images')); await fs.writeFile(path.join(home, 'Images', 'Rose_01.jpg'), 'x'); assert.deepEqual(await where(), ['Images', ['Rose_01.jpg']], 'your own folder, once you made one');
  await fs.writeFile(path.join(home, 'SmArt-Folder', 'kept.png'), 'x'); assert.deepEqual(await where(), ['SmArt-Folder', ['kept.png']], 'a folder already in use stays');
});

test('a folder that is away does not stop SmArt, and is found again when it is back', async t => {
  const h = await helper(); t.after(h.stop); const away = h.folder + ' away', hello = async () => (await (await h.call('/api/hello', { headers: { 'x-smart-hello': '1' } })).json()).folder.away; assert.equal(await hello(), false); await fs.writeFile(path.join(h.folder, 'a.png'), 'x'); await fs.rename(h.folder, away);
  assert.equal(await hello(), true); const r = await h.call('/api/folder'); assert.equal(r.status, 503); assert.match((await r.json()).error, /cannot be reached now/); assert.equal((await h.call(file('b.png'), { method: 'PUT', body: 'x' })).status, 503); await assert.rejects(fs.stat(h.folder), 'it is not made again behind your back');
  await fs.rename(away, h.folder); assert.equal(await hello(), false); assert.deepEqual((await (await h.call('/api/folder')).json()).map(f => f.path), ['a.png']);
  const no = await helper({ SMART_FOLDER: path.join(h.folder, 'a.png', 'inside a file') }); t.after(no.stop); assert.equal((await no.call('/')).status, 200, 'the page opens all the same');
});

test('when the whole drive is away at the start, your own picture folder is found once it is back', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'smart-drive-')), home = path.join(dir, 'My Drive', 'SmArt v1.0'), h = await helper({ SMART_FOLDER: '', SMART_HOME: home }); t.after(async () => { await h.stop(); await fs.rm(dir, { recursive: true, force: true }); }); const hello = async () => (await (await h.call('/api/hello', { headers: { 'x-smart-hello': '1' } })).json()).folder;
  assert.equal((await hello()).away, true); assert.equal((await h.call(file('b.png'), { method: 'PUT', body: 'x' })).status, 503); assert.deepEqual(await fs.readdir(dir), [], 'nothing is made in its place');
  await fs.mkdir(path.join(home, 'Images'), { recursive: true }); await fs.writeFile(path.join(home, 'server.mjs'), ''); await fs.writeFile(path.join(home, 'Images', 'Rose_01.jpg'), 'x'); assert.deepEqual(await hello(), { name: 'Images', path: path.join(home, 'Images'), away: false }); assert.deepEqual((await (await h.call('/api/folder')).json()).map(f => f.path), ['Rose_01.jpg']);
  assert.equal((await h.call(file('b.png'), { method: 'PUT', body: 'x' })).status, 200); assert.deepEqual((await fs.readdir(path.join(home, 'Images'))).sort(), ['Rose_01.jpg', 'b.png']);
});

test('the desktop program keeps settings apart from your folder', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'smart-desk-')), mine = path.join(dir, 'SmArt v1.0'), own = path.join(dir, 'settings'); t.after(() => fs.rm(dir, { recursive: true, force: true })); await fs.mkdir(path.join(mine, 'Images'), { recursive: true }); await fs.mkdir(own); await fs.writeFile(path.join(mine, '.env'), 'AI_NAME=From my folder\nAI_BASE_URL=http://127.0.0.1:9/v1\nAI_MODEL=m\n'); await fs.writeFile(path.join(own, '.env'), 'AI_NAME=From settings\nAI_MODEL=\n');
  const h = await helper({ SMART_FOLDER: '', SMART_HOME: mine, SMART_CONFIG: path.join(own, 'smart.config.json') }); t.after(h.stop); const j = await (await h.call('/api/hello', { headers: { 'x-smart-hello': '1' } })).json(); assert.equal(j.folder.path, path.join(mine, 'Images')); assert.deepEqual(j.ai.map(a => a.name), ['From settings']);
  await h.call('/api/connect', { method: 'POST', body: JSON.stringify({ share: true }) }); assert.deepEqual((await fs.readdir(own)).sort(), ['.env', 'smart.config.json']); assert.deepEqual((await fs.readdir(mine)).sort(), ['.env', 'Images'], 'no keys in your folder');
});

test('nothing outside the folder and nobody but the page can use it', async t => {
  const h = await helper(); t.after(h.stop); await fs.writeFile(path.join(h.dir, 'secret.txt'), 'secret'); await fs.symlink(h.dir, path.join(h.folder, 'way out')).catch(() => {});
  for (const p of ['../secret.txt', '..%2fsecret.txt', 'way out/secret.txt', '/etc/passwd', 'C:\\Windows\\win.ini', 'con', 'a/./b', 'x\u0000y', 'name.']) { const r = await h.call(file(p)); assert.ok(r.status >= 400, p + ' was allowed'); assert.doesNotMatch(await r.text(), /secret"|root:/); }
  assert.equal((await h.call('/api/folder', { headers: { 'x-smart': 'wrong' } })).status, 403); assert.equal((await h.call('/api/hello', { headers: {} })).status, 403);
  const at = `http://localhost:${h.port}`; assert.equal((await raw(at + '/', { host: 'evil.example' })).status, 403); assert.equal((await raw(at + '/api/folder', { host: `localhost:${h.port}`, origin: 'https://evil.example', 'x-smart': h.token })).status, 403); assert.equal((await raw(at + '/..%2fserver.mjs', { host: `localhost:${h.port}` })).status >= 400, true);
  for (const u of ['http://127.0.0.1:22/', 'https://127.0.0.1/a.png', 'https://example.com/a.png', 'file:///etc/passwd', 'https://upload.wikimedia.org@evil.example/a.png']) assert.ok((await h.call('/api/picture?url=' + encodeURIComponent(u))).status >= 400, u + ' was fetched');
  const page = await h.call('/'); assert.match(page.headers.get('content-security-policy'), /script-src 'self'/); assert.equal(page.status, 200);
});

test('a picture may come from any public website, and never from this computer or its network', async t => {
  const h = await helper({ NODE_OPTIONS: '--import=' + new URL('./fake-net.mjs', import.meta.url).href }); t.after(h.stop); const get = async (u, web = true) => { const r = await h.call('/api/picture?url=' + encodeURIComponent(u) + (web ? '&from=web' : '')); return [r.status, r.ok ? r.headers.get('content-type') : (await r.json()).error]; };
  for (const u of ['https://pictures.site/lotus.png', 'http://pictures.site/lotus.png', 'https://pictures.site/moved', 'https://blog.site/lotus', 'https://six.site/a.png']) assert.deepEqual(await get(u), [200, 'image/png'], u);
  for (const u of ['https://sneaky.site/a.png', 'https://half.site/a.png', 'https://home6.site/a.png', 'https://mapped.site/a.png', 'https://pictures.site/to-home', 'https://127.0.0.1/a.png', 'https://[::1]/a.png', 'https://2130706433/a.png', 'https://localhost/a.png', 'https://printer.local/a.png', 'https://intranet/a.png', 'https://pictures.site:8443/a.png', 'https://a:b' + '@pictures.site/a.png', 'file:///etc/passwd', 'https://unknown.site/a.png']) assert.equal((await get(u))[0], 403, u);
  assert.match((await get('https://blog.site/empty'))[1], /names no picture/); assert.equal((await get('https://pictures.site/a.txt'))[0], 415); assert.match((await get('https://pictures.site/no'))[1], /Ctrl\+V/); assert.equal((await get('https://pictures.site/lotus.png', false))[0], 403, 'the listed sources stay what they are');
});

test('Brave and a SearXNG of one\'s own bring pictures from the whole web', async t => {
  const h = await helper({ NODE_OPTIONS: '--import=' + new URL('./fake-net.mjs', import.meta.url).href }); t.after(h.stop); const ask = async o => { const r = await h.call('/api/search', { method: 'POST', body: JSON.stringify({ q: 'lotus', ...o }) }), j = await r.json(); return r.ok ? j.items : [r.status, j.error]; };
  assert.deepEqual(await ask({ engine: 'brave', key: 'BSA-good-key-123', country: 'XX' }), [{ title: 'Lotus <b>one</b>', page: 'https://blog.site/lotus', thumb: 'https://imgs.search.brave.com/t1', full: 'https://pictures.site/lotus.png', w: 2000, h: 1200, site: 'blog.site' }]); assert.equal((await ask({ engine: 'brave', key: 'BSA-wrong-key-123' }))[0], 401); assert.equal((await ask({ engine: 'brave', key: '' }))[0], 401);
  assert.deepEqual(await ask({ engine: 'searxng', key: 'https://searx.site/search/' }), [{ title: 'Diya', page: 'https://blog.site/diya', thumb: 'https://pictures.site/t.png', full: 'https://pictures.site/diya.png', w: 1200, h: 800, site: 'blog.site' }]); assert.match((await ask({ engine: 'searxng', key: 'https://searx.site', q: 'closed' }))[1], /json/); assert.match((await ask({ engine: 'searxng', key: 'https://searx.site', q: 'page' }))[1], /no SearXNG/); assert.equal((await ask({ engine: 'searxng', key: 'file:///x' }))[0], 400); assert.equal((await ask({ engine: 'constructor' }))[0], 400); assert.equal((await ask({ engine: 'google' }))[0], 400);
});

test('Claude, other AIs and picture makers answer through the helper, and a wrong key is explained', async t => {
  const s = await standIns(), h = await helper({ ANTHROPIC_API_KEY: 'test-key', ANTHROPIC_BASE_URL: s.url, AI_NAME: 'Pretend', AI_BASE_URL: s.url + '/v1', AI_MODEL: 'pretend-1', AI_API_KEY: 'test-key', AI_IMAGE_MODEL: 'paint-1' }); t.after(async () => { await h.stop(); await s.close(); });
  const hello = await (await h.call('/api/hello', { headers: { 'x-smart-hello': '1' } })).json(); assert.deepEqual(hello.ai.map(a => a.id).sort(), ['claude', 'custom']); assert.equal(hello.paint[0].id, 'custom');
  for (const provider of ['claude', 'custom']) { const r = await h.call('/api/ai', { method: 'POST', body: JSON.stringify({ provider, system: 'Be kind.', messages: [{ role: 'user', content: 'hi' }] }) }), text = (await r.text()).trim().split('\n').map(x => JSON.parse(x)); assert.equal(text.map(x => x.t || '').join(''), 'Hello from the pretend AI.', provider); assert.equal(text.at(-1).end, 'done'); }
  const asked = s.seen.find(x => x.path === '/v1/messages'); assert.equal(asked.body.model, 'pretend-1'); assert.equal(asked.body.fallbacks, 'default'); assert.equal(asked.body.stream, true);
  const pic = await h.call('/api/paint', { method: 'POST', body: JSON.stringify({ provider: 'custom', prompt: 'a lamp', shape: 'wide' }) }); assert.equal(pic.headers.get('content-type'), 'image/png'); assert.equal(s.seen.find(x => x.path === '/v1/images/generations').body.size, '1536x1024');
  const bad = await helper({ ANTHROPIC_API_KEY: 'wrong', ANTHROPIC_BASE_URL: s.url, ANTHROPIC_MODEL: 'pretend-1' }); t.after(bad.stop); const no = await bad.call('/api/ai', { method: 'POST', body: JSON.stringify({ provider: 'claude', messages: [{ role: 'user', content: 'hi' }] }) }); assert.equal(no.status, 401); assert.match((await no.json()).error, /did not accept the key/);
});

test('other apps get in only with the key, and the open page does their work', async t => {
  const h = await helper(); t.after(h.stop); const rpc = (m, key) => fetch(new URL('/mcp', h.url), { method: 'POST', headers: { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer ' + key } : {}) }, body: JSON.stringify(m) });
  assert.equal((await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, 'guess')).status, 401); assert.equal((await h.call('/api/connect', { method: 'POST', body: JSON.stringify({ share: true }) })).status, 200); const { key } = await (await h.call('/api/connect')).json(); assert.ok(key.length > 24); assert.equal((await rpc({ jsonrpc: '2.0', id: 1, method: 'tools/list' }, 'guess')).status, 401);
  const init = await (await rpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } }, key)).json(); assert.equal(init.result.serverInfo.name, 'smart'); assert.equal((await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' }, key)).status, 202); const tools = (await (await rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, key)).json()).result.tools; assert.ok(tools.some(x => x.name === 'smart_make')); assert.equal((await (await rpc({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'smart_make', arguments: {} } }, key)).json()).error.code, -32602);
  let on = true; const page = (async () => { while (on) try { const j = await (await h.call('/api/jobs')).json(); if (j) await h.call('/api/jobs', { method: 'POST', body: JSON.stringify({ id: j.id, text: 'did ' + (j.input.request || j.tool), image: 'QUJD' }) }); } catch (e) { return; /* the helper has stopped */ } })(); await new Promise(r => setTimeout(r, 120));
  const made = await (await rpc({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'smart_make', arguments: { request: 'Diwali card' } } }, key)).json(); assert.equal(made.result.content[0].text, 'did Diwali card'); assert.equal(made.result.content[1].type, 'image');
  const api = await fetch(new URL('/api/v1/run', h.url), { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key }, body: JSON.stringify({ request: 'Holi card' }) }); assert.equal((await api.json()).text, 'did Holi card');
  /* Started as a program, SmArt passes the work to the window that is already open. */
  const two = await helper({ ...h.env }, ['--mcp', '--port', String(h.port)]); let out = ''; two.p.stdout.on('data', d => { out += d; }); two.p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 9, method: 'tools/call', params: { name: 'smart_look', arguments: {} } }) + '\n'); for (let i = 0; i < 80 && !out.includes('\n'); i++) await new Promise(r => setTimeout(r, 50)); assert.equal(JSON.parse(out).result.content[0].text, 'did smart_look'); await two.stop(); on = false; void page;
});

test('tools from an added MCP server can be used, with safe ones marked', async t => {
  const s = await standIns(), h = await helper(); t.after(async () => { await h.stop(); await s.close(); }); const add = o => h.call('/api/connect', { method: 'POST', body: JSON.stringify({ add: o }) });
  assert.equal((await add({ name: 'Plain', url: 'http://example.com/mcp' })).status, 400); assert.equal((await add({ name: 'Numbers', url: s.url + '/tools' })).status, 200); const { servers } = await (await h.call('/api/connect')).json(); assert.equal(servers[0].ready, true); assert.deepEqual(servers[0].tools.map(x => [x.name, x.safe]), [['add', true], ['wipe', false]]);
  const r = await (await h.call('/api/mcp/call', { method: 'POST', body: JSON.stringify({ server: 'Numbers', tool: 'add', input: { a: 40, b: 2 } }) })).json(); assert.equal(r.text, '42'); assert.equal((await h.call('/api/mcp/call', { method: 'POST', body: JSON.stringify({ server: 'Numbers', tool: 'none', input: {} }) })).status, 502);
});
