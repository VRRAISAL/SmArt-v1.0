/* Loads lettering from Google Fonts on demand. Offline, the system's own fonts take over. */
(function (S) {
  const css = {}, state = {}, homes = {};
  for (const [script, styles] of Object.entries(S.FONTS)) for (const list of Object.values(styles)) for (const f of list) (homes[f] = homes[f] || new Set()).add(script);
  for (const f of S.FONTS_EXTRA) (homes[f] = homes[f] || new Set()).add('Latn');

  const href = f => `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, '+')}${S.FONT_WEIGHTS[f] ? ':wght@' + S.FONT_WEIGHTS[f] : ''}&display=swap`;
  const sheet = f => css[f] || (css[f] = new Promise(res => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href(f); l.crossOrigin = 'anonymous';
    const t = setTimeout(() => res(false), 7000);
    l.onload = () => { clearTimeout(t); res(true); }; l.onerror = () => { clearTimeout(t); delete css[f]; res(false); };
    document.head.append(l);
  }));

  const Fonts = S.Fonts = {
    offline: false,
    known: f => !!homes[f],
    /* The weight closest to the one asked for that the family really has. */
    weight(f, w = 400) {
      const r = S.FONT_WEIGHTS[f]; if (!r) return 400;
      if (r.includes('..')) { const [a, b] = r.split('..').map(Number); return S.clamp(w, a, b); }
      return r.split(';').map(Number).sort((a, b) => Math.abs(a - w) - Math.abs(b - w))[0];
    },
    /* Family list for CSS and canvas: the chosen face, then one good face for every other script in the text. */
    stack(f, text = '') {
      /* This face draws Latin letters and digits plainly, so a stronger one goes first for those. */
      const need = S.scriptsIn(text), own = homes[f] || new Set(), out = f === 'Ramabhadra' ? ['Anek Latin', f] : [f];
      for (const s of need) if (!own.has(s) && S.FONTS[s]) out.push(S.FONTS[s].body[0]);
      if (!out.includes('Anek Latin')) out.push('Anek Latin');
      return out;
    },
    /* The family that really draws these letters, and whose weights therefore count: an English name in a Telugu font is set in another one. */
    lead: (f, text = '') => (f === 'Ramabhadra' && !S.scriptsIn(text).includes('Telu') ? Fonts.stack(f, text)[0] : f),
    css: (f, text) => Fonts.stack(f, text).map(x => `"${x}"`).join(', ') + ', "Nirmala UI", "Noto Sans", "Segoe UI", system-ui, sans-serif',
    ready: (f, w) => state[f + '|' + w] === 'ready',
    /* Resolves when every face the text needs has arrived, or has been given up on. */
    async ensure(items) {
      const jobs = [];
      for (const { font, weight = 400, text = 'Aa' } of items) for (const f of Fonts.stack(font, text)) {
        if (!homes[f]) continue;
        const w = Fonts.weight(f, weight), key = f + '|' + w + '|' + S.scriptsIn(text).join();
        if (state[key] === 'ready') continue;
        if (!(state[key] instanceof Promise)) state[key] = (async () => {
          const ok = await sheet(f);
          if (ok) { try { await Promise.race([document.fonts.load(`${w} 40px "${f}"`, text.slice(0, 400) || 'Aa'), S.sleep(8000)]); state[key] = 'ready'; state[f + '|' + w] = 'ready'; S.emit('fonts', f); return; } catch (e) { /* fall through */ } }
          Fonts.offline = !ok; delete state[key];
        })();
        jobs.push(state[key]);
      }
      await Promise.all(jobs);
    }
  };
})(window.SmArt = window.SmArt || {});
