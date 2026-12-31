/* What is different when SmArt runs as a program of its own: the folder window of Windows, downloads that say where they went,
   printing through the PDF reader, and the page "This computer" in the settings. In a browser this file does nothing. */
(function (S) {
  const D = window.smartDesktop; if (!D) return; const { h, icon, ui } = S, A = S.App; S.Desktop = D;
  /* The program knows real folders, so the browser's own folder window is not needed. */
  S.Folder.canPick = () => false;

  /* Downloads land in the Downloads folder without a question. Say so, and offer to show them. */
  const plain = S.deliver; S.deliver = async (blob, name) => { const there = new Promise(r => { const off = D.onDownload(x => { off(); r(x); }); }); await plain(blob, name); const r = await there; if (!r.ok) throw new Error('The file could not be saved in your Downloads folder.'); S.toast(`Saved in Downloads: ${r.name}`, { icon: 'check-circle', act: { label: 'Show', on: () => D.showDownload() } }); return r.name; };
  S.printDoc = async doc => { const t = S.toast('Getting the page ready', { icon: 'printer' }); try { const f = await S.Export.file(doc, { size: A.size, format: 'pdf', quality: .95, name: doc.name, tagged: false }); await D.print(f.name, new Uint8Array(await f.blob.arrayBuffer())); S.toast('Opened in your PDF reader. Print it from there.', { icon: 'printer' }); } catch (e) { S.fail(e); } t.remove(); };

  /* ---- Settings: This computer ---- */
  const MARK = { ok: ['check-circle', 'good'], note: ['info', ''], bad: ['warning-circle', 'bad'] }, tell = i => (i.checked ? `${i.checked.ok ? S.t('Everything works.') : `${i.checked.bad} ${S.t('did not work.')}`} ${S.stamp(new Date(i.checked.at))}` : S.t('Tries saving, lettering, every file type, background removal, the picture sites and the search engines once. It takes one or two minutes and sends nothing of yours anywhere.'));
  let run = null; async function check(out, btn) {
    if (run) return; btn && (btn.disabled = true); const line = h('p', { class: 'hint', 'aria-live': 'polite' }, S.t('Starting')), bar = h('progress', { max: 1, value: 0 }); out.replaceChildren(bar, line); const off = D.onStep(s => { bar.value = (s.i - 1) / s.n; line.textContent = `${s.i} / ${s.n}: ${S.t(s.name)}`; });
    try { run = D.check(); const r = await run; out.replaceChildren(h('p', null, h('strong', null, r.ok ? S.t('Everything works on this computer.') : `${r.bad} ${S.t('did not work.')}`)), h('ul', { class: 'sources-list' }, r.lines.map(l => h('li', { class: MARK[l.state][1] }, icon(MARK[l.state][0], 20), h('div', { class: 'grow' }, h('strong', null, S.t(l.name)), h('small', null, l.text))))), h('p', { class: 'hint' }, `${S.t('The report is kept as')} “${r.name}”`), ui.btn('Open the report', () => D.openReport(), { icon: 'file-text' })); S.Panels.stale('home'); } catch (e) { out.replaceChildren(); S.fail(e); } off(); run = null; btn && (btn.disabled = false);
  }
  S.Settings.add('pc', ['This computer', 'monitor', b => {
    b.append(ui.spin('Reading')); D.info().then(i => {
      const out = h('div'), go = ui.btn('Check this computer', () => check(out, go), { icon: 'seal-check', cls: 'pri' }); b.replaceChildren(
        h('h3', null, S.t('Your pictures')), h('p', null, i.folder), h('div', { class: 'row' }, ui.btn('Open this folder', async () => { if (!(await D.openFolder())) S.toast('This folder cannot be opened now. Is its drive connected?', { bad: true }); }, { icon: 'folder-open' }), ui.btn('Choose another', () => S.Pictures.folder(), { icon: 'folder' })),
        h('h3', null, S.t('Does everything work here?')), h('p', null, tell(i)), h('div', { class: 'row' }, go, i.report ? ui.btn('Open the last report', () => D.openReport(), { icon: 'file-text' }) : null), out,
        h('h3', null, S.t('Keys for AI services')), h('p', null, S.t('They are kept in a small text file on this computer. Open it, fill in what you use, save it and start SmArt again.')), h('div', { class: 'row' }, ui.btn('Open the file with the keys', () => D.keys().catch(S.fail), { icon: 'key' }), ui.btn('Start SmArt again', () => D.restart(), { icon: 'arrows-clockwise' })),
        h('h3', null, S.t('If the window flickers or stays empty')), ui.check('Simple graphics', i.simple, v => D.simple(v), S.t('Slower, but works with every graphics card. SmArt starts again.')), h('p', { class: 'hint' }, `SmArt ${i.version}${i.built ? ` · ${new Date(i.built).toLocaleString(S.uiLang(), { dateStyle: 'long', timeStyle: 'short' })}` : ''}`));
    }).catch(e => b.replaceChildren(ui.empty('warning-circle', 'This did not work', e.message)));
  }]);
  /* On Home until it has been done once. */
  const home = S.Panels.list.home, build = home.build; home.build = b => { build(b); if (S.store.get('pcLater', false)) return; D.info().then(i => { if (i.checked || !b.isConnected) return; const c = h('section', { class: 'widget' }, h('h3', null, S.t('SmArt is ready on this computer')), h('p', null, S.t('See whether everything works here. It takes about a minute.')), h('div', { class: 'row' }, ui.btn('Check now', () => { S.Settings.open('pc'); setTimeout(() => { const x = document.querySelector('.spage .btn.pri'); if (x) x.click(); }, 400); }, { icon: 'seal-check', cls: 'pri' }), ui.btn('Later', () => { S.store.set('pcLater', true); c.remove(); }))); b.prepend(c); }).catch(() => {}); };
  D.onDo(what => { if (what === 'folder') S.Pictures.folder(); if (what === 'settings') S.Settings.open(); if (what === 'check') { S.Settings.open('pc'); setTimeout(() => { const x = document.querySelector('.spage .btn.pri'); if (x) x.click(); }, 400); } });
})(window.SmArt = window.SmArt || {});
