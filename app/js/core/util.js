/* Small helpers shared by every part of SmArt. */
(function (S) {
  S.VERSION = '1.0.0';
  S.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  S.lerp = (a, b, t) => a + (b - a) * t;
  S.uid = (p = 'l') => p + Math.random().toString(36).slice(2, 9);
  S.clone = o => JSON.parse(JSON.stringify(o));
  S.sleep = ms => new Promise(r => setTimeout(r, ms));
  S.debounce = (fn, ms) => { let t; const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; d.now = (...a) => { clearTimeout(t); fn(...a); }; return d; };
  S.title = s => String(s).replace(/(^|\s)\S/g, c => c.toUpperCase());
  S.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  S.safeName = s => (String(s || '').normalize('NFC').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').replace(/^[. ]+|[. ]+$/g, '').slice(0, 80) || 'design');
  S.stamp = (d = new Date()) => { const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  S.clock = (d = new Date()) => { const p = n => String(n).padStart(2, '0'); return `${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; };
  S.bytes = n => (n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(0) + ' KB' : (n / 1048576).toFixed(1) + ' MB');

  /* Repeatable randomness, so a design looks the same every time it is drawn. */
  S.rng = seed => { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  S.hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  S.pick = (arr, r) => arr[Math.floor((typeof r === 'function' ? r() : r) * arr.length) % arr.length];

  /* ---- colour ---- */
  const C = S.color = {
    rgb(h) { h = String(h || '#000').replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h.slice(0, 6), 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; },
    hex: a => '#' + a.slice(0, 3).map(v => S.clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join(''),
    mix(a, b, t) { const x = C.rgb(a), y = C.rgb(b); return C.hex(x.map((v, i) => S.lerp(v, y[i], t))); },
    light: (c, t) => C.mix(c, '#ffffff', t), dark: (c, t) => C.mix(c, '#000000', t),
    alpha: (c, a) => { const [r, g, b] = C.rgb(c); return `rgba(${r},${g},${b},${a})`; },
    lum(c) { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; const [r, g, b] = Array.isArray(c) ? c : C.rgb(c); return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); },
    contrast(a, b) { const x = C.lum(a), y = C.lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); },
    /* The more readable of two inks on a ground; falls back to black or white. */
    on(bg, ink, other) { for (const c of [ink, other]) if (c && C.contrast(bg, c) >= 4.5) return c; return C.contrast(bg, '#ffffff') > C.contrast(bg, '#111111') ? '#ffffff' : '#111111'; },
    hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const s = l > .5 ? d / (2 - M - m) : d / (M + m); const h = M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; },
    ok: c => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c || '')
  };
  C.names = { red: '#d7263d', blue: '#1f5fbf', green: '#1f8a4c', yellow: '#f6c21c', orange: '#ee7b1a', pink: '#e84a8a', purple: '#6a3fa0', black: '#111111', white: '#ffffff', gold: '#c9982f', silver: '#b8bcc2', brown: '#7a4a24', maroon: '#7b1e2e', navy: '#17294f', teal: '#0f7c80', magenta: '#d6006d', sky: '#4aa8e0', cream: '#fff4da', grey: '#7d8086', gray: '#7d8086', violet: '#7b46c9', peach: '#ffb48a', mint: '#9ad9b8', saffron: '#ff8f1c' };

  /* ---- events ---- */
  const subs = {};
  S.on = (ev, fn) => { (subs[ev] = subs[ev] || new Set()).add(fn); return () => subs[ev].delete(fn); };
  S.emit = (ev, data) => { for (const fn of subs[ev] || []) { try { fn(data); } catch (e) { console.error(ev, e); } } };

  /* ---- page building ---- */
  S.h = (tag, props, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v; else if (k === 'style' && typeof v === 'object') { for (const [p, x] of Object.entries(v)) p.startsWith('--') ? e.style.setProperty(p, x) : (e.style[p] = x); }
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'data') Object.assign(e.dataset, v); else if (k in e && !['list', 'type', 'role', 'form', 'width', 'height'].includes(k)) e[k] = v; else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
    return e;
  };
  /* Puts children in place of what was there. Empty values are skipped and lists are opened up, which the browser's own call does not do. */
  S.fill = (el, ...kids) => { el.replaceChildren(...kids.flat(Infinity).filter(x => x != null && x !== false && x !== '')); return el; };
  S.icon = (name, size = 20) => { const t = document.createElement('span'); t.className = 'i'; t.setAttribute('aria-hidden', 'true'); t.innerHTML = `<svg viewBox="0 0 256 256" width="${size}" height="${size}">${(S.UI_ICONS || {})[name] || (S.GLYPHS || {})[name] || ''}</svg>`; return t; };
  S.canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  S.toBlob = (canvas, type = 'image/png', q = .92) => new Promise((res, rej) => canvas.toBlob(b => (b ? res(b) : rej(new Error('This picture is too large for this browser to save.'))), type, q));
  S.loadImage = url => new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => rej(new Error('The picture could not be opened.')); i.src = url; });
  /* A script file, loaded once and only when needed (stickers, the cut-out model). */
  const loaded = {};
  S.need = src => loaded[src] || (loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error('Could not load ' + src)); }; document.head.append(s); }));

  /* Remembered choices. Storage can be missing or full, so every access is guarded. */
  S.store = {
    get(k, d) { try { const v = localStorage.getItem('smart.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('smart.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem('smart.' + k); } catch (e) { /* nothing to remove */ } }
  };
})(window.SmArt = window.SmArt || {});
