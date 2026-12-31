/* A small made-up web for the tests of the desktop program: a search engine, a website with pictures, and one that shows its pictures only to its
   own visitors. The program finds them with --names= (see desktop/main.mjs). */
import http from 'node:http';
import zlib from 'node:zlib';

const crc = b => { let t = 0xffffffff; for (const x of b) { let c = (t ^ x) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t = (t >>> 8) ^ c; } return (t ^ 0xffffffff) >>> 0; };
const chunk = (n, d) => { const l = Buffer.alloc(4), c = Buffer.alloc(4), b = Buffer.concat([Buffer.from(n), d]); l.writeUInt32BE(d.length); c.writeUInt32BE(crc(b)); return Buffer.concat([l, b, c]); };
/* A plain picture of any size. */
export const png = (w, h, rgb) => { const i = Buffer.alloc(13); i.writeUInt32BE(w, 0); i.writeUInt32BE(h, 4); i[8] = 8; i[9] = 2; const row = Buffer.concat([Buffer.from([0]), ...Array.from({ length: w }, () => Buffer.from(rgb))]); return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', i), chunk('IDAT', zlib.deflateSync(Buffer.concat(Array.from({ length: h }, () => row)))), chunk('IEND', Buffer.alloc(0))]); };

export async function smallWeb() {
  const asked = [], RED = [200, 30, 90], small = 'data:image/png;base64,' + png(160, 100, RED).toString('base64'), b64 = Buffer.from('http://photos.example.com/big.png').toString('base64').replace(/.{16}/g, '$&/'), page = (t, b) => `<!DOCTYPE html><meta charset="utf-8"><title>${t}</title><style>body{margin:0;font:16px sans-serif}a,div,img{display:inline-block;margin:6px}img,.bg{width:160px;height:100px}</style>${b}`;
  const srv = http.createServer((q, r) => {
    const host = String(q.headers.host).split(':')[0], u = new URL(q.url, 'http://' + host), cookie = q.headers.cookie || '', from = q.headers.referer || ''; asked.push({ host, path: q.url, cookie, from, agent: q.headers['user-agent'] || '' });
    const html = (b, h = {}) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', ...h }); r.end(b); }, pic = b => { r.writeHead(200, { 'content-type': 'image/png', 'cache-control': 'max-age=600' }); r.end(b); }, no = () => { r.writeHead(403); r.end(); };
    if (u.pathname === '/big.png') return pic(png(1200, 750, RED)); if (u.pathname === '/thumb.png' || u.pathname.startsWith('/g:ce/')) return pic(png(160, 100, RED));
    if (u.pathname === '/visitors.png') return /seen=1/.test(cookie) && /^http:\/\/shy\.example\.com\//.test(from) ? pic(png(600, 400, [20, 120, 60])) : no();
    if (u.pathname === '/once.png') return asked.filter(x => x.path === '/once.png').length > 1 ? no() : pic(png(500, 300, [10, 60, 200]));
    if (host === 'shy.example.com') return html(page('Shy site', '<img id="visitors" src="/visitors.png" alt="Green field"><img id="once" src="/once.png" alt="Only once"><p id="words">May every lamp you light bring you joy.</p>'), { 'set-cookie': 'seen=1' });
    if (host === 'photos.example.com') return html(page('Photos', '<h1>Photos</h1><img id="large" src="/big.png" alt="Large lotus">'));
    if (host === 'engine.example.com') return html(page('Results', `<h1>${(u.searchParams.get('q') || '').replace(/[<&]/g, '')}</h1><a id="google" href="/open?imgurl=http%3A%2F%2Fphotos.example.com%2Fbig.png&imgrefurl=http%3A%2F%2Fphotos.example.com%2Fpage"><img src="${small}" alt="Pink lotus"></a><a id="bing" href="#" m='{"murl":"http://photos.example.com/big.png","purl":"http://photos.example.com/other"}'><img src="http://photos.example.com/thumb.png" alt=""></a><img id="baidu" data-objurl="http://photos.example.com/big.png" src="${small}" alt=""><img id="brave" src="http://photos.example.com/g:ce/${b64}" alt=""><img id="naver" src="http://photos.example.com/thumb.png?src=http%3A%2F%2Fphotos.example.com%2Fbig.png" alt=""><a id="late"><img src="${small}" alt=""></a><script>document.querySelector('#late').addEventListener('mousedown', e => { e.currentTarget.href = '/imgres?imgurl=http%3A%2F%2Fphotos.example.com%2Fbig.png'; });</script><div id="ground" class="bg" style="background:url(http://photos.example.com/thumb.png)"></div><a id="new" target="_blank" href="http://photos.example.com/page">New window</a><a id="home" href="http://127.0.0.1:${srv.address().port}/secret">This computer</a>`));
    html(page('Secret', 'secret'));
  }); await new Promise(r => { srv.listen(0, '127.0.0.1', r); }); const port = srv.address().port;
  return { asked, names: ['engine', 'photos', 'shy'].map(n => `MAP ${n}.example.com 127.0.0.1:${port}`).join(', '), stop: () => new Promise(r => { srv.closeAllConnections(); srv.close(r); }) };
}
