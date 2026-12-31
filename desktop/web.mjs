/* The small browser inside SmArt, for the tab "Web search". It shows strangers' pages, so they get nothing of SmArt: no bridge, no keys, no files,
   no camera, microphone or place, no way to this computer or its network, and cookies of their own that are forgotten when SmArt closes. */
import { WebContentsView, Menu, clipboard, session } from 'electron';
import net from 'node:net';

const WORLD = 997, MOST = 5, LOCAL = /(^|\.)(localhost|local|internal|intranet|lan|home|corp|arpa)$/i;
/* Public websites by name only. Inside a page, pictures may also be written into the page itself. */
export const may = (raw, inside) => { let u; try { u = new URL(raw); } catch (e) { return false; } if (inside && /^(data|blob):$/.test(u.protocol)) return true; const h = u.hostname.replace(/^\[|\]$/g, ''); return (inside ? /^(https?|wss?):$/ : /^https?:$/).test(u.protocol) && !u.username && h.includes('.') && !net.isIP(h) && !LOCAL.test(h); };
const kindOf = b => (b[0] === 0x89 && b[1] === 0x50 ? 'image/png' : b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : b.subarray(0, 4).toString('latin1') === 'GIF8' ? 'image/gif' : b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP' ? 'image/webp' : b.subarray(4, 12).toString('latin1') === 'ftypavif' ? 'image/avif' : b[0] === 0x42 && b[1] === 0x4d ? 'image/bmp' : '');

/* These three run inside the strange page, in a world of their own. The first finds the picture at a point, and its large original where the page tells
   the address: search engines keep it in the link around the small one. */
function find(x, y) {
  const L = document.elementsFromPoint(x, y), near = L[0] && L[0].closest('a,li,figure,[role=listitem],[role=button]'), img = L.find(e => e.tagName === 'IMG') || (near && near.querySelectorAll('img').length === 1 ? near.querySelector('img') : null); let src = img ? img.currentSrc || img.src : '';
  if (!src) for (const e of L.slice(0, 4)) { const m = /url\(["']?((?:https?:|data:image\/)[^"')]+)/.exec(getComputedStyle(e).backgroundImage); if (m) { src = m[1]; break; } }
  if (!src) return null; const a = L.map(e => e.closest('a')).find(Boolean) || (near && near.querySelector('a')), web = u => (/^https?:\/\/./.test(u || '') ? u : ''), part = (u, names) => { try { const p = new URL(u, location.href).searchParams; for (const n of names) if (web(p.get(n))) return p.get(n); } catch (e) { /* no address */ } return ''; };
  let own = {}; try { own = JSON.parse(a.getAttribute('m')) || {}; } catch (e) { /* only Bing writes it there */ }
  /* Brave writes the original's address in base64 into the address of the small one. */
  let plain = ''; try { plain = atob(/\/g:ce\/([\w/-]+)/.exec(src)[1].replace(/\//g, '').replace(/-/g, '+').replace(/_/g, '/')); } catch (e) { /* not that kind */ }
  const spot = img || L[0], r = spot.getBoundingClientRect(), from = spot.closest('[data-lpage]');
  return { src, full: web(own.murl) || web(img && img.dataset.objurl) || part(a && a.href, ['imgurl', 'mediaurl', 'img_url', 'image_url', 'murl']) || web(plain) || part(src, ['src', 'piurl', 'u', 'url']), page: web(own.purl) || part(a && a.href, ['imgrefurl', 'rurl', 'refurl', 'purl', 'fromurl']) || web(from && from.dataset.lpage) || location.href, title: ((img && (img.alt || img.title)) || document.title || '').slice(0, 200), x, y, box: { x: r.x, y: r.y, width: r.width, height: r.height } };
}
/* For a website that hands a picture out only once: the copy the page itself already has, if the page may read it. */
async function kept(x, y) {
  const i = document.elementsFromPoint(x, y).find(e => e.tagName === 'IMG'); if (!i) return null;
  try { const r = await fetch(i.currentSrc || i.src, { cache: 'force-cache' }); if (r.ok) { const b = await r.blob(); return await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); }); } } catch (e) { /* another website's picture */ }
  try { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/png'); } catch (e) { return null; }
}
/* This one waits for a click on a picture. Nothing on the page reacts meanwhile, or a link would open. */
function pick(FIND) {
  if (window.smartPickEnd) window.smartPickEnd(null); return new Promise(done => {
    let hot = null; const mark = e => { if (hot === e) return; if (hot) hot.removeAttribute('data-smart-pick'); hot = e; if (hot) hot.setAttribute('data-smart-pick', ''); };
    const move = e => { const l = document.elementsFromPoint(e.clientX, e.clientY); mark(l.find(x => x.tagName === 'IMG') || (FIND(e.clientX, e.clientY) ? l[0] : null)); }, hush = e => { /* Google writes the large picture's address into its link only when the button goes down, so an empty link may still hear that. */ const a = /down$/.test(e.type) && e.target.closest && e.target.closest('a'); if (a && !a.getAttribute('href')) return; e.preventDefault(); e.stopImmediatePropagation(); }, key = e => { if (e.key === 'Escape') { hush(e); end(null); } };
    const click = e => { hush(e); const r = FIND(e.clientX, e.clientY); if (r) end(r); }, NAMES = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'auxclick', 'dblclick', 'contextmenu'];
    const end = v => { removeEventListener('mousemove', move, true); removeEventListener('click', click, true); removeEventListener('keydown', key, true); for (const n of NAMES) removeEventListener(n, hush, true); mark(null); window.smartPickEnd = null; done(v); }; window.smartPickEnd = end;
    addEventListener('mousemove', move, true); addEventListener('click', click, true); addEventListener('keydown', key, true); for (const n of NAMES) addEventListener(n, hush, { capture: true, passive: false });
  });
}
const MARK = 'html,html *{cursor:crosshair!important}[data-smart-pick]{outline:5px solid #e6007e!important;outline-offset:-5px!important}';

export function smallBrowser({ win, send, outside, log }) {
  const views = new Map(), known = new WeakSet(); let jar = null, keep = false, shown = '', rect = null, turn = 0, own = '';
  /* The person's own SearXNG may run on this computer: that one address is let through, and no other. */
  const okay = (u, part) => { if (may(u, part)) return true; try { return !!own && new URL(u).origin === own; } catch (e) { return false; } };
  const cur = () => { const v = views.get(shown); return v && !v.webContents.isDestroyed() ? v : null; };
  /* Cookies apart from SmArt's own, and a closed door for everything a page could ask of this computer. */
  function guard(name) {
    const s = session.fromPartition(name); s.setUserAgent(s.getUserAgent().replace(/ (SmArt|smart|Electron)\/\S+/g, '')); s.setSpellCheckerEnabled(false);
    s.setPermissionRequestHandler((c, what, cb) => cb(false)); s.setPermissionCheckHandler(() => false); s.setDevicePermissionHandler(() => false); s.webRequest.onBeforeRequest((d, cb) => cb({ cancel: !okay(d.url, d.resourceType !== 'mainFrame') }));
    s.removeAllListeners('will-download'); s.on('will-download', e => e.preventDefault()); return s;
  }
  /* Without this, Electron would hand a page the first certificate stored in Windows, or the first Bluetooth device it finds. */
  const lock = c => { known.add(c); c.on('select-client-certificate', (e, u, l, cb) => { e.preventDefault(); cb(); }); c.on('select-bluetooth-device', (e, l, cb) => { e.preventDefault(); cb(''); }); };
  function cookies() {
    if (jar) return jar; jar = guard(keep ? 'persist:smart-web' : 'smart-web');
    jar.on('will-download', (e, item, c) => { if (/^image\//.test(item.getMimeType())) take({ src: item.getURL(), page: c && !c.isDestroyed() ? c.getURL() : '', title: item.getFilename().replace(/\.\w+$/, '') }, 'use'); else send({ kind: 'say', text: 'SmArt takes only pictures from here. For other files, open the page in your own browser.', bad: true }); });
    return jar;
  }
  const tell = (id, fault) => { if (id !== shown) return; const v = cur(); if (!v) return; const c = v.webContents; send({ kind: 'state', id, url: c.getURL(), title: c.getTitle(), busy: c.isLoading(), back: c.navigationHistory.canGoBack(), forward: c.navigationHistory.canGoForward(), zoom: Math.round(c.getZoomFactor() * 100), fault: fault || '' }); };
  const drop = id => { const v = views.get(id); if (!v) return; views.delete(id); try { if (win()) win().contentView.removeChildView(v); } catch (e) { /* the window is gone */ } if (!v.webContents.isDestroyed()) v.webContents.close(); };
  function lay() { const w = win(); if (!w || w.isDestroyed()) return; const z = w.webContents.getZoomFactor(); for (const [id, v] of views) { const on = id === shown && !!rect; if (on) v.setBounds({ x: Math.round(rect.x * z), y: Math.round(rect.y * z), width: Math.max(1, Math.round(rect.width * z)), height: Math.max(1, Math.round(rect.height * z)) }); const typing = !on && !v.webContents.isDestroyed() && v.webContents.isFocused(); v.setVisible(on); if (v.webContents.isDestroyed()) continue; v.webContents.setAudioMuted(!on); /* A page that is hidden takes the keyboard with it; SmArt gets it back. */ if (typing) w.webContents.focus(); } }

  /* Electron runs nothing in a world of its own while a page is loading, and some pages load for minutes. Then the same code runs in the page's own
     world: what comes back is only words and addresses, and those are checked like any others. */
  const run = (c, code) => (c.isLoadingMainFrame() ? c.mainFrame.executeJavaScript(code) : c.executeJavaScriptInIsolatedWorld(WORLD, [{ code }]));
  /* A picture's bytes, asked for the way the page itself would: the same cookies, and the page's address only as far as a browser tells it. */
  const from = (page, u) => { try { const a = new URL(page), b = new URL(u); return !/^https?:$/.test(a.protocol) || (a.protocol === 'https:' && b.protocol === 'http:') ? {} : { referer: a.origin === b.origin ? a.href.split('#')[0] : a.origin + '/' }; } catch (e) { return {}; } };
  async function bytes(u, page) {
    if (/^data:image\//i.test(u)) { const m = /^data:(image\/[\w.+-]+)?(;[^,]*)?,([\s\S]*)$/i.exec(u), b = Buffer.from(decodeURIComponent(m[3]), /;base64/i.test(m[2] || '') ? 'base64' : 'utf8'), t = kindOf(b); return t ? { data: new Uint8Array(b), type: t } : null; }
    if (!okay(u)) return null; /* A website that says nothing for 8 seconds is given up; one that answers may take its time with a large picture. */
    const stop = new AbortController(); let clock = setTimeout(() => stop.abort(), 8000); try {
      const r = await cookies().fetch(u, { headers: from(page, u), signal: stop.signal }); if (!r.ok || +(r.headers.get('content-length') || 0) > 6e7) return null; clearTimeout(clock); clock = setTimeout(() => stop.abort(), 45000);
      const b = Buffer.from(await r.arrayBuffer()), t = b.length < 6e7 ? kindOf(b) : ''; return t ? { data: new Uint8Array(b), type: t } : null;
    } finally { clearTimeout(clock); }
  }
  async function take(p, how) {
    send({ kind: 'say', text: 'Getting the picture' }); const v = cur(), here = v ? v.webContents.getURL() : '', give = (b, src) => { if (win()) win().webContents.focus(); send({ kind: 'picture', ...b, page: p.page, src, title: p.title, do: how }); };
    for (const u of new Set([p.full, p.src])) if (u) try { const b = await bytes(u, u === p.full ? p.page : here || p.page); if (b) return give(b, /^https?:/.test(u) ? u : ''); } catch (e) { log('Picture', e.message); }
    /* Not handed out a second time: the page's own copy, or else what is on the screen. */
    if (v && p.box && !v.webContents.isDestroyed()) try {
      const c = v.webContents, own = await run(c, `(${kept})(${+p.x},${+p.y})`).catch(() => null), b = own && (await bytes(own).catch(() => null)); if (b) return give(b, '');
      const z = c.getZoomFactor(), a = v.getBounds(), x = Math.max(0, p.box.x * z), y = Math.max(0, p.box.y * z), r = { x: Math.round(x), y: Math.round(y), width: Math.floor(Math.min(a.width, (p.box.x + p.box.width) * z) - x), height: Math.floor(Math.min(a.height, (p.box.y + p.box.height) * z) - y) }; if (r.width > 20 && r.height > 20) { const i = await c.capturePage(r); if (!i.isEmpty()) return give({ data: new Uint8Array(i.toPNG()), type: 'image/png' }, ''); }
    } catch (e) { log('Picture', e.message); }
    send({ kind: 'say', text: 'This picture could not be taken. Open it large first, then try again.', bad: true });
  }
  const at = (c, x, y) => run(c, `(${find})(${+x},${+y})`).catch(() => null);
  async function menu(c, p) {
    const z = c.getZoomFactor(), pic = (await at(c, p.x / z, p.y / z)) || (p.mediaType === 'image' && p.srcURL ? { src: p.srcURL, page: p.pageURL, title: p.altText || p.titleText } : null), m = [], line = () => m.length && m.push({ type: 'separator' }), text = p.selectionText.trim();
    if (pic) m.push({ label: 'Use this picture in SmArt', click: () => take(pic, 'use') }, { label: 'Save it to my pictures', click: () => take(pic, 'save') }, { label: 'Copy the picture', click: () => c.copyImageAt(p.x, p.y) });
    if (text) { line(); m.push({ label: 'Use these words as a message', click: () => { if (win()) win().webContents.focus(); send({ kind: 'words', text: text.slice(0, 2000) }); } }, { label: 'Copy', click: () => { Promise.resolve(clipboard.writeText(text)).catch(log); } }); }
    if (p.isEditable) { line(); m.push({ label: 'Cut', role: 'cut' }, { label: 'Paste', role: 'paste' }); }
    line(); m.push({ label: 'Back', enabled: c.navigationHistory.canGoBack(), click: () => c.navigationHistory.goBack() }, { label: 'Load again', click: () => c.reload() }, { label: /^https:/.test(p.linkURL) ? 'Open this link in my own browser' : 'Open this page in my own browser', click: () => outside(/^https:/.test(p.linkURL) ? p.linkURL : c.getURL(), true) }); if (win()) Menu.buildFromTemplate(m).popup({ window: win() });
  }
  /* Search pages are made for a whole screen. Beside the panel there is less room, so they are shown a little smaller. */
  const size = () => { const w = win() ? win().getContentBounds().width : 1600, room = w > 860 ? w - 490 : w; return room > 1080 ? 1 : room > 860 ? .85 : .75; };
  function make(id) {
    const v = new WebContentsView({ webPreferences: { zoomFactor: size(), session: cookies(), sandbox: true, contextIsolation: true, nodeIntegration: false, webviewTag: false, spellcheck: false, disableDialogs: true, navigateOnDragDrop: false, focusOnNavigation: false, autoplayPolicy: 'document-user-activation-required' } }), c = v.webContents; lock(c); views.set(id, v); v.setBackgroundColor('#ffffff'); v.setVisible(false);
    c.setWindowOpenHandler(({ url }) => { if (okay(url)) c.loadURL(url).catch(() => {}); return { action: 'deny' }; }); c.on('will-prevent-unload', e => e.preventDefault());
    for (const n of ['did-start-loading', 'did-stop-loading', 'did-navigate', 'did-navigate-in-page', 'page-title-updated']) c.on(n, () => tell(id)); c.on('did-fail-load', (e, code, why, url, main) => { if (main && code !== -3) tell(id, code === -106 || code === -105 ? 'This computer is offline, or the page does not exist.' : 'This page did not open.'); }); c.on('render-process-gone', (e, d) => { if (d.reason !== 'clean-exit') tell(id, 'This page stopped working. Load it again.'); });
    /* The usual keys of a browser, and F6 as the way back to SmArt for people who use no mouse. */
    c.on('before-input-event', (e, i) => {
      if (i.type !== 'keyDown') return; const m = i.control || i.meta, k = i.key.toLowerCase(), H = c.navigationHistory, hit = f => { e.preventDefault(); f(); }, zoom = z => { c.setZoomFactor(Math.min(3, Math.max(.4, z))); tell(id); };
      if (k === 'f6' || (m && k === 'l')) hit(() => { if (win()) win().webContents.focus(); send({ kind: 'focus' }); }); else if (k === 'f5' || (m && k === 'r')) hit(() => c.reload()); else if (i.alt && k === 'arrowleft') hit(() => H.canGoBack() && H.goBack()); else if (i.alt && k === 'arrowright') hit(() => H.canGoForward() && H.goForward()); else if (m && (k === '+' || k === '=')) hit(() => zoom(c.getZoomFactor() * 1.15)); else if (m && k === '-') hit(() => zoom(c.getZoomFactor() / 1.15)); else if (m && k === '0') hit(() => zoom(size()));
    });
    c.on('context-menu', (e, p) => { menu(c, p).catch(log); }); win().contentView.addChildView(v);
    for (const old of [...views.keys()].slice(0, Math.max(0, views.size - MOST))) if (old !== id) drop(old); return v;
  }
  async function picking() {
    const v = cur(); if (!v) return false; const c = v.webContents, me = ++turn; let away; const gone = new Promise(r => { away = () => r(null); }); c.on('did-navigate', away); c.on('destroyed', away); const css = await c.insertCSS(MARK, { cssOrigin: 'user' }).catch(() => ''); c.focus();
    const p = await Promise.race([run(c, `(${pick})(${find})`).catch(() => null), gone]); c.off('did-navigate', away); c.off('destroyed', away); if (css && !c.isDestroyed()) await c.removeInsertedCSS(css).catch(() => {}); if (me === turn) send({ kind: 'picked' }); if (p) await take(p, 'use'); return !!p;
  }
  const close = () => { for (const id of [...views.keys()]) drop(id); shown = ''; rect = null; };
  /* For the self-check: opens each address once, unseen and with cookies of its own, and says what came back. Unseen pages load few of their
     pictures, so their places are counted. After 45 seconds no new page is opened, however slow the others were. */
  async function probe(list, each = 12000, all = 45000) {
    const jar2 = guard('smart-try'), todo = [...list], out = [], stop = Date.now() + all; const one = async x => {
      const v = new WebContentsView({ webPreferences: { session: jar2, sandbox: true, contextIsolation: true, nodeIntegration: false, disableDialogs: true, focusOnNavigation: false, spellcheck: false } }), c = v.webContents; lock(c); v.setBounds({ x: 0, y: 0, width: 1000, height: 700 }); c.setAudioMuted(true); c.setWindowOpenHandler(() => ({ action: 'deny' })); let code = 0, fault = ''; c.on('did-navigate', (e, u, n) => { code = n; }); c.on('did-fail-load', (e, n, why, u, main) => { if (main && n !== -3) fault = why || 'no answer'; });
      const count = () => c.mainFrame.executeJavaScript('[document.title.slice(0, 60), document.images.length]').catch(() => ['', 0]); const end = Math.min(Date.now() + each, stop + 3000); let got = ['', 0]; c.loadURL(x.url).catch(() => {}); while (Date.now() < end && !fault) { await new Promise(r => { setTimeout(r, 500); }); if (code) got = await Promise.race([count(), new Promise(r => { setTimeout(() => r(got), 1500); })]); if (code && (code >= 400 || got[1] > 8 || (x.plain && got[0] && !c.isLoadingMainFrame()))) break; }
      if (!c.isDestroyed()) c.close(); out.push({ name: x.name, plain: !!x.plain, code, title: got[0], pics: got[1], fault: code ? '' : fault || 'no answer' });
    }; await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length && Date.now() < stop) await one(todo.shift()).catch(e => { log('Try', e); }); })); await jar2.clearStorageData().catch(() => {}); return list.map(x => out.find(o => o.name === x.name)).filter(Boolean);
  }
  return {
    has: c => known.has(c), may: okay, close, probe, hide() { rect = null; lay(); },
    /* Shows the page with this name; `fresh` loads the address, otherwise a page that is open already stays as it is. */
    async open(id, url, fresh, cookiesToo) {
      id = String(id).slice(0, 40); if (id === 'searxng' && /^https?:\/\//.test(url)) own = new URL(url).origin; if (!okay(url)) throw new Error('That address cannot be opened here.'); if (!!cookiesToo !== keep) { close(); keep = !!cookiesToo; jar = null; }
      const v = views.get(id) || make(id); views.delete(id); views.set(id, v); shown = id; if (fresh || !v.webContents.getURL()) v.webContents.loadURL(url).catch(() => {}); lay(); tell(id); return true;
    },
    place(r) { rect = r && [r.x, r.y, r.width, r.height].every(Number.isFinite) && r.width > 40 && r.height > 40 ? r : null; lay(); return true; },
    async act(what, arg) {
      if (what === 'close') return close(); if (what === 'forget') { close(); for (const k of [false, true]) { const s = session.fromPartition(k ? 'persist:smart-web' : 'smart-web'); await s.clearStorageData(); await s.clearCache(); } return true; }
      const v = cur(); if (!v) return false; const c = v.webContents, H = c.navigationHistory; if (what === 'back') { if (H.canGoBack()) H.goBack(); } else if (what === 'forward') { if (H.canGoForward()) H.goForward(); } else if (what === 'reload') c.reload(); else if (what === 'stop') c.stop(); else if (what === 'out') outside(c.getURL(), true); else if (what === 'focus') c.focus();
      /* What the page looks like now, for the moment another window lies over it. */
      else if (what === 'still') { const i = await c.capturePage(); return i.isEmpty() ? null : new Uint8Array(i.toJPEG(72)); }
      else if (what === 'go') { if (!okay(arg)) throw new Error('That address cannot be opened here.'); c.loadURL(String(arg)).catch(() => {}); } else if (what === 'zoom') { c.setZoomFactor(Math.min(3, Math.max(.4, c.getZoomFactor() * (arg > 0 ? 1.15 : 1 / 1.15)))); tell(shown); } else if (what === 'pick') return picking(); else if (what === 'unpick') { const code = 'window.smartPickEnd && window.smartPickEnd(null)'; c.mainFrame.executeJavaScript(code).catch(() => {}); c.executeJavaScriptInIsolatedWorld(WORLD, [{ code }]).catch(() => {}); } return true;
    }
  };
}
