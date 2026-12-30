/* Text: wrapping, fitting, Markdown and effects for every script.
   All measuring is done once at 100 px and scaled, so fitting a long message stays fast. */
(function (S) {
  const REF = 100;
  let M; const m2d = () => M || (M = S.canvas(8, 8).getContext('2d'));
  /* Scripts written without spaces between words need a dictionary to find line breaks. */
  const NOSPACE = /[\u0E00-\u0EFF\u1000-\u109F\u1780-\u17FF\u3040-\u30FF\u31F0-\u31FF\u3400-\u9FFF\uFF00-\uFFEF\u3000-\u303F]/;
  const NOSTART = /^[、。，．・：；？！゛゜ヽヾゝゞ々ー’”）〕］｝〉》」』】…)\]}!?.,:;%]/;
  const segs = {};
  const segmenter = (lang, g) => { const k = lang + g; if (!(k in segs)) { try { segs[k] = new Intl.Segmenter(lang || undefined, { granularity: g }); } catch (e) { segs[k] = null; } } return segs[k]; };
  const graphemes = t => { const s = segmenter('und', 'grapheme'); return s ? [...s.segment(t)].map(x => x.segment) : [...t]; };

  /* ---- Markdown: headings, lists, quotes, rules, **bold**, *italic*, ~~strike~~, ==highlight== and "Item | Price" rows ---- */
  const INLINE = /(\*\*|__)(.+?)\1|(\*|_)(?=\S)(.+?)\3|~~(.+?)~~|==(.+?)==|`(.+?)`|\[([^\]]+)\]\([^)]*\)/;
  function inline(t, st = {}) {
    const out = []; let m;
    while ((m = INLINE.exec(t))) {
      if (m.index) out.push({ t: t.slice(0, m.index), st });
      if (m[2]) out.push(...inline(m[2], { ...st, b: 1 })); else if (m[4]) out.push(...inline(m[4], { ...st, i: 1 }));
      else if (m[5]) out.push(...inline(m[5], { ...st, s: 1 })); else if (m[6]) out.push(...inline(m[6], { ...st, h: 1 })); else out.push({ t: m[7] || m[8], st });
      t = t.slice(m.index + m[0].length);
    }
    if (t) out.push({ t, st }); return out;
  }
  function blocks(text, md) {
    if (!md) return text.split('\n').map(t => ({ kind: 'p', k: 1, runs: [{ t, st: {} }] }));
    const out = [];
    for (const raw of text.split('\n')) {
      const t = raw.trimEnd(); let m;
      if (/^\s*([-*_])\1{2,}\s*$/.test(t)) { out.push({ kind: 'hr', k: 1, runs: [] }); continue; }
      if (/^\s*\|?[\s:|-]*---[\s:|-]*$/.test(t)) continue;                                  // table rule row
      if ((m = /^(#{1,4})\s+(.*)/.exec(t))) { out.push({ kind: 'h', k: [1.7, 1.35, 1.15, 1.05][m[1].length - 1], runs: inline(m[2], { b: 1 }) }); continue; }
      if (t.includes('|')) { const cells = t.replace(/^\s*\||\|\s*$/g, '').split('|').map(c => c.trim()); if (cells.length > 1) { out.push({ kind: 'row', k: 1, cells: cells.map(c => inline(c)), runs: [] }); continue; } }
      if ((m = /^\s*[-*•]\s+(.*)/.exec(t))) { out.push({ kind: 'li', k: 1, mark: '•', runs: inline(m[1]) }); continue; }
      if ((m = /^\s*(\d+)[.)]\s+(.*)/.exec(t))) { out.push({ kind: 'li', k: 1, mark: m[1] + '.', runs: inline(m[2]) }); continue; }
      if ((m = /^\s*>\s?(.*)/.exec(t))) { out.push({ kind: 'q', k: 1, runs: inline(m[1], { i: 1 }) }); continue; }
      out.push({ kind: 'p', k: t ? 1 : .55, runs: inline(t) });
    }
    return out;
  }

  /* ---- measuring ---- */
  function face(l, st, size) { return `${l.italic || st.i ? 'italic ' : ''}${S.Fonts.weight(l._lead || l.font, st.b ? Math.max(700, (l.weight || 400) + 200) : l.weight || 400)} ${size}px ${l._fam}`; }
  const EXT = {};                                                        // measured widths by font and word
  function wide(l, st, t) {
    const f = face(l, st, REF), key = f + '\u0001' + t; let e = EXT[key];
    if (!e) { const c = m2d(); c.font = f; const m = c.measureText(t); e = EXT[key] = { w: m.width, a: m.actualBoundingBoxAscent || 0, d: m.actualBoundingBoxDescent || 0 }; if (++wide.n > 6000) { for (const k in EXT) delete EXT[k]; wide.n = 0; } }
    return l.ls ? { w: e.w + graphemes(t).length * l.ls * REF, a: e.a, d: e.d } : e;
  }
  wide.n = 0;
  S.on('fonts', () => { for (const k in EXT) delete EXT[k]; });

  function tokens(l, runs, k) {
    const out = [];
    for (const { t, st } of runs) for (const part of t.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { out.push({ t: ' ', st, sp: 1, w: wide(l, st, ' ').w * k }); continue; }
      let bits = [part];
      if (NOSPACE.test(part)) { const s = segmenter(l.lang, 'word'); bits = s ? [...s.segment(part)].map(x => x.segment) : [...part]; for (let i = 1; i < bits.length; i++) if (NOSTART.test(bits[i])) { bits[i - 1] += bits[i]; bits.splice(i--, 1); } }
      for (const b of bits) out.push({ t: b, st, w: wide(l, st, b).w * k });
    }
    return out;
  }
  /* Greedy line filling at a width given in reference units; `over` says a single word did not fit. */
  function fill(toks, W) {
    const lines = []; let cur = [], x = 0, over = 0;
    const end = () => { while (cur.length && cur[cur.length - 1].sp) x -= cur.pop().w; lines.push({ toks: cur, w: x }); cur = []; x = 0; };
    for (const t of toks) {
      if (t.sp) { if (cur.length) { cur.push(t); x += t.w; } continue; }
      if (cur.length && x + t.w > W + .01) end();
      over = Math.max(over, t.w - W); cur.push(t); x += t.w;
    }
    end(); return { lines, over };
  }
  function balanced(toks, W) {
    const a = fill(toks, W); if (a.lines.length < 2 || a.over > .01) return a;
    let lo = Math.max(...toks.map(t => t.w), W * .3), hi = W, best = a;
    for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2, r = fill(toks, mid); if (r.lines.length <= a.lines.length && r.over <= a.over + .01) { best = r; hi = mid; } else lo = mid; }
    return best;
  }
  const IND = REF * 1.15;                                                // list indent
  /* Lines at a given width in reference units, with the space each needs above and below its baseline. */
  function flow(l, bl, W) {
    const lines = []; let over = 0;
    for (const b of bl) {
      if (b.kind === 'hr') { lines.push({ kind: 'hr', w: W, a: REF * .35, d: REF * .35, runs: [], k: 1 }); continue; }
      if (b.kind === 'row') {
        const n = b.cells.length, col = Math.min(W * .3, W / n), first = W - col * (n - 1), L = { kind: 'row', w: W, a: 0, d: 0, k: 1, cells: [], runs: [] };
        b.cells.forEach((c, i) => { const w = c.reduce((s, r) => s + wide(l, r.st, r.t).w, 0), lim = i ? col : first; over = Math.max(over, w - lim); for (const r of c) { const e = wide(l, r.st, r.t); L.a = Math.max(L.a, e.a); L.d = Math.max(L.d, e.d); } L.cells.push({ runs: c, w, x: i ? first + col * i - w : 0 }); });
        lines.push(L); continue;
      }
      b.toks = b.toks || tokens(l, b.runs, b.k);
      const inset = b.kind === 'li' || b.kind === 'q' ? IND * b.k : 0;
      const r = (l.balance && b.kind !== 'li' ? balanced : fill)(b.toks, W - inset); over = Math.max(over, r.over);
      r.lines.forEach((ln, i) => {
        const runs = []; let a = 0, d = 0;
        for (const t of ln.toks) { const p = runs[runs.length - 1]; if (p && p.st === t.st) p.t += t.t; else runs.push({ t: t.t, st: t.st }); }
        let w = 0; for (const q of runs) { const e = wide(l, q.st, q.t); q.w = e.w * b.k; w += q.w; a = Math.max(a, e.a * b.k); d = Math.max(d, e.d * b.k); }
        lines.push({ kind: b.kind, mark: i ? '' : b.mark, w: w + inset, inset, a: a || REF * .7 * b.k, d, runs, k: b.k, gap: i ? 0 : 1 });
      });
    }
    const lead = (l.lh || 1.18) * REF, para = l.md ? REF * .28 : 0; let y = 0, prev = null;
    for (const L of lines) {
      y = prev ? y + Math.max(lead * L.k, prev.d + L.a + REF * .1) + (L.gap ? para * (L.kind === 'li' && prev.kind === 'li' ? .5 : 1) : 0) : L.a;
      L.y = y; prev = L;
    }
    return { lines, h: prev ? y + prev.d : 0, w: Math.max(0, ...lines.map(L => L.w)), over };
  }

  /* Smart fields: {year}, {name}, {place}, {date}... are filled from the design's own list, so one change updates every line.
     {year-1998} does the sum and {age:th} adds the ending. */
  let fields = null;
  const DEF = { year: () => String(S.Calendar ? S.Calendar.nextYear() : new Date().getFullYear() + (new Date().getMonth() > 9 ? 1 : 0)) };
  const nth = n => { const v = Math.abs(n) % 100, q = v % 10; return n + (v > 10 && v < 14 ? 'th' : q === 1 ? 'st' : q === 2 ? 'nd' : q === 3 ? 'rd' : 'th'); };
  const fieldValue = k => { const v = fields && fields[k]; return v != null && v !== '' ? String(v) : DEF[k] ? DEF[k]() : null; };
  const fillIn = t => (t.includes('{') ? t.replace(/\{([a-z_]+)(?:\s*([-+])\s*(\d+|[a-z_]+))?(:th)?\}/gi, (m, k, op, by, th) => { k = k.toLowerCase(); let v = fieldValue(k); if (v == null) return k.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase()); if (op) { const b = /^\d+$/.test(by) ? +by : +(fieldValue(by.toLowerCase()) || 0); v = String(op === '-' ? +v - b : +v + b); } return th && /^-?\d+$/.test(v) ? nth(+v) : v; }) : t);
  const tokensIn = t => [...String(t || '').matchAll(/\{([a-z_]+)(?:\s*[-+]\s*([a-z_]+|\d+))?(?::th)?\}/gi)].flatMap(m => [m[1], m[2]]).filter(k => k && !/^\d+$/.test(k)).map(k => k.toLowerCase());
  const withFields = (f, fn) => { const old = fields; fields = f || null; try { return fn(); } finally { fields = old; } };
  const shown = l => { let t = fillIn(String(l.text == null ? '' : l.text)); if (l.upper) { try { t = t.toLocaleUpperCase(l.lang || undefined); } catch (e) { t = t.toUpperCase(); } } return t; };

  /* Places a text layer in its box. With fit 'box' the size drops until everything fits; otherwise the box grows. */
  function layout(l) {
    const text = shown(l); l = Object.assign({}, l, { _fam: S.Fonts.css(l.font, text), _lead: S.Fonts.lead(l.font, text) });
    const bl = blocks(text, l.md), max = l.size || 40, arc = l.arc ? S.clamp(l.arc, -340, 340) * Math.PI / 180 : 0;
    if (arc) {                                                           // one curved line
      const r = flow(l, [{ kind: 'p', k: 1, runs: [{ t: text.replace(/\s*\n\s*/g, ' '), st: {} }] }], 1e9), L = r.lines[0], th = Math.abs(arc), R = L.w / th;
      const half = Math.min(th / 2, Math.PI / 2), bw = 2 * (R + L.a) * Math.sin(half), sag = R * (1 - Math.cos(th / 2)), bh = sag + L.a + L.d;
      const size = l.fit === 'none' ? max : Math.min(max, l.w / bw * REF, l.h / bh * REF), q = size / REF;
      return { l, size, q, arc, R: R * q, lines: [{ ...L, x: 0, y: L.a * q, w: L.w * q, a: L.a * q, d: L.d * q }], w: bw * q, h: bh * q, rtl: S.isRTL(text) };
    }
    if (l.block && text.trim()) {                                                       // poster: every line fills the width
      const all = text.trim().split(/\n/).filter(Boolean), W = l.w / l.h * 1000, words = all.length > 1 ? null : all[0].split(/\s+/), tryLines = ls => { const L = ls.map(t => { const e = wide(l, {}, t), k = W / e.w; return { kind: 'p', runs: [{ t, st: {} }], k, w: W, a: e.a * k, d: Math.max(0, e.d) * k }; }), gap = 1000 * .055; let y = 0; for (const q of L) { y += q.a; q.y = y; y += q.d * .82 + gap; } const h = y - gap + L[L.length - 1].d * .18, s = Math.min(1, 1000 / h); return { L, h, s, score: s * W * h * s * (1 - Math.max(0, ls.length - 3) * .06) }; };
      let best = null; if (words) for (let n = 1; n <= Math.min(5, words.length); n++) { const lens = words.map(w => wide(l, {}, w).w), tot = lens.reduce((a, b) => a + b, 0), ls = []; let cur = [], acc = 0; words.forEach((w, i) => { cur.push(w); acc += lens[i]; if ((acc >= tot * (ls.length + 1) / n - lens[i] * .3 && ls.length < n - 1) || words.length - i - 1 === n - ls.length - 1 && ls.length < n - 1) { ls.push(cur.join(' ')); cur = []; } }); if (cur.length) ls.push(cur.join(' ')); const t = tryLines(ls); if (!best || t.score > best.score) best = t; } else best = tryLines(all);
      const q = best.s * l.h / 1000, H = best.h * q, top = l.valign === 'top' ? 0 : l.valign === 'bottom' ? l.h - H : (l.h - H) / 2, size = REF * q, rtl = S.isRTL(text);
      return { l, size, q, top, h: H, w: W * q, rtl, overflow: false, lines: best.L.map(L => ({ ...L, x: l.align === 'left' ? 0 : l.align === 'right' ? l.w - L.w * q : (l.w - L.w * q) / 2, y: top + L.y * q, w: L.w * q, a: L.a * q, d: L.d * q, inset: 0, runs: L.runs.map(u => ({ ...u, w: L.w * q })) })) };
    }
    const fits = s => { const r = flow(l, bl, l.w / s * REF); return r.over <= .5 && r.h * s / REF <= l.h + .5 && (!l.maxLines || r.lines.length <= l.maxLines) ? r : null; };
    let size = max, r;
    if (l.fit !== 'none') {
      r = fits(max);
      if (!r) { let lo = max * .04, hi = max; for (let i = 0; i < 13; i++) { const mid = (lo + hi) / 2, t = fits(mid); if (t) { r = t; lo = mid; size = mid; } else hi = mid; } if (!r) { size = lo; r = flow(l, bl, l.w / size * REF); } }
    } else r = flow(l, bl, l.w / size * REF);
    const q = size / REF, H = r.h * q, boxH = l.fit === 'none' ? H : l.h, top = l.valign === 'top' ? 0 : l.valign === 'bottom' ? boxH - H : (boxH - H) / 2, rtl = S.isRTL(text);
    const lines = r.lines.map(L => {
      const w = L.w * q, x = L.kind === 'row' || L.kind === 'hr' ? 0 : l.align === 'left' ? 0 : l.align === 'right' ? l.w - w : (l.w - w) / 2;
      return { kind: L.kind, mark: L.mark, k: L.k, x, y: top + L.y * q, w, a: L.a * q, d: L.d * q, inset: (L.inset || 0) * q, runs: L.runs.map(u => ({ t: u.t, st: u.st, w: u.w * q })), cells: L.cells && L.cells.map(c => ({ x: c.x * q, w: c.w * q, runs: c.runs })) };
    });
    return { l, size, q, lines, w: r.w * q, h: H, top, rtl, overflow: r.over > 1 || (l.fit !== 'none' && H > l.h + 2) };
  }

  /* ---- drawing ---- */
  /* A paint from {type, color | stops, angle}, spread over the given box. */
  function paint(c, f, x, y, w, h) {
    if (!f) return '#000'; if (typeof f === 'string') return f; if (f.type === 'solid' || !f.stops) return f.color || '#000';
    let g; if (f.type === 'radial') g = c.createRadialGradient(x + w / 2, y + h * (f.cy == null ? .5 : f.cy), 0, x + w / 2, y + h * (f.cy == null ? .5 : f.cy), Math.hypot(w, h) * (f.r || .55));
    else { const a = (f.angle || 0) * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), len = Math.abs(w * dx) + Math.abs(h * dy), cx = x + w / 2, cy = y + h / 2; g = c.createLinearGradient(cx - dx * len / 2, cy - dy * len / 2, cx + dx * len / 2, cy + dy * len / 2); }
    for (const [p, col] of f.stops) g.addColorStop(S.clamp(p, 0, 1), col); return g;
  }
  S.paint = paint;
  /* Draws only the shadow of something: the shape itself is moved exactly 20000 device pixels off the page. */
  S.castShadow = (c, sh, unit, k, fn) => { if (c.isSVG) return c.shadowOnly(sh, unit, k, fn); const m = c.getTransform(), far = 20000; c.save(); c.setTransform(m.a, m.b, m.c, m.d, m.e - far, m.f); c.shadowColor = sh.c; c.shadowBlur = (sh.b || 0) * unit * k; c.shadowOffsetX = far + (sh.x || 0) * unit * k; c.shadowOffsetY = (sh.y || 0) * unit * k; fn(); c.restore(); };

  function runLines(c, T, fn) {                                          // calls fn(text, x, baseline, style) for every run
    const { l, lines, size, rtl } = T, dotAt = (x, y, r) => { if (!T.dots) return; c.save(); c.fillStyle = l.accent || paint(c, l.fill, 0, 0, l.w, l.h); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); };
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.direction = rtl ? 'rtl' : 'ltr';
    if ('letterSpacing' in c) c.letterSpacing = (l.ls || 0) * size + 'px';
    for (const L of lines) {
      const s = size * (L.k || 1);
      if (L.cells) { for (const cell of L.cells) { let x = rtl ? l.w - cell.x - cell.w : cell.x; for (const r of cell.runs) { c.font = face(l, r.st, s); fn(r.t, x, L.y, r.st, L); x += c.measureText(r.t).width; } } continue; }
      if (L.mark) { c.font = face(l, { b: 1 }, s); if (L.mark === '•') { const r = s * .13, bx = rtl ? L.x + L.w - r * 1.6 : L.x + r * 1.6; dotAt(bx, L.y - s * .3, r); } else { const mw = c.measureText(L.mark).width; fn(L.mark, rtl ? L.x + L.w - mw : L.x, L.y, { mark: 1 }, L); } }
      let x = rtl ? L.x + L.w - L.inset : L.x + L.inset;
      for (const r of L.runs) { c.font = face(l, r.st, s); if (rtl) { x -= r.w; fn(r.t, x, L.y, r.st, L); } else { fn(r.t, x, L.y, r.st, L); x += r.w; } }
    }
  }

  function draw(c, l, k = 1) {                                           // c is already moved to the box and scaled; k = device pixels per unit
    const T = layout(l), { size } = T, L = T.l; if (!T.lines.length) return T;
    if (T.arc) { if (c.isSVG) c.arcText(T, k); else arcDraw(c, T, k); return T; }
    const bx = Math.min(...T.lines.map(q => q.x)), bw = Math.max(...T.lines.map(q => q.x + q.w)) - bx, by = T.top, bh = T.h;
    if (L.plate) {
      const p = L.plate, px = (p.px == null ? .45 : p.px) * size, py = (p.py == null ? .28 : p.py) * size; c.save(); c.globalAlpha *= p.o == null ? 1 : p.o; c.fillStyle = p.c || '#000';
      const box = (x, y, w, h) => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(h / 2, (p.r == null ? .2 : p.r) * size)); c.fill(); };
      if (p.mode === 'line') for (const q of T.lines) box(q.x - px, q.y - q.a - py, q.w + 2 * px, q.a + q.d + 2 * py); else box(bx - px, by - py, bw + 2 * px, bh + 2 * py);
      c.restore();
    }
    body(c, T, k, bx, by, bw, bh); return T;
  }
  function body(c, T, k, bx, by, bw, bh) {
    const L = T.l, size = T.size, main = paint(c, L.fill, bx, by, bw, bh);
    const put = (style, dx = 0, dy = 0) => runLines(c, T, (t, x, y, st) => { c.fillStyle = st.mark && L.accent ? L.accent : style; c.fillText(t, x + dx, y + dy); });
    c.save(); c.lineJoin = 'round'; c.miterLimit = 2;
    if (L.glow && L.glow.s) { for (const [b, a] of [[1.1, .55], [.5, .8], [.2, .9]]) { c.save(); c.shadowColor = L.glow.c; c.shadowBlur = b * L.glow.s * size * k; c.globalAlpha *= a; put(L.glow.c); c.restore(); } }
    if (L.shadow && L.shadow.c) S.castShadow(c, L.shadow, size, k, () => { if (L.stroke && L.stroke.w) { c.strokeStyle = '#000'; c.lineWidth = L.stroke.w * size * 2; runLines(c, T, (t, x, y) => c.strokeText(t, x, y)); } put('#000'); });
    if (L.extrude && L.extrude.d) {
      const a = (L.extrude.a == null ? 60 : L.extrude.a) * Math.PI / 180, d = L.extrude.d * size, n = Math.min(160, Math.max(4, Math.ceil(d * k / 1.2))), side = L.extrude.c || '#333';
      for (let i = n; i > 0; i--) { const t = i / n, col = S.color.ok(side) ? S.color.mix(S.color.dark(side, .35), side, 1 - t) : side; if (L.stroke && L.stroke.w) { c.strokeStyle = col; c.lineWidth = L.stroke.w * size * 2; runLines(c, T, (s, x, y) => c.strokeText(s, x + Math.cos(a) * d * t, y + Math.sin(a) * d * t)); } put(col, Math.cos(a) * d * t, Math.sin(a) * d * t); }
    }
    for (const q of L.strokes || (L.stroke && L.stroke.w ? [L.stroke] : [])) { c.strokeStyle = q.fill ? paint(c, q.fill, bx, by, bw, bh) : q.c || '#fff'; c.lineWidth = q.w * size * 2; runLines(c, T, (t, x, y) => c.strokeText(t, x, y)); }
    runLines(c, { ...T, dots: 1 }, (t, x, y, st, q) => {                  // the letters themselves, with highlight and strike
      const w = st.h || st.s ? c.measureText(t).width : 0;
      if (st.h) { c.fillStyle = L.accent || '#ffe600'; c.globalAlpha *= .45; c.fillRect(x - size * .06, y - size * .78 * q.k, w + size * .12, size * .98 * q.k); c.globalAlpha /= .45; }
      c.fillStyle = (st.mark || (q.kind === 'h' && L.accentHead)) && L.accent ? L.accent : main; c.fillText(t, x, y);
      if (st.s) c.fillRect(x, y - size * .28, w, size * .06);
    });
    for (const q of T.lines) {                                            // rules and dotted leaders
      c.fillStyle = L.accent || main;
      if (q.kind === 'hr') c.fillRect(0, q.y - size * .03, L.w, Math.max(1, size * .05));
      if (q.kind === 'row' && q.cells.length === 2) { const a = q.cells[0].w + size * .35, b = q.cells[1].x - size * .35, r = size * .032; c.globalAlpha *= .6; for (let x = a; x < b; x += size * .24) { c.beginPath(); c.arc(T.rtl ? L.w - x : x, q.y - r, r, 0, 7); c.fill(); } c.globalAlpha /= .6; }
    }
    c.restore();
  }
  /* Curved text: drawn straight, then bent in thin slices, so joined scripts keep their joins. */
  function arcDraw(c, T, k) {
    const { l, size, R } = T, L = T.lines[0], pad = size * (.35 + ((l.extrude && l.extrude.d) || 0) + (l.stroke ? l.stroke.w * 2 : 0) + (l.glow ? l.glow.s : 0) + (l.shadow ? Math.abs(l.shadow.y || 0) + (l.shadow.b || 0) : 0));
    const res = Math.min(k, 6000 / (L.w + pad * 2)), tmp = S.canvas((L.w + pad * 2) * res, (L.a + L.d + pad * 2) * res), t = tmp.getContext('2d');
    t.scale(res, res); t.translate(pad, pad); body(t, { ...T, arc: 0, l: { ...l, w: L.w } }, res, 0, 0, L.w, L.a + L.d);
    const up = T.arc > 0, sag = R * (1 - Math.cos(Math.abs(T.arc) / 2)), topY = l.valign === 'top' ? 0 : l.valign === 'bottom' ? l.h - T.h : (l.h - T.h) / 2, step = Math.max(1, Math.round(res * 1.5)) / res, W = L.w + pad * 2;
    c.save(); c.translate(l.w / 2, topY + (up ? L.a + R : L.a + sag - R));
    for (let x = 0; x < W; x += step) {
      const a = (x + step / 2 - W / 2) / R * (up ? 1 : -1); c.save(); c.rotate(a); c.translate(-step / 2, up ? -R - L.a - pad : R - L.a - pad);
      c.drawImage(tmp, x * res, 0, Math.min(step * res + 1.2, tmp.width - x * res), tmp.height, 0, 0, Math.min(step + 1.2 / res, W - x), tmp.height / res); c.restore();
    }
    c.restore();
  }

  /* Words as a person sees them, and back: what still matches a field's value goes on following that field. */
  const TOKEN = /\{[a-z_]+(?:\s*[-+]\s*(?:\d+|[a-z_]+))?(?::th)?\}/gi;
  const follow = (v, tpl) => { let out = '', rest = String(v); for (const [m] of String(tpl || '').matchAll(TOKEN)) { const r = fillIn(m); if (!r || r === m) continue; const num = /^\d+$/.test(r); let i = rest.indexOf(r); while (i >= 0 && num && (/\d/.test(rest[i - 1] || '') || /\d/.test(rest[i + r.length] || ''))) i = rest.indexOf(r, i + 1); if (i < 0) continue; out += rest.slice(0, i) + m; rest = rest.slice(i + r.length); } return out + rest; };
  S.Text = { layout, draw, face, blocks, graphemes, shown, fillIn, follow, tokensIn, withFields, nth, setFields: f => { fields = f || null; } };
})(window.SmArt = window.SmArt || {});
