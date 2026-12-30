/* Background removal, entirely on this device: no photo leaves the browser.
   auto():  U-2-Netp finds the subject, a guided filter then follows hair and edges at full detail.
   plain(): flood fill from the borders, for logos and product shots on a flat background. */
(function (S) {
  let session = null, loading = null;
  const unpack = async b64 => { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); };
  async function model(step) {
    if (session) return session;
    return loading || (loading = (async () => {
      step('Loading the cut-out model (once)'); await S.need('vendor/cutout-ai.js'); const wasm = await unpack(S.CUTOUT_AI.wasm), net = await unpack(S.CUTOUT_AI.model); S.CUTOUT_AI = null;
      const ort = window.ort, name = 'ort-wasm-simd.wasm', url = 'https://smart.invalid/' + name, real = window.fetch; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false; ort.env.wasm.wasmPaths = { [name]: url }; ort.env.logLevel = 'error';
      /* The runtime asks for its program by address; hand it the bytes we already hold. */
      window.fetch = (u, o) => (String(u && u.url || u) === url ? Promise.resolve(new Response(wasm, { headers: { 'Content-Type': 'application/wasm' } })) : real.call(window, u, o));
      try { session = await ort.InferenceSession.create(net, { executionProviders: ['wasm'] }); } finally { window.fetch = real; } return session;
    })().catch(e => { loading = null; throw e; }));
  }
  const pixels = (src, w, h) => { const c = S.canvas(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h); return x.getImageData(0, 0, w, h); };
  const sizeFor = (a, max) => { const k = Math.min(1, max / Math.max(a.w, a.h)); return [Math.max(8, Math.round(a.w * k)), Math.max(8, Math.round(a.h * k))]; };

  /* Mean over a (2r+1) square, by running sums. */
  function box(a, w, h, r) {
    const t = new Float32Array(a.length), o = new Float32Array(a.length);
    for (let y = 0; y < h; y++) { let s = 0, i = y * w; for (let x = -r; x <= r; x++) s += a[i + S.clamp(x, 0, w - 1)]; for (let x = 0; x < w; x++) { t[i + x] = s; s += a[i + Math.min(w - 1, x + r + 1)] - a[i + Math.max(0, x - r)]; } }
    const n = (2 * r + 1) ** 2; for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[S.clamp(y, 0, h - 1) * w + x]; for (let y = 0; y < h; y++) { o[y * w + x] = s / n; s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } }
    return o;
  }
  function guided(I, p, w, h, r, eps) {
    const N = I.length, mul = (a, b) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = a[i] * b[i]; return o; }, mI = box(I, w, h, r), mp = box(p, w, h, r), cIp = box(mul(I, p), w, h, r), cII = box(mul(I, I), w, h, r), a = new Float32Array(N), b = new Float32Array(N);
    for (let i = 0; i < N; i++) { a[i] = (cIp[i] - mI[i] * mp[i]) / (cII[i] - mI[i] * mI[i] + eps); b[i] = mp[i] - a[i] * mI[i]; }
    const ma = box(a, w, h, r), mb = box(b, w, h, r), q = new Float32Array(N); for (let i = 0; i < N; i++) q[i] = S.clamp(ma[i] * I[i] + mb[i], 0, 1); return q;
  }
  const grey = d => { const n = d.data.length / 4, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = (.299 * d.data[i * 4] + .587 * d.data[i * 4 + 1] + .114 * d.data[i * 4 + 2]) / 255; return o; };
  const smooth = (v, a, b) => { const t = S.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const toMask = (a, w, h) => { const c = S.canvas(w, h), x = c.getContext('2d'), d = x.createImageData(w, h); for (let i = 0; i < a.length; i++) { d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = 255; d.data[i * 4 + 3] = a[i] * 255; } x.putImageData(d, 0, 0); return c; };

  const C = S.Cutout = {
    /* Returns a mask canvas: opaque where the subject is. */
    async auto(id, step = () => {}) {
      const a = S.Assets.get(id), net = await model(step), N = 320; step('Finding the subject'); await S.sleep(30);
      const d = pixels(a.img, N, N).data, t = new Float32Array(3 * N * N), M = [.485, .456, .406], D = [.229, .224, .225]; for (let i = 0; i < N * N; i++) for (let q = 0; q < 3; q++) t[q * N * N + i] = (d[i * 4 + q] / 255 - M[q]) / D[q];
      const out = await net.run({ [net.inputNames[0]]: new window.ort.Tensor('float32', t, [1, 3, N, N]) }), o = out[net.outputNames[0]].data; let lo = 1, hi = 0; for (const v of o) { if (v < lo) lo = v; if (v > hi) hi = v; }
      if (hi < .25) throw new Error('No clear subject was found. Try the plain background option or the brush.');
      step('Following the edges'); await S.sleep(20); const [w, h] = sizeFor(a, 1100), im = pixels(a.img, w, h), raw = S.canvas(N, N), rx = raw.getContext('2d'), rd = rx.createImageData(N, N); for (let i = 0; i < N * N; i++) { rd.data[i * 4] = (o[i] - lo) / (hi - lo) * 255; rd.data[i * 4 + 3] = 255; } rx.putImageData(rd, 0, 0);
      const up = pixels(raw, w, h).data, p = new Float32Array(w * h); for (let i = 0; i < p.length; i++) p[i] = smooth(up[i * 4] / 255, .12, .88);
      const r = Math.max(3, Math.round(Math.max(w, h) / 90)), q = guided(grey(im), p, w, h, r, 1e-4), q2 = guided(grey(im), q, w, h, Math.max(2, r >> 2), 4e-5); for (let i = 0; i < q2.length; i++) { const v = smooth(q2[i], .16, .84); q2[i] = p[i] > .97 && v > .6 ? 1 : p[i] < .02 && v < .5 ? 0 : v; } return toMask(q2, w, h);
    },
    /* tolerance 0-100. Works on flat or gently shaded backgrounds. */
    plain(id, tolerance = 28) {
      const a = S.Assets.get(id), [w, h] = sizeFor(a, 1100), im = pixels(a.img, w, h), d = im.data, N = w * h, out = new Uint8Array(N), st = new Int32Array(N); let n = 0; const T = tolerance * 2.6, step = 5 + tolerance * .28;
      let R = 0, G = 0, B = 0, k = 0; const edge = []; for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) edge.push(y * w, y * w + w - 1); for (const i of edge) { R += d[i * 4]; G += d[i * 4 + 1]; B += d[i * 4 + 2]; k++; } R /= k; G /= k; B /= k;
      const far = i => Math.hypot((d[i * 4] - R) * .8, d[i * 4 + 1] - G, (d[i * 4 + 2] - B) * .7); for (const i of edge) if (!out[i] && far(i) < T * 1.35) { out[i] = 1; st[n++] = i; }
      while (n) { const i = st[--n], x = i % w, y = (i / w) | 0; for (const [j, ok] of [[i - 1, x > 0], [i + 1, x < w - 1], [i - w, y > 0], [i + w, y < h - 1]]) if (ok && !out[j]) { const g = Math.hypot(d[i * 4] - d[j * 4], d[i * 4 + 1] - d[j * 4 + 1], d[i * 4 + 2] - d[j * 4 + 2]); if (g < step && far(j) < T * 1.7) { out[j] = 1; st[n++] = j; } } }
      const p = new Float32Array(N); for (let i = 0; i < N; i++) p[i] = out[i] ? 0 : 1; const q = guided(grey(im), box(p, w, h, 1), w, h, 3, 1e-4); for (let i = 0; i < N; i++) q[i] = smooth(q[i], .3, .8); return toMask(q, w, h);
    },
    /* Flood fill from a tap on the photo; returns the touched area so the brush can erase or restore it. */
    region(id, fx, fy, tolerance = 24) {
      const a = S.Assets.get(id), [w, h] = sizeFor(a, 1100), d = pixels(a.img, w, h).data, N = w * h, out = new Float32Array(N), st = [Math.floor(fy * h) * w + Math.floor(fx * w)], s = st[0], T = tolerance * 2.4; out[s] = 1; while (st.length) { const i = st.pop(), x = i % w, y = (i / w) | 0; for (const [j, ok] of [[i - 1, x > 0], [i + 1, x < w - 1], [i - w, y > 0], [i + w, y < h - 1]]) if (ok && !out[j] && Math.hypot(d[s * 4] - d[j * 4], d[s * 4 + 1] - d[j * 4 + 1], d[s * 4 + 2] - d[j * 4 + 2]) < T) { out[j] = 1; st.push(j); } } return toMask(box(out, w, h, 1), w, h);
    },
    /* Applies a mask to the full-size photo. feather and shift are in thousandths of the longer side. */
    async apply(id, mask, { feather = 0, shift = 0, clean = true, trim = true } = {}) {
      const a = S.Assets.get(id), [W, H] = sizeFor(a, 2600), w = mask.width, h = mask.height; let m = mask;
      if (feather || shift) { const md = mask.getContext('2d').getImageData(0, 0, w, h), p = new Float32Array(w * h); for (let i = 0; i < p.length; i++) p[i] = md.data[i * 4 + 3] / 255; const L = Math.max(w, h) / 1000; let q = p; if (shift) { q = box(p, w, h, Math.max(1, Math.round(Math.abs(shift) * L))); const c = .5 - S.clamp(shift, -20, 20) / 48; for (let i = 0; i < q.length; i++) q[i] = smooth(q[i], c - .14, c + .14); } if (feather) q = box(q, w, h, Math.max(1, Math.round(feather * L))); m = toMask(q, w, h); }
      const im = pixels(a.img, W, H), md = pixels(m, W, H).data, d = im.data, N = W * H; let x0 = W, y0 = H, x1 = 0, y1 = 0;
      if (clean) {                                                        // replace the background's tint in soft edges with nearby subject colour
        const k = Math.min(1, 700 / Math.max(W, H)), sw = Math.round(W * k), sh = Math.round(H * k), si = pixels(a.img, sw, sh).data, sm = pixels(m, sw, sh).data, n = sw * sh, ch = [0, 1, 2, 3].map(() => new Float32Array(n)); for (let i = 0; i < n; i++) { const v = sm[i * 4 + 3] > 243 ? 1 : 0; ch[3][i] = v; for (let q = 0; q < 3; q++) ch[q][i] = si[i * 4 + q] * v; }
        const R = Math.max(2, Math.round(Math.max(sw, sh) / 110)), bl = ch.map(c => box(box(c, sw, sh, R), sw, sh, R)); for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const al = md[i * 4 + 3]; if (al > 4 && al < 250) { const j = Math.min(sh - 1, (y * k) | 0) * sw + Math.min(sw - 1, (x * k) | 0), v = bl[3][j]; if (v > .02) { const t = (1 - al / 255) * .85; for (let q = 0; q < 3; q++) d[i * 4 + q] += (bl[q][j] / v - d[i * 4 + q]) * t; } } }
      }
      for (let i = 0; i < N; i++) { const al = md[i * 4 + 3] * d[i * 4 + 3] / 255; d[i * 4 + 3] = al; if (al > 12) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
      if (x1 <= x0) throw new Error('Nothing would be left of the photo.'); if (!trim) { x0 = y0 = 0; x1 = W - 1; y1 = H - 1; } const g = Math.round(Math.max(W, H) * .006); x0 = Math.max(0, x0 - g); y0 = Math.max(0, y0 - g); x1 = Math.min(W - 1, x1 + g); y1 = Math.min(H - 1, y1 + g);
      const o = S.canvas(x1 - x0 + 1, y1 - y0 + 1); o.getContext('2d').putImageData(im, -x0, -y0); return S.Assets.addCanvas(o, a.name.replace(/\.\w+$/, '') + ' cut-out.png', { alpha: true, from: id });
    },
    /* How much of the photo's border is one colour; decides which method to try first. */
    flat(id) { const a = S.Assets.get(id), d = pixels(a.img, 64, 64).data, e = []; for (let i = 0; i < 64; i++) e.push(i, 63 * 64 + i, i * 64, i * 64 + 63); let m = [0, 0, 0]; for (const i of e) for (let q = 0; q < 3; q++) m[q] += d[i * 4 + q] / e.length; let v = 0; for (const i of e) v += Math.hypot(d[i * 4] - m[0], d[i * 4 + 1] - m[1], d[i * 4 + 2] - m[2]) / e.length; return v; },
    /* One call for the whole job, with the plain method as the safety net. */
    async remove(id, step = () => {}) { let mask, how = 'auto'; try { mask = await C.auto(id, step); } catch (e) { console.warn('SmArt cut-out:', e.message); if (/No clear subject/.test(e.message) && C.flat(id) > 26) throw e; how = 'plain'; step('Using the plain background method'); mask = C.plain(id); } step('Finishing'); return { id: await C.apply(id, mask), mask, how }; }
  };
})(window.SmArt = window.SmArt || {});
