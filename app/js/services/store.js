/* Where work is kept. The person's own folder comes first; the same calls work on
   a real folder (Chrome and Edge), the SmArt helper's folder (any browser) or a folder kept inside this browser. */
(function (S) {
  /* ---- a small database for handles, drafts and the in-browser folder ---- */
  let dbp = null; const mem = { kv: new Map(), files: new Map(), drafts: new Map() };
  const open = () => dbp || (dbp = new Promise(res => { try { const r = indexedDB.open('smart', 1); r.onupgradeneeded = () => { for (const n of ['kv', 'files', 'drafts']) r.result.createObjectStore(n); }; r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null); } catch (e) { res(null); } }));
  const run = async (store, mode, fn) => { const db = await open(); if (!db) return undefined; return new Promise((res, rej) => { const t = db.transaction(store, mode), q = fn(t.objectStore(store)); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('Storage is full.')); }); };
  const DB = S.DB = {
    async get(s, k) { return (await open()) ? run(s, 'readonly', o => o.get(k)) : mem[s].get(k); },
    async set(s, k, v) { return (await open()) ? run(s, 'readwrite', o => o.put(v, k)) : void mem[s].set(k, v); },
    async del(s, k) { return (await open()) ? run(s, 'readwrite', o => o.delete(k)) : void mem[s].delete(k); },
    async all(s) { return (await open()) ? run(s, 'readonly', o => o.getAll()) : [...mem[s].values()]; },
    async keys(s) { return (await open()) ? run(s, 'readonly', o => o.getAllKeys()) : [...mem[s].keys()]; }
  };

  const IMG = /\.(png|jpe?g|webp|gif|avif|bmp|svg|ico|jfif)$/i, DESIGN = /\.smart\.json$/i, TXT = /\.(md|txt|csv)$/i;
  const TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', jfif: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif', bmp: 'image/bmp', svg: 'image/svg+xml', ico: 'image/x-icon', json: 'application/json', md: 'text/markdown', txt: 'text/plain', csv: 'text/csv', pdf: 'application/pdf', tif: 'image/tiff', psd: 'image/vnd.adobe.photoshop', mp4: 'video/mp4', webm: 'video/webm', zip: 'application/zip' };
  const typeOf = n => TYPES[(n.split('.').pop() || '').toLowerCase()] || 'application/octet-stream', kindOf = n => (DESIGN.test(n) ? 'design' : IMG.test(n) ? 'image' : TXT.test(n) ? 'text' : 'other');
  S.fileType = typeOf; S.fileKind = kindOf;
  const parts = p => String(p).split('/').filter(x => x.trim() && x !== '..' && x !== '.').map(S.safeName);
  const numbered = (name, n) => { if (!n) return name; const m = /^(.*?)((?:\.smart)?\.[a-z0-9]+)$/i.exec(name); return m ? `${m[1]} (${n + 1})${m[2]}` : `${name} (${n + 1})`; };

  /* ---- a real folder on this computer ---- */
  function realFolder(root) {
    const dir = async (ps, create) => { let d = root; for (const p of ps) d = await d.getDirectoryHandle(p, { create }); return d; };
    return {
      kind: 'disk', name: root.name, handle: root,
      async state() { try { return await root.queryPermission({ mode: 'readwrite' }); } catch (e) { return 'granted'; } }, async unlock() { return (await root.requestPermission({ mode: 'readwrite' })) === 'granted'; },
      async list() { const out = []; const walk = async (d, pre, deep) => { for await (const e of d.values()) { if (out.length > 4000 || /^[._]|^(node_modules|System Volume Information|\$)/.test(e.name)) continue; if (e.kind === 'directory') { if (deep < 3) { try { await walk(e, pre + e.name + '/', deep + 1); } catch (x) { /* a folder we may not read */ } } } else if (kindOf(e.name) !== 'other') out.push({ path: pre + e.name, name: e.name, h: e }); } }; await walk(root, '', 0); for (let i = 0; i < out.length; i += 40) await Promise.all(out.slice(i, i + 40).map(async f => { try { const x = await f.h.getFile(); f.size = x.size; f.time = x.lastModified; } catch (e) { f.gone = 1; } })); return out.filter(f => !f.gone); },
      async read(path) { const ps = parts(path), n = ps.pop(), d = await dir(ps); return (await d.getFileHandle(n)).getFile(); },
      async exists(path) { try { const ps = parts(path), n = ps.pop(), d = await dir(ps); await d.getFileHandle(n); return true; } catch (e) { return false; } },
      async write(path, blob) { const ps = parts(path), n = ps.pop(), d = await dir(ps, true), f = await d.getFileHandle(n, { create: true }), w = await f.createWritable(); try { await w.write(blob); } finally { await w.close(); } },
      async remove(path) { const ps = parts(path), n = ps.pop(); await (await dir(ps)).removeEntry(n); }
    };
  }
  /* ---- the SmArt helper (server.mjs) ---- */
  function helperFolder(info) {
    const call = async (path, o = {}) => { const r = await fetch('/api/folder' + path, { ...o, headers: { 'x-smart': S.Helper.token, ...(o.headers || {}) } }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'The SmArt helper did not answer.'); return r; }, q = p => '?path=' + encodeURIComponent(p);
    return { kind: 'helper', name: info.name, where: info.path, state: async () => 'granted', unlock: async () => true, list: async () => (await call('')).json(), read: async p => { const b = await (await call('/file' + q(p))).blob(); return new File([b], p.split('/').pop(), { type: typeOf(p) }); }, exists: async p => (await (await call('/exists' + q(p))).json()).exists, write: async (p, blob) => { await call('/file' + q(parts(p).join('/')), { method: 'PUT', body: blob, headers: { 'content-type': 'application/octet-stream' } }); }, remove: async p => { await call('/file' + q(p), { method: 'DELETE' }); } };
  }
  /* ---- a folder kept inside this browser ---- */
  const browserFolder = () => ({
    kind: 'browser', name: 'This browser', state: async () => 'granted', unlock: async () => true,
    list: async () => (await DB.all('files')).map(f => ({ path: f.path, name: f.path.split('/').pop(), size: f.blob.size, time: f.time })), read: async p => { const f = await DB.get('files', p); if (!f) throw new Error('That file is no longer here.'); return new File([f.blob], p.split('/').pop(), { type: f.blob.type || typeOf(p), lastModified: f.time }); },
    exists: async p => !!(await DB.get('files', p)), write: async (p, blob) => { p = parts(p).join('/'); await DB.set('files', p, { path: p, blob, time: Date.now() }); if (!browserFolder.kept && navigator.storage && navigator.storage.persist) { browserFolder.kept = 1; navigator.storage.persist().catch(() => {}); } }, remove: p => DB.del('files', p)
  });

  S.Helper = { on: false, token: '', info: null };
  let cur = browserFolder(), locked = null, files = null;
  const F = S.Folder = {
    get cur() { return cur; }, get locked() { return locked; }, get name() { return cur.name; }, get real() { return cur.kind !== 'browser'; },
    canPick: () => typeof window.showDirectoryPicker === 'function' && window.self === window.top,
    /* Looks for the helper, then for the folder used last time. */
    async start() {
      if (/^https?:$/.test(location.protocol) && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) { try { const r = await fetch('/api/hello', { headers: { 'x-smart-hello': '1' } }); if (r.ok) { const j = await r.json(); if (j.smart) { S.Helper = { on: true, token: j.token, info: j }; if (j.folder) cur = helperFolder(j.folder); } } } catch (e) { /* no helper: plain page */ } }
      try { const h = await DB.get('kv', 'folder'); if (h && h.queryPermission) { const f = realFolder(h); if ((await f.state()) === 'granted') cur = f; else locked = f; } } catch (e) { /* first visit */ } S.emit('folder');
    },
    async pick() { const h = await window.showDirectoryPicker({ mode: 'readwrite', id: 'smart', startIn: 'pictures' }); cur = realFolder(h); locked = null; files = null; try { await DB.set('kv', 'folder', h); } catch (e) { /* works for this visit only */ } S.emit('folder'); return cur; },
    async reopen() { if (!locked || !(await locked.unlock())) return false; cur = locked; locked = null; files = null; S.emit('folder'); return true; },
    async leave() { await DB.del('kv', 'folder'); locked = null; files = null; cur = S.Helper.on && S.Helper.info.folder ? helperFolder(S.Helper.info.folder) : browserFolder(); S.emit('folder'); },
    /* Its drive was away: is it back? */
    async again() { const j = await (await fetch('/api/hello', { headers: { 'x-smart-hello': '1' } })).json(); if (!j.folder || j.folder.away) return false; S.Helper.info.folder = j.folder; if (cur.kind === 'helper') cur = helperFolder(j.folder); files = null; S.emit('folder'); return true; },
    async list(fresh) { if (files && !fresh) return files; const l = await cur.list(); for (const f of l) f.kind = kindOf(f.name); files = l.sort((a, b) => b.time - a.time); return files; },
    images: async fresh => (await F.list(fresh)).filter(f => f.kind === 'image'),
    read: p => cur.read(p),
    /* Which subfolder new files go to, by the person's own rule. */
    place(sub) { const rule = S.store.get('saveRule', 'plain'); return rule === 'occasion' && sub ? S.safeName(sub) + '/' : rule === 'month' ? S.stamp().slice(0, 7) + '/' : ''; },
    /* Saves without ever writing over another file, unless `over` says so. */
    async save(name, blob, { sub = '', over = false } = {}) { const ps = parts(sub + '/' + name), n = ps.pop(), pre = ps.length ? ps.join('/') + '/' : ''; let path = pre + n; if (!over) for (let i = 1; i < 500 && (await cur.exists(path)); i++) path = pre + numbered(n, i); await cur.write(path, blob); files = null; F.last = path; S.emit('saved', { path, name: path.split('/').pop(), blob }); return path; },
    async remove(p) { await cur.remove(p); files = null; S.emit('folder-files'); },
    /* Files chosen or dropped by hand go in as they are. */
    async bring(list) { let n = 0; for (const f of list) if (kindOf(f.name) !== 'other') { await F.save(f.name, f); n++; } S.emit('folder-files'); return n; }
  };

  /* ---- a design with its pictures in one file ---- */
  S.Project = {
    async pack(d, thumb) { const ids = new Set(d.layers.filter(l => l.kind === 'image' && l.src).map(l => l.src)); if (d.bg && d.bg.img) ids.add(d.bg.img); if (d.spec) for (const p of d.spec.photos || []) ids.add(p); const b = d.spec && d.spec.brand; if (b && b.logo) ids.add(b.logo); if (d.spec && d.spec.board && d.spec.board.logo) ids.add(d.spec.board.logo); const assets = {}; for (const id of ids) { const a = S.Assets.get(id); if (a) assets[id] = { name: a.name, alpha: a.alpha || undefined, credit: a.credit, data: await S.Assets.dataURL(id) }; } return JSON.stringify({ smart: 1, saved: new Date().toISOString(), thumb, doc: d, assets }); },
    async unpack(text) { let j; try { j = JSON.parse(text); } catch (e) { throw new Error('This file is not a SmArt design.'); } if (!j || !j.smart || !j.doc || !Array.isArray(j.doc.layers) || !(j.doc.w > 0) || !(j.doc.h > 0)) throw new Error('This file is not a SmArt design.'); for (const [id, a] of Object.entries(j.assets || {})) if (!S.Assets.get(id) && /^data:image\/(png|jpe?g|webp|gif|avif|bmp|svg\+xml);base64,/.test(a.data || '')) await S.Assets.fromDataURL(id, a.data, a.name, { alpha: a.alpha, credit: a.credit }); return j.doc; },
    async thumb(d, size = 220) { const k = size / Math.max(d.w, d.h), c = await S.Render.canvas(d, k); return c.toDataURL(d.bg === null ? 'image/png' : 'image/jpeg', .72); }
  };
  /* Unfinished work, kept in this browser so a closed tab loses nothing. */
  S.Drafts = {
    async keep(d) { if (!d) return; await DB.set('drafts', d.id, { id: d.id, name: d.name, time: Date.now(), thumb: await S.Project.thumb(d), data: await S.Project.pack(d) }); const all = (await DB.all('drafts')).sort((a, b) => b.time - a.time); for (const x of all.slice(24)) await DB.del('drafts', x.id); S.emit('drafts'); },
    list: async () => (await DB.all('drafts')).sort((a, b) => b.time - a.time), open: async id => S.Project.unpack((await DB.get('drafts', id)).data), remove: async id => { await DB.del('drafts', id); S.emit('drafts'); }
  };
  /* Hands a file to the person: through the page they are on, whatever that page allows. */
  S.deliver = async (blob, name) => {
    if (S.Host && S.Host.downloads) { let n = name, b = blob; if (!/\.(gif|png|jpe?g|webp|mp4|webm|txt|json|md|csv|html|svg|pdf|zip|tiff?|psd|ics)$/i.test(name)) { b = await S.Export.zip([{ name, blob }]); n = name + '.zip'; } await S.Host.downloads.save({ filename: n, data: b }); return n; }
    const u = URL.createObjectURL(blob), a = S.h('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return name;
  };
})(window.SmArt = window.SmArt || {});
