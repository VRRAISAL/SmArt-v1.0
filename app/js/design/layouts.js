/* Layouts: arrange photos and words in the calm area a scene leaves free.
   Words are measured first and packed as a group, so any language and any length keeps its rhythm. */
(function (S) {
  const { mix, light, dark, contrast, lum, on } = S.color, { art, shape, glyph } = S.make;
  const LETTERED = new Set(['Latn', 'Cyrl', 'Grek', 'Armn']);

  /* ---- lettering ---- */
  function titleStyle(E, lang) {
    const P = E.P, bg = E.on || P.bg, isDark = lum(bg) < .24, mood = E.look.mood, latin = LETTERED.has(S.lang(lang).script), pick = (...c) => c.find(x => contrast(bg, x) >= 3) || on(bg), st = E.titleStyle, s = { weight: 700, lh: 1.08 };
    const caps = latin && st !== 'script' && st !== 'serif';
    if (mood === 'fun') { const f = pick(P.a, P.b, P.ink); Object.assign(s, { fill: { color: f }, weight: 800, extrude: { c: isDark ? dark(f, .6) : dark(f, .42), d: .05, a: 75 } }); }
    else if (mood === 'bold') Object.assign(s, { fill: { color: E.seed % 3 === 0 ? pick(P.a, P.ink) : pick(P.ink, P.a) }, weight: 800, lh: 1, upper: caps });
    else if (mood === 'sale') Object.assign(s, { fill: { color: pick(isDark ? '#ffffff' : P.a, P.ink) }, weight: 800, lh: 1, upper: caps, extrude: { c: isDark ? '#111111' : dark(P.a, .55), d: .045, a: 60 } });
    else if (mood === 'royal') Object.assign(s, { fill: isDark ? S.FOILS.gold : contrast(bg, '#a8741a') > 3 ? S.FOILS.golddark : { color: pick(P.a, P.ink) } });
    else if (mood === 'festive') Object.assign(s, isDark ? { fill: S.FOILS.gold, shadow: { c: 'rgba(0,0,0,.45)', y: .03, b: .05 } } : { fill: { color: pick(P.a, P.d, P.ink) } });
    else if (mood === 'calm') Object.assign(s, { fill: isDark ? S.FOILS.gold : { color: pick(P.ink) } });
    else if (mood === 'modern') Object.assign(s, { fill: { color: pick(P.ink) }, weight: 800, lh: 1.04 });
    else Object.assign(s, { fill: { color: pick(P.a, P.ink) } });
    if (st === 'script' && latin) { s.lh = 1.12; s.weight = 400; delete s.upper; if (s.extrude) s.extrude.d = .03; }
    return s;
  }
  const inkOf = E => (E.on ? on(E.on, E.P.dark ? '#33251c' : E.P.ink) : E.P.ink);
  const accentOf = E => { const bg = E.on || E.P.bg; return [E.P.a, E.P.b, E.P.d, E.P.c].find(c => contrast(bg, c) >= 3) || inkOf(E); };
  const softOf = E => mix(inkOf(E), E.on || E.P.bg, .16);
  const text = (E, id, t, o = {}) => (t == null || t === '' ? null : { id, role: id, kind: 'text', name: S.title(id), text: String(t), lang: o.lang || E.lang, align: 'center', valign: 'middle', balance: true, fit: 'box', lh: 1.3, weight: 500, size: .04, font: E.font('body', o.lang), fill: { color: softOf(E) }, ...o });

  /* Packs items one under another, as large as the space allows. Sizes are fractions of the shorter side. */
  function stack(E, A, items, { valign = 'middle', align = 'center', gap = .032, grow = 1.5, min = .2 } = {}) {
    items = items.filter(Boolean); let k = grow, out, H = 0; if (!items.length) return { layers: [], h: 0, y: A.y };
    for (let i = 0; i < 40; i++) {
      out = items.map(it => { if (it.kind !== 'text') return { it, w: it.w * k * E.u, h: it.h * k * E.u }; if (it.block) { const w = Math.min(A.w, it.wmax * E.u * k); return { it: { ...it, w, align }, w, h: w * it.ratio, size: 300 }; } const w = Math.min(A.w, (it.wmax || 9) * E.u * Math.max(1, k)), l = { ...it, w, h: 1e5, size: it.size * k * E.u, align }, r = S.Text.layout(l); return { it: l, w, h: r.h + r.size * .06, size: r.size }; });
      H = out.reduce((s, o, j) => s + o.h + (j ? gap * (items[j].gap == null ? 1 : items[j].gap) * k * E.u : 0), 0); if (H <= A.h || k < min) break; k *= .945;
    }
    let y = valign === 'top' ? A.y : valign === 'bottom' ? A.y + A.h - H : A.y + (A.h - H) / 2; const y0 = y;
    const layers = out.map((o, j) => { if (j) y += gap * (items[j].gap == null ? 1 : items[j].gap) * k * E.u; const x = align === 'left' ? A.x : align === 'right' ? A.x + A.w - o.w : A.x + (A.w - o.w) / 2, l = { ...o.it, x, y, w: o.w, h: o.h }; if (o.size) { l.size = Math.round(o.size * 10) / 10; } delete l.wmax; delete l.gap; delete l.ratio; y += o.h; return l; });
    return { layers, h: H, y: y0, k };
  }
  const moveY = (ls, d) => { for (const l of ls) l.y += d; return ls; };
  const divider = E => ({ id: 'divider', kind: 'art', art: 'divider', name: 'Divider', deco: 1, w: .42, h: .05, colors: [accentOf(E), accentOf(E)], p: { kind: { love: 'heart', wedding: 'heart', hindu: 'lotus', diwali: 'lotus', lotus: 'lotus', onam: 'lotus', navaratri: 'lotus' }[E.look.id] || 'diamond' } });

  /* The usual lines, in order. */
  function words(E, C, o = {}) {
    const ts = titleStyle(E, C.titleLang || E.lang), wm = E.strip ? 1.7 : E.wide ? 1.15 : .92, acc = accentOf(E), a = (E.aud.size || 1) * (E.strip ? 1.35 : 1), script = LETTERED.has(S.lang(E.lang).script);
    return [
      text(E, 'kicker', C.kicker, { size: .044, weight: 600, fill: { color: softOf(E) }, wmax: wm }),
      C.num && !o.noNum ? text(E, 'number', C.num, { size: C.num.length > 3 ? .24 : .3, font: E.font('display', 'en'), weight: 800, lh: 1, fill: E.look.mood === 'royal' || E.look.mood === 'bold' ? (lum(E.on || E.P.bg) < .24 ? S.FOILS.gold : { color: acc }) : { color: acc }, gap: .4 }) : null,
      text(E, 'title', C.title, { size: o.title || .145, font: E.font(E.titleStyle, C.titleLang), lang: C.titleLang || E.lang, ...ts, maxLines: 4, gap: .5 }),
      text(E, 'title2', C.title2, { size: .062, font: E.font('body', C.lang2 || 'en'), lang: C.lang2 || 'en', weight: 700, fill: { color: inkOf(E) } }),
      text(E, 'name', C.name, { size: .088, font: E.font(script ? 'script' : 'display'), weight: 700, lh: 1.1, fill: { color: contrast(E.on || E.P.bg, E.P.b) >= 3 ? E.P.b : inkOf(E) } }),
      o.divider && C.message ? divider(E) : null,
      text(E, 'message', C.message, { size: .043 * a, wmax: wm, md: /[*_#|]|^- /m.test(C.message || ''), accent: acc, gap: 1.2 }),
      /* Said in the request but not usual for this kind of card: still shown. */
      text(E, 'offer', C.offer, { size: .082, font: E.font('display', 'en'), lang: S.scriptOf(C.offer || '') === 'Latn' ? 'en' : E.lang, weight: 800, lh: 1, fill: { color: on(acc, '#ffffff', '#111111') }, plate: { c: acc, r: .24, px: .5, py: .26 }, gap: 2.1 }),
      text(E, 'date', [C.date, C.time].filter(Boolean).join('  ·  '), { size: .046, weight: 700, fill: { color: acc }, wmax: wm, gap: C.offer ? 2 : 1.2 }),
      text(E, 'venue', C.venue, { size: .038, weight: 600, wmax: wm }),
      text(E, 'from', C.from, { size: .038 * a, weight: 700, fill: { color: inkOf(E) }, wmax: wm, gap: C.offer ? 2 : 1.1 }),
      E.brand && E.brand.phone ? null : text(E, 'phone', C.phone, { size: .044, weight: 700, fill: { color: inkOf(E) } })
    ];
  }

  /* ---- photos ---- */
  const MASKS = { fun: ['ellipse', 'badge', 'blob'], royal: ['arch', 'ellipse', 'archround'], festive: ['ellipse', 'arch', 'badge'], love: ['heart', 'ellipse', 'archround'], soft: ['archround', 'ellipse', 'round'], calm: ['ellipse', 'archround'], bold: ['round', 'badge', 'ellipse'], modern: ['round', 'archround', 'hexagon'], memorial: ['ellipse'], sale: ['round', 'badge'] };
  const maskFor = E => S.pick(MASKS[E.look.mood] || MASKS.soft, (E.seed % 97) / 97);
  const ringOf = E => (lum(E.on || E.P.bg) < .24 ? (['royal', 'festive', 'calm'].includes(E.look.mood) ? '#f0c558' : '#ffffff') : ['royal', 'memorial'].includes(E.look.mood) ? accentOf(E) : '#ffffff');
  function photo(E, i, x, y, w, h, mask, o = {}) {
    const src = E.photos[i] || null, a = src && S.Assets.get(src), cut = a && a.alpha, P = E.P;
    return { id: i ? 'photo' + (i + 1) : 'photo', role: 'photo', kind: 'image', name: i ? 'Photo ' + (i + 1) : 'Photo', src, x, y, w, h, mask, mp: { r: .1, seed: E.seed % 50 + 3 }, fy: a && a.h > a.w ? .22 : .4, empty: mix(P.bg, P.dark ? '#ffffff' : P.a, P.dark ? .22 : .2), ph: E.look.id === 'baby' || E.look.id === 'kids' ? 'baby' : ['food', 'sale', 'fashion', 'opening'].includes(E.look.id) ? 'image' : 'user', ...(cut ? { under: { color: mix(P.bg, P.b, P.dark ? .35 : .5) } } : {}), stroke: { c: ringOf(E), w: .026 }, shadow: { c: 'rgba(0,0,0,.3)', y: .025, b: .07 }, ...o };
  }
  /* Something behind the photo that belongs to the occasion. */
  function halo(E, x, y, D) {
    const P = E.P, q = D * 1.34, X = x - (q - D) / 2, Y = y - (q - D) / 2, m = E.look.mood, id = E.look.id;
    if (['hindu', 'diwali', 'navaratri', 'rakhi', 'onam', 'krishna', 'shiva', 'harvest'].includes(id)) return [art(E, 'mandala', X, Y, q, q, [P.a, P.b, P.dark ? light(P.b, .5) : light(P.a, .55), P.c], { n: 16 })];
    if (m === 'love' || id === 'wedding' || id === 'floral' || id === 'baby') { const z = D * 1.42; return [art(E, 'wreath', x - (z - D) / 2, y - (z - D) / 2, z, z, P.dark ? [P.a, light(P.a, .3), P.b, '#6f9f7f', '#ffd76a'] : [P.a, light(P.a, .35), P.b, '#4f8262', '#e3a72f'], { kind: E.seed % 2 ? 'rose' : 'peony' })]; }
    if (m === 'fun' || m === 'bold') return [shape('badge', X + q * .06, Y + q * .06, q * .88, q * .88, E.P.b === '#17131f' ? E.P.c : E.P.b, { p: { n: 18 } })];
    if (m === 'royal') return [art(E, 'halo', X - q * .1, Y - q * .1, q * 1.2, q * 1.2, [P.dark ? P.a : '#ffffff'], { o: .4 })]; return [];
  }

  const L = {
    /* Centred words, with a framed photo above or beside them when there is one. */
    center(E, A, C) {
      const items = words(E, C); if (!E.wantPhoto) return stack(E, A, items).layers; const u = E.u, m = maskFor(E), tall = m === 'arch' || m === 'archround' ? 1.18 : 1, ring = ['ellipse', 'badge'].includes(m);
      if (E.wide || E.strip) { const D = Math.min(A.h * (ring ? .74 : .92) / tall, A.w * .34), g = u * (ring ? .13 : .07), y = A.y + (A.h - D * tall) / 2, x = A.x + (ring ? D * .16 : 0); return [...(ring ? halo(E, x, y, D) : []), photo(E, 0, x, y, D, D * tall, m), ...stack(E, { x: x + D + g, y: A.y, w: A.w - D - g - (x - A.x), h: A.h }, items).layers]; }
      const D = Math.min(A.w * .56, A.h * (E.tall ? .4 : .44) / tall), pad = ring ? D * .17 : 0, g = u * .035 + pad, r = stack(E, { ...A, y: A.y + D * tall + g + pad, h: A.h - D * tall - g - pad }, items, { valign: 'top' }), d = Math.max(0, A.h - D * tall - g - pad - r.h) / 2, x = A.x + (A.w - D) / 2, y = A.y + d + pad;
      return [...(ring ? halo(E, x, y, D) : []), photo(E, 0, x, y, D, D * tall, m), ...moveY(r.layers, d)];
    },
    /* The photo fills the page and the words sit on a dark fade. */
    full(E, A, C) {
      const { W, H, u, P } = E, deep = P.dark ? dark(P.bg, .25) : dark(P.ink, .35), side = E.wide || E.strip, m = u * .075, a = S.color.alpha; E.on = deep; E.P = { ...P, bg: deep, dark: true, ink: '#ffffff', a: contrast(deep, P.a) >= 3 ? P.a : light(P.a, .45), b: contrast(deep, P.b) >= 3 ? P.b : light(P.b, .5) };
      const area = side ? { x: m, y: m, w: W * .5, h: H - 2 * m } : { x: m, y: H * .5, w: W - 2 * m, h: H * .5 - m * 1.2 };
      return [photo(E, 0, 0, 0, W, H, 'none', { stroke: null, shadow: null, fy: .3, fx: side ? .8 : .5 }), shape('rect', 0, 0, W, H, { type: 'linear', angle: side ? 180 : 90, stops: side ? [[0, a(deep, 0)], [.42, a(deep, .55)], [1, a(deep, .95)]] : [[0, a(deep, .18)], [.38, a(deep, .12)], [.66, a(deep, .78)], [1, a(deep, .97)]] }, { id: 'fade', name: 'Fade' }), art(E, 'border', 0, 0, W, H, [a('#ffffff', .001) && E.P.a], { style: 'line', m: .03, t: .003 }), ...stack(E, area, words(E, C), { valign: side ? 'middle' : 'bottom', align: side ? 'left' : 'center' }).layers];
    },
    /* Half photo, half colour, joined by a curve. */
    split(E, A, C) {
      const { W, H, u, P } = E, side = E.wide || E.strip, m = u * .08; if (side) { const w = W * .46; return [shape('curvel', W - w - u * .025, 0, w + u * .025, H, P.a), photo(E, 0, W - w, 0, w, H, 'curvel', { stroke: null, shadow: null, fy: .3 }), ...stack(E, { x: m, y: m, w: W - w - m * 1.9, h: H - 2 * m }, words(E, C)).layers]; }
      const h = H * (E.tall ? .5 : .5); return [shape('curveb', 0, 0, W, h + u * .025, P.a), photo(E, 0, 0, 0, W, h, 'curveb', { stroke: null, shadow: null, fy: .3 }), ...stack(E, { x: m, y: h + u * .055, w: W - 2 * m, h: H - h - u * .055 - m * .9 }, words(E, C)).layers];
    },
    /* Words on a paper panel, for busy backgrounds and formal wording. */
    card(E, A, C) {
      const { u, P } = E, paper = P.dark ? mix('#fffaf0', P.ink, .12) : '#ffffff', m = E.look.mood, sh = m === 'royal' || m === 'festive' ? 'plaque' : 'round', pd = u * .06; E.on = paper; const side = E.wide || E.strip, w = side ? Math.min(A.w, A.h * 2.1) : A.w, B = { x: A.x + (A.w - w) / 2, y: A.y, w, h: A.h };
      const inner = { x: B.x + pd * 1.3, y: B.y + pd, w: B.w - pd * 2.6, h: B.h - pd * 2 }, body = E.wantPhoto ? L.center(E, inner, C) : stack(E, inner, words(E, C, { divider: 1 })).layers;
      return [shape(sh, B.x, B.y, B.w, B.h, paper, { id: 'panel', name: 'Panel', p: { r: sh === 'round' ? .05 : .07 }, shadow: { c: 'rgba(0,0,0,.28)', y: .012, b: .05 } }), art(E, 'border', B.x, B.y, B.w, B.h, [accentOf(E), accentOf(E)], { style: sh === 'plaque' ? 'line' : 'double', m: sh === 'plaque' ? .085 : .025, t: .005 }), ...body];
    },
    /* Lettering as the picture: every line runs the full width. */
    poster(E, A, C) {
      const u = E.u, ts = titleStyle(E, C.titleLang || E.lang), small = words(E, { ...C, title: '', num: '' }, {}), side = E.strip, has = small.some(Boolean), tw = side && has ? A.w * .6 : A.w; const f = E.wantPhoto && !side ? .36 : 0, ph = f ? A.h * f : 0;
      const th = side ? A.h : (A.h - ph) * (has ? .62 : 1), t = text(E, 'title', C.num ? C.title + '\n' + C.num : C.title, { ...ts, lang: C.titleLang || E.lang, font: E.font(E.titleStyle === 'script' ? 'display' : E.titleStyle, C.titleLang), size: 300, block: true, x: A.x, y: A.y + (ph ? ph + u * .03 : 0), w: tw, h: th - (ph ? u * .03 : 0) });
      if (C.num) t.text = [1, 2, 3].map(n => wrapWords(C.title, n) + '\n' + C.num).map(q => { const r = S.Text.layout({ ...t, text: q }); return [q, r.w * r.h]; }).sort((a, b) => b[1] - a[1])[0][0]; if (S.lang(t.lang).script === 'Aran') t.block = false;
      const rest = side ? { x: A.x + A.w * .65, y: A.y, w: A.w * .35, h: A.h } : { x: A.x, y: A.y + ph + th + u * .025, w: A.w, h: A.h - ph - th - u * .025 }; const D = Math.min(ph * .96, A.w * .7);
      return [...(f ? [photo(E, 0, A.x + (A.w - D) / 2, A.y, D, D, 'ellipse')] : []), t, ...(has ? stack(E, rest, small, { grow: 1.3 }).layers : [])];
    },
    /* Date, place and hosts, for weddings, ceremonies and events. */
    invite(E, A, C) {
      const acc = accentOf(E), ink = inkOf(E), ts = titleStyle(E, C.titleLang || E.lang), dateRow = [C.date, C.time].filter(Boolean).join('  ·  ');
      const items = [text(E, 'kicker', C.kicker || C.message, { size: .036, wmax: .85 }), text(E, 'title', C.title, { size: .105, font: E.font(E.titleStyle, C.titleLang), lang: C.titleLang || E.lang, ...ts, maxLines: 3 }), text(E, 'name', C.name, { size: .092, font: E.font(LETTERED.has(S.lang(E.lang).script) ? 'script' : 'display'), weight: 700, lh: 1.15, fill: { color: ink } }), divider(E), text(E, 'date', dateRow, { size: .048, weight: 700, fill: { color: acc } }), text(E, 'venue', C.venue, { size: .038, weight: 500, wmax: .85 }), C.kicker ? text(E, 'message', C.message, { size: .034, wmax: .82 }) : null, text(E, 'from', C.from, { size: .036, weight: 700, fill: { color: ink } }), text(E, 'phone', C.phone, { size: .036, weight: 600 })];
      if (!E.wantPhoto) return stack(E, A, items, { gap: .028 }).layers; const D = E.wide || E.strip ? Math.min(A.h * .8, A.w * .32) : Math.min(A.w * .5, A.h * .32);
      if (E.wide || E.strip) return [photo(E, 0, A.x, A.y + (A.h - D * 1.15) / 2, D, D * 1.15, 'arch'), ...stack(E, { ...A, x: A.x + D + E.u * .06, w: A.w - D - E.u * .06 }, items, { gap: .028 }).layers]; return [photo(E, 0, A.x + (A.w - D) / 2, A.y, D, D, 'ellipse'), ...stack(E, { ...A, y: A.y + D + E.u * .035, h: A.h - D - E.u * .035 }, items, { gap: .026 }).layers];
    },
    /* Portrait, name and years, quietly. */
    memorial(E, A, C) {
      const u = E.u, acc = accentOf(E), ink = inkOf(E), side = E.wide || E.strip, south = ['IN', 'NP', 'LK', 'BD', 'MU', 'FJ'].includes(E.country);
      const items = [text(E, 'kicker', C.title, { size: .062, font: E.font('serif', C.titleLang), lang: C.titleLang || E.lang, weight: 600, fill: { color: acc }, lh: 1.15, wmax: 1 }), text(E, 'name', C.name || 'Full name', { size: .088, font: E.font('serif'), weight: 700, lh: 1.12, fill: { color: ink } }), text(E, 'dates', C.years, { size: .042, weight: 600, fill: { color: softOf(E) } }), text(E, 'message', C.message, { size: .038, wmax: .8, font: E.font('serif'), lh: 1.38 }), text(E, 'date', [C.date, C.time].filter(Boolean).join('  ·  '), { size: .036, weight: 700, fill: { color: ink } }), text(E, 'venue', C.venue, { size: .034, wmax: .8 }), text(E, 'from', C.from, { size: .036, weight: 700, fill: { color: ink } })];
      const oval = (x, y, w, h) => [photo(E, 0, x, y, w, h, 'ellipse', { stroke: { c: acc, w: .022 }, shadow: { c: 'rgba(0,0,0,.25)', y: .02, b: .08 } }), ...(south ? [art(E, 'garland', x - w * .1, y - h * .085, w * 1.2, h * 1.19, ['#f58a07', '#f9c22e', '#2f7d3a'], {}, { id: 'garland' })] : [])];
      if (side) { const h = A.h * .82, w = h * .8; return [...oval(A.x + w * .1, A.y + (A.h - h) / 2, w, h), ...stack(E, { ...A, x: A.x + w * 1.24, w: A.w - w * 1.24 }, items, { gap: .026 }).layers]; }
      const h = Math.min(A.h * .4, A.w * .62), w = h * .8, top = south ? h * .09 : 0, r = stack(E, { ...A, y: A.y + h + top * 2 + u * .03, h: A.h - h - top * 2 - u * .03 }, items, { gap: .024, valign: 'top' }), d = Math.max(0, A.h - h - top * 2 - u * .03 - r.h) / 2; return [...oval(A.x + (A.w - w) / 2, A.y + top + d, w, h), ...moveY(r.layers, d)];
    },
    /* Big saving, product and call to action. */
    offer(E, A, C) {
      const { u, P } = E, acc = accentOf(E), ts = titleStyle(E, C.titleLang || E.lang), side = E.wide || E.strip, isDark = lum(P.bg) < .24;
      const parts = /^(.*?\S)\s+((?:[₹$€£¥]\s*)?\d[\d,.]*\s*%?.*)$/.exec(C.offer || ''), lead = parts ? text(E, 'offer-lead', parts[1], { size: .07, font: E.font('display', 'en'), lang: 'en', upper: true, weight: 700, lh: 1, fill: { color: P.ink } }) : null, big = text(E, 'offer', parts ? parts[2] : C.offer, { block: true, wmax: side ? .8 : .72, ratio: .3, upper: true, gap: .7, font: E.font('display', 'en'), lang: 'en', weight: 800, lh: .98, fill: { color: contrast(P.bg, P.a) >= 3 ? P.a : P.ink }, extrude: { c: isDark ? '#111111' : dark(P.a, .5), d: .03, a: 60 } });
      const items = [text(E, 'title', C.title, { size: .098, font: E.font(E.titleStyle, C.titleLang), lang: C.titleLang || E.lang, ...ts, extrude: null, fill: { color: P.ink }, maxLines: 3 }), lead, big, text(E, 'message', C.message, { size: .04, weight: 600, wmax: .85, md: 1, accent: acc }), text(E, 'cta', C.cta, { size: .046, weight: 800, fill: { color: on(P.b, '#ffffff', '#111111') }, plate: { c: P.b, r: 1, px: .9, py: .42 }, gap: 2.1 }), text(E, 'date', C.date, { size: .034, weight: 600, gap: 1.7 })];
      if (!E.wantPhoto) return stack(E, A, items, { gap: .026, grow: 1.6 }).layers; const src = E.photos[0], cut = src && S.Assets.get(src) && S.Assets.get(src).alpha, o = cut ? { fit: 'contain', stroke: null, shadow: { c: 'rgba(0,0,0,.4)', y: .03, b: .08 }, under: null } : {};
      if (side) { const D = Math.min(A.h, A.w * .4); return [...stack(E, { ...A, w: A.w - D - u * .06 }, items, { gap: .026, grow: 1.6 }).layers, photo(E, 0, A.x + A.w - D, A.y + (A.h - D) / 2, D, D, cut ? 'none' : 'round', o)]; } const D = Math.min(A.w * .74, A.h * .38), r = stack(E, { ...A, y: A.y + D + u * .035, h: A.h - D - u * .035 }, items, { gap: .024, grow: 1.5, valign: 'top' }), d = Math.max(0, A.h - D - u * .035 - r.h) / 2; return [photo(E, 0, A.x + (A.w - D) / 2, A.y + d, D, D, cut ? 'none' : 'round', o), ...moveY(r.layers, d)];
    },
    /* Heading with points: hiring, notices, services. */
    list(E, A, C) {
      const acc = accentOf(E), ts = titleStyle(E, C.titleLang || E.lang), al = E.rtl ? 'right' : 'left';
      return stack(E, A, [text(E, 'title', C.title, { size: .125, font: E.font(E.titleStyle, C.titleLang), lang: C.titleLang || E.lang, ...ts, maxLines: 3 }), text(E, 'name', C.name, { size: .06, weight: 700, fill: { color: acc } }), text(E, 'message', C.message, { size: .05, md: 1, accent: acc, weight: 500, balance: !/^- /m.test(C.message || ''), fill: { color: inkOf(E) } }), text(E, 'date', [C.date, C.time].filter(Boolean).join('  ·  '), { size: .042, weight: 700, fill: { color: acc } }), text(E, 'venue', C.venue, { size: .038 }), text(E, 'phone', C.phone, { size: .06, weight: 800, fill: { color: on(acc, '#ffffff', '#111111') }, plate: { c: acc, r: 1, px: .7, py: .3 }, gap: 2 })], { align: al, gap: .034 }).layers;
    },
    /* Menu or price list with dotted leaders, in one or two columns. */
    menu(E, A, C) {
      const { u, P } = E, acc = accentOf(E), ts = titleStyle(E, C.titleLang || E.lang), rows = (C.list || C.message || '').split('\n'), side = E.wide || E.strip || rows.length > 16; const head = stack(E, { ...A, h: A.h * (E.tall ? .16 : .2) }, [text(E, 'title', C.title, { size: .12, font: E.font(E.titleStyle, C.titleLang), lang: C.titleLang || E.lang, ...ts, maxLines: 2 }), text(E, 'name', C.name, { size: .045, weight: 600, fill: { color: acc } })], { valign: 'top', gap: .012 }), top = A.y + head.h + u * .045, h = A.y + A.h - top;
      const col = (id, t, x, w) => ({ ...text(E, id, t, { md: 1, accent: acc, accentHead: 1, balance: false, weight: 500, lh: 1.42, fill: { color: inkOf(E) }, valign: 'top' }), align: E.rtl ? 'right' : 'left', x, y: top, w, h, size: u * .052 }); if (!side) return [...head.layers, col('list', rows.join('\n'), A.x, A.w)];
      let cut = Math.ceil(rows.length / 2); for (let i = 0; i < 4; i++) if (/^#/.test(rows[cut + i] || '')) { cut += i; break; } const g = u * .08, w = (A.w - g) / 2; return [...head.layers, shape('rect', A.x + w + g / 2 - u * .0015, top, u * .003, h, mix(P.bg, acc, .5)), col('list', rows.slice(0, cut).join('\n'), A.x, w), col('list2', rows.slice(cut).join('\n'), A.x + w + g, w)];
    },
    /* A saying set large, with its author. */
    quote(E, A, C) {
      if (!E.strip) A = { ...A, x: A.x + A.w * .035, w: A.w * .93, h: A.h * .94 }; const acc = accentOf(E), q = E.u * .16, r = stack(E, { ...A, y: A.y + q * .8, h: A.h - q * .8 }, [text(E, 'message', C.message || C.title, { size: .078 * (E.aud.size || 1), lang: C.messageLang || E.lang, font: E.font('serif', C.messageLang), weight: 600, lh: 1.3, fill: { color: inkOf(E) } }), text(E, 'from', C.from || C.name, { size: .042, weight: 700, fill: { color: acc } })], { gap: .05, grow: 1.35 }); return [{ id: 'mark', kind: 'text', name: 'Quote mark', text: '\u201C', lang: 'en', font: 'Playfair Display', weight: 800, size: q * 2, x: A.x + A.w / 2 - q, y: r.y - q * 1.02, w: q * 2, h: q, align: 'center', valign: 'top', fit: 'none', fill: { color: acc } }, ...r.layers];
    },
    /* Two to nine photos in a tidy grid with the title beside them. */
    collage(E, A, C) {
      const { W, H, u } = E, n = S.clamp(E.photos.length || 4, 2, 9), g = u * .018, side = E.wide || E.strip, m = u * .045, T = side ? { x: W * .66, y: m, w: W * .34 - m, h: H - 2 * m } : { x: m, y: H * (E.tall ? .74 : .72), w: W - 2 * m, h: H * (E.tall ? .26 : .28) - m }, G = side ? { x: m, y: m, w: W * .66 - m * 2, h: H - 2 * m } : { x: m, y: m, w: W - 2 * m, h: T.y - m * 1.5 };
      const rows = { 2: side ? [2] : [1, 1], 3: [1, 2], 4: [2, 2], 5: [2, 3], 6: side ? [3, 3] : [2, 2, 2], 7: [2, 3, 2], 8: [3, 2, 3], 9: [3, 3, 3] }[n], out = []; let i = 0, y = G.y; rows.forEach((c, r) => { const h = (G.h - g * (rows.length - 1)) / rows.length * (rows.length === 2 && n === 3 ? (r ? .8 : 1.2) : 1); for (let j = 0; j < c; j++) { const w = (G.w - g * (c - 1)) / c; out.push(photo(E, i++, G.x + j * (w + g), y, w, h, 'round', { mp: { r: .05 }, stroke: null, shadow: null, fy: .32 })); } y += h + g; }); return [...out, ...stack(E, T, words(E, C, { title: .11 }), { grow: 1.3 }).layers];
    },
    certificate(E, A, C) {
      const acc = accentOf(E), ink = inkOf(E), u = E.u, s = u * .17, foot = u * .16, line = (id, t, x) => [shape('rect', x, A.y + A.h - foot * .42, A.w * .28, u * .003, ink), { ...text(E, id, t, { size: .03 }), x, y: A.y + A.h - foot * .38, w: A.w * .28, h: foot * .36, size: u * .03, role: id }];
      return [...stack(E, { ...A, h: A.h - foot }, [text(E, 'title', C.title || 'Certificate of Excellence', { size: .1, font: E.font('serif', C.titleLang), ...titleStyle(E, E.lang), maxLines: 2 }), text(E, 'kicker', C.kicker || 'This certificate is proudly presented to', { size: .036 }), text(E, 'name', C.name || 'Full Name', { size: .13, font: E.font(LETTERED.has(S.lang(E.lang).script) ? 'script' : 'serif'), weight: 700, lh: 1.15, fill: { color: acc } }), divider(E), text(E, 'message', C.message || 'for outstanding performance and dedication', { size: .037, wmax: 1.1 }), text(E, 'from', C.from, { size: .036, weight: 700 })], { gap: .024, grow: 1.35 }).layers, ...line('date', C.date || 'Date', A.x + A.w * .02), ...line('sign', 'Signature', A.x + A.w * .7), shape('badge', E.W / 2 - s / 2, A.y + A.h - s * .98, s, s, { ...S.FOILS.gold }, { p: { n: 22 }, shadow: { c: 'rgba(0,0,0,.3)', y: .03, b: .06 } }), glyph('trophy', E.W / 2 - s * .24, A.y + A.h - s * .98 + s * .26, s * .48, '#6b4508')];
    },
    /* Scan-to-pay, review and link cards. */
    qr(E, A, C) {
      const { u, P } = E, acc = accentOf(E), side = E.wide || E.strip, D = side ? Math.min(A.h * .92, A.w * .42) : Math.min(A.w * .66, A.h * .46), ts = titleStyle(E, C.titleLang || E.lang), code = (x, y) => [{ id: 'qr', kind: 'qr', name: 'QR code', role: 'qr', x, y, w: D, h: D, text: C.link || 'https://example.com', color: '#111111', bg: '#ffffff', eye: contrast('#ffffff', P.a) >= 3.5 ? P.a : '#111111', dots: 1, r: .06, level: 'M' }];
      const items = [text(E, 'title', C.title, { size: .115, font: E.font(E.titleStyle, C.titleLang), lang: C.titleLang || E.lang, ...ts, maxLines: 2 }), text(E, 'name', C.name, { size: .056, weight: 700, fill: { color: inkOf(E) } })], low = [text(E, 'message', C.message, { size: .042, wmax: .85 }), text(E, 'phone', C.phone, { size: .046, weight: 700, fill: { color: acc } })];
      if (side) return [...code(A.x, A.y + (A.h - D) / 2), ...stack(E, { ...A, x: A.x + D + u * .07, w: A.w - D - u * .07 }, [...items, ...low]).layers]; const a = stack(E, { ...A, h: (A.h - D) * .52 }, items, { valign: 'bottom' }), y = A.y + (A.h - D) * .52 + u * .03; return [...a.layers, ...code(A.x + (A.w - D) / 2, y), ...stack(E, { ...A, y: y + D + u * .03, h: A.y + A.h - y - D - u * .03 }, low, { valign: 'top' }).layers];
    }
  };
  function wrapWords(t, n) { const w = t.split(' '); if (w.length <= n) return w.join('\n'); const out = Array.from({ length: n }, () => []); w.forEach((x, i) => out[Math.min(n - 1, Math.floor(i / w.length * n))].push(x)); return out.map(x => x.join(' ')).join('\n'); }

  /* The sender's own strip along the foot: logo, name, phone and address. */
  function brandBar(E, B, y, h) {
    const { W, P } = E, u = h, m = E.u * .045, bg = contrast(P.bg, P.a) > 1.5 && !['calm', 'solemn', 'lilywhite'].includes(P.name) ? P.a : P.dark ? '#ffffff' : P.ink, ink = on(bg, '#ffffff', '#15161a'), out = [shape('rect', 0, y, W, h, bg, { id: 'brand-bar', name: 'Brand strip' })]; let x = m; const right = [B.phone, B.web].filter(Boolean).join('   ');
    if (B.logo && S.Assets.get(B.logo)) { out.push({ id: 'brand-logo', kind: 'image', name: 'Logo', src: B.logo, x, y: y + h * .12, w: h * .76, h: h * .76, fit: 'contain', mask: S.Assets.get(B.logo).alpha ? 'none' : 'round' }); x += h * .76 + m * .5; }
    const rw = right ? Math.min(W * .4, E.u * .62) : 0, t = (id, s, X, Y, w, hh, o) => out.push({ ...text(E, id, s, { fill: { color: ink }, balance: false, lang: 'en', font: S.fontFor(S.scriptOf(s) === 'Latn' ? 'en' : E.lang, 'body'), ...o }), x: X, y: Y, w, h: hh, size: hh * .78 });
    const two = B.address || B.tagline; t('brand-name', B.name || '', x, y + h * (two ? .12 : .2), W - x - m - rw, h * (two ? .46 : .6), { align: 'left', weight: 800 }); if (two) t('brand-line', B.address || B.tagline, x, y + h * .58, W - x - m - rw, h * .29, { align: 'left', weight: 500 }); if (right) t('brand-phone', right, W - m - rw, y + h * .24, rw, h * .52, { align: 'right', weight: 700 }); return out;
  }
  S.LAYOUTS = L; S.layoutKit = { text, stack, words, photo, titleStyle, inkOf, accentOf, softOf, brandBar, halo, divider, moveY };
  S.LAYOUT_NAMES = { center: 'Centred', full: 'Full photo', split: 'Half photo', card: 'Paper card', poster: 'Big lettering', invite: 'Invitation', memorial: 'Remembrance', offer: 'Offer', list: 'Points', menu: 'Menu', quote: 'Quote', collage: 'Collage', certificate: 'Certificate', qr: 'QR card' };
  const curve = S.shapePath; S.shapePath = (n, w, h, o) => { if (n === 'curveb') { const p = new Path2D(); p.moveTo(0, 0); p.lineTo(w, 0); p.lineTo(w, h * .87); p.quadraticCurveTo(w / 2, h * 1.13, 0, h * .87); p.closePath(); return p; } if (n === 'curvel') { const p = new Path2D(); p.moveTo(w, 0); p.lineTo(w, h); p.lineTo(w * .15, h); p.quadraticCurveTo(-w * .15, h / 2, w * .15, 0); p.closePath(); return p; } return curve(n, w, h, o); };
})(window.SmArt = window.SmArt || {});
