/* Markdown to page elements. Built node by node, so text from an AI or the web can never run as code. */
(function (S) {
  const IN = /(`+)(.+?)\1|\*\*(.+?)\*\*|__(.+?)__|~~(.+?)~~|\*(?=\S)(.+?)\*|(?<![\w])_(?=\S)(.+?)_(?![\w])|\[([^\]]+)\]\(\s*(https?:\/\/[^\s)]+)[^)]*\)|(https?:\/\/[^\s<>()"']+[^\s<>()"'.,;:!?])/;
  function inline(t) { const out = []; let m; while (t && (m = IN.exec(t))) { if (m.index) out.push(t.slice(0, m.index)); if (m[2]) out.push(S.h('code', null, m[2])); else if (m[3] || m[4]) out.push(S.h('strong', null, inline(m[3] || m[4]))); else if (m[5]) out.push(S.h('s', null, inline(m[5]))); else if (m[6] || m[7]) out.push(S.h('em', null, inline(m[6] || m[7]))); else { const u = m[9] || m[10]; out.push(S.h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, m[8] || u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 48))); } t = t.slice(m.index + m[0].length); } if (t) out.push(t); return out; }
  S.markdown = text => {
    const box = S.h('div', { class: 'md' }), L = String(text || '').replace(/\r/g, '').split('\n'); let i = 0;
    while (i < L.length) {
      const l = L[i]; let m; if (!l.trim()) { i++; continue; }
      if ((m = /^\s*```(\w*)/.exec(l))) { const b = []; i++; while (i < L.length && !/^\s*```/.test(L[i])) b.push(L[i++]); i++; box.append(S.h('pre', null, S.h('code', null, b.join('\n')))); continue; }
      if ((m = /^(#{1,6})\s+(.*)/.exec(l))) { box.append(S.h('h' + Math.min(6, m[1].length + 2), null, inline(m[2].replace(/\s#+$/, '')))); i++; continue; }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { box.append(S.h('hr')); i++; continue; }
      if (l.includes('|') && /^\s*\|?[\s:|-]*-{2,}[\s:|-]*$/.test(L[i + 1] || '')) { const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())), t = S.h('table', null, S.h('thead', null, S.h('tr', null, cells(l).map(c => S.h('th', null, c))))), b = S.h('tbody'); i += 2; while (i < L.length && L[i].includes('|')) b.append(S.h('tr', null, cells(L[i++]).map(c => S.h('td', null, c)))); t.append(b); box.append(S.h('div', { class: 'md-table' }, t)); continue; }
      if (/^\s*>/.test(l)) { const b = []; while (i < L.length && /^\s*>/.test(L[i])) b.push(L[i++].replace(/^\s*>\s?/, '')); const q = S.markdown(b.join('\n')); q.className = ''; box.append(S.h('blockquote', null, [...q.childNodes])); continue; }
      if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) {
        const list = depth => { const ord = /^\s*\d/.test(L[i]), e = S.h(ord ? 'ol' : 'ul'); if (ord) { const n = parseInt(L[i].trim(), 10); if (n > 1) e.start = n; } while (i < L.length) { const k = /^(\s*)([-*+]|\d+[.)])\s+(.*)/.exec(L[i]); if (!k) { if (/^\s{2,}\S/.test(L[i]) && e.lastChild) { e.lastChild.append(' ', ...inline(L[i].trim())); i++; continue; } break; } const d = k[1].replace(/\t/g, '  ').length; if (d < depth || (d <= depth + 1 && /^\d/.test(k[2]) !== ord && e.lastChild)) break; if (d > depth + 1 && e.lastChild) { e.lastChild.append(list(d)); continue; } const task = /^\[([ xX])\]\s+(.*)/.exec(k[3]); e.append(S.h('li', task ? { class: 'task' } : null, task ? [S.h('input', { type: 'checkbox', checked: task[1] !== ' ', disabled: true }), ' ', ...inline(task[2])] : inline(k[3]))); i++; } return e; }; box.append(list(/^\s*/.exec(l)[0].length)); continue;
      }
      const b = [l]; i++; while (i < L.length && L[i].trim() && !/^\s*(```|#{1,6}\s|>|[-*+]\s|\d+[.)]\s)/.test(L[i])) b.push(L[i++]); box.append(S.h('p', null, b.flatMap((t, k) => (k ? [S.h('br'), ...inline(t.trim())] : inline(t.trim())))));
    } return box;
  };
})(window.SmArt = window.SmArt || {});
