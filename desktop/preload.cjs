/* The few things the page may ask the desktop program for. Everything else stays locked. */
const { contextBridge, ipcRenderer } = require('electron');
/* A refusal arrives with the program's own words, without the technical beginning. */
const ask = (what, ...a) => ipcRenderer.invoke('smart', what, ...a).catch(e => { throw new Error(String((e && e.message) || e).replace(/^Error invoking remote method '[^']*': (?:\w*Error: )?/, '')); });
const on = channel => fn => { const f = (e, x) => fn(x); ipcRenderer.on(channel, f); return () => ipcRenderer.removeListener(channel, f); };
contextBridge.exposeInMainWorld('smartDesktop', {
  info: () => ask('info'), pickFolder: () => ask('pick-folder'), openFolder: () => ask('open-folder'), showDownload: () => ask('show-download'), print: (name, pdf) => ask('print', name, pdf),
  keys: () => ask('keys'), restart: () => ask('restart'), simple: on => ask('simple', !!on), check: () => ask('check'), openReport: () => ask('open-report'),
  /* The small browser: what to show, where, and its buttons. The pages in it have no bridge at all. */
  web: { open: (id, url, fresh, keep) => ask('web-open', id, url, !!fresh, !!keep), place: r => ask('web-place', r), act: (what, arg) => ask('web-act', what, arg), on: on('smart:web') },
  onDownload: on('smart:download'), onStep: on('smart:step'), onDo: on('smart:do')
});
