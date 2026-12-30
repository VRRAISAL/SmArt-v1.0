/* The few things the page may ask the desktop program for. Everything else stays locked. */
const { contextBridge, ipcRenderer } = require('electron');
const ask = (what, ...a) => ipcRenderer.invoke('smart', what, ...a);
const on = channel => fn => { const f = (e, x) => fn(x); ipcRenderer.on(channel, f); return () => ipcRenderer.removeListener(channel, f); };
contextBridge.exposeInMainWorld('smartDesktop', {
  info: () => ask('info'), pickFolder: () => ask('pick-folder'), openFolder: () => ask('open-folder'), showDownload: () => ask('show-download'), print: (name, pdf) => ask('print', name, pdf),
  keys: () => ask('keys'), restart: () => ask('restart'), simple: on => ask('simple', !!on), check: () => ask('check'), openReport: () => ask('open-report'),
  onDownload: on('smart:download'), onStep: on('smart:step'), onDo: on('smart:do')
});
