/* Online requests of the helper go out the way a browser's do. So they use the proxy and trust the certificates
   Windows knows, which offices and virus scanners often need. Programs on this computer are reached directly. */
import { app, net } from 'electron';
import { Readable } from 'node:stream';

const direct = globalThis.fetch;
/* A redirect is handed back instead of followed: the helper checks every address before it goes there. */
const oneStep = (url, init) => new Promise((ok, no) => {
  const r = net.request({ url: url.href, method: init.method || 'GET', redirect: 'manual', credentials: 'omit' }); let done = false;
  const end = (fn, v) => { if (!done) { done = true; fn(v); } }, stop = () => { end(no, init.signal.reason); r.abort(); };
  for (const [k, v] of new Headers(init.headers)) r.setHeader(k, v);
  r.on('redirect', (status, method, to) => { end(ok, new Response(null, { status, headers: { location: to } })); r.abort(); });
  r.on('response', m => { const h = new Headers(); for (const [k, v] of Object.entries(m.headers)) for (const x of [].concat(v)) h.append(k, x); end(ok, new Response([204, 304].includes(m.statusCode) ? null : Readable.toWeb(m), { status: m.statusCode, headers: h })); });
  r.on('error', e => end(no, e)); if (init.signal) { if (init.signal.aborted) return stop(); init.signal.addEventListener('abort', stop, { once: true }); } r.end();
});
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(input instanceof Request ? input.url : input); if (url.protocol !== 'https:') return direct(input, init); await app.whenReady();
  return init.redirect === 'manual' && !(input instanceof Request) ? oneStep(url, init) : net.fetch(input instanceof Request ? input : url.href, { ...init, credentials: 'omit' });
};
