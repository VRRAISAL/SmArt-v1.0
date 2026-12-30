/* When things happen: fixed days, "second Sunday" rules, Easter, and lunar calendars from the browser's own tables. */
(function (S) {
  const day = (y, m, d) => new Date(y, m, d, 12), DAY = 864e5, pad = n => String(n).padStart(2, '0'), key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return day(y, Math.floor(n / 31) - 1, n % 31 + 1); };
  const orthodox = y => { const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7, m = Math.floor((d + e + 114) / 31), q = (d + e + 114) % 31 + 1; const t = day(y, m - 1, q); t.setDate(t.getDate() + 13); return t; };
  const nth = (y, m, w, n) => { if (n > 0) { const f = day(y, m - 1, 1), d = 1 + (w - f.getDay() + 7) % 7 + (n - 1) * 7; return day(y, m - 1, d); } const l = day(y, m, 0); l.setDate(l.getDate() - (l.getDay() - w + 7) % 7); return l; };

  /* Walks a year once per calendar and remembers the first day of each month. */
  /* Official Lunar New Year days: the 2027 new moon falls minutes before midnight and browser tables miss it. */
  const LNY = { 2026: '0217', 2027: '0206', 2028: '0126', 2029: '0213', 2030: '0203', 2031: '0123', 2032: '0211', 2033: '0131', 2034: '0219', 2035: '0208' };
  const memo = {}, SYS = { i: 'islamic-umalqura', c: 'chinese', h: 'hebrew', p: 'persian' };
  function lunar(sys, y) {
    const k = sys + y; if (memo[k]) return memo[k]; const out = {}; let fmt; try { fmt = new Intl.DateTimeFormat('en-u-ca-' + SYS[sys], { month: 'numeric', day: 'numeric', year: 'numeric' }); } catch (e) { return (memo[k] = out); }
    for (let d = day(y, 0, 1); d.getFullYear() === y; d = new Date(+d + DAY)) { const p = fmt.formatToParts(d), get = t => (p.find(x => x.type === t) || {}).value || ''; let m = get('month'), q = +get('day'); if (sys === 'c' && /bis/i.test(m)) continue; if (sys === 'h') m = heb(d); const id = parseInt(m, 10) + '-' + q; if (!out[id] || sys === 'i') (out[id] = out[id] || []).push(day(y, d.getMonth(), d.getDate())); } return (memo[k] = out);
  }
  const HM = { Nisan: 1, Iyar: 2, Sivan: 3, Tamuz: 4, Av: 5, Elul: 6, Tishri: 7, Heshvan: 8, Kislev: 9, Tevet: 10, Shevat: 11, Adar: 12, 'Adar I': 13, 'Adar II': 12 }; let hf; const heb = d => { hf = hf || new Intl.DateTimeFormat('en-u-ca-hebrew', { month: 'long' }); return HM[hf.format(d)] || 0; };

  /* In South Asia the new moon is usually sighted a day after the computed Saudi calendar. */
  const LATE = ['IN', 'PK', 'BD', 'NP', 'LK', 'MM', 'MU'];
  /* All dates of an occasion in a year for a country (some lunar feasts fall twice). */
  function dates(rule, y, cc, region) {
    if (!rule) return []; if (rule === 'country') return ((S.PLACES[cc] || {}).days || []).map(d => Object.assign(day(y, +d.md.slice(0, 2) - 1, +d.md.slice(2)), { title: d.name })); if (rule === 'region') { const r = ((S.PLACES[cc] || {}).regions || []).find(x => x.name === region); return r ? r.days.map(d => Object.assign(day(y, +d.md.slice(0, 2) - 1, +d.md.slice(2)), { title: d.name })) : []; }
    if (/(^|,)([A-Z]{2}|\*):/.test(rule)) { const m = {}; for (const p of rule.split(/,(?=[A-Z*])/)) { const i = p.indexOf(':'); m[p.slice(0, i)] = p.slice(i + 1); } rule = m[cc] || m['*']; if (!rule) return []; }
    let m; if ((m = /^(\d\d)(\d\d)$/.exec(rule))) return [day(y, +m[1] - 1, +m[2])]; if ((m = /^n(\d+)-(\d)-(-?\d)$/.exec(rule))) return [nth(y, +m[1], +m[2], +m[3])]; if ((m = /^([eo])(-?\d+)$/.exec(rule))) { const d = m[1] === 'e' ? easter(y) : orthodox(y); d.setDate(d.getDate() + +m[2]); return [d]; } if ((m = /^t:([a-z]+)([+-]\d+)?$/.exec(rule))) { const T = S.FEST_DATES, v = T && T.t[m[1]] && T.t[m[1]][y - T.from]; return v ? [day(y, +v.slice(0, 2) - 1, +v.slice(2) + +(m[2] || 0))] : []; } if ((m = /^c1-(\d+)$/.exec(rule)) && LNY[y]) return [day(y, +LNY[y].slice(0, 2) - 1, +LNY[y].slice(2) + +m[1] - 1)]; if ((m = /^([ichp])(\d+)-(\d+)$/.exec(rule))) { const l = lunar(m[1], y)[m[2] + '-' + m[3]] || []; return m[1] === 'i' && LATE.includes(cc) ? l.map(d => day(y, d.getMonth(), d.getDate() + 1)) : l; } return [];
  }
  /* Which days belong on a printed calendar. Worldwide days are printed only from this list, and not where they mean nothing. */
  const PRINTED = ['Festivals', 'Special days', 'Remembrance'], WORLDWIDE = 'newyear christmas mothersday fathersday womensday eidfitr eidadha easter goodfriday childrensday teachersday labourday'.split(' '), ISLAM = 'SA AE QA KW BH OM YE IQ IR JO SY LB PS EG LY TN DZ MA SD PK BD AF ID MY BN TR UZ TM TJ KG KZ AZ SN GM ML NE MR SO DJ KM MV'.split(' '), base = l => String(l || 'en').split('-')[0];
  const NOT = { easter: 'SA AE QA KW BH OM YE IR AF LY DZ TN MA MR SO DJ MV PS UZ TM TJ PK BD CN TW JP TH VN KR MM LA KH MN BT NP IL TR', christmas: 'SA IR AF YE LY SO MV MR DZ IL' }; NOT.goodfriday = NOT.easter; NOT.losar = 'CN'; NOT.carnival = 'US';
  /* Eid is printed where many people keep it; children's and teachers' days only where the country has a day of its own. */
  const EID = [...ISLAM, ...'IN NP LK SG PH TH MM KE NG TZ GH ET UG BA RU MU FJ TT GY SR CI BF TG BJ CM'.split(' ')], owned = (o, cc) => new RegExp('(^|,)' + cc + ':').test(o.date);
  /* Whose calendar it is in India: the page's own language, or the first language of the state when the page is in English or another tongue. */
  const people = (cc, region, lang) => { if (cc !== 'IN') return ''; const l = base(lang); if (l !== 'en' && Object.values(S.KEPT_BY).some(v => v.split(' ').includes(l))) return l; const r = ((S.PLACES.IN || {}).regions || []).find(x => x.name === region); return r && r.langs ? base([].concat(r.langs)[0]) : ''; };
  const kept = (o, cc, who, region) => { if (region && (AWAY[region] || '').split(' ').includes(o.id)) return false; if ((NOT[o.id] || '').split(' ').includes(cc) || (/^eid/.test(o.id) && !EID.includes(cc)) || (['childrensday', 'teachersday'].includes(o.id) && !owned(o, cc))) return false; if (o.where.includes('*')) return (WORLDWIDE.includes(o.id) || (ISLAM.includes(cc) || cc === 'IN') && o.id === 'milad' || ISLAM.includes(cc) && ['ramadan', 'muharram'].includes(o.id)); if (!o.where.includes(cc)) return false; const k = S.KEPT_BY[o.id]; return cc !== 'IN' || k == null || k.split(' ').includes(who || '*'); };
  /* What English calendars there call a day. */
  const EN = { IN: { ashura: 'Muharram', eidadha: 'Bakrid', durgapuja: 'Durga Ashtami' }, US: { labourday: 'Labor Day' } };
  const AWAY = { 'Andhra Pradesh': 'bathukamma' };
  const BEST = 'diwali christmas sankranti ganesh onam vishu puthandu pohela bihu baisakhi holi ugadi dussehra lunarny nowruz songkran thanksgiving halloween muertos carnival statehood nationalday ramadan milad rakhi janmashtami navaratri ramnavami shivaratri rathyatra bathukamma varalakshmi midautumn easter ortheaster newyear vasant valentine mothersday eidfitr eidadha fathersday womensday childrensday teachersday guru gurunanak chhath buddha labourday friendship environmentday earthday yogaday'.split(' ');
  /* Good themes for a page even though they are not printed among the holidays, and festivals that do not lead a page in some countries. */
  const ANY = ['valentine', 'friendship', 'environmentday', 'earthday', 'yogaday'], SKIP = { US: 'lunarny carnival diwali muertos', CA: 'lunarny diwali', AU: 'lunarny diwali', GB: 'lunarny diwali', BR: 'thanksgiving', PH: 'lunarny', ID: 'lunarny', ES: 'carnival', FR: 'carnival' };
  const C = S.Calendar = {
    dates, key, today: () => { const d = new Date(); return day(d.getFullYear(), d.getMonth(), d.getDate()); },
    /* The year people are designing for: from November on, next year's. */
    nextYear: () => { const d = new Date(); return d.getFullYear() + (d.getMonth() >= 10 ? 1 : 0); },
    next(o, cc, region, from = C.today()) { for (const y of [from.getFullYear(), from.getFullYear() + 1]) { const d = dates(o.date, y, cc, region).filter(x => x >= from).sort((a, b) => a - b)[0]; if (d) return d; } return null; },
    /* "Republic Day" rather than "National day", where the country has its own name for it. */
    nameOf(id, cc, region) { const o = S.OCC[id]; if (!o) return ''; const d = cc && ['country', 'region'].includes(o.date) ? C.next(o, cc, region) : null; return (d && d.title) || o.name; },
    observed: (o, cc) => o.where.includes('*') || o.where.includes(cc),
    /* What is coming up where the person lives, soonest first. */
    upcoming(cc, region, { days = 120, all = false, from = C.today() } = {}) { const out = []; for (const o of S.OCC_LIST) { if (!o.date || (!all && !C.observed(o, cc) && !['country', 'region'].includes(o.date))) continue; for (const y of [from.getFullYear(), from.getFullYear() + 1]) for (const d of dates(o.date, y, cc, region)) { const n = Math.round((d - from) / DAY); if (n >= 0 && n <= days) out.push({ occ: o, date: d, days: n, name: d.title || o.name, moon: /(^|:)([ich]\d|t:)/.test(o.date) }); } } return out.sort((a, b) => a.days - b.days || a.name.localeCompare(b.name)); },
    /* The name of a listed day in the language of the menus. */
    say: x => S.dayName(x.occ.id, S.uiLang ? S.uiLang() : 'en', x.date.title),
    /* Day number -> holiday name in the page's language, for calendar pages: national and state days first, then the festivals kept there. */
    month(y, m, cc, region, lang = 'en') {
      const out = {}, who = people(cc, region, lang), own = base(lang) !== 'en' && S.dayNamed('newyear', lang), home = (cc === 'IN' && S.HOME_DAYS[who] || '').split(' '), say = id => (base(lang) === 'en' && (EN[cc] || {})[id]) || S.dayName(id, lang), put = (d, name) => { if (d.getFullYear() === y && d.getMonth() === m && name && !out[d.getDate()]) out[d.getDate()] = name.replace(/ \(.*\)| \/.*$/, ''); };
      for (const id of home) if (id) for (const d of dates(S.OCC[id].date, y, cc, region)) if (kept(S.OCC[id], cc, who, region)) put(d, say(id));
      for (const id of ['nationalday', 'statehood']) for (const d of dates(S.OCC[id].date, y, cc, region)) put(d, S.dayName(id, lang, d.title));
      for (const o of S.OCC_LIST) if (o.date && PRINTED.includes(o.group) && !['country', 'region'].includes(o.date) && kept(o, cc, who, region) && !(own && !S.dayNamed(o.id, lang))) for (const d of dates(o.date, y, cc, region)) put(d, say(o.id));
      if (cc === 'IN') for (const [rule, name] of S.LOCAL_DAYS[base(lang)] || []) for (const d of dates(rule.replace('!', ''), y, cc, region)) { if (rule[0] === '!') delete out[d.getMonth() === m ? d.getDate() : 0]; put(d, name); } return out;
    },
    /* What the picture on a calendar page is about: the best loved day of that month where the person lives. Returns {occ, day} or null. */
    theme(y, m, cc, region, lang = 'en') {
      const who = people(cc, region, lang), home = (cc === 'IN' && (S.HOME_DAYS[base(lang)] || S.HOME_DAYS[who]) || '').split(' '), order = [...home, ...(ISLAM.includes(cc) ? ['eidfitr', 'eidadha'] : []), ...BEST];
      for (const id of order) { const o = S.OCC[id]; if (!o || !o.date || (SKIP[cc] || '').split(' ').includes(id) || !(['country', 'region'].includes(o.date) || kept(o, cc, who, region) || (ANY.includes(id) && !(id === 'valentine' && ISLAM.includes(cc))))) continue; const d = dates(o.date, y, cc, region).find(x => x.getMonth() === m && x.getFullYear() === y && !S.quietDay(x.title || id) && !/Juneteenth|Heritage|Democracy|Separation|Union Day|Reunification/.test(x.title || '')); if (d && S.headline(id, lang, [], { country: cc, region, day: d.title }).lang === base(lang)) return { occ: id, day: d.title || undefined }; } return null;
    },
    format: (d, lang, o = { weekday: 'short', day: 'numeric', month: 'short' }) => { try { return new Intl.DateTimeFormat(lang || undefined, o).format(d); } catch (e) { return new Intl.DateTimeFormat('en', o).format(d); } },
    long: (d, lang) => C.format(d, lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    inDays: n => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`)
  };

  /* ---- family, staff and customer dates ---- */
  S.PEOPLE_KINDS = { birthday: ['Birthday', 'birthday'], anniversary: ['Wedding anniversary', 'anniversary'], deathanniv: ['Remembrance day', 'deathanniv'], workanniv: ['Work anniversary', 'workanniv'], other: ['Other day', 'congrats'] };
  S.People = {
    list: () => S.store.get('people', []), save(l) { S.store.set('people', l); S.emit('people'); },
    add(p) { const l = S.People.list(); l.push({ id: S.uid('p'), kind: 'birthday', ...p }); S.People.save(l); }, remove(id) { S.People.save(S.People.list().filter(p => p.id !== id)); },
    upcoming(days = 60, from = C.today()) { return S.People.list().map(p => { const [y, m, d] = String(p.date).split('-').map(Number); if (!m) return null; let n = day(from.getFullYear(), m - 1, d); if (n < from) n = day(from.getFullYear() + 1, m - 1, d); return { ...p, next: n, days: Math.round((n - from) / DAY), turns: y > 1900 ? n.getFullYear() - y : null }; }).filter(p => p && p.days <= days).sort((a, b) => a.days - b.days); },
    /* "Name, kind, date" lines or a CSV pasted from a sheet. */
    parse(text) { const out = [], bad = []; for (const l of text.split(/\r?\n/)) { if (!l.trim()) continue; const c = l.split(/[,;\t]/).map(x => x.trim()), di = c.findIndex(x => /\d{1,4}[-/. ]\d{1,2}[-/. ]\d{1,4}/.test(x)); if (di < 0 || !c[0]) { if (!/name/i.test(l)) bad.push(l); continue; } const n = c[di].split(/[-/. ]/).map(Number), iso = n[0] > 31 ? n : [n[2] < 100 ? n[2] + (n[2] > 30 ? 1900 : 2000) : n[2], n[1], n[0]]; if (iso[1] > 12 && iso[2] <= 12) iso.splice(1, 2, iso[2], iso[1]); if (!iso[1] || iso[1] > 12 || !iso[2] || iso[2] > 31) { bad.push(l); continue; } const k = c.find((x, i) => i && i !== di) || ''; out.push({ name: c[0], date: `${iso[0]}-${pad(iso[1])}-${pad(iso[2])}`, kind: /work|join/i.test(k) ? 'workanniv' : /wed|marri|anniv/i.test(k) ? 'anniversary' : /death|remem|memor|vardh/i.test(k) ? 'deathanniv' : 'birthday' }); } return { people: out, bad }; }
  };
})(window.SmArt = window.SmArt || {});
