/* The person's search engines: which are switched on, what is wished for, and the address that opens one with the words typed in. */
(function (S) {
  const enc = encodeURIComponent;
  /* Kept between visits: the engine, the kind of result and the habits. The filters below them last until SmArt is closed. */
  const BASE = { engine: 'google', kind: 'pics', free: true, safe: true, country: '', lang: '', on: null, inside: true, keep: false }, NONE = { size: '', shape: '', look: '', colour: '', time: '', site: '', without: '' }, now = { ...NONE };
  const own = () => { const a = String(S.store.get('keys', {}).searxng || '').trim().replace(/\/+(search)?\/*$/, ''); return /^https?:\/\/[^\s/]+/.test(a) ? a : ''; }, tidy = s => String(s || '').replace(/\s+/g, ' ').trim();
  const W = S.Engines = {
    one: id => S.ENGINES.find(e => e.id === id), own,
    get wish() { return { ...BASE, ...(S.settings.web || {}), ...now }; },
    set(patch) { S.saveSettings({ web: { ...(S.settings.web || {}), ...patch } }); },
    filter(patch) { Object.assign(now, patch); }, clear() { Object.assign(now, NONE); }, get filters() { return Object.values(now).filter(Boolean).length; },
    /* Petal Search is closed, and SearXNG opens only when its address is known. */
    ready: e => !!e && !e.gone && (!e.own || !!own()),
    places: e => (e.own ? (own() ? e.own(own()) : {}) : e.at),
    usual: () => S.ENGINES_FOR(S.settings.country),
    get chosen() { const on = W.wish.on || W.usual(); return S.ENGINES.filter(e => on.includes(e.id) && W.ready(e)); },
    choose(id, yes) { const on = new Set(W.wish.on || W.usual()); if (yes) on.add(id); else on.delete(id); W.set({ on: [...on] }); },
    /* What is asked for, with "like SmArt" filled in, and the engine's own words for it. */
    ways(e, o) { const w = { ...W.wish, ...o }, at = W.places(e), kind = at[w.kind] ? w.kind : 'web'; return { w, at, kind, how: e.how ? e.how({ ...w, lang: String(w.lang || S.uiLang() || 'en') }, kind) : { add: '', did: [] } }; },
    /* Wishes this engine can do nothing with. Kind and colour still help, as words. */
    misses(e) { if (e.ask) return []; const { w, how } = W.ways(e); return ['size', 'shape', 'time', 'free', 'country', 'lang'].filter(k => w[k] && !how.did.includes(k) && (w.kind === 'pics' || !['size', 'shape', 'free'].includes(k))); },
    /* Which engines can show only pictures with a free licence? */
    canFree: e => W.ready(e) && !!e.how && W.ways(e, { free: true, kind: 'pics' }).how.did.includes('free'),
    /* The address for these words. */
    url(e, words, o = {}) {
      const { w, at, kind, how } = W.ways(e, o), X = S.ENGINE_WORDS, q = tidy(words).slice(0, 300); if (!at[kind] || !q) return e.home;
      const site = tidy(w.site).replace(/^https?:\/\/|\/.*$|\s/g, ''), not = tidy(w.without).split(/[\s,]+/).map(x => x.replace(/^-+/, '')).filter(Boolean), as = k => (w[k] && !how.did.includes(k) && X[k] ? X[k][w[k]] : '');
      if (e.ask) return at.web + enc([w.kind === 'pics' ? `${tidy(`Find ${as('colour')} ${as('look')} pictures of ${q}`)}${w.free ? ' with a free licence' : ''}. Give the page and the licence of each.` : w.kind === 'web' ? q : `Find ${w.kind === 'video' ? 'videos' : 'news'} about ${q}.`, site && `Only from ${site}.`, not.length && `Leave out ${not.join(', ')}.`].filter(Boolean).join(' '));
      return at[kind] + enc([q, w.kind === 'pics' && as('look'), w.kind === 'pics' && as('colour'), kind !== w.kind && X[w.kind], site && 'site:' + site, ...not.map(x => '-' + x)].filter(Boolean).join(' ')) + how.add + (w.safe && e.safe ? e.safe : '');
    },
    /* The last words that were looked for, newest first. They stay on this device and out of the backup. */
    get recent() { const l = S.store.get('webWords', []); return Array.isArray(l) ? l : []; },
    remember(words) { const q = tidy(words).slice(0, 120); if (q) S.store.set('webWords', [q, ...W.recent.filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 12)); }, forget() { S.store.set('webWords', []); }
  };
})(window.SmArt = window.SmArt || {});
