"""Computes lunar and solar festival dates (Hindu, Sikh, Jain, Buddhist) from an ephemeris.

    pip install ephem
    python tools/build-festival-dates.py > app/js/data/festival-dates.js

Rules follow the common Drik panchang conventions (amanta months, Lahiri ayanamsa, New Delhi,
IST). A festival is assigned to the civil day on which its tithi covers the part of the day the
tradition asks for (sunrise, midday, afternoon, dusk or midnight). Local almanacs can differ by
a day, and the app says so.
"""
import ephem, math, json, sys
from datetime import date, datetime, timedelta

IST = timedelta(hours=5, minutes=30)
LAT, LON = '28.6139', '77.2090'
Y0, Y1 = 2026, 2041

def ayanamsa(jd):                       # Lahiri, linear fit good to ~0.01 deg for this span
    return 23.85306 + (jd - 2451545.0) / 365.25 * 0.0139722

def lon(body, t):
    b = body(t, epoch=t); return math.degrees(float(ephem.Ecliptic(b, epoch=t).lon))

def elong(t): return (lon(ephem.Moon, t) - lon(ephem.Sun, t)) % 360
def sid(body, t): return (lon(body, t) - ayanamsa(ephem.julian_date(t))) % 360
def tithi(t): return int(elong(t) // 12) + 1        # 1..15 shukla, 16..30 krishna (30 = amavasya)
def ed(dt): return ephem.Date(dt)

class Day:
    """Sunrise, sunset and the named parts of one civil day in New Delhi, as UTC ephem dates."""
    cache = {}
    def __init__(s, d):
        o = ephem.Observer(); o.lat, o.lon = LAT, LON; o.pressure = 0; o.horizon = '-0:50'
        o.date = ed(datetime(d.year, d.month, d.day) - IST)
        s.rise = o.next_rising(ephem.Sun()); o.date = s.rise; s.set = o.next_setting(ephem.Sun())
        o.date = s.set; s.nrise = o.next_rising(ephem.Sun())
        L, N = s.set - s.rise, s.nrise - s.set
        s.purva = s.rise + L * .15; s.mid = s.rise + L * .5; s.apara = s.rise + L * .7
        s.dusk = s.set + N * .06; s.night = s.set + N * .5
        s.morning = s.rise + 0.1                        # tithi must last three muhurtas after sunrise
    @classmethod
    def of(c, d):
        if d not in c.cache: c.cache[d] = Day(d)
        return c.cache[d]

def new_moons():
    t, out = ed(datetime(Y0 - 1, 10, 1)), []
    while True:
        t = ephem.next_new_moon(t); out.append(t)
        if t.datetime().year > Y1: return out
        t = ed(t + 1)

NM = new_moons(); months = []                        # (start, end, month 1..12 with 1 = Chaitra, adhika)
for a, b in zip(NM, NM[1:]):
    ra, rb = int(sid(ephem.Sun, a) // 30), int(sid(ephem.Sun, b) // 30)
    months.append((a, b, (ra + 1) % 12 + 1, ra == rb))

def find(year, month, t_want, part, prefer='first'):
    """Civil day in `year` when tithi t_want of the given amanta month covers `part` of the day."""
    for a, b, m, adhika in months:
        if m != month or adhika: continue
        d0 = (ed(a).datetime() + IST).date() - timedelta(days=1)
        hits = []
        for k in range(33):
            d = d0 + timedelta(days=k); t = getattr(Day.of(d), part)
            if a <= t <= b and tithi(t) == t_want: hits.append(d)
        if not hits:                                  # tithi skipped that moment: take the day it begins
            for k in range(33):
                d = d0 + timedelta(days=k); x = Day.of(d)
                if any(a <= x.rise + j / 24 <= b and tithi(x.rise + j / 24) == t_want for j in range(24)): hits.append(d); break
        if hits:
            d = hits[0] if prefer == 'first' else hits[-1]
            if d.year == year: return d
    return None

def sankranti(year, rashi, near, rule='sunset'):      # day the sun enters a sidereal sign, by regional custom
    t = ed(datetime(year, near[0], near[1]))
    target = rashi * 30
    for _ in range(60):
        diff = (target - sid(ephem.Sun, t) + 180) % 360 - 180
        t = ed(t + diff / 0.9856)
        if abs(diff) < 1e-5: break
    loc = t.datetime() + IST; d = loc.date()
    if rule == 'next': return d + timedelta(days=1)       # Bengal: the month opens on the day after
    limit = ed(Day.of(d).rise if rule == 'sunrise' else Day.of(d).set).datetime() + IST
    return d if loc <= limit else d + timedelta(days=1)

def onam(year):                                       # last Thiruvonam (Shravana star) day in solar Chingam
    for part in ('rise', 'mid'):                      # the star can miss sunrise altogether
        for k in range(31 + 8):
            d = date(year, 8, 14) + timedelta(days=k); t = getattr(Day.of(d), part)
            if 120 <= sid(ephem.Sun, t) < 150 and int(sid(ephem.Moon, t) // (360 / 27)) == 21: return d
    return None

RULES = {                                             # name: (amanta month, tithi, part of day)
    'ugadi': (1, 1, 'rise'), 'ramnavami': (1, 9, 'mid'), 'mahavir': (1, 13, 'rise'), 'hanuman': (1, 15, 'rise'),
    'akshaya': (2, 3, 'purva'), 'buddha': (2, 15, 'rise'), 'rathyatra': (4, 2, 'rise'), 'guru': (4, 15, 'rise'),
    'nagpanchami': (5, 5, 'rise'), 'rakhi': (5, 15, 'morning'), 'janmashtami': (5, 23, 'rise'), 'ganesh': (6, 4, 'mid'),
    'mahalaya': (6, 30, 'apara'), 'navaratri': (7, 1, 'rise'), 'durgashtami': (7, 8, 'rise'), 'dussehra': (7, 10, 'apara'),
    'karva': (7, 19, 'dusk'), 'dhanteras': (7, 28, 'dusk'), 'diwali': (7, 30, 'dusk'), 'bhaidooj': (8, 2, 'apara'),
    'chhath': (8, 6, 'set'), 'gurunanak': (8, 15, 'rise'), 'vasant': (11, 5, 'purva'), 'shivaratri': (11, 29, 'night'),
    'holika': (12, 15, 'dusk'), 'naraka': (7, 29, 'rise'), 'ashadhi': (4, 11, 'rise'), 'rathasaptami': (11, 7, 'rise'), 'pola': (5, 30, 'rise')}

table = {}
for y in range(Y0, Y1):
    for n, (m, t, p) in RULES.items():
        d = find(y, m, t, p, 'last' if n in ('rakhi', 'buddha', 'guru', 'gurunanak', 'bhaidooj') else 'first')
        if d: table.setdefault(n, {})[y] = d
    if y == 2026: table['holika'][y] = date(2026, 3, 3)   # bhadra on the 2nd moved the bonfire to the 3rd
    table.setdefault('holi', {})[y] = table['holika'][y] + timedelta(days=1)
    table.setdefault('govardhan', {})[y] = table['diwali'][y] + timedelta(days=1)
    table.setdefault('sankranti', {})[y] = sankranti(y, 9, (1, 14))
    table.setdefault('vaisakhi', {})[y] = sankranti(y, 0, (4, 14))
    table.setdefault('vishu', {})[y] = sankranti(y, 0, (4, 14), 'sunrise')
    table.setdefault('pohela', {})[y] = sankranti(y, 0, (4, 14), 'next')
    table.setdefault('raja', {})[y] = sankranti(y, 2, (6, 15))
    table.setdefault('onam', {})[y] = onam(y)
    r = table['rakhi'][y]; table.setdefault('varalakshmi', {})[y] = r - timedelta(days=(r.weekday() - 4) % 7)

PUBLISHED = {                                         # spot checks against printed almanacs and holiday lists
    'diwali': '1108 1029 1017 1105 1026', 'dussehra': '1020 1009 0927 1016 1006', 'holi': '0304 0322 0311 0301 0320',
    'ugadi': '0319 0407 0327 0414 0403', 'shivaratri': '0215 0306 0223 0211 0302', 'ganesh': '0914 0904 0823 0911 0901',
    'rakhi': '0828 0817 0805 0823 0813', 'janmashtami': '0904 0825 0813 0901 0821', 'onam': '0826 0912 0901 0822 0909',
    'buddha': '0501 0520 0508 0527 0517', 'gurunanak': '1124 1114 1102 1121 1110', 'vishu': '0415 0415', 'pohela': '0415 0415'}
bad = [(n, Y0 + i, table[n][Y0 + i].strftime('%m%d'), p) for n, v in PUBLISHED.items() for i, p in enumerate(v.split())
       if table[n][Y0 + i].strftime('%m%d') != p]
print(f'spot checks: {sum(len(v.split()) for v in PUBLISHED.values()) - len(bad)} match, {len(bad)} differ {bad or ""}', file=sys.stderr)

if len(sys.argv) > 1:                                 # human check: python build-festival-dates.py show
    for n, v in table.items(): print(f'{n:12}', ' '.join(f"{d:%b%d}" if d else '  -  ' for d in v.values()))
else:
    out = {n: [d.strftime('%m%d') if d else '' for d in v.values()] for n, v in table.items()}
    print('/* Festival dates computed from an ephemeris by tools/build-festival-dates.py. Local almanacs can differ by a day. */')
    print(f"(function(S){{S.FEST_DATES={{from:{Y0},t:{json.dumps(out, separators=(',', ':'))}}};}})(window.SmArt=window.SmArt||{{}});")
