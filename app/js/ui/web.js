/* The tab "Web search": one search engine or all the chosen ones, with filters, and ways to bring a picture or words back into SmArt.
   The Windows program shows the engines beside this panel, in a small browser. In a browser they open in tabs of their own, because most
   engines do not let themselves be shown inside another page. */
(function (S) {
  const { h, icon, ui } = S, A = S.App, W = S.Engines, D = window.smartDesktop && window.smartDesktop.web, Q = { words: '' };
  const inside = () => !!D && W.wish.inside, tidy = s => String(s || '').replace(/\s+/g, ' ').trim(), kindOf = id => S.ENGINE_KINDS.find(k => k.id === id) || S.ENGINE_KINDS[0];
  const asked = id => (id === 'all' ? W.chosen : [W.one(id)].filter(W.ready)), names = l => (l.length > 3 ? `${l.slice(0, 3).map(e => e.name).join(', ')} +${l.length - 3}` : l.map(e => e.name).join(', '));
  /* bing.com for www.bing.com: the search page itself is not where a picture comes from. */
  const base = u => { try { return new URL(u).hostname.split('.').slice(-2).join('.'); } catch (e) { return ''; } };
  const tab = u => { const a = h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }); document.body.append(a); a.click(); a.remove(); };
  const WISH = { size: 'Size', shape: 'Shape', time: 'How new', free: 'Free licence', country: 'Country', lang: 'Language' }, RIGHTS = 'Pictures on the web belong to whoever made them. Look at the licence on the picture’s page before you print or sell it.';

  /* A row of engines for the same words. Inside the program they open beside the panel, in a browser in a new tab. */
  const links = (words, L, o) => h('div', { class: 'chips wrap' }, L.map(e => { const u = W.url(e, words, o); return h('a', { class: 'chip', href: u, target: '_blank', rel: 'noopener noreferrer', onclick: x => { W.remember(words); if (inside()) { x.preventDefault(); browse([e], words, o, true); } } }, e.name, inside() ? null : icon('arrow-square-out', 14)); }));

  const setup = part => { S.Web.part = part || 'engines'; S.Settings.open('keys'); }, able = () => `${S.t('Can be filtered by')} ${S.ENGINES.filter(W.canFree).map(e => e.name).join(', ')}.`;

  /* ---- the panel ---- */
  let fresh = null;
  S.Panels.list.web = { title: 'Web search', back() { if (fresh) fresh(); }, build(b) {
    const q = ui.input({ type: 'search', value: Q.words, 'aria-label': S.t('What to look for'), enterKeyHint: 'search', oninput: () => { Q.words = q.value; same(); }, onkeydown: e => { if (e.key === 'Enter') { q.blur(); go(); } } });
    const engine = h('div'), about = h('div'), filters = h('div', { class: 'webfilters' }), more = h('summary'), also = h('div'), recent = h('div'); let id = W.wish.engine;
    const title = () => { more.textContent = S.t('Filters') + (W.filters ? ` (${W.filters})` : ''); }, wish = p => { W.filter(p); title(); tell(); same(); }, keep = p => { W.set(p); tell(); same(); };
    const go = () => { Q.words = tidy(q.value); if (!Q.words) { q.focus(); return; } const L = asked(id); if (!L.length) { S.toast('Choose a search engine first.', { bad: true, act: { label: 'Settings', on: () => setup() } }); return; } W.remember(Q.words); if (inside()) browse(L, Q.words); else for (const e of L) tab(W.url(e, Q.words)); same(true); past(); };
    const pick = () => { const L = W.chosen; if (id !== 'all' && !W.ready(W.one(id))) id = 'google'; engine.replaceChildren(ui.field('Search engine', ui.select([{ name: 'Together', items: [{ id: 'all', name: `${S.t('All my search engines')} (${L.length})` }] }, ...S.ENGINE_GROUPS.map(g => ({ name: g.name, items: S.ENGINES.filter(e => e.group === g.id).map(e => ({ id: e.id, off: !W.ready(e), name: e.name + (e.gone ? ` – ${S.t('closed in 2023')}` : !W.ready(e) ? ` – ${S.t('needs its address')}` : e.sign ? ` – ${S.t('needs an account')}` : '') })) }))], id, v => { id = v; keep({ engine: v }); }))); };
    /* What this choice can and cannot do, before anyone presses Search. */
    const tell = () => { const e = W.one(id), miss = e ? W.misses(e) : []; S.fill(about, h('p', { class: 'hint' }, e ? S.t(e.about) + '.' : `${S.t('Asks')} ${names(W.chosen) || '–'}.`, ' ', e && miss.length ? `${S.t('It has no filter for')}: ${miss.map(k => S.t(WISH[k]).toLowerCase()).join(', ')}.` : null, ' ', h('button', { type: 'button', class: 'linkish', onclick: () => setup() }, S.t('Choose my search engines')))); };
    const same = done => { const w = tidy(q.value), L = W.chosen.filter(e => e.id !== id || !inside()); also.replaceChildren(); if (!w || !L.length) return; also.append(h('h3', null, S.t(id === 'all' && !inside() ? 'Open them one by one' : 'The same words in')), links(w, L)); if (done && id === 'all' && !inside()) also.append(h('p', { class: 'hint' }, S.t('Your browser may hold back all but the first new tab. Allow pop-ups for this page, or press the names here.'))); };
    const past = () => { recent.replaceChildren(); const L = W.recent; if (L.length) recent.append(h('h3', null, S.t('Looked for before')), h('div', { class: 'chips wrap' }, L.map(x => h('button', { type: 'button', class: 'chip', onclick: () => { q.value = x; go(); } }, x))), h('button', { type: 'button', class: 'linkish', onclick: () => { W.forget(); past(); } }, S.t('Forget these words'))); };
    const drawFilters = () => { const w = W.wish, box = (k, n, hold) => ui.field(n, ui.input({ value: w[k], placeholder: hold, onchange: e => wish({ [k]: tidy(e.target.value) }) })); filters.replaceChildren(h('div', { class: 'grid2' }, (w.kind === 'pics' ? ['size', 'shape', 'look', 'colour', 'time'] : ['time']).map(k => { const [n, L] = S.ENGINE_WISHES[k]; return ui.field(n, ui.select(L.map(([v, t]) => ({ id: v, name: S.t(t) })), w[k], v => wish({ [k]: v }))); })), box('site', 'Only from this website', 'wikipedia.org'), box('without', 'Leave out these words', S.t('for example: logo cartoon')), ui.btn('Clear the filters', () => { W.clear(); drawFilters(); title(); tell(); same(); }, { icon: 'x' })); };
    const free = h('div'), drawFree = () => { free.replaceChildren(...(W.wish.kind === 'pics' ? [ui.check('Only pictures with a free licence', W.wish.free, v => keep({ free: v }), able())] : [])); };
    const addr = ui.input({ inputMode: 'url', placeholder: 'https://', 'aria-label': S.t('Address of a picture or a page'), onkeydown: e => { if (e.key === 'Enter') bring(addr.value); } });
    S.fill(b, ui.seg(S.ENGINE_KINDS.map(k => ({ id: k.id, name: k.name })), W.wish.kind, v => { keep({ kind: v }); drawFree(); drawFilters(); q.placeholder = hold(); }, 'What to look for'), h('div', { class: 'ask' }, icon('magnifying-glass', 20), q, ui.btn('Search', go, { cls: 'pri' })), engine, about, free, h('details', { class: 'more' }, more, filters), also, recent,
      h('section', { class: 'sect' }, h('h3', null, S.t('Bring a picture in')), h('p', { class: 'hint' }, S.t(S.touch() ? 'Copy the address of a picture, or of its page, and put it here.' : inside() ? 'Right-click a picture on the page, or press “Take a picture” above it and click the picture. From any other program: copy it and press Ctrl+V here.' : 'Copy the picture there and press Ctrl+V here, or drag it into this window. An address works too.')), h('div', { class: 'ask' }, icon('link', 18), addr, ui.btn('Bring it in', () => bring(addr.value))), h('p', { class: 'hint' }, S.t(RIGHTS))));
    const hold = () => S.t({ pics: 'Any person, place, thing or idea', web: 'Anything you want to know', video: 'Videos about…', news: 'News about…' }[W.wish.kind] || ''); q.placeholder = hold(); pick(); drawFree(); drawFilters(); title(); tell(); same(); past();
    fresh = () => { id = W.wish.engine; pick(); tell(); same(); past(); if (V && V.tabs.length && V.box.hidden) enter(); }; S.Panels.list.web.go = (w, now) => { q.value = Q.words = w; id = W.wish.engine; pick(); tell(); if (now) go(); else same(); };
  } };

  /* A picture by its address. */
  async function bring(u, plain) { if (!tidy(u)) return; const t = S.toast('Getting the picture', { icon: 'cloud-arrow-down' }); try { const i = await S.Search.bring(u); i.sub = Q.words || 'Web search'; t.remove(); if (plain) { await A.addImage(await S.Search.use(i), { free: true }); S.emit('stage'); } else S.Pictures.peek(i); } catch (e) { t.remove(); S.fail(e); } }
  const srcIn = t => { const m = /<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/i.exec(t || ''); return m ? m[1].replace(/&amp;/g, '&') : ''; };
  /* A picture that was copied on a website lands here while this tab is open, also when the cursor is in a text box. */
  document.addEventListener('paste', e => { if (S.Panels.cur !== 'web' || document.querySelector('.scrim')) return; const c = e.clipboardData, f = c && [...c.files].find(x => /^image\//.test(x.type)); if (!f) return; e.preventDefault(); e.stopImmediatePropagation(); S.Pictures.peek(S.Search.from(f, { src: srcIn(c.getData('text/html')), sub: Q.words || 'Web search' })); }, true);

  /* ---- the small browser of the Windows program ---- */
  let V = null, rest = 0;
  /* It lies over the page like a second window, so it has to step aside for dialogs, menus and messages. */
  const covered = () => !!document.querySelector('.scrim,.menu,.easy'), put = async () => {
    if (!V) return; const hide = V.box.hidden || !V.now || covered(); if (hide) { if (V.on) { V.on = false; if (!V.box.hidden) { const pic = await D.act('still').catch(() => null); if (pic && pic.length && V && !V.on) { if (V.still) URL.revokeObjectURL(V.still); V.still = URL.createObjectURL(new Blob([pic], { type: 'image/jpeg' })); V.spot.style.backgroundImage = `url(${V.still})`; } } if (V && !V.on) D.place(null); } return; }
    const r = V.spot.getBoundingClientRect(), t = document.querySelector('.toasts'), low = t && t.children.length ? Math.min(r.bottom, t.getBoundingClientRect().top - 8) : r.bottom; V.on = true; await D.place({ x: r.x, y: r.y, width: r.width, height: low - r.y }); if (V) V.spot.style.backgroundImage = '';
  };
  const place = (() => { let on = 0; return () => { if (!on) on = requestAnimationFrame(() => { on = 0; put().catch(() => {}); }); }; })();
  const say = (t, o = {}) => { if (!V) return; clearTimeout(V.quiet); S.fill(V.say, t ? [icon(o.bad ? 'warning-circle' : o.icon || 'info', 18), h('span', null, S.t(t)), o.act ? ui.btn(o.act[0], o.act[1]) : null] : null); V.say.classList.toggle('bad', !!o.bad); if (t && !o.stay) V.quiet = setTimeout(() => say(''), o.bad ? 9000 : 5000); };
  function build() {
    const act = (n, x) => () => { D.act(n, x).catch(S.fail); }, B = { back: ui.ico('caret-left', 'Back', act('back')), on: ui.ico('caret-right', 'Forward', act('forward')), again: ui.ico('arrow-clockwise', 'Load again', () => { D.act(V.busy ? 'stop' : 'reload').catch(S.fail); }) };
    const addr = ui.input({ class: 'waddr', spellcheck: false, 'aria-label': S.t('Address or words'), onfocus: () => addr.select(), onkeydown: e => { if (e.key === 'Enter') { typed(addr.value); addr.blur(); D.act('focus'); } if (e.key === 'F6') { e.preventDefault(); D.act('focus'); } } });
    const pick = ui.btn('Take a picture', async () => { if (V.picking) { D.act('unpick'); return; } V.picking = true; pick.classList.add('on'); pick.lastChild.textContent = S.t('Stop taking'); say('Click the picture you want. Esc stops.', { stay: true }); await D.act('pick').catch(S.fail); }, { icon: 'hand-pointing', cls: 'pri' }), tabs = h('div', { class: 'wtabs', role: 'tablist', 'aria-label': S.t('Search engines') }), line = h('div', { class: 'wsay', 'aria-live': 'polite' }), spot = h('div', { class: 'wspot' });
    const box = h('section', { class: 'web', 'aria-label': S.t('Web search') }, tabs, h('div', { class: 'wbar' }, B.back, B.on, B.again, addr, ui.ico('minus', 'Smaller', act('zoom', -1), { cls: 'no-small' }), ui.ico('plus', 'Bigger', act('zoom', 1), { cls: 'no-small' }), pick, ui.ico('arrow-square-out', 'Open in my own browser', act('out')), ui.ico('x', 'Close', () => leave(true))), line, spot);
    document.querySelector('.mid').append(box); new ResizeObserver(place).observe(spot); window.addEventListener('resize', place);
    /* Windows over the page come and go as children of the body; messages inside a box of their own. */
    const msgs = new MutationObserver(place); new MutationObserver(() => { const t = document.querySelector('.toasts'); if (t) msgs.observe(t, { childList: true }); place(); }).observe(document.body, { childList: true }); const t = document.querySelector('.toasts'); if (t) msgs.observe(t, { childList: true });
    return { box, tabsEl: tabs, B, addr, pick, say: line, spot, tabs: [], now: null, on: false };
  }
  /* An address goes there; anything else is looked for with the same engine. */
  function typed(x) { const t = tidy(x); if (!t) return; if (/^https?:\/\/\S+$/i.test(t) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t)) D.act('go', /^https?:/i.test(t) ? t : 'https://' + t).catch(S.fail); else { const e = (V.now && W.one(V.now.id)) || W.one('google'); browse([e], t, V.now && V.now.o); if (S.Panels.list.web.go) S.Panels.list.web.go(t); W.remember(t); } }
  function drawTabs() { V.tabsEl.replaceChildren(...(V.tabs.length > 1 ? V.tabs.map(t => h('button', { type: 'button', role: 'tab', 'aria-selected': String(t === V.now), class: t === V.now ? 'on' : '', onclick: () => open(t).catch(S.fail) }, W.one(t.id).name)) : [])); }
  async function open(t) { V.now = t; drawTabs(); say(''); V.addr.value = t.url; enter(); const first = !t.seen; t.seen = true; await D.open(t.id, t.url, first, W.wish.keep); place(); }
  /* Shows these engines with these words. `add` keeps the pages that are open for the same words. */
  function browse(L, words, o, add) {
    if (!V) V = build(); const T = L.map(e => ({ id: e.id, url: W.url(e, words, o), words, o, seen: false })); if (add && V.words === words) { for (const t of T) { const i = V.tabs.findIndex(x => x.id === t.id); if (i < 0) V.tabs.push(t); else if (V.tabs[i].url !== t.url) V.tabs[i] = t; } } else V.tabs = T; V.words = words;
    open(V.tabs.find(t => t.id === T[0].id)).catch(S.fail); if (S.small()) S.Panels.hide(); return V.tabs;
  }
  function enter() { clearTimeout(rest); V.box.hidden = false; document.getElementById('app').classList.add('webbing'); place(); }
  /* Back to the design. The pages stay for a quarter of an hour, then they are closed to save memory. */
  function leave(shut) { if (!V || (V.box.hidden && !shut)) return; V.box.hidden = true; document.getElementById('app').classList.remove('webbing'); place(); clearTimeout(rest); const end = () => { D.act('close').catch(() => {}); if (V) for (const t of V.tabs) t.seen = false; }; if (shut) { end(); V.tabs = []; V.now = null; V.words = ''; } else rest = setTimeout(end, 9e5); }
  if (D) {
    S.on('panel', id => { if (id && !['web', 'chat'].includes(id)) leave(); else if (id === 'web' && V && V.tabs.length && V.box.hidden) enter(); }); S.on('stage', () => leave()); S.on('open', () => leave());
    D.on(x => {
      if (!V) return; if (x.kind === 'say') say(x.text, x); if (x.kind === 'picked') { V.picking = false; V.pick.classList.remove('on'); V.pick.lastChild.textContent = S.t('Take a picture'); if (/Click the picture/.test(V.say.textContent) || !V.quiet) say(''); } if (x.kind === 'focus') V.addr.focus();
      if (x.kind === 'state') { V.busy = x.busy; V.B.back.disabled = !x.back; V.B.on.disabled = !x.forward; V.B.again.replaceChildren(icon(x.busy ? 'x' : 'arrow-clockwise', 20)); const n = S.t(x.busy ? 'Stop loading' : 'Load again'); V.B.again.title = n; V.B.again.setAttribute('aria-label', n); V.box.classList.toggle('busy', x.busy); if (document.activeElement !== V.addr && x.url) V.addr.value = x.url; V.addr.title = x.title || ''; if (x.fault) say(x.fault, { bad: true, stay: true, act: ['Load again', () => D.act('reload')] }); }
      if (x.kind === 'words') words(x.text);
      if (x.kind === 'picture') { say(''); const e = V.now && W.one(V.now.id), i = S.Search.from(new Blob([x.data], { type: x.type }), { page: e && base(x.page) === base(e.home) ? '' : x.page, src: x.src, title: x.title, source: e ? e.name : '', sub: V.words || 'Web search' }); if (x.do === 'save') S.Pictures.keepAll([i]); else S.Pictures.peek(i); }
    });
  }
  /* Words from a page, for a message. */
  function words(text) { const t = ui.area({ value: text, rows: 6, 'aria-label': S.t('Message') }), d = S.dialog('Words from the page', [t, h('p', { class: 'hint' }, S.t('Shorten or change them first if you like. Longer texts belong to whoever wrote them.'))], { cls: 'small', foot: [ui.btn('Copy', () => navigator.clipboard.writeText(t.value).then(() => S.toast('Copied'), S.fail), { icon: 'copy' }), ui.btn('Add to the page', async () => { const v = t.value.trim(); d.close(); if (!v) return; await A.addText(v.slice(0, 1500), { size: v.length > 60 ? .042 : .07, h: v.length > 60 ? .4 : .14 }); S.emit('stage'); }, { icon: 'plus', cls: 'pri' })] }); }

  /* ---- Settings, Picture sources: which engines, and how they search ---- */
  function settings(b, again) {
    const w = W.wish, on = new Set(W.chosen.map(e => e.id)), set = p => { W.set(p); S.Panels.stale('web'); };
    b.append(h('p', null, S.t('These search the whole web and open from the tab “Web search”, one at a time or all together. Google and Microsoft no longer let other programs fetch their pictures, so SmArt opens their own pages.')), h('div', { class: 'row' }, ui.btn('The usual ones for my country', () => { set({ on: null }); again(); }, { icon: 'map-pin' }), ui.btn('Switch all on', () => { set({ on: S.ENGINES.filter(W.ready).map(e => e.id) }); again(); }, { icon: 'selection-all' })));
    for (const g of S.ENGINE_GROUPS) b.append(h('h4', null, icon(g.icon, 18), S.t(g.name)), h('ul', { class: 'sources-list' }, S.ENGINES.filter(e => e.group === g.id).map(e => { const ok = W.ready(e), n = h('span', { class: 'grow' }, h('strong', null, e.name), h('small', null, `${S.t(e.about)}${e.own && !ok ? `. ${S.t('Give its address under “Shown inside SmArt”')}` : ''}`)); return h('li', null, ok ? h('label', null, h('input', { type: 'checkbox', checked: on.has(e.id), onchange: x => { W.choose(e.id, x.target.checked); S.Panels.stale('web'); } }), n) : [icon('minus-circle', 20), n], e.home ? h('a', { href: e.home, target: '_blank', rel: 'noopener noreferrer', title: `${S.t('Open')} ${e.name}`, 'aria-label': `${S.t('Open')} ${e.name}` }, icon('arrow-square-out', 18)) : null); })));
    const lands = Object.entries(S.PLACES).map(([id, p]) => ({ id, name: p.name })).sort((x, y) => x.name.localeCompare(y.name));
    b.append(h('h3', null, S.t('How they search')), ui.check('Safe search', w.safe, v => set({ safe: v }), S.t('Keeps adult pages out, where the engine offers it.')), ui.check('Only pictures with a free licence', w.free, v => set({ free: v }), able()), h('div', { class: 'grid2' }, ui.field('Results for', ui.select([{ name: ' ', items: [{ id: '', name: S.t('The place where I am') }] }, { name: 'Another country', items: lands }], w.country, v => set({ country: v }))), ui.field('Language of the engine', ui.select([{ id: '', name: S.t('Same as SmArt') }, ...S.LANGS.map(l => ({ id: l.code, name: l.en === l.own ? l.en : `${l.en} · ${l.own}` }))], w.lang, v => set({ lang: v })))));
    if (D) b.append(ui.check('Show the engines inside SmArt', w.inside, v => { set({ inside: v }); if (!v) leave(true); }, S.t('Otherwise they open in your own browser.')), ui.check('Remember cookies and sign-ins of the web pages', w.keep, v => set({ keep: v }), S.t('Otherwise every page forgets you when SmArt closes. These pages never see your designs, your folder or your keys.')), h('div', { class: 'row' }, ui.btn('Forget everything the web pages kept', async e => { const t = e.currentTarget; t.disabled = true; try { leave(true); await D.act('forget'); W.forget(); S.Panels.stale('web'); S.toast('Forgotten: cookies, sign-ins and the words you looked for.'); } catch (x) { S.fail(x); } t.disabled = false; }, { icon: 'trash' })));
  }

  S.Web = {
    part: 'engines', inside, links, browse, leave, bring, srcIn, settings, asked,
    /* Opens the tab with these words, and the engine too when a button was pressed. */
    open(words, o = {}) { Q.words = tidy(words); if (o.kind) W.set({ kind: kindOf(o.kind).id }); S.Panels.show('web', true); if (Q.words) S.Panels.list.web.go(Q.words, true); }
  };
})(window.SmArt = window.SmArt || {});
