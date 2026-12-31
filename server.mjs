/* The SmArt helper: shows the app, keeps files in one folder, fetches pictures that web pages may not read,
   and talks to the AI you chose. It listens on this computer only. */
import http from 'node:http';
import net from 'node:net';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { Readable, Transform } from 'node:stream';

if (+process.versions.node.split('.')[0] < 20) { console.error('SmArt needs Node.js 20 or newer. Get it from https://nodejs.org and start again.'); process.exit(1); }
/* The program, and the folder the person knows: one and the same, except in the desktop program. */
const HERE = path.dirname(fileURLToPath(import.meta.url)), APP = path.join(HERE, 'app'), HOME = process.env.SMART_HOME || HERE, CONFIG = process.env.SMART_CONFIG || path.join(HERE, 'smart.config.json');
const args = process.argv.slice(2), flag = n => { const i = args.findIndex(a => a === '--' + n || a.startsWith(`--${n}=`)); return i < 0 ? '' : args[i].includes('=') ? args[i].split('=').slice(1).join('=') : args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : 'yes'; };

/* .env: KEY=value lines, first beside the settings, then in the person's folder. Real environment variables win. */
for (const d of new Set([path.dirname(CONFIG), HOME])) try { for (const l of fs.readFileSync(path.join(d, '.env'), 'utf8').split(/\r?\n/)) { const m = /^\s*(?:export\s+)?([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/.exec(l); if (m && m[2] && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2'); } } catch (e) { /* no .env is fine */ }
const AI = await import('./lib/ai.mjs'), MCP = await import('./lib/mcp.mjs'), STDIO = !!flag('mcp');
const say = STDIO ? console.error : console.log;

let config = {}; try { config = JSON.parse(fs.readFileSync(CONFIG, 'utf8')); } catch (e) { /* first run */ }
/* Nobody has chosen a folder yet: use the picture folder somebody made beside the app, else one of SmArt's own. */
function beside() {
  const look = d => { try { return fs.readdirSync(d, { withFileTypes: true }).filter(e => !/^[._$]|^desktop\.ini$/i.test(e.name)); } catch (e) { return []; } }, own = HOME === HERE || fs.existsSync(path.join(HOME, 'server.mjs')) ? path.join(HOME, 'SmArt-Folder') : HOME; if (own !== HOME && look(own).length) return own;
  const made = look(HOME).find(e => e.isDirectory() && /^(my )?(images|pictures|photos)$/i.test(e.name)); return made ? path.join(HOME, made.name) : own;
}
const asked = flag('folder') || process.env.SMART_FOLDER, isThere = d => fsp.stat(d).then(s => s.isDirectory(), () => false);
/* The folder can be away for a while: a USB drive that is not plugged in, Google Drive that is still starting. SmArt opens all the same.
   While even the home folder is away (blind), nobody can see which picture folder lies in it: that is looked up when it is back. */
let ROOT = path.resolve(asked || config.folder || beside()), blind = !asked && !config.folder && !(await isThere(HOME));
const present = make => Promise.race([(async () => {
  if (blind && await isThere(HOME)) { blind = false; make = true; ROOT = path.resolve(beside()); }
  if (make && !blind && (asked || !config.folder)) await fsp.mkdir(ROOT, { recursive: true }); return isThere(ROOT);
})().catch(() => false), new Promise(r => { setTimeout(r, 4000, false).unref(); })]);
const needFolder = async () => { if (!(await present())) throw new Bad(503, `Your folder cannot be reached now: ${ROOT}. Connect its drive or start Google Drive, or choose another folder.`); }; await present(true);
/* The desktop program puts its own ways in here. */
export const desk = { command: 'node', env: null, open: null }, folder = () => ROOT, settings = () => config, keep = () => keepConfig();
const TOKEN = crypto.randomBytes(24).toString('base64url'), bridge = new MCP.Bridge(), clients = new MCP.Clients(config.mcp), VERSION = '1.0.1';
const keepConfig = () => fsp.writeFile(CONFIG, JSON.stringify(config, null, 2), { mode: 0o600 }), same = (a, b) => { const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || '')); return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y); };
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', webmanifest: 'application/manifest+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', jfif: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif', bmp: 'image/bmp', ico: 'image/x-icon', txt: 'text/plain; charset=utf-8', md: 'text/plain; charset=utf-8', csv: 'text/csv; charset=utf-8', pdf: 'application/pdf', woff2: 'font/woff2', wasm: 'application/wasm' };
const CSP = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; media-src 'self' blob:; connect-src 'self' data: blob: https: http://localhost:* http://127.0.0.1:*; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
class Bad extends Error { constructor(status, message) { super(message); this.status = status; } }
const send = (res, status, body, head = {}) => { res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...head }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };

/* ---- the folder ---- */
const RESERVED = /^(con|prn|aux|nul|com\d|lpt\d)(\..*)?$/i, TRASH = '_SmArt trash';
async function inside(p, forWrite) {
  const parts = String(p || '').split('/').filter(Boolean); if (!parts.length || parts.length > 8) throw new Bad(400, 'That file name is not allowed.');
  for (const s of parts) if (s === '.' || s === '..' || /[\\:*?"<>|\u0000-\u001f]/.test(s) || RESERVED.test(s) || s.length > 180 || /[. ]$/.test(s)) throw new Bad(400, 'That file name is not allowed.');
  await needFolder(); const full = path.join(ROOT, ...parts), real = await fsp.realpath(ROOT); if (forWrite) await fsp.mkdir(path.dirname(full), { recursive: true });
  /* A shortcut inside the folder must not lead out of it. */
  let probe = full; for (;;) { try { const r = await fsp.realpath(probe); if (r !== real && !r.startsWith(real + path.sep)) throw new Bad(403, 'That file is outside the chosen folder.'); break; } catch (e) { if (e instanceof Bad) throw e; const up = path.dirname(probe); if (up === probe) throw new Bad(404, 'That file is not here.'); probe = up; } } return full;
}
async function list() { await needFolder(); const out = [], walk = async (d, pre, deep) => { let l = []; try { l = await fsp.readdir(d, { withFileTypes: true }); } catch (e) { return; } for (const e of l) { if (out.length > 4000 || /^[._$]|^(node_modules|System Volume Information)$/.test(e.name)) continue; if (e.isDirectory()) { if (deep < 3) await walk(path.join(d, e.name), pre + e.name + '/', deep + 1); } else if (e.isFile()) { try { const s = await fsp.stat(path.join(d, e.name)); out.push({ path: pre + e.name, name: e.name, size: s.size, time: s.mtimeMs }); } catch (x) { /* vanished meanwhile */ } } } }; await walk(ROOT, '', 0); return out; }
/* Good places to keep pictures: cloud drives that sync by themselves, then the usual folders and the computer's drives.
   With `dir`, the folders inside it, so one can be picked by clicking. */
async function places(dir) {
  const is = async d => { try { return (await fsp.stat(d)).isDirectory(); } catch (e) { return false; } };
  if (dir) { if (!path.isAbsolute(dir)) throw new Bad(400, 'Give the full folder path.'); let l; try { l = await fsp.readdir(dir, { withFileTypes: true }); } catch (e) { throw new Bad(404, 'That folder cannot be opened.'); } const up = path.dirname(dir); return { path: dir, up: up === dir ? null : up, folders: l.filter(e => e.isDirectory() && !/^[.$]|^(System Volume Information|node_modules|Windows|Program Files.*|ProgramData|Recovery)$/i.test(e.name)).map(e => ({ name: e.name, path: path.join(dir, e.name) })).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 400) }; }
  const home = os.homedir(), out = [], add = async (kind, name, p) => { if (p && !out.some(o => o.path === p) && (await is(p))) out.push({ kind, name, path: p }); }, win = process.platform === 'win32', drives = win ? (await Promise.all([...'CDEFGHIJKLMNOPQRSTUVWXYZ'].map(async c => ((await is(c + ':\\')) ? c + ':\\' : null)))).filter(Boolean) : [];
  for (const d of [...drives, home]) for (const n of ['My Drive', 'Google Drive', 'GoogleDrive']) await add('google', 'Google Drive', path.join(d, n)); if (process.platform === 'darwin') { const c = path.join(home, 'Library', 'CloudStorage'); try { for (const n of await fsp.readdir(c)) { await add('google', 'Google Drive', n.startsWith('GoogleDrive') ? path.join(c, n, 'My Drive') : ''); await add('cloud', n.split('-')[0], n.startsWith('GoogleDrive') ? '' : path.join(c, n)); } } catch (e) { /* none */ } }
  await add('cloud', 'OneDrive', process.env.OneDrive || path.join(home, 'OneDrive')); await add('cloud', 'Dropbox', path.join(home, 'Dropbox')); for (const n of ['Pictures', 'Desktop', 'Documents', 'Downloads']) await add('folder', n, path.join(home, n)); for (const d of drives) await add('drive', `Drive ${d.slice(0, 2)}`, d); if (!win) await add('drive', 'Home', home); return { places: out };
}
const limited = max => { let n = 0; return new Transform({ transform(c, _, cb) { n += c.length; cb(n > max ? new Bad(413, 'That file is too large.') : null, c); } }); };

/* ---- pictures from known sources only ---- */
const PICTURE_HOSTS = ['upload.wikimedia.org', 'thumb.wikimedia.org', 'commons.wikimedia.org', 'api.openverse.org', 'live.staticflickr.com', 'staticflickr.com', 'images.pexels.com', 'cdn.pixabay.com', 'pixabay.com', 'images.unsplash.com', 'inaturalist-open-data.s3.amazonaws.com', 'static.inaturalist.org', 'www.artic.edu', 'openaccess-cdn.clevelandart.org', 'images.metmuseum.org', 'images-assets.nasa.gov', 'cdn.stocksnap.io', 'images.rawpixel.com', 'upload.wikipedia.org'];
const allowed = u => u.protocol === 'https:' && !u.port && !u.username && PICTURE_HOSTS.some(h => u.hostname === h || (h === 'staticflickr.com' && u.hostname.endsWith('.' + h)));
/* A picture a person points at may lie on any public website, but never on this computer or its network: https only, a real name, and every
   address behind it public. Because the certificate must fit the name, a name that changes its address in between leads nowhere. */
const PRIVATE = new net.BlockList(); for (const [a, n] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3]]) PRIVATE.addSubnet(a, n, 'ipv4');
const isPublic = a => (net.isIPv4(a) ? !PRIVATE.check(a) : /^[23][0-9a-f]{3}:/i.test(a) && !/^(2001:0{0,3}:|2001:0?db8:|2002:)/i.test(a));
async function outside(u) {
  const h = u.hostname; if (u.protocol !== 'https:' || u.port || u.username || u.password || net.isIP(h.replace(/^\[|\]$/g, '')) || !/\.[a-z][a-z0-9-]*[a-z0-9]$/i.test(h) || /\.(local|localhost|internal|intranet|lan|home|corp|test|invalid|example|onion|arpa)$/i.test(h)) return false;
  /* Some offices let only their proxy look up names. The desktop program goes through it, so there an unknown name may still be reached. */
  try { const l = await dns.lookup(h, { all: true }); return l.length > 0 && l.every(x => isPublic(x.address)); } catch (e) { return !!process.versions.electron; }
}
const words = async (r, max) => { const b = []; let n = 0; for await (const c of r.body) { b.push(c); n += c.length; if (n > max) break; } return Buffer.concat(b).toString('utf8'); };
const MAIN_PICTURE = /<meta\b[^>]*\b(?:property|name)\s*=\s*["'](?:og:image(?::secure_url|:url)?|twitter:image(?::src)?)["'][^>]*>/i;
async function picture(raw, res, web) {
  let u, page = false; try { u = new URL(web ? String(raw).replace(/^http:/i, 'https:') : raw); } catch (e) { throw new Bad(400, 'That address is not valid.'); }
  for (let hop = 0; hop < 6; hop++) {
    if (!(web ? await outside(u) : allowed(u))) throw new Bad(403, web ? 'That address cannot be used. It must belong to a public website and begin with https://' : 'Pictures can only come from the listed sources.');
    let r; try { r = await fetch(u, { redirect: 'manual', headers: { 'user-agent': web ? `Mozilla/5.0 (compatible; SmArt/${VERSION}; +https://www.vrraisal.com)` : `SmArt/${VERSION} (https://www.vrraisal.com)`, accept: web ? 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8,text/html;q=0.5' : 'image/*' }, signal: AbortSignal.timeout(30000) }); } catch (e) { throw new Bad(502, 'That picture could not be downloaded.'); }
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) { u = new URL(r.headers.get('location'), u); continue; }
    const type = (r.headers.get('content-type') || '').split(';')[0].trim().toLowerCase(); if (!r.ok) throw new Bad(r.status === 429 ? 429 : 502, web && [401, 403].includes(r.status) ? 'That website does not hand out its pictures. Copy the picture itself there, and press Ctrl+V in SmArt.' : 'That picture could not be downloaded.');
    /* The address of a page: take the picture the page itself names as its main one. */
    if (web && !page && /^(text\/html|application\/xhtml\+xml)$/.test(type)) { const m = MAIN_PICTURE.exec(await words(r, 6e5)), a = m && /\bcontent\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(m[0]); if (!a) throw new Bad(415, 'That is the address of a page, and the page names no picture. Right-click the picture there and copy its own address.'); page = true; try { u = new URL((a[1] || a[2]).replace(/&amp;/g, '&'), u); u.protocol = 'https:'; } catch (e) { throw new Bad(415, 'No picture was found on that page.'); } continue; }
    if (!/^image\/(png|jpe?g|webp|gif|avif|bmp)$/.test(type)) throw new Bad(415, 'That address is not a picture.');
    res.writeHead(200, { 'content-type': type, 'cache-control': 'private, max-age=86400', 'x-content-type-options': 'nosniff' }); return pipeline(Readable.fromWeb(r.body), limited(6e7), res);
  }
  throw new Bad(502, 'That picture moved too often.');
}

/* ---- search engines that officially answer programs: Brave with a key, and a SearXNG of one's own ---- */
const webUrl = (x, base) => { try { const u = new URL(x, base); return /^https?:$/.test(u.protocol) ? u.href.replace(/^http:/, 'https:') : ''; } catch (e) { return ''; } };
const ASK = {
  async brave({ q, key, country, safe }) {
    if (!/^[\w.-]{10,200}$/.test(key)) throw new Bad(401, 'This key does not look right. Copy it again from the Brave Search API page.');
    const go = c => fetch('https://api.search.brave.com/res/v1/images/search?' + new URLSearchParams({ q: q.slice(0, 400), count: '60', country: c, safesearch: safe ? 'strict' : 'off' }), { headers: { accept: 'application/json', 'x-subscription-token': key }, signal: AbortSignal.timeout(15000) });
    let r = await go(country); if (r.status === 422 && country !== 'ALL') r = await go('ALL'); if ([401, 403, 422].includes(r.status)) throw new Bad(401, 'Brave did not accept the key. Check it in Settings.'); if (r.status === 429) throw new Bad(429, 'The searches of this key are used up for now.'); if (!r.ok) throw new Bad(502, 'Brave Search is not answering right now.');
    return (JSON.parse(await words(r, 6e6)).results || []).map(x => ({ title: x.title, page: webUrl(x.url), thumb: webUrl((x.thumbnail || {}).src), full: webUrl((x.properties || {}).url), w: +(x.properties || {}).width || +(x.thumbnail || {}).width || 0, h: +(x.properties || {}).height || +(x.thumbnail || {}).height || 0, site: x.source }));
  },
  async searxng({ q, page, key, safe }) {
    let u; try { u = new URL(key.replace(/\/+(search)?\/*$/, '') + '/search'); } catch (e) { u = null; } if (!u || !/^https?:$/.test(u.protocol)) throw new Bad(400, 'Give the address of your SearXNG in Settings, for example http://localhost:8888'); u.search = new URLSearchParams({ q, categories: 'images', format: 'json', pageno: String(page + 1), safesearch: safe ? '2' : '0' });
    let r; try { r = await fetch(u, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(20000) }); } catch (e) { throw new Bad(502, 'Your SearXNG cannot be reached. Is it running?'); }
    if (r.status === 403) throw new Bad(403, 'This SearXNG does not answer programs. Its owner must add “json” to the formats in settings.yml.'); if (r.status === 429) throw new Bad(429, 'This SearXNG is busy. Try again in a minute.'); let j; try { j = r.ok ? JSON.parse(await words(r, 8e6)) : null; } catch (e) { j = null; } if (!j) throw new Bad(502, 'There is no SearXNG at that address.');
    return (j.results || []).filter(x => x.img_src).map(x => { const s = /(\d{2,5})\s*[x×]\s*(\d{2,5})/.exec(x.resolution || '') || []; return { title: x.title, page: webUrl(x.url), thumb: webUrl(x.thumbnail_src || x.img_src, u), full: webUrl(x.img_src, u), w: +s[1] || 0, h: +s[2] || 0, site: x.source }; });
  }
};
async function ask(j) {
  const q = String(j.q || '').trim().slice(0, 300), id = String(j.engine); if (!q || !Object.hasOwn(ASK, id)) throw new Bad(400, 'That search is not known.');
  const l = await ASK[id]({ q, page: Math.min(20, Math.max(0, +j.page || 0)), key: String(j.key || '').trim(), country: /^[A-Z]{2}$/.test(j.country) ? j.country : 'ALL', safe: j.safe !== false }).catch(e => { throw e instanceof Bad ? e : new Bad(502, 'That search engine is not answering right now.'); }), host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  return { items: l.filter(x => x.thumb && x.full).slice(0, 100).map(x => ({ ...x, title: String(x.title || '').slice(0, 200), site: host(x.page) || String(x.site || '').slice(0, 80) })) };
}

const readJson = async (req, max) => { const b = []; let n = 0; for await (const c of req) { n += c.length; if (n > max) throw new Bad(413, 'That is too much at once.'); b.push(c); } try { return JSON.parse(Buffer.concat(b).toString('utf8') || '{}'); } catch (e) { throw new Bad(400, 'The request could not be read.'); } };

async function api(req, res, url) {
  const p = url.pathname, m = req.method, q = url.searchParams;
  if (p === '/api/hello') { if (req.headers['x-smart-hello'] !== '1') throw new Bad(403, 'Not allowed.'); const here = await present(); return send(res, 200, { smart: true, version: VERSION, token: TOKEN, folder: { name: path.basename(ROOT) || ROOT, path: ROOT, away: !here }, ai: await AI.available(), paint: await AI.painters() }); }
  /* Other apps come in with their own key, only while the person has switched this on, and only to these two doors. */
  if (p === '/api/v1/run' && m === 'POST') { if (!config.share || !same((req.headers.authorization || '').replace(/^Bearer\s+/i, ''), config.key)) throw new Bad(401, 'This needs the key from SmArt settings, API and MCP.'); const j = await readJson(req, 1e6), t = j.actions ? 'actions' : MCP.TOOLS.some(x => x.name === j.tool) ? j.tool : 'smart_make'; if (!bridge.online) await wake(); const r = await bridge.run(t, j.actions ? { actions: j.actions } : j.input || { request: String(j.request || '') }); return send(res, r.bad ? 422 : 200, r); }
  if (!same(req.headers['x-smart'], TOKEN)) throw new Bad(403, 'Please reload the page.');
  if (p === '/api/jobs' && m === 'GET') return bridge.poll(res);
  if (p === '/api/jobs' && m === 'POST') { const j = await readJson(req, 3e7); bridge.answer(String(j.id), { text: String(j.text || '').slice(0, 60000), image: typeof j.image === 'string' ? j.image : '', files: j.files, bad: !!j.bad }); return send(res, 200, { ok: true }); }
  if (p === '/api/connect' && m === 'GET') return send(res, 200, { share: !!config.share, key: config.share ? config.key : '', port: server.address().port, script: path.join(HERE, 'server.mjs'), command: desk.command, env: desk.env, servers: await clients.all() });
  if (p === '/api/connect' && m === 'POST') { const j = await readJson(req, 1e5); if (typeof j.share === 'boolean') { config.share = j.share; if (j.share && !config.key) config.key = crypto.randomBytes(24).toString('base64url'); } if (j.newKey) config.key = crypto.randomBytes(24).toString('base64url'); if (j.add) { const name = String(j.add.name || '').trim().slice(0, 40); if (!name) throw new Bad(400, 'Give the server a name.'); let url; try { url = MCP.checkUrl(String(j.add.url || '')); } catch (e) { throw new Bad(400, /https/.test(e.message) ? e.message : 'That address is not valid.'); } clients.list = clients.list.filter(s => s.name !== name); clients.list.push(await clients.connect({ name, url, key: String(j.add.key || '').trim(), tools: [] })); } if (j.remove) clients.list = clients.list.filter(s => s.name !== j.remove); if (j.again) for (const s of clients.list) { s.ready = false; s.error = ''; } config.mcp = clients.list.map(({ name, url, key }) => ({ name, url, key })); await keepConfig(); return send(res, 200, { ok: true }); }
  if (p === '/api/mcp/call' && m === 'POST') { const j = await readJson(req, 1e6); try { return send(res, 200, await clients.call(String(j.server), String(j.tool), j.input)); } catch (e) { throw new Bad(502, e.cause ? 'That server could not be reached.' : e.message); } }
  if (p === '/api/folder' && m === 'GET') return send(res, 200, await list());
  if (p === '/api/folder/places' && m === 'GET') return send(res, 200, await places(q.get('in')));
  if (p === '/api/folder/root' && m === 'POST') { const j = await readJson(req, 1e4), dir = String(j.path || '').trim(); if (!path.isAbsolute(dir)) throw new Bad(400, 'Give the full folder path, for example D:\\Pictures\\Shop.'); let s = null; try { s = await fsp.stat(dir); } catch (e) { if (!j.create) throw new Bad(404, 'That folder does not exist.'); await fsp.mkdir(dir, { recursive: true }); } if (s && !s.isDirectory()) throw new Bad(400, 'That is a file, not a folder.'); ROOT = path.resolve(dir); blind = false; config.folder = ROOT; await keepConfig(); return send(res, 200, { name: path.basename(ROOT) || ROOT, path: ROOT }); }
  if (p === '/api/folder/exists' && m === 'GET') return send(res, 200, { exists: fs.existsSync(await inside(q.get('path'))) });
  if (p === '/api/folder/file') {
    if (m === 'GET') { const f = await inside(q.get('path')); let s; try { s = await fsp.stat(f); } catch (e) { throw new Bad(404, 'That file is no longer here.'); } if (!s.isFile()) throw new Bad(404, 'That file is no longer here.'); res.writeHead(200, { 'content-type': 'application/octet-stream', 'content-length': s.size, 'cache-control': 'no-store', 'content-disposition': 'attachment', 'x-content-type-options': 'nosniff' }); return pipeline(fs.createReadStream(f), res); }
    if (m === 'PUT') { const f = await inside(q.get('path'), true), tmp = f + '.' + crypto.randomBytes(4).toString('hex') + '.part'; try { await pipeline(req, limited(6e8), fs.createWriteStream(tmp)); await fsp.rename(tmp, f); } catch (e) { await fsp.rm(tmp, { force: true }); throw e; } return send(res, 200, { ok: true }); }
    /* Nothing is ever erased: removed files move to a trash folder beside the others. */
    if (m === 'DELETE') { const f = await inside(q.get('path')); if (!fs.existsSync(f)) throw new Bad(404, 'That file is no longer here.'); const d = path.join(ROOT, TRASH); await fsp.mkdir(d, { recursive: true }); await fsp.rename(f, path.join(d, Date.now() + ' ' + path.basename(f))); return send(res, 200, { ok: true }); }
  }
  if (p === '/api/picture' && m === 'GET') return picture(q.get('url'), res, q.get('from') === 'web');
  if (p === '/api/search' && m === 'POST') return send(res, 200, await ask(await readJson(req, 1e4)));
  if (p === '/api/ai/models' && m === 'GET') return send(res, 200, await AI.models(q.get('provider')));
  if (p === '/api/paint' && m === 'POST') { const j = await readJson(req, 2e4), stop = new AbortController(); res.on('close', () => stop.abort()); if (!String(j.prompt || '').trim()) throw new Bad(400, 'Describe the picture first.'); const r = await AI.paint(j, stop.signal); return send(res, 200, r.data, { 'content-type': r.type }); }
  if (p === '/api/ai' && m === 'POST') {
    const j = await readJson(req, 4e7); if (!Array.isArray(j.messages) || !j.messages.length || j.messages.some(x => !x || !['user', 'assistant'].includes(x.role) || typeof x.content !== 'string')) throw new Bad(400, 'The question is empty.'); if (j.images && !(Array.isArray(j.images) && j.images.length <= 6 && j.images.every(i => i && /^image\/(png|jpeg|webp|gif)$/.test(i.type) && /^[A-Za-z0-9+/=]+$/.test(i.data)))) throw new Bad(400, 'Those pictures could not be read.');
    const stop = new AbortController(); res.on('close', () => stop.abort()); const it = AI.ask({ provider: String(j.provider), model: j.model ? String(j.model).slice(0, 120) : '', system: j.system ? String(j.system) : '', messages: j.messages, images: j.images, web: !!j.web, effort: ['low', 'medium', 'high'].includes(j.effort) ? j.effort : 'low' }, stop.signal); let open = false;
    try { for await (const x of it) { if (!open) { res.writeHead(200, { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }); open = true; } res.write(JSON.stringify(x) + '\n'); } res.end(); } catch (e) { if (stop.signal.aborted) return; if (!open) throw e; res.end(JSON.stringify({ err: e.message }) + '\n'); } return;
  }
  throw new Bad(404, 'Not found.');
}

/* MCP over HTTP for apps on this computer. */
async function mcp(req, res) { if (!config.share || !same((req.headers.authorization || '').replace(/^Bearer\s+/i, ''), config.key)) throw new Bad(401, 'Switch on “Let other apps use SmArt” in settings and use its key.'); if (req.method !== 'POST') { res.setHeader('allow', 'POST'); throw new Bad(405, 'Use POST.'); } const j = await readJson(req, 1e6), list = Array.isArray(j) ? j : [j], out = (await Promise.all(list.map(x => MCP.serve(x, { bridge, version: VERSION, wake })))).filter(Boolean); if (!out.length) { res.writeHead(202); return res.end(); } return send(res, 200, Array.isArray(j) ? out : out[0]); }
/* Opens SmArt's window when a request comes in and nobody is there to do the work. */
async function wake() { if (desk.open) desk.open(); else openPage(`http://localhost:${server.address().port}/`); for (let i = 0; i < 50; i++) { await new Promise(r => setTimeout(r, 500)); if (bridge.online) return; } throw new Error(`Open SmArt first: http://localhost:${server.address().port}/`); }
function openPage(link) { const [cmd, a] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', link]] : process.platform === 'darwin' ? ['open', [link]] : ['xdg-open', [link]]; try { spawn(cmd, a, { stdio: 'ignore', detached: true }).on('error', () => {}).unref(); } catch (e) { /* open the link by hand */ } }

async function page(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') throw new Bad(405, 'Not allowed.'); let p; try { p = decodeURIComponent(url.pathname); } catch (e) { throw new Bad(400, 'Bad address.'); } if (p.endsWith('/')) p += 'index.html'; const f = path.normalize(path.join(APP, p)); if (!f.startsWith(APP + path.sep) || p.includes('\0')) throw new Bad(403, 'Not allowed.'); let s; try { s = await fsp.stat(f); } catch (e) { throw new Bad(404, 'Not found.'); } if (!s.isFile()) throw new Bad(404, 'Not found.');
  const tag = `"${s.size.toString(36)}-${Math.floor(s.mtimeMs).toString(36)}"`, head = { 'content-type': TYPES[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-cache', etag: tag, 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'content-security-policy': CSP, 'cross-origin-opener-policy': 'same-origin' }; if (req.headers['if-none-match'] === tag) { res.writeHead(304, head); return res.end(); } res.writeHead(200, { ...head, 'content-length': s.size }); if (req.method === 'HEAD') return res.end(); return pipeline(fs.createReadStream(f), res);
}

const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;
export const server = http.createServer(async (req, res) => {
  try {
    /* Only this computer's own address, so another website cannot reach in by renaming itself. */
    if (!LOCAL.test(req.headers.host || '')) throw new Bad(403, 'Not allowed.'); const o = req.headers.origin; if (o && o !== `http://${req.headers.host}`) throw new Bad(403, 'Not allowed.'); if (req.headers['sec-fetch-site'] && !['same-origin', 'none'].includes(req.headers['sec-fetch-site']) && req.url.startsWith('/api/')) throw new Bad(403, 'Not allowed.');
    const url = new URL(req.url, 'http://localhost'); await (url.pathname === '/mcp' ? mcp(req, res) : url.pathname.startsWith('/api/') ? api(req, res, url) : page(req, res, url));
  } catch (e) { if (res.headersSent) return res.destroy(); const known = e.status >= 400 && e.status < 600; if (!known && e.code !== 'ERR_STREAM_PREMATURE_CLOSE') console.error('SmArt:', e.message); send(res, known ? e.status : e.code === 'ENOSPC' ? 507 : 500, { error: known ? e.message : e.code === 'ENOSPC' ? 'The disk is full.' : e.code === 'EACCES' || e.code === 'EPERM' ? 'This folder does not allow saving.' : 'Something went wrong in the SmArt helper.' }); }
});

const START = +(flag('port') || process.env.PORT || 4870);
const listen = (port, tries = 12) => new Promise((ok, no) => { server.once('error', e => (e.code === 'EADDRINUSE' && tries ? ok(listen(port + 1, tries - 1)) : no(e))); server.listen(port, '127.0.0.1', () => ok(server.address().port)); });
const start = async () => { const port = await listen(START), link = `http://localhost:${port}/`; say(`\n  SmArt is ready:  ${link}\n  Your folder:     ${ROOT}\n\n  Keep this window open while you work. Close it to stop.\n`); return link; };
/* node server.mjs --mcp : for AI apps that start their tools as a program and talk through its input and output.
   A SmArt that is already open does the work; otherwise this one opens a window when the first request comes. */
async function stdio() {
  let own = null; const APPFILE = process.env.SMART_APP, out = r => { if (r) process.stdout.write(JSON.stringify(r) + '\n'); }, fresh = async () => { try { return JSON.parse(await fsp.readFile(CONFIG, 'utf8')); } catch (e) { return config; } }, relay = async m => { const c = own ? {} : await fresh(); if (!c.share || !c.key) return undefined; try { const r = await fetch(`http://127.0.0.1:${(APPFILE && c.port) || START}/mcp`, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + c.key }, body: JSON.stringify(m), signal: AbortSignal.timeout(200000) }); if (r.status === 202) return null; return r.ok ? await r.json() : undefined; } catch (e) { return undefined; } };
  /* On a computer with the desktop program, that program is opened as soon as there is something to draw. */
  const viaProgram = async m => {
    if (m.method !== 'tools/call') return MCP.serve(m, { bridge, version: VERSION, wake }); const say = text => ({ jsonrpc: '2.0', id: m.id ?? null, result: { content: [{ type: 'text', text }], isError: true } }); if (!(await fresh()).share) return say('Open SmArt and switch on “Allow other apps on this computer” under Settings, API and MCP.');
    const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE; try { spawn(APPFILE, [], { stdio: 'ignore', detached: true, env }).on('error', () => {}).unref(); } catch (e) { /* said below */ } for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 600)); const r = await relay(m); if (r !== undefined) return r; } return say('SmArt did not open. Open it and try again.');
  };
  const handle = async m => { const r = await relay(m); if (r !== undefined) return out(r); if (APPFILE) return out(await viaProgram(m)); own = own || start(); await own; out(await MCP.serve(m, { bridge, version: VERSION, wake })); };
  let buf = ''; process.stdin.setEncoding('utf8'); process.stdin.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!l) continue; let m; try { m = JSON.parse(l); } catch (e) { out({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Not valid JSON' } }); continue; } handle(m).catch(e => out({ jsonrpc: '2.0', id: m.id ?? null, error: { code: -32603, message: e.message } })); } }); process.stdin.on('end', () => setTimeout(() => process.exit(0), 200));
}
/* Started as a program, and not loaded by another one? Windows may write the same path in different letter case. */
const asProgram = () => { const same = f => { try { f = fs.realpathSync(f); } catch (e) { f = path.resolve(f); } return process.platform === 'win32' ? f.toLowerCase() : f; }; return !!process.argv[1] && same(process.argv[1]) === same(fileURLToPath(import.meta.url)); };
if (asProgram()) { if (STDIO) await stdio(); else { const link = await start(); if (!flag('no-open') && !process.env.CI) openPage(link); } }
export { listen, TOKEN };
