/* Loads lettering from Google Fonts on demand. Offline, the system's own fonts take over. */
(function (S) {
  const css = {}, state = {}, homes = {};
  for (const [script, styles] of Object.entries(S.FONTS)) for (const list of Object.values(styles)) for (const f of list) (homes[f] = homes[f] || new Set()).add(script);
  for (const f of S.FONTS_EXTRA) (homes[f] = homes[f] || new Set()).add('Latn');

  /* The menus use this family narrow and wide, so it is asked for with that axis as well. */
  const href = f => (f === 'Anek Latin' ? 'https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,100..800&display=swap' : `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, '+')}${S.FONT_WEIGHTS[f] ? ':wght@' + S.FONT_WEIGHTS[f] : ''}&display=swap`);
  /* Asks for a family once. True when it has come, however late; false when it cannot be had now. */
  const sheet = f => css[f] || (css[f] = new Promise(res => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href(f); l.crossOrigin = 'anonymous';
    l.onload = () => res(true); l.onerror = () => { delete css[f]; l.remove(); res(false); };
    document.head.append(l);
  }));
  let slow = -1e9;                                                       // when the lettering last kept somebody waiting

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
    /* Brings every face the text needs. The screen waits only a moment for it, much less while the internet is slow, and is drawn again
       when the lettering comes. A finished file (`full`) waits longer. Returns false when something is still missing. */
    async ensure(items, full) {
      const jobs = [];
      for (const { font, weight = 400, text = 'Aa' } of items) for (const f of Fonts.stack(font, text)) {
        if (!homes[f]) continue;
        const w = Fonts.weight(f, weight), key = f + '|' + w + '|' + S.scriptsIn(text).join();
        if (state[key] === 'ready') continue;
        if (!(state[key] instanceof Promise)) state[key] = (async () => {
          try {
            if (!(await sheet(f))) throw new Error('offline'); await document.fonts.load(`${w} 40px "${f}"`, text.slice(0, 400) || 'Aa'); const late = Fonts.offline;
            state[key] = state[f + '|' + w] = 'ready'; Fonts.offline = false; slow = -1e9; S.emit('fonts', f); if (late) S.emit('fonts-late'); return true;
          } catch (e) { delete state[key]; Fonts.offline = true; return false; }
        })();
        jobs.push(state[key]);
      }
      if (!jobs.length) return true;
      const r = await Promise.race([Promise.all(jobs), S.sleep(full ? 12000 : performance.now() - slow < 60000 ? 400 : 2500)]); if (r) return r.every(Boolean); slow = performance.now(); Fonts.offline = true; return false;
    }
  };
  /* For the menus, without anybody waiting for it. */
  sheet('Anek Latin');
})(window.SmArt = window.SmArt || {});
