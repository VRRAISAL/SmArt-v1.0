/* Turns a brief (occasion, language, age group, photos, size...) into an editable design, and refits it to any size.
   A brief is plain data and the result is repeatable, which is what makes "download all sizes" possible. */
(function (S) {
  const KINDS = { invite: ['invite', 'card'], memorial: ['memorial'], offer: ['offer'], list: ['list'], menu: ['menu'], quote: ['quote'], qr: ['qr'] };
  const flagCache = {};

  function env(sp) {
    const o = S.OCC[sp.occ] || S.OCC.birthday, look = S.LOOKS[sp.look || o.look] || S.LOOKS.birthday, seed = (sp.seed || 1) >>> 0, r = S.rng(seed * 7919 + 13), W = sp.w, H0 = sp.h, u0 = Math.min(W, H0), brand = sp.brand && (sp.brand.name || sp.brand.logo) ? sp.brand : null;
    const bar = brand ? Math.round(Math.min(H0 * .13, u0 * .115)) : 0, H = H0 - bar, u = Math.min(W, H), a = W / H, aud = S.AUDIENCES.find(x => x.id === sp.aud) || S.AUDIENCES[0], keep = ['memorial', 'sale', 'modern'].includes(look.mood);
    const V = (S.VISUAL || {})[sp.vis], palName = sp.pal || S.pick(V ? V.pals : look.pals, r), P = S.palette(palName), scene = sp.scene || S.pick(V ? V.scenes : look.scenes, r), style = sp.titleStyle || (V && V.title) || (!keep && aud.style) || look.title;
    const E = { V, W, H, H0, bar, u, seed, r, look, occ: o, P, scene, titleStyle: style, lang: sp.lang || 'en', aud, brand, photos: (sp.photos || []).filter(id => S.Assets.get(id)), country: sp.country, flags: sp.flags || ['#ff9933', '#ffffff', '#138808'], rtl: S.lang(sp.lang).rtl,
      tall: a < .72, square: a >= .72 && a < 1.22, wide: a >= 1.22 && a < 2.35, strip: a >= 2.35 };
    E.wantPhoto = sp.usePhoto !== false && (E.photos.length > 0 || !!sp.wantPhoto || o.kind === 'memorial');
    E.font = (st = 'body', lang) => { const g = lang || E.lang, set = S.FONTS[S.lang(g).script] || S.FONTS.Latn, list = set[st] || set.body; return st === 'body' ? list[0] : list[S.hash(seed + st + S.lang(g).script) % Math.min(list.length, 4)]; };
    return E;
  }

  /* The words of a design: what the person typed, filled out from the greeting library. */
  function content(sp) {
    const o = S.OCC[sp.occ] || S.OCC.birthday, c = { ...(sp.content || {}) }, lang = sp.lang || 'en', kind = sp.kind || o.kind, day = S.dayOf(o.id, sp);
    if (c.title == null) { const h = S.headline(o.id, lang, sp.fallbacks || [], sp); c.title = h.text; c.titleLang = h.lang; }
    if (c.num == null) c.num = o.num || (o.id === 'newyear' ? '{year}' : '');
    if (sp.lang2 && sp.lang2 !== lang && c.title2 == null) { const h = S.headline(o.id, sp.lang2, [], sp); if (h.text !== c.title) { c.title2 = h.text; c.lang2 = h.lang; } }
    if (c.message == null && kind === 'quote' && !S.messagesFor(o.id, lang, sp.aud).length) { const all = S.quotesFor('', lang, sp.aud), own = all.filter(x => x.lang === lang), l = own.length ? own : all, q = l[Math.floor((sp.seed || 0) / 37) % Math.max(1, l.length)]; if (q) { c.message = q.t; c.messageLang = q.lang; if (c.from == null) c.from = q.by; } }
    if (c.message == null) { const m = S.messagesFor(o.id, lang, sp.aud, day); c.message = m.length ? m[(sp.msg || 0) % m.length].t : ''; }
    if (kind === 'invite') { if (c.date == null) c.date = 'Add date and time'; if (c.venue == null) c.venue = 'Add the place and address'; }
    if (kind === 'offer') { if (c.offer == null) c.offer = o.id === 'newarrival' || o.id === 'launch' || o.id === 'admission' ? '' : 'Up to 50% OFF'; if (c.cta == null) c.cta = o.id === 'admission' ? 'Enrol now' : 'Visit us today'; }
    if (kind === 'menu' && !c.list) c.list = o.id === 'menu' ? '## Starters\nVeg Samosa | ₹40\nPaneer Tikka | ₹180\n## Main course\nMasala Dosa | ₹70\nVeg Biryani | ₹160\nButter Naan | ₹35\n## Drinks\nFilter Coffee | ₹30\nFresh Lime Soda | ₹45'.replace(/₹/g, (S.PLACES[sp.country] || { money: '₹' }).money) : '## Services\nBasic service | ₹299\nStandard service | ₹599\nFull service | ₹999\n## Extras\nHome visit | ₹150\nExpress delivery | ₹99'.replace(/₹/g, (S.PLACES[sp.country] || { money: '₹' }).money);
    return c;
  }
  const PH = /^(Add date and time|Add the place and address|Full name|Full Name|Date|Up to 50% OFF|Shop name|Your Shop Name)$/; S.isPlaceholder = t => PH.test(String(t || '').trim());

  function layoutFor(sp, E) {
    if (sp.layout) return sp.layout; const kind = sp.kind || E.occ.kind; if (KINDS[kind]) return S.pick(KINDS[kind], E.r); if (E.photos.length > 1) return 'collage'; const busy = ['splash', 'wreath'].includes(E.scene);
    if (E.wantPhoto) return S.pick(busy ? ['center'] : E.look.mood === 'modern' ? ['split', 'full', 'center'] : ['center', 'center', 'full', 'split'], E.r); if (busy) return 'center'; return S.pick(['bold', 'sale'].includes(E.look.mood) ? ['poster', 'center', 'poster'] : E.look.mood === 'royal' ? ['center', 'card', 'center'] : ['center', 'center', 'card'], E.r);
  }

  const make = (sp, room) => S.Text.withFields(sp.fields, () => { const d = compose(sp, room); if (sp.fields) d.fields = { ...sp.fields }; return d; });
  /* Where words would run over flowers, balls or lamps, they get a smaller space: these are the spaces tried, gentlest first. */
  const ROOMS = [{ b: .14 }, { s: .09 }, { t: .1, b: .1 }, { b: .14, s: .08 }, { t: .17 }, { s: .17 }, { s: .2, t: .05, b: .05 }, { b: .26 }, { t: .12, b: .2, s: .1 }, { b: .38, s: .05 }];
  function clear(sp, d) {
    if (/^(full|split|collage|certificate)$/.test(d.spec.layout)) return d; let G = S.Check.ground(d), low = S.Check.lost(d, G), best = d; if (low < 1) return d; const moves = d.layers.some(l => l.kind === 'image');
    for (const [i, r] of ROOMS.entries()) { const x = make(sp, r); if (moves) G = S.Check.ground(x); const n = S.Check.lost(x, G); if (n + i * .25 < low) { best = x; low = n + i * .25; } if (n < 1) break; } return best;
  }
  function compose(sp, room) {
    S.make.reset(); const E = env(sp), C = content(sp), [sc, arg] = String(E.scene).split(':'), name = layoutFor(sp, E); let scene = (S.SCENES[sc] || S.SCENES.confetti)(E, arg); if (scene.P) E.P = scene.P; const area = { ...scene.area }; if (E.brand && C.name && C.name.trim().toLowerCase() === String(E.brand.name || '').trim().toLowerCase()) C.name = '';
    const narrow = () => { if (room) { area.y += area.h * (room.t || 0); area.h *= 1 - (room.t || 0) - (room.b || 0); area.x += area.w * (room.s || 0); area.w *= 1 - 2 * (room.s || 0); } }; if (!scene.round || !E.wantPhoto) narrow();
    if (scene.round && E.wantPhoto) { const D = Math.min(area.w, area.h) * 1.02; scene.round = 0; const ring = scene.layers.find(l => l.id === 'wreath'); if (E.wide || E.strip) { ring.x = E.u * .02; area.x = E.u * 1.04; area.w = E.W - E.u * 1.12; area.y = E.u * .1; area.h = E.H - E.u * .2; } else { const k = E.tall ? .92 : .56, q = E.u * k; ring.w = ring.h = q; ring.x = (E.W - q) / 2; ring.y = E.u * .02; area.x = E.u * .08; area.w = E.W - E.u * .16; area.y = q + E.u * .05; area.h = E.H - q - E.u * .12; } narrow(); const d = ring.w * .6, ph = S.layoutKit.photo(E, 0, ring.x + (ring.w - d) / 2, ring.y + (ring.h - d) / 2, d, d, 'ellipse'); E.wantPhoto = false; const ls = S.LAYOUTS.center(E, area, C); return done(sp, E, scene.bg, [...scene.layers, ph, ...ls], name); }
    const solo = name === 'full' || name === 'split' || name === 'collage'; if (scene.panel && !['list', 'menu', 'offer', 'poster', 'qr'].includes(name) && !solo) { const ls = S.LAYOUTS.card(E, area, C); return done(sp, E, scene.bg, [...scene.layers, ...ls], name); }
    const ls = (S.LAYOUTS[name] || S.LAYOUTS.center)(E, area, C); return done(sp, E, solo ? { color: E.P.bg } : scene.bg, solo ? ls : [...scene.layers, ...ls], name);
  }
  function done(sp, E, bg, layers, layout) {
    const all = layers.filter(Boolean), seen = {}; if (E.V) { if (E.V.fx) for (const l of all) if (l.kind === 'image') l.fx2 = { ...E.V.fx }; if (E.V.finish) bg = E.V.finish(E, all, bg) || bg; } if (E.bar) { E.on = null; all.push(...S.layoutKit.brandBar(E, E.brand, E.H, E.bar)); for (const l of all) if (l.kind === 'art' && l.art === 'border' && l.y === 0 && l.h > E.H) l.h = E.H; }
    for (const l of all) { if (seen[l.id]) l.id += '-' + (++seen[l.id]); else seen[l.id] = 1; for (const k of ['x', 'y', 'w', 'h']) l[k] = Math.round(l[k] * 100) / 100; for (const k in l) if (l[k] === undefined) delete l[k]; }
    if (E.bar && bg.stops) bg = { ...bg }; const spec = { ...sp, look: E.look.id, pal: typeof sp.pal === 'object' ? sp.pal : E.scene && sp.pal ? sp.pal : E.P.name, scene: E.scene, layout, seed: E.seed }; if (S.PALETTES[spec.pal] == null && typeof spec.pal !== 'object') spec.pal = sp.pal;
    return { v: 1, id: S.uid('d'), name: designName(sp), w: sp.w, h: sp.h, bg, layers: all, spec };
  }
  const designName = sp => { const o = S.OCC[sp.occ] || {}, n = sp.content && sp.content.name; return S.safeName((o.id ? (S.dayOf(o.id, sp) || o.name) : 'Design') + (n ? ' - ' + n : '')); };

  /* ---- fitting an existing design to a new shape ---- */
  const GEO = new Set(['x', 'y', 'w', 'h', 'rot', 'size', 'id']), same = (a, b) => JSON.stringify(a) === JSON.stringify(b), near = (a, b, t) => Math.abs(a - b) <= t;
  /* Moves one free layer to a new page shape: full-bleed stays full, edges stay pinned, everything else keeps its place and proportion. */
  function carry(l, W, H, w, h) {
    const n = { ...l }, r = Math.min(w / W, h / H), s = Math.min(Math.sqrt((w * h) / (W * H)), r * 1.45), e = .02, L = l.x <= W * e, R = l.x + l.w >= W * (1 - e), T = l.y <= H * e, B = l.y + l.h >= H * (1 - e);
    if (L && R && T && B) { n.x = 0 + l.x / W * w; n.y = l.y / H * h; n.w = l.w / W * w; n.h = l.h / H * h; } else if (L && R) { n.x = l.x / W * w; n.w = l.w / W * w; n.h = l.h * s; n.y = T ? l.y * s : B ? h - (H - l.y) * s : (l.y + l.h / 2) / H * h - n.h / 2; } else if (T && B) { n.y = l.y / H * h; n.h = l.h / H * h; n.w = l.w * s; n.x = L ? l.x * s : R ? w - (W - l.x) * s : (l.x + l.w / 2) / W * w - n.w / 2; }
    else { n.w = l.w * s; n.h = l.h * s; if (n.w > w * .98 && l.w <= W) { const q = w * .92 / n.w; n.w *= q; n.h *= l.kind === 'text' ? 1 : q; } const cx = (l.x + l.w / 2) / W, cy = (l.y + l.h / 2) / H; n.x = L ? l.x * s : R ? w - (W - l.x) * s : cx * w - n.w / 2; n.y = T ? l.y * s : B ? h - (H - l.y) * s : cy * h - n.h / 2; if (l.x >= 0 && l.x + l.w <= W) n.x = S.clamp(n.x, Math.min(0, w - n.w), Math.max(0, w - n.w)); if (l.y >= 0 && l.y + l.h <= H) n.y = S.clamp(n.y, Math.min(0, h - n.h), Math.max(0, h - n.h)); }
    if (l.size) n.size = l.size * s; return n;
  }
  function remap(d, w, h) {
    const out = { ...S.clone(d), w, h, layers: d.layers.map(l => carry(l, d.w, d.h, w, h)) }, T = out.layers.filter(l => l.kind === 'text' && !l.hidden && !l.rot).sort((a, b) => a.y - b.y);
    for (let i = 1; i < T.length; i++) for (let j = 0; j < i; j++) { const a = T[j], b = T[i], ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = a.y + a.h - b.y; const o0 = d.layers.find(q => q.id === a.id), o1 = d.layers.find(q => q.id === b.id); if (ox > Math.min(a.w, b.w) * .3 && oy > 1 && o0.y + o0.h <= o1.y + 2) { const room = h * .97 - (b.y + b.h); if (room >= oy) b.y += oy; else { const k = Math.max(.55, 1 - oy / (a.h + b.h)); a.h *= k; a.size *= k; b.y += b.h * (1 - k); b.h *= k; b.size *= k; } } }
    return out;
  }
  function merge(d, base, next) {
    const B = Object.fromEntries(base.layers.map(l => [l.id, l])), D = Object.fromEntries(d.layers.map(l => [l.id, l])), w = next.w, h = next.h, out = [];
    for (const n of next.layers) {
      const b = B[n.id], l = D[n.id]; if (b && !l) continue; if (!b || !l) { out.push(n); continue; } const m = { ...n }; for (const k of new Set([...Object.keys(l), ...Object.keys(b)])) if (!GEO.has(k) && !same(l[k], b[k])) { if (l[k] === undefined) delete m[k]; else m[k] = l[k]; }
      if (!near(l.x, b.x, .6) || !near(l.y, b.y, .6) || !near(l.w, b.w, .6) || !near(l.h, b.h, .6)) { const sx = l.w / b.w, sy = l.h / b.h, cx = n.x + n.w / 2 + ((l.x + l.w / 2) - (b.x + b.w / 2)) / d.w * w, cy = n.y + n.h / 2 + ((l.y + l.h / 2) - (b.y + b.h / 2)) / d.h * h; m.w = n.w * sx; m.h = n.h * sy; m.x = cx - m.w / 2; m.y = cy - m.h / 2; }
      if (l.size && b.size && !near(l.size, b.size, .2)) m.size = n.size * l.size / b.size; if ((l.rot || 0) !== (b.rot || 0)) m.rot = l.rot; out.push(m);
    }
    d.layers.forEach((l, i) => { const b = B[l.id]; if (b && (next.layers.some(n => n.id === l.id) || same({ ...l }, { ...b }))) return; const c = carry(l, d.w, d.h, w, h); let at = out.length; for (let j = i - 1; j >= 0; j--) { const k = out.findIndex(o => o.id === d.layers[j].id); if (k >= 0) { at = k + 1; break; } if (!j) at = 0; } if (!i) at = 0; out.splice(at, 0, c); });
    return { ...S.clone(d), w, h, bg: same(d.bg, base.bg) ? next.bg : d.bg, layers: out, spec: { ...d.spec, w, h } };
  }

  const Design = S.Design = {
    env, content, make, remap, carry, merge,
    /* Builds a design with its fonts in place, so measured text is right the first time. */
    async build(sp) {
      sp = { w: 1080, h: 1080, lang: 'en', aud: 'all', seed: 1, ...sp }; if (sp.card) return S.Cards.build(sp); if (sp.board) return S.Board.build(sp); if (sp.sign) return S.Signs.build(sp);
      const look = sp.look || (S.OCC[sp.occ] || {}).look; if (look === 'patriotic' && !sp.flags && sp.country) sp.flags = flagCache[sp.country] || (flagCache[sp.country] = await S.flagColors(sp.country));
      let d = make(sp); await S.Render.prepare(d); d = make(sp); await S.Render.prepare(d); return clear(sp, d);
    },
    /* The same design in a new shape, with every manual change carried over. */
    async resize(d, w, h) { if (Math.abs(d.w / d.h - w / h) < .004 && !d.spec) { const k = w / d.w, o = S.clone(d); o.w = w; o.h = h; for (const l of o.layers) for (const q of ['x', 'y', 'w', 'h', 'size']) if (l[q] != null) l[q] *= k; return o; } if (!d.spec || d.free) return remap(d, w, h); const base = await Design.build({ ...d.spec, w: d.w, h: d.h }), next = await Design.build({ ...d.spec, w, h }); const out = merge(d, base, next); await S.Render.prepare(out); return out; },
    /* Different takes on one brief: scenes, colours and layouts all move. */
    variants(sp, n = 12, from = 0) {
      const o = S.OCC[sp.occ] || S.OCC.birthday, V = (S.VISUAL || {})[sp.vis], look = V ? { ...S.LOOKS[sp.look || o.look], scenes: V.scenes, pals: V.pals } : S.LOOKS[sp.look || o.look], kind = sp.kind || o.kind, photo = (sp.photos || []).length || sp.wantPhoto, multi = (sp.photos || []).length > 1;
      const lays = KINDS[kind] ? KINDS[kind] : V && photo && !multi ? V.layouts : multi ? ['collage', 'center'] : photo ? ['center', 'full', 'center', 'split'] : ['bold', 'sale'].includes(look.mood) ? ['poster', 'center'] : ['center', 'card', 'center']; const out = [];
      for (let i = from; i < from + n; i++) { const seed = 101 + i * 37, scene = look.scenes[i % look.scenes.length], layout = ['splash', 'wreath'].includes(scene) && lays.length > 1 && !kind ? 'center' : lays[(i + Math.floor(i / look.scenes.length)) % lays.length]; out.push({ ...sp, seed, scene: sp.scene || scene, pal: sp.pal || look.pals[(i + Math.floor(i / look.scenes.length)) % look.pals.length], layout: sp.layout || layout }); } return out;
    }
  };
})(window.SmArt = window.SmArt || {});
