/* Draws a design. A design is {w, h, bg, layers[]}; every layer has x, y, w, h, rot and its own look.
   The same code draws the screen, thumbnails and print files, so what is seen is what is saved. */
(function (S) {
  const TAU = Math.PI * 2, svgs = {}, cache = new Map(); let epoch = 0, glyphs = {};
  const traced = new Map(); S.resetGlyphs = () => { glyphs = {}; traced.clear(); };
  const tracePath = d => { let p = traced.get(d); if (!p) { p = new Path2D(d); traced.set(d, p); if (traced.size > 4000) traced.clear(); } return p; };
  S.on('fonts', () => { epoch++; });

  /* ---- icons, stickers, flags and QR codes ---- */
  S.glyphPath = name => {
    if (glyphs[name]) return glyphs[name]; const raw = (S.GLYPHS || {})[name] || (S.UI_ICONS || {})[name]; if (!raw) return null;
    const p = new Path2D(), box = Array.isArray(raw) ? raw[0] : 256, body = Array.isArray(raw) ? raw[1] : raw; for (const m of body.matchAll(/\sd="([^"]+)"/g)) p.addPath(new Path2D(m[1])); return (glyphs[name] = { p, box });
  };
  S.drawGlyph = (c, name, size, fill) => { const g = S.glyphPath(name); if (!g) return; c.save(); c.scale(size / g.box, size / g.box); c.fillStyle = fill; c.fill(g.p); c.restore(); };
  const svgImage = (key, vb, body) => svgs[key] || (svgs[key] = new Promise(res => { const i = new Image(); i.onload = () => { svgs[key].img = i; res(i); }; i.onerror = () => res(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${vb[0]} ${vb[1]}" width="${vb[0] * 4}" height="${vb[1] * 4}">${body}</svg>`); }));
  S.stickerImage = async name => { if (!S.STICKERS) await S.need('js/data/stickers.js'); const s = S.STICKERS[name]; if (!s) return null; return svgImage('s:' + name, Array.isArray(s) ? s : [128, 128], Array.isArray(s) ? s[2] : s); };
  S.flagImage = async code => { if (!S.FLAGS) await S.need('js/data/flags.js'); return S.FLAGS[code] ? svgImage('f:' + code, [512, 512], S.FLAGS[code]) : null; };
  /* The main colours of a flag, largest first, for national-day designs. */
  S.flagColors = async code => {
    const img = await S.flagImage(code); if (!img) return ['#ff9933', '#ffffff', '#138808'];
    const c = S.canvas(48, 48), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 48, 48); const p = x.getImageData(0, 0, 48, 48).data, n = {};
    for (let i = 0; i < p.length; i += 4) { const k = [p[i], p[i + 1], p[i + 2]].map(v => Math.round(v / 24) * 24); n[k] = n[k] || { n: 0, y: 0, rgb: [p[i], p[i + 1], p[i + 2]] }; n[k].n++; n[k].y += i / 192; }
    const top = Object.values(n).filter(q => q.n > 60).sort((a, b) => b.n - a.n).slice(0, 4).sort((a, b) => a.y / a.n - b.y / b.n).map(q => S.color.hex(q.rgb)); return top.length > 1 ? top : [...top, '#ffffff'];
  };
  const qrs = {};
  const qrCells = (text, level) => { const k = level + text; if (qrs[k]) return qrs[k]; try { const q = window.qrcode(0, level); q.addData(unescape(encodeURIComponent(text)), 'Byte'); q.make(); const n = q.getModuleCount(); return (qrs[k] = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c)))); } catch (e) { return null; } };

  /* ---- effects shared by shapes and icons ---- */
  function pathFx(c, path, l, k, w, h, rule) {
    const u = Math.min(w, h);
    if (l.glow && l.glow.s) for (const [b, a] of [[.5, .5], [.2, .8]]) { c.save(); c.globalAlpha *= a; c.shadowColor = l.glow.c; c.shadowBlur = b * l.glow.s * u * k; c.fillStyle = l.glow.c; c.fill(path, rule); c.restore(); }
    if (l.shadow && l.shadow.c) S.castShadow(c, l.shadow, u, k, () => { c.fillStyle = '#000'; c.fill(path, rule); });
    if (l.extrude && l.extrude.d) { const a = (l.extrude.a == null ? 60 : l.extrude.a) * Math.PI / 180, d = l.extrude.d * u, n = Math.min(120, Math.max(3, Math.ceil(d * k / 1.2))); for (let i = n; i > 0; i--) { const t = i / n; c.save(); c.translate(Math.cos(a) * d * t, Math.sin(a) * d * t); c.fillStyle = S.color.mix(S.color.dark(l.extrude.c || '#333333', .35), l.extrude.c || '#333333', 1 - t); c.fill(path, rule); c.restore(); } }
    if (l.fill && l.fill !== 'none') { c.fillStyle = S.paint(c, l.fill, 0, 0, w, h); c.fill(path, rule); }
    if (l.stroke && l.stroke.w) { c.save(); c.strokeStyle = l.stroke.c || '#fff'; c.lineWidth = l.stroke.w * u; c.lineJoin = 'round'; if (l.stroke.dash) c.setLineDash([l.stroke.w * u * 2.5, l.stroke.w * u * 2]); c.stroke(path); c.restore(); }
  }
  function cover(l, iw, ih) { const f = l.fit === 'contain' ? Math.min : Math.max, s = f(l.w / iw, l.h / ih) * (l.zoom || 1), dw = iw * s, dh = ih * s; return [(l.w - dw) * (l.fx == null ? .5 : l.fx), (l.h - dh) * (l.fy == null ? .5 : l.fy), dw, dh]; }

  const KIND = {
    text: (c, l, k) => S.Text.draw(c, l, k),
    shape(c, l, k) { const p = S.shapePath(l.shape, l.w, l.h, l.p || {}); pathFx(c, p, l, k, l.w, l.h, p._evenodd ? 'evenodd' : 'nonzero'); },
    glyph(c, l, k) { const g = S.glyphPath(l.name); if (!g) return; const s = Math.min(l.w, l.h), q = new Path2D(), m = new DOMMatrix().translate((l.w - s) / 2, (l.h - s) / 2).scale(s / g.box); q.addPath(g.p, m); pathFx(c, q, l, k, l.w, l.h); },
    sticker(c, l, k) { const p = svgs['s:' + l.name], i = p && p.img; if (!i) return; const [x, y, w, h] = cover({ ...l, fit: 'contain' }, i.naturalWidth, i.naturalHeight); if (l.shadow && l.shadow.c) { c.shadowColor = l.shadow.c; c.shadowBlur = (l.shadow.b || 0) * w * k; c.shadowOffsetY = (l.shadow.y || 0) * h * k; } c.drawImage(i, x, y, w, h); },
    flag(c, l, k) { const p = svgs['f:' + l.code], i = p && p.img; if (!i) return; c.save(); const m = S.shapePath(l.mask || 'round', l.w, l.h, { r: .08 }); if (l.shadow && l.shadow.c) { c.save(); c.shadowColor = l.shadow.c; c.shadowBlur = (l.shadow.b || 0) * l.h * k; c.shadowOffsetY = (l.shadow.y || 0) * l.h * k; c.fill(m); c.restore(); } c.clip(m); c.drawImage(i, 0, 0, l.w, l.h); c.restore(); },
    art(c, l, k) { const f = S.ART[l.art]; if (!f) return; c.save(); c.beginPath(); c.rect(0, 0, l.w, l.h); c.clip(); if (l.mirror) { c.translate(l.w, 0); c.scale(-1, 1); } f(c, l.w, l.h, l.colors && l.colors.length ? l.colors : ['#d6006d', '#ffcc00', '#00a0df'], l.p || {}, S.rng((l.p && l.p.seed) || 7)); c.restore(); },
    /* A picture traced into flat shapes: colours stay editable and it never blurs. */
    paths(c, l) { c.save(); c.scale(l.w / l.vw, l.h / l.vh); c.lineJoin = 'round'; c.lineWidth = .8; for (const [i, d] of l.paths) { const p = tracePath(d); c.fillStyle = c.strokeStyle = l.colors[i] || '#000000'; c.fill(p, 'evenodd'); c.stroke(p); } c.restore(); },
    qr(c, l) {
      const q = window.qrcode && qrCells(S.Text.fillIn(l.text || ' '), l.level || 'M'), s = Math.min(l.w, l.h), x0 = (l.w - s) / 2, y0 = (l.h - s) / 2; c.fillStyle = l.bg || '#ffffff'; c.beginPath(); c.roundRect(x0, y0, s, s, s * (l.r == null ? .05 : l.r)); c.fill(); if (!q) return;
      const n = q.length, m = s / (n + 6), at = i => (i + 3) * m; c.fillStyle = l.color || '#111111'; const eye = (r, cc) => (r < 7 && cc < 7) || (r < 7 && cc >= n - 7) || (r >= n - 7 && cc < 7);
      for (let r = 0; r < n; r++) for (let cc = 0; cc < n; cc++) if (q[r][cc] && !eye(r, cc)) { if (l.dots) { c.beginPath(); c.arc(x0 + at(cc) + m / 2, y0 + at(r) + m / 2, m * .47, 0, TAU); c.fill(); } else c.fillRect(x0 + at(cc) - .02 * m, y0 + at(r) - .02 * m, m * 1.04, m * 1.04); }
      for (const [r, cc] of [[0, 0], [0, n - 7], [n - 7, 0]]) { const X = x0 + at(cc), Y = y0 + at(r), e = l.dots ? .3 : 0; c.fillStyle = l.eye || l.color || '#111111'; c.beginPath(); c.roundRect(X, Y, m * 7, m * 7, m * 7 * e * .8); c.roundRect(X + m, Y + m, m * 5, m * 5, m * 5 * e * .7); c.fill('evenodd'); c.beginPath(); c.roundRect(X + 2 * m, Y + 2 * m, m * 3, m * 3, m * 3 * e); c.fill(); }
    },
    image(c, l, k) {
      const a = S.Assets.get(l.src), mask = l.mask && l.mask !== 'none' ? S.shapePath(l.mask, l.w, l.h, l.mp || { r: .1 }) : null, u = Math.min(l.w, l.h), box = mask || S.shapePath('rect', l.w, l.h);
      if (!a) { if (l.empty === 'none') return; c.save(); c.clip(box); c.fillStyle = l.empty || '#dcd8d2'; c.fillRect(0, 0, l.w, l.h); const s = u * .34; c.translate((l.w - s) / 2, (l.h - s) / 2); if (l.ph !== '') S.drawGlyph(c, l.ph || 'user', s, S.color.on(l.empty || '#dcd8d2') === '#ffffff' ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.28)'); c.restore(); if (l.stroke && l.stroke.w) { c.strokeStyle = l.stroke.c; c.lineWidth = l.stroke.w * u; c.stroke(box); } return; }
      const need = Math.max(l.w, l.h) * k * (l.zoom || 1), img = S.Assets.filtered(l.src, l.fx2, need), [x, y, w, h] = cover(l, a.w, a.h), sh = l.shadow && l.shadow.c;
      if (mask) {
        if (sh) { c.save(); c.shadowColor = l.shadow.c; c.shadowBlur = (l.shadow.b || 0) * u * k; c.shadowOffsetX = (l.shadow.x || 0) * u * k; c.shadowOffsetY = (l.shadow.y || 0) * u * k; c.fillStyle = '#fff'; c.fill(mask); c.restore(); }
        c.save(); c.clip(mask); if (l.under) { c.fillStyle = S.paint(c, l.under, 0, 0, l.w, l.h); c.fillRect(0, 0, l.w, l.h); } c.imageSmoothingQuality = 'high'; c.drawImage(img, x, y, w, h); c.restore(); if (l.stroke && l.stroke.w) { c.strokeStyle = l.stroke.c; c.lineWidth = l.stroke.w * u; c.lineJoin = 'round'; c.stroke(mask); } return;
      }
      c.save(); if (!a.alpha || l.zoom > 1 || l.fit !== 'contain') { if (!a.alpha) c.clip(box); } c.imageSmoothingQuality = 'high';
      if (l.outline && l.outline.w && a.alpha) { const o = l.outline.w * u, sk = Math.min(1, 900 / Math.max(w * k, h * k)) * k, t = S.canvas(w * sk, h * sk), tc = t.getContext('2d'); tc.drawImage(img, 0, 0, t.width, t.height); tc.globalCompositeOperation = 'source-in'; tc.fillStyle = l.outline.c || '#fff'; tc.fillRect(0, 0, t.width, t.height); if (sh) { c.save(); c.shadowColor = l.shadow.c; c.shadowBlur = (l.shadow.b || 0) * u * k; c.shadowOffsetY = (l.shadow.y || 0) * u * k; c.drawImage(t, x, y, w, h); c.restore(); } for (let i = 0; i < 28; i++) c.drawImage(t, x + Math.cos(i / 28 * TAU) * o, y + Math.sin(i / 28 * TAU) * o, w, h); }
      else if (sh) { c.shadowColor = l.shadow.c; c.shadowBlur = (l.shadow.b || 0) * u * k; c.shadowOffsetX = (l.shadow.x || 0) * u * k; c.shadowOffsetY = (l.shadow.y || 0) * u * k; }
      c.drawImage(img, x, y, w, h); c.restore(); if (l.stroke && l.stroke.w && !a.alpha) { c.strokeStyle = l.stroke.c; c.lineWidth = l.stroke.w * u; c.strokeRect(0, 0, l.w, l.h); }
    }
  };
  /* Room an effect needs outside the layer's box. */
  function pad(l) {
    const u = l.kind === 'text' ? (l.size || 40) : Math.min(l.w, l.h); let p = l.kind === 'text' ? u * .45 : 2;
    if (l.glow) p = Math.max(p, u * l.glow.s * (l.kind === 'text' ? 1.5 : .8)); if (l.shadow) p = Math.max(p, u * (Math.max(Math.abs(l.shadow.x || 0), Math.abs(l.shadow.y || 0)) + (l.shadow.b || 0) * 1.1)); if (l.extrude) p = Math.max(p, u * (l.extrude.d + .1)); if (l.stroke) p = Math.max(p, u * (l.stroke.w || 0) * 2.4); if (l.outline) p = Math.max(p, u * l.outline.w * 1.6); if (l.plate) p = Math.max(p, u * .9); return Math.ceil(p);
  }
  const SKIP = new Set(['x', 'y', 'rot', 'o', 'blend', 'hidden', 'lock', 'name', 'id', 'role', 'pin', 'link', 'paths', 'g', 'deco']);
  const keyOf = (l, k) => { let s = l.kind + k + '|' + (l.kind === 'text' ? epoch : 0); for (const q in l) if (!SKIP.has(q) || (q === 'name' && l.kind !== 'text' && l.kind !== 'image')) s += q + JSON.stringify(l[q]); if (l.kind === 'image') s += S.Assets.get(l.src) ? 1 : 0; if (l.text && l.text.includes('{')) s += S.Text.fillIn(l.text); return s; };

  function buffer(l, k, fresh) {
    const key = keyOf(l, k); let b = cache.get(l.id); if (b && b.key === key && !fresh) return b;
    const p = pad(l), cv = S.canvas(Math.min(9000, (l.w + p * 2) * k), Math.min(9000, (l.h + p * 2) * k)), c = cv.getContext('2d'); c.scale(k, k); c.translate(p, p); KIND[l.kind] && KIND[l.kind](c, l, k); b = { key, cv, p }; return b;
  }
  function place(c, l) { c.translate(l.x + l.w / 2, l.y + l.h / 2); if (l.rot) c.rotate(l.rot * Math.PI / 180); if (l.flipX || l.flipY) c.scale(l.flipX ? -1 : 1, l.flipY ? -1 : 1); c.translate(-l.w / 2, -l.h / 2); }

  const R = S.Render = {
    pad, KIND,
    layer(c, l, k, keep) {
      if (l.hidden || l.w <= 0 || l.h <= 0) return; c.save(); if (l.o != null) c.globalAlpha *= l.o; if (l.blend) c.globalCompositeOperation = l.blend; place(c, l);
      if (!c.isSVG && (keep || (l.o != null && l.o < 1) || l.blend)) { const b = buffer(l, k); if (keep) { cache.set(l.id, b); } c.drawImage(b.cv, -b.p, -b.p, b.cv.width / k, b.cv.height / k); } else if (KIND[l.kind]) KIND[l.kind](c, l, k);
      c.restore();
    },
    background(c, d, k) {
      const b = d.bg || { color: '#ffffff' }; c.fillStyle = S.paint(c, b, 0, 0, d.w, d.h); c.fillRect(0, 0, d.w, d.h);
      if (b.img && S.Assets.get(b.img)) { const a = S.Assets.get(b.img); let im = S.Assets.filtered(b.img, b.fx2, Math.max(d.w, d.h) * k); if (b.blur) im = S.blurCanvas(im.getContext ? im : (() => { const q = S.canvas(a.w * Math.min(1, 1200 / Math.max(a.w, a.h)), a.h * Math.min(1, 1200 / Math.max(a.w, a.h))); q.getContext('2d').drawImage(im, 0, 0, q.width, q.height); return q; })(), b.blur); const [x, y, w, h] = cover({ w: d.w, h: d.h, zoom: b.zoom, fx: b.fx, fy: b.fy }, a.w, a.h); c.imageSmoothingQuality = 'high'; c.drawImage(im, x, y, w, h); if (b.dim) { c.fillStyle = b.dim; c.fillRect(0, 0, d.w, d.h); } }
    },
    /* c must already be scaled so one unit is one design pixel; k is device pixels per unit. */
    draw(c, d, k = 1, opt = {}) { S.Text.withFields(d.fields, () => R.paintAll(c, d, k, opt)); },
    paintAll(c, d, k, opt) { c.save(); c.beginPath(); c.rect(0, 0, d.w, d.h); c.clip(); if (!opt.clear && d.bg !== null) R.background(c, d, k); for (const l of d.layers) { if (opt.skip && opt.skip(l)) continue; R.layer(c, l, k, opt.keep); } c.restore(); },
    /* Loads every font, sticker and code a design needs before it is drawn. False when some lettering is still missing. */
    async prepare(d, full) {
      const jobs = [], fonts = []; for (const l of d.layers) { if (l.hidden) continue; if (l.kind === 'text') { const t = S.Text.withFields(d.fields, () => S.Text.shown(l)); fonts.push({ font: l.font, weight: l.weight || 400, text: t }); if (l.md) fonts.push({ font: l.font, weight: Math.max(700, (l.weight || 400) + 200), text: t }); } if (l.kind === 'sticker') jobs.push(S.stickerImage(l.name)); if (l.kind === 'flag') jobs.push(S.flagImage(l.code)); if (l.kind === 'qr' && !window.qrcode) jobs.push(S.need('vendor/qrcode.js')); }
      const all = S.Fonts.ensure(fonts, full); await Promise.all(jobs); return all;
    },
    async canvas(d, scale = 1, opt) { await R.prepare(d); const cv = S.canvas(d.w * scale, d.h * scale), c = cv.getContext('2d'); if (!c) throw new Error('This size is too large for this device.'); c.scale(cv.width / d.w, cv.height / d.h); R.draw(c, d, scale, opt); return cv; },
    /* Where a layer's corners land on the page, after rotation. */
    corners(l) { const cx = l.x + l.w / 2, cy = l.y + l.h / 2, a = (l.rot || 0) * Math.PI / 180, C = Math.cos(a), s = Math.sin(a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const x = i * l.w / 2, y = j * l.h / 2; return [cx + x * C - y * s, cy + x * s + y * C]; }); },
    bounds(l) { const q = R.corners(l), xs = q.map(p => p[0]), ys = q.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys); return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }; },
    forget(id) { id ? cache.delete(id) : cache.clear(); }
  };
})(window.SmArt = window.SmArt || {});
