/* Pictures in use: decoded once, filtered on demand, kept by id so designs stay small. */
(function (S) {
  const items = new Map(), fxCache = new Map();
  const A = S.Assets = {
    items,
    get: id => items.get(id),
    async add(blob, name = 'photo', extra = {}) {
      if (!/^image\//.test(blob.type || '') && !(blob instanceof Blob)) throw new Error('That file is not a picture.');
      const url = URL.createObjectURL(blob); let img;
      try { img = await S.loadImage(url); } catch (e) { URL.revokeObjectURL(url); throw new Error(/heic|heif/i.test(blob.type + name) ? 'This browser cannot open HEIC photos. Please save it as JPG first.' : 'That picture could not be opened.'); }
      const id = extra.id || S.uid('a'), w = img.naturalWidth || 800, h = img.naturalHeight || 800;
      items.set(id, { ...extra, id, name, blob, url, img, w, h }); return id;
    },
    async addCanvas(canvas, name, extra) { return A.add(await S.toBlob(canvas), name, extra); },
    async addURL(url, name, extra) { const r = await fetch(url); if (!r.ok) throw new Error('The picture could not be downloaded.'); return A.add(await r.blob(), name, extra); },
    /* The picture at a size that is enough for `need` pixels on its longer side. */
    source(id, need = 2048) {
      const a = items.get(id); if (!a) return null; const long = Math.max(a.w, a.h); if (long <= 1400 || need > 2000) return a.img;
      if (!a.small) { const k = 1400 / long; a.small = S.canvas(a.w * k, a.h * k); const c = a.small.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(a.img, 0, 0, a.small.width, a.small.height); }
      return need <= 1400 ? a.small : a.img;
    },
    filtered(id, fx, need) {
      const src = A.source(id, need); if (!src || !fx || !Object.keys(fx).length) return src;
      const key = id + JSON.stringify(fx) + (src.width || 0); let c = fxCache.get(key); if (c) return c;
      c = S.applyFx(src, fx); fxCache.set(key, c); if (fxCache.size > 24) fxCache.delete(fxCache.keys().next().value); return c;
    },
    async dataURL(id, max = 1800) {                                       // for saving a design with its pictures inside
      const a = items.get(id); if (!a) return null; const k = Math.min(1, max / Math.max(a.w, a.h)); let b = a.blob;
      if (k < 1 || b.size > 1.6e6) { const c = S.canvas(a.w * k, a.h * k); c.getContext('2d').drawImage(a.img, 0, 0, c.width, c.height); b = await S.toBlob(c, a.alpha || b.type === 'image/png' ? 'image/png' : 'image/jpeg', .88); if (b.type === 'image/png' && b.size > 2.5e6 && !a.alpha) b = await S.toBlob(c, 'image/jpeg', .88); }
      return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
    }
  };
  A.fromDataURL = async (id, data, name, extra) => {                      // fetch() of data: is blocked on some hosts, so decode by hand
    const [head, body] = data.split(','), bin = atob(body), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return A.add(new Blob([u], { type: /data:([^;]+)/.exec(head)[1] }), name, { ...extra, id });
  };

  /* ---- photo adjustments ---- each value runs from -100 to 100 unless noted ---- */
  S.FX = [['bright', 'Brightness'], ['contrast', 'Contrast'], ['sat', 'Colour'], ['warm', 'Warmth'], ['fade', 'Fade'], ['sharp', 'Sharpness'], ['blur', 'Blur'], ['vig', 'Vignette'], ['grain', 'Film grain']];
  S.FX_PRESETS = {
    None: {}, Vivid: { contrast: 18, sat: 34, bright: 4 }, Bright: { bright: 16, contrast: 6, sat: 8 }, Warm: { warm: 30, sat: 10, bright: 4 }, Golden: { warm: 46, contrast: 8, sat: 12, vig: 24 }, Cool: { warm: -28, sat: 4, contrast: 6 },
    Film: { contrast: -8, fade: 26, warm: 12, sat: -10 }, Portrait: { bright: 9, contrast: -6, warm: 9, sat: 5, sharp: 14 }, Mono: { sat: -100, contrast: 10 }, Noir: { sat: -100, contrast: 42, vig: 40 }, Sepia: { sepia: 80, contrast: 4, fade: 8 }, Dream: { fade: 18, bright: 10, blur: 6, sat: 10 }, Crisp: { sharp: 46, contrast: 12 }
  };
  const boxBlur = (c, r) => { if (r < .5) return c; const k = Math.max(.04, 1 / (1 + r)), a = S.canvas(c.width * k, c.height * k), x = a.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, a.width, a.height); const o = S.canvas(c.width, c.height), y = o.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(a, 0, 0, o.width, o.height); return o; };
  S.blurCanvas = boxBlur;
  S.applyFx = (src, f) => {
    const W = src.naturalWidth || src.width, H = src.naturalHeight || src.height; let cv = S.canvas(W, H), c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(src, 0, 0, W, H);
    if (f.blur > 0) { cv = boxBlur(cv, f.blur / 100 * Math.max(W, H) / 60); c = cv.getContext('2d', { willReadFrequently: true }); }
    const d = c.getImageData(0, 0, W, H), p = d.data, b = (f.bright || 0) * .9, ct = f.contrast || 0, k = ct >= 0 ? 1 + ct / 60 : 1 + ct / 130, fade = (f.fade || 0) / 100, sat = 1 + (f.sat || 0) / 100, wm = (f.warm || 0) * .42, sep = (f.sepia || 0) / 100, vig = (f.vig || 0) / 100;
    const lut = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { let v = (i - 128) * k + 128 + b; v = v * (1 - fade * .35) + fade * 62; lut[i] = v; }
    const split = f.split && f.split.map(S.color.rgb), grain = (f.grain || 0) * .9, cell = Math.max(1, Math.round(Math.max(W, H) / 1100)), duo = f.duo && f.duo.map(S.color.rgb), cx = W / 2, cy = H / 2, md = Math.hypot(cx, cy);
    for (let i = 0, n = 0; i < p.length; i += 4, n++) {
      if (!p[i + 3]) continue; let r = lut[p[i]], g = lut[p[i + 1]], bl = lut[p[i + 2]]; const L = .299 * r + .587 * g + .114 * bl;
      if (sat !== 1) { r = L + (r - L) * sat; g = L + (g - L) * sat; bl = L + (bl - L) * sat; } if (wm) { r += wm; g += wm * .25; bl -= wm; }
      if (sep) { r += (L * 1.07 + 26 - r) * sep; g += (L * .92 + 14 - g) * sep; bl += (L * .7 - bl) * sep; }
      if (split) { const t = S.clamp(L / 255, 0, 1), a = (1 - t) * (1 - t) * .5, z = t * t * .42; r += (split[0][0] - r) * a; g += (split[0][1] - g) * a; bl += (split[0][2] - bl) * a; r += (split[1][0] - r) * z * .6; g += (split[1][1] - g) * z * .6; bl += (split[1][2] - bl) * z * .6; }
      if (duo) { const t = S.clamp(L / 255, 0, 1); r = duo[0][0] + (duo[1][0] - duo[0][0]) * t; g = duo[0][1] + (duo[1][1] - duo[0][1]) * t; bl = duo[0][2] + (duo[1][2] - duo[0][2]) * t; }
      if (vig > 0) { const q = Math.hypot(n % W - cx, (n / W | 0) - cy) / md, v = 1 - vig * Math.max(0, q - .35) * 1.35; r *= v; g *= v; bl *= v; }
      if (grain) { const e = Math.sin((n % W / cell | 0) * 12.9898 + ((n / W | 0) / cell | 0) * 78.233) * 43758.5453, q = (e - Math.floor(e) - .5) * grain * (1.15 - Math.abs(L - 120) / 190); r += q; g += q; bl += q; }
      p[i] = r; p[i + 1] = g; p[i + 2] = bl;
    }
    if (f.sharp > 0) { const s = new Uint8ClampedArray(p), a = f.sharp / 100 * .9; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = (y * W + x) * 4; for (let q = 0; q < 3; q++) p[i + q] = s[i + q] + a * (4 * s[i + q] - s[i + q - 4] - s[i + q + 4] - s[i + q - W * 4] - s[i + q + W * 4]) * .5; } }
    c.putImageData(d, 0, 0); return cv;
  };
  /* One-tap improvement: levels, a little colour and sharpness, judged from the picture itself. */
  S.autoFx = id => {
    const src = A.source(id, 300), c = S.canvas(96, 96), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, 96, 96); const p = x.getImageData(0, 0, 96, 96).data, L = []; let sat = 0, r = 0, b = 0, n = 0;
    for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 200) { L.push(.299 * p[i] + .587 * p[i + 1] + .114 * p[i + 2]); const M = Math.max(p[i], p[i + 1], p[i + 2]), m = Math.min(p[i], p[i + 1], p[i + 2]); sat += M ? (M - m) / M : 0; r += p[i]; b += p[i + 2]; n++; }
    if (!n) return {}; L.sort((a, q) => a - q); const mean = L.reduce((a, q) => a + q, 0) / n, span = L[Math.floor(n * .98)] - L[Math.floor(n * .02)];
    return { bright: Math.round(S.clamp((128 - mean) * .28, -14, 22)), contrast: Math.round(S.clamp((215 - span) * .22, 0, 28)), sat: Math.round(S.clamp((.42 - sat / n) * 60, 0, 22)), warm: Math.round(S.clamp((b - r) / n * .22, -10, 14)), sharp: 16 };
  };
})(window.SmArt = window.SmArt || {});
