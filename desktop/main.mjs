/* SmArt as a program of its own: one window with the helper (server.mjs) inside. No black window, no Node.js to install. */
import { app, BrowserWindow, dialog, ipcMain, Menu, nativeTheme, screen, session, shell } from 'electron';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import './net.mjs';
import { check } from './check.mjs';
import { smallBrowser } from './web.mjs';

const HERE = import.meta.dirname, WIN = process.platform === 'win32', ORIGIN = 'http://localhost:4870', SITE = 'https://www.vrraisal.com';
const has = n => process.argv.includes('--' + n), given = n => { const a = process.argv.find(x => x.startsWith(`--${n}=`)); return a ? a.slice(n.length + 3) : ''; };
/* --check tries everything once, writes a report and closes. It uses settings of its own, so it never touches yours. */
const CHECK = has('check'), read = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return {}; } };
/* --data=<folder> keeps everything of this start in that folder and opens no other program: for the tests. --names= then adds made-up websites. */
const TRIAL = !!given('data'); if (TRIAL) app.setPath('userData', path.resolve(given('data')));
const launch = async f => (TRIAL || CHECK ? '' : shell.openPath(f)), downloads = () => { if (!TRIAL && !CHECK) return app.getPath('downloads'); const d = path.join(app.getPath('userData'), 'Downloads'); fs.mkdirSync(d, { recursive: true }); return d; };
const usual = read(path.join(app.getPath('userData'), 'smart.config.json'));
if (CHECK) { app.setPath('userData', fs.mkdtempSync(path.join(app.getPath('temp'), 'SmArt check '))); fs.writeFileSync(path.join(app.getPath('userData'), 'smart.config.json'), JSON.stringify({ home: usual.home, folder: usual.folder })); }
const BUILT = read(path.join(HERE, '..', 'package.json')).built || '', DATA = app.getPath('userData'), CONFIG = path.join(DATA, 'smart.config.json'), config = read(CONFIG); fs.mkdirSync(DATA, { recursive: true });

/* A short diary for when something goes wrong. Never holds keys, words or pictures. */
const LOG = path.join(DATA, 'smart.log'), tidy = s => String(s).replaceAll(os.homedir(), '~');
const log = (...a) => { const l = tidy(`${new Date().toISOString()} ${a.map(x => (x instanceof Error ? x.stack || x.message : typeof x === 'string' ? x : JSON.stringify(x))).join(' ')}`).slice(0, 2000); try { if (fs.existsSync(LOG) && fs.statSync(LOG).size > 4e5) fs.renameSync(LOG, LOG + '.old'); fs.appendFileSync(LOG, l + '\n'); } catch (e) { /* a full disk must not stop SmArt */ } if (CHECK || !app.isPackaged) process.stdout.write(l + '\n'); };
console.error = log; console.log = () => {};
let told = false; const trouble = e => { log('Fault', e); if (CHECK) return app.exit(2); if (!told && app.isReady()) { told = true; dialog.showMessageBox({ type: 'warning', title: 'SmArt', message: 'Something went wrong inside SmArt.', detail: `${e && e.message}\n\nYour files are safe. If SmArt behaves strangely, close it and open it again.`, buttons: ['Go on'] }).finally(() => { told = false; }); } };
process.on('uncaughtException', trouble); process.on('unhandledRejection', trouble);

/* Only one SmArt at a time: a second start brings the first window forward. */
if (!CHECK && !app.requestSingleInstanceLock()) app.exit(0);
app.on('second-instance', () => front());

/* ---- the folder the person knows: the one this program was installed from, or one like it ---- */
const isDir = d => { try { return fs.statSync(d).isDirectory(); } catch (e) { return false; } }, PICTURES = /^(my )?(images|pictures|photos)$/i, LETTERS = 'CDEFGHIJKLMNOPQRSTUVWXYZ';
const like = d => fs.existsSync(path.join(d, 'Start-SmArt.bat')) || (/^smart/i.test(path.basename(d)) && fs.readdirSync(d).some(n => PICTURES.test(n)));
const noted = () => { try { return fs.readFileSync(path.join(process.resourcesPath, 'home.txt'), 'utf16le').replace(/^\uFEFF/, '').trim(); } catch (e) { return ''; } };
async function look() {
  const h = os.homedir(), at = [...(WIN ? [...LETTERS].flatMap(c => [`${c}:\\My Drive`, `${c}:\\`]) : []), ...['My Drive', 'Google Drive', 'OneDrive', 'Desktop', 'Documents', 'Downloads', 'Pictures'].map(n => path.join(h, n))], found = [];
  await Promise.race([Promise.all(at.map(async d => { for (const e of await fsp.readdir(d, { withFileTypes: true }).catch(() => [])) if (e.isDirectory() && /^smart/i.test(e.name)) try { const p = path.join(d, e.name); if (like(p)) found.push(p); } catch (x) { /* not ours to read */ } })), new Promise(r => { setTimeout(r, 3000); })]);
  /* More than one: the one with pictures, and of those the one that was used last. */
  const worth = p => { let t = 0; for (const n of fs.readdirSync(p)) if (PICTURES.test(n)) t = Math.max(t, fs.statSync(path.join(p, n)).mtimeMs); return t; };
  return found.map(p => { try { return [worth(p), p]; } catch (e) { return [-1, p]; } }).sort((a, b) => b[0] - a[0] || a[1].localeCompare(b[1])).map(x => x[1])[0];
}
/* The same folder under another drive letter, as happens with USB drives. */
async function moved(was) {
  const rest = was.slice(path.parse(was).root.length); let now = ''; if (!WIN || !rest) return now;
  await Promise.race([Promise.all([...LETTERS].map(async c => { const p = `${c}:\\${rest}`; try { if (!now && (await fsp.stat(p)).isDirectory() && like(p)) now = p; } catch (e) { /* not there */ } })), new Promise(r => { setTimeout(r, 3000); })]);
  if (now && config.folder && config.folder.toLowerCase().startsWith(was.toLowerCase() + path.sep)) { config.folder = now + config.folder.slice(was.length); fs.writeFileSync(CONFIG, JSON.stringify(config, null, 2), { mode: 0o600 }); }
  return now;
}
async function findHome() {
  const g = given('home') || process.env.SMART_HOME, t = noted(), good = d => { try { return !!d && isDir(d) && like(d); } catch (e) { return false; } }; if (g) return path.resolve(g);
  /* Installed again from another folder: that one counts from now on. */
  if (t && t !== config.noted) { config.noted = t; if (good(t)) return t; }
  /* Its drive may only be away for the moment, and Google Drive shows its drive a little before its folders. */
  if (config.home) for (let i = 0; i < 10; i++) {
    if (isDir(config.home)) return config.home;
    if (!isDir(path.parse(config.home).root)) return (await moved(config.home)) || config.home;
    await new Promise(r => { setTimeout(r, 300); });
  }
  /* A folder that was renamed is looked for. */
  const found = (good(t) && t) || (await look().catch(() => '')); if (found) return found;
  const own = path.join(app.getPath('pictures'), 'SmArt'); try { fs.mkdirSync(own, { recursive: true }); } catch (e) { log(e); } return own;
}

const home = await findHome(); process.env.SMART_CONFIG = CONFIG; process.env.SMART_HOME = home;
if (config.simple || has('simple')) app.disableHardwareAcceleration();
const { listen, desk, folder, settings, keep } = await import('../server.mjs');
const port = await listen(+process.env.PORT || 4870);
/* The page always sees the same address, whichever port was free. Its settings belong to that address. */
app.commandLine.appendSwitch('host-resolver-rules', [`MAP localhost:4870 127.0.0.1:${port}`, TRIAL && given('names')].filter(Boolean).join(', '));
Object.assign(settings(), { home, port, noted: config.noted }); await keep().catch(log);
Object.assign(desk, { command: process.execPath, env: { ELECTRON_RUN_AS_NODE: '1', SMART_APP: process.execPath, SMART_CONFIG: CONFIG, SMART_HOME: home }, open: () => front() });
log('Start', { version: app.getVersion(), built: BUILT, electron: process.versions.electron, system: `${os.type()} ${os.release()} ${os.arch()}`, port });

/* ---- the window ---- */
let win = null, last = '', report = settings().report || ''; const faults = [], SEEN = path.join(DATA, 'window.json');
const front = () => { if (!win) return app.isReady() ? open() : undefined; if (win.isMinimized()) win.restore(); win.show(); win.focus(); };
function where() { const b = read(SEEN), area = screen.getPrimaryDisplay().workAreaSize, d = { width: Math.min(1440, area.width), height: Math.min(900, area.height) }; if (!(b.width > 300 && b.height > 300)) return d; const on = screen.getAllDisplays().some(s => b.x < s.workArea.x + s.workArea.width - 80 && b.x + b.width > s.workArea.x + 80 && b.y >= s.workArea.y - 8 && b.y < s.workArea.y + s.workArea.height - 80); return on ? b : { ...d, max: b.max }; }
function open() {
  const b = where(); win = new BrowserWindow({ width: b.width, height: b.height, x: b.x, y: b.y, minWidth: 380, minHeight: 480, show: false, title: 'SmArt', icon: path.join(HERE, WIN ? 'icon.ico' : 'icon.png'), autoHideMenuBar: true, backgroundColor: nativeTheme.shouldUseDarkColors ? '#1b1c1f' : '#ffffff', webPreferences: { preload: path.join(HERE, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, webSecurity: true, webviewTag: false, spellcheck: false } });
  const w = win, c = w.webContents; if (b.max) w.maximize(); const show = () => { if (!w.isDestroyed() && !w.isVisible()) w.show(); }; w.once('ready-to-show', show); setTimeout(show, 2000);
  c.on('console-message', e => { if (e.level === 'error') { faults.push(tidy(e.message).slice(0, 300)); if (faults.length > 60) faults.shift(); log('Page', e.message); } });
  c.on('render-process-gone', async (e, d) => { log('Window stopped', d); if (d.reason === 'clean-exit' || CHECK || w.isDestroyed()) return; const { response } = await dialog.showMessageBox(w, { type: 'warning', title: 'SmArt', message: 'SmArt’s window stopped working.', detail: 'Your last design was kept. SmArt can open it again.', buttons: ['Open again', 'Close SmArt'], defaultId: 0, cancelId: 1 }); if (response) app.quit(); else w.loadURL(ORIGIN + '/'); });
  /* The design on the page is kept before the window goes. */
  let bye = false; w.on('close', async e => { if (bye) return; e.preventDefault(); bye = true; try { if (!w.isMinimized()) fs.writeFileSync(SEEN, JSON.stringify({ ...w.getNormalBounds(), max: w.isMaximized() })); } catch (x) { log(x); } await Promise.race([c.isCrashed() ? 0 : c.executeJavaScript('window.SmArt&&SmArt.App&&SmArt.App.doc?SmArt.Drafts.keep(SmArt.App.doc).then(()=>1,()=>0):0').catch(() => 0), new Promise(r => { setTimeout(r, 2500); })]); session.defaultSession.flushStorageData(); if (!w.isDestroyed()) w.destroy(); });
  w.on('closed', () => { web.close(); if (win === w) win = null; }); c.on('did-start-navigation', x => { if (x.isMainFrame && !x.isSameDocument) web.close(); });
  c.on('context-menu', (e, p) => { const m = []; if (p.isEditable) m.push({ role: 'undo', label: 'Undo' }, { type: 'separator' }, { role: 'cut', label: 'Cut', enabled: p.editFlags.canCut }, { role: 'copy', label: 'Copy', enabled: p.editFlags.canCopy }, { role: 'paste', label: 'Paste', enabled: p.editFlags.canPaste }, { type: 'separator' }, { role: 'selectAll', label: 'Select all' }); else if (p.selectionText.trim()) m.push({ role: 'copy', label: 'Copy' }); else if (/^https:/.test(p.linkURL)) m.push({ label: 'Open in the browser', click: () => outside(p.linkURL) }); if (m.length) Menu.buildFromTemplate(m).popup({ window: w }); });
  w.loadURL(ORIGIN + '/').catch(x => { log(x); if (!CHECK) dialog.showErrorBox('SmArt', 'SmArt’s page could not be opened. Close SmArt and open it again. If that does not help, install it again.'); }); return w;
}
const mine = url => { try { return new URL(url).origin === ORIGIN; } catch (e) { return false; } };
/* Links to other sites open in the usual browser. */
const outside = (url, plain) => { try { const u = new URL(url); if ((u.protocol === 'https:' || (plain && u.protocol === 'http:')) && !TRIAL && !CHECK) shell.openExternal(u.href).catch(log); } catch (e) { /* not an address */ } };
const web = smallBrowser({ win: () => (win && !win.isDestroyed() ? win : null), send: x => { if (win && !win.isDestroyed()) win.webContents.send('smart:web', x); }, outside, log });
app.on('web-contents-created', (e, c) => { c.setWindowOpenHandler(({ url }) => { outside(url); return { action: 'deny' }; }); for (const n of ['will-navigate', 'will-redirect', 'will-frame-navigate']) c.on(n, x => { if (web.has(c)) { if (n !== 'will-frame-navigate' && !web.may(x.url)) x.preventDefault(); return; } if (!mine(x.url) && x.url !== 'about:blank') { x.preventDefault(); if (n === 'will-navigate') outside(x.url); } }); c.on('will-attach-webview', x => x.preventDefault()); });

function menu() {
  const go = what => () => { front(); if (win) win.webContents.send('smart:do', what); };
  return Menu.buildFromTemplate([
    { label: 'SmArt', submenu: [{ label: 'Open my pictures folder', click: () => launch(folder()) }, { label: 'Choose another folder…', click: go('folder') }, { label: 'Settings', click: go('settings') }, { type: 'separator' }, { role: 'quit', label: 'Close SmArt' }] },
    { label: 'View', submenu: [{ role: 'reload', label: 'Load the page again', accelerator: 'F5' }, { role: 'togglefullscreen', label: 'Full screen', accelerator: 'F11' }] },
    { label: 'Help', submenu: [{ label: 'Check this computer', click: go('check') }, { label: 'www.vrraisal.com', click: () => outside(SITE) }, { type: 'separator' }, { label: 'Tools for developers', accelerator: 'Ctrl+Shift+I', click: () => win && win.webContents.toggleDevTools() }, { label: `SmArt ${app.getVersion()}`, enabled: false }] }
  ]);
}

/* ---- what the page may ask for ---- */
const freeName = f => { const { dir, name, ext } = path.parse(f); let p = f; for (let i = 2; fs.existsSync(p) && i < 1000; i++) p = path.join(dir, `${name} (${i})${ext}`); return p; };
const leave = async again => { if (again) app.relaunch({ args: process.argv.slice(1).filter(a => a !== '--check') }); if (win) win.close(); else app.quit(); };
const shortcut = () => { if (!WIN) return null; try { const s = shell.readShortcutLink(path.join(app.getPath('desktop'), 'SmArt.lnk')); return path.resolve(s.target).toLowerCase() === process.execPath.toLowerCase(); } catch (e) { return false; } };
/* Reports lie beside the person's pictures, where they are easy to find. */
const reports = () => { for (const d of [isDir(home) && path.resolve(home) !== folder() ? path.join(home, 'Reports') : '', path.join(DATA, 'Reports')]) if (d) try { fs.mkdirSync(d, { recursive: true }); fs.accessSync(d, fs.constants.W_OK); return d; } catch (e) { /* the next one */ } return DATA; };
let checking = null;
const runCheck = (o = {}) => checking || (checking = check({ app, built: BUILT, win, web, folder, home, port, log, faults, shortcut, tidy, dir: given('report') ? path.resolve(given('report')) : reports(), step: s => { if (win && !win.isDestroyed()) win.webContents.send('smart:step', s); if (CHECK) log(`${s.i}/${s.n} ${s.name}`); }, ...o }).then(async r => { report = r.file; settings().report = r.file; settings().checked = { at: Date.now(), ok: r.ok, good: r.good, bad: r.bad }; await keep().catch(log); return r; }).finally(() => { checking = null; }));
const DO = {
  info: async () => ({ version: app.getVersion(), built: BUILT, folder: folder(), home: tidy(home), simple: !!settings().simple, shortcut: shortcut(), checked: settings().checked || null, report: !!report && fs.existsSync(report), windows: WIN }),
  'pick-folder': async () => { const r = await dialog.showOpenDialog(win, { title: 'Where SmArt keeps and finds your pictures', buttonLabel: 'Use this folder', defaultPath: isDir(folder()) ? folder() : isDir(home) ? home : app.getPath('pictures'), properties: ['openDirectory', 'createDirectory', 'promptToCreate'] }); return r.canceled ? '' : r.filePaths[0] || ''; },
  'open-folder': async () => !(await launch(folder())),
  'show-download': async () => { if (last && fs.existsSync(last) && !TRIAL) shell.showItemInFolder(last); else await launch(downloads()); return true; },
  /* A PDF in the exact size opens in the usual PDF reader, with its preview and all settings of the printer. */
  print: async (name, pdf) => { const b = Buffer.from(pdf); if (b.length > 3e8 || b.subarray(0, 5).toString('latin1') !== '%PDF-') throw new Error('That page could not be prepared for printing.'); const d = path.join(app.getPath('temp'), 'SmArt print'); await fsp.mkdir(d, { recursive: true }); for (const n of await fsp.readdir(d)) await fsp.rm(path.join(d, n), { force: true }).catch(() => {}); const f = path.join(d, (String(name).replace(/\.pdf$/i, '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 80) || 'SmArt') + '.pdf'); await fsp.writeFile(f, b); const no = await launch(f); if (no) throw new Error('No program on this computer opens PDF files. Save as PDF and print it elsewhere.'); return f; },
  /* The file with the keys for AI services, on this computer only. */
  keys: async () => { const f = path.join(DATA, '.env'); if (!fs.existsSync(f)) await fsp.copyFile(path.join(HERE, '..', '.env.example'), f); if (WIN && !TRIAL) spawn('notepad.exe', [f], { detached: true, stdio: 'ignore' }).on('error', log).unref(); else await launch(f); return true; },
  restart: async () => leave(true), simple: async on => { settings().simple = !!on; await keep(); return leave(true); },
  'web-open': async (id, url, fresh, cookies) => web.open(id, url, fresh, cookies), 'web-place': async r => web.place(r), 'web-act': async (what, arg) => web.act(what, arg),
  check: async () => { const r = await runCheck(); return { ok: r.ok, good: r.good, bad: r.bad, notes: r.notes, lines: r.lines, name: path.basename(r.file), place: tidy(path.dirname(r.file)) }; },
  'open-report': async () => !!report && !(await launch(report))
};
ipcMain.handle('smart', async (e, what, ...a) => { if (!win || e.sender !== win.webContents || !e.senderFrame || e.senderFrame.parent || !mine(e.senderFrame.url) || !Object.hasOwn(DO, what)) throw new Error('Not allowed.'); return DO[what](...a); });

app.on('window-all-closed', () => { if (!CHECK) app.quit(); });
app.on('child-process-gone', (e, d) => { if (d.reason !== 'clean-exit') log('Part stopped', d); });
app.whenReady().then(async () => {
  /* Chromium would fetch a spelling dictionary from Google at every start. SmArt does not use one. */
  const s = session.defaultSession; s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]);
  const OK = ['clipboard-sanitized-write', 'fullscreen', 'persistent-storage']; Menu.setApplicationMenu(menu());
  s.setPermissionRequestHandler((c, what, answer, d) => answer(OK.includes(what) && mine(d.requestingUrl))); s.setPermissionCheckHandler((c, what, from) => OK.includes(what) && mine(from));
  /* Downloads go straight to the Downloads folder, never over another file. The page then says where. */
  s.on('will-download', (e, item) => { const f = freeName(path.join(downloads(), item.getFilename().replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim() || 'SmArt')); item.setSavePath(f); item.once('done', (x, how) => { if (how === 'completed') last = f; else log('Download', how); if (win && !win.isDestroyed()) win.webContents.send('smart:download', { ok: how === 'completed', name: path.basename(f) }); }); });
  open(); if (!CHECK) return;
  const r = await runCheck({ full: true }).catch(e => { log(e); return null; }); if (r) process.stdout.write('\n' + r.text + '\n'); app.exit(r && r.ok ? 0 : 1);
});
