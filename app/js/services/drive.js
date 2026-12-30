/* Google Drive from the page inside claude.ai: files go to a folder named SmArt in the person's own Drive.
   Every call uses their own connection, and claude.ai asks them before the first one. */
(function (S) {
  const NAME = 'Google Drive', FOLDER = 'application/vnd.google-apps.folder'; const ids = {};
  const WHY = { needs_reauth: 'Google Drive needs you to sign in again in Claude’s connector settings.', server_not_connected: 'Google Drive is not connected to your Claude account yet. Connect it in Claude’s settings, then try again.', approval_required: 'Google Drive was not allowed, so nothing was saved there.', consent_required: 'Google Drive was not allowed, so nothing was saved there.', not_granted: 'Google Drive was not allowed, so nothing was saved there.', blocked_by_policy: 'Your organisation does not allow saving to Google Drive from here.', rate_limited: 'Google Drive is busy. Wait a minute and try again.' };
  const call = async (tool, input) => { try { return (await S.Host.mcp.callTool(NAME, tool, input)).payload; } catch (e) { throw Object.assign(new Error(WHY[e.code] || 'Google Drive did not accept the file. ' + String(e.message || '').slice(0, 120)), { code: e.code }); } };
  /* Answers differ a little between versions, so look for the id wherever it is. */
  const idIn = (v, title) => { let hit = null; const walk = o => { if (hit || !o || typeof o !== 'object') return; if (typeof o.id === 'string' && (!title || o.title === title || o.name === title)) { hit = o.id; return; } Object.values(o).forEach(walk); }; walk(typeof v === 'string' ? (() => { try { return JSON.parse(v); } catch (e) { return null; } })() : v); return hit; };
  async function folder(name, parent) { const key = (parent || 'root') + '/' + name; if (ids[key]) return ids[key]; const q = `title = '${name.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}' and mimeType = '${FOLDER}' and parentId = '${parent || 'root'}'`, found = idIn(await call('search_files', { query: q, pageSize: 5, excludeContentSnippets: true }), name); return (ids[key] = found || idIn(await call('create_file', { title: name, contentMimeType: FOLDER, ...(parent ? { parentId: parent } : {}) }))); }
  S.Drive = {
    ready: () => !!S.Host.mcp,
    async save(name, blob, sub) { let at = await folder('SmArt'); if (sub) at = (await folder(S.safeName(sub), at)) || at; const u = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); await call('create_file', { title: name, base64Content: btoa(s), contentMimeType: blob.type || S.fileType(name), disableConversionToGoogleType: true, ...(at ? { parentId: at } : {}) }); return name; }
  };
})(window.SmArt = window.SmArt || {});
