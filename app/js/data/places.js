/* Countries, their national languages, currency and national days; regions where the everyday language differs.
   Country row: code | name | languages | currency | MMDD Name ; MMDD Name
   Region row (indented): name | languages | optional day */
(function (S) {
  const T = `
AF|Afghanistan|prs,ps,uz|؋|0819 Independence Day
 Kabul|prs,ps
 Kandahar|ps
 Herat|prs
 Balkh|prs,uz
AL|Albania|sq|L|1128 Independence Day
DZ|Algeria|ar,zgh,fr|DA|0705 Independence Day;1101 Revolution Day
AD|Andorra|ca,es,fr|€|0908 National Day
AO|Angola|pt|Kz|1111 Independence Day
AG|Antigua and Barbuda|en|$|1101 Independence Day
AR|Argentina|es|$|0525 Revolution Day;0709 Independence Day
AM|Armenia|hy|֏|0921 Independence Day
AU|Australia|en|$|0126 Australia Day;0425 Anzac Day
AT|Austria|de|€|1026 National Day
AZ|Azerbaijan|az|₼|0528 Independence Day
BS|Bahamas|en|$|0710 Independence Day
BH|Bahrain|ar,en|BD|1216 National Day
BD|Bangladesh|bn,en|৳|0221 Language Martyrs' Day;0326 Independence Day;1216 Victory Day
BB|Barbados|en|$|1130 Independence Day
BY|Belarus|be,ru|Br|0703 Independence Day
BE|Belgium|nl,fr,de|€|0721 National Day
 Flanders|nl
 Wallonia|fr,de
 Brussels|fr,nl
BZ|Belize|en,es|$|0921 Independence Day
BJ|Benin|fr,yo|CFA|0801 Independence Day
BT|Bhutan|dz,en|Nu.|1217 National Day
BO|Bolivia|es,qu,ay,gn|Bs|0806 Independence Day
 La Paz|es,ay
 Cochabamba|es,qu
 Santa Cruz|es,gn
BA|Bosnia and Herzegovina|bs,hr,sr|KM|0301 Independence Day;1125 Statehood Day
BW|Botswana|en,tn|P|0930 Botswana Day
BR|Brazil|pt|R$|0907 Independence Day
BN|Brunei|ms,en|$|0223 National Day
BG|Bulgaria|bg|€|0303 Liberation Day
BF|Burkina Faso|fr,bm,ff|CFA|0805 Independence Day
BI|Burundi|rn,fr|FBu|0701 Independence Day
KH|Cambodia|km|៛|1109 Independence Day
CM|Cameroon|fr,en|FCFA|0520 National Day
CA|Canada|en,fr|$|0701 Canada Day
 Ontario|en,fr
 Quebec|fr,en
 British Columbia|en,pa,zh
 Alberta|en,fr
 Manitoba|en,fr
 Saskatchewan|en
 New Brunswick|en,fr
 Nova Scotia|en,gd
 Newfoundland and Labrador|en
CV|Cape Verde|pt|$|0705 Independence Day
CF|Central African Republic|fr|FCFA|1201 Republic Day
TD|Chad|fr,ar|FCFA|0811 Independence Day
CL|Chile|es|$|0918 Independence Day
CN|China|zh|¥|1001 National Day
 Beijing|zh
 Shanghai|zh
 Guangdong|yue,zh
 Guangxi|zh,yue
 Tibet|bo,zh
 Xinjiang|ug,zh,kk
 Inner Mongolia|mn,zh
CO|Colombia|es|$|0720 Independence Day
KM|Comoros|ar,fr|CF|0706 Independence Day
CG|Congo|fr,ln|FCFA|0815 Independence Day
CD|DR Congo|fr,ln,sw|FC|0630 Independence Day
CR|Costa Rica|es|₡|0915 Independence Day
CI|Côte d'Ivoire|fr,bm|CFA|0807 Independence Day
HR|Croatia|hr|€|0530 Statehood Day
CU|Cuba|es|$|0101 Triumph of the Revolution
CY|Cyprus|el,tr,en|€|1001 Independence Day
CZ|Czechia|cs|Kč|1028 Independent State Day
DK|Denmark|da|kr|0605 Constitution Day
 Faroe Islands|fo,da
DJ|Djibouti|fr,ar,so|Fdj|0627 Independence Day
DM|Dominica|en|$|1103 Independence Day
DO|Dominican Republic|es|$|0227 Independence Day
EC|Ecuador|es,qu|$|0810 Independence Day
EG|Egypt|ar,en|E£|0723 Revolution Day
SV|El Salvador|es|$|0915 Independence Day
GQ|Equatorial Guinea|es,fr,pt|FCFA|1012 Independence Day
ER|Eritrea|ti,ar,en|Nfk|0524 Independence Day
EE|Estonia|et|€|0224 Independence Day
SZ|Eswatini|ss,en|E|0906 Somhlolo Day
ET|Ethiopia|am,om,so,ti|Br|0302 Adwa Victory Day
 Addis Ababa|am,om
 Amhara|am
 Oromia|om,am
 Tigray|ti,am
 Somali|so,am
FJ|Fiji|en,fj,hi|$|1010 Fiji Day
FI|Finland|fi,sv|€|1206 Independence Day
FR|France|fr|€|0714 Bastille Day
 Île-de-France|fr
 Brittany|fr,br
 Corsica|fr,co
 Occitanie|fr,oc
 Alsace|fr,de
 Pays Basque|fr,eu
GA|Gabon|fr|FCFA|0817 Independence Day
GM|Gambia|en,wo,ff|D|0218 Independence Day
GE|Georgia|ka|₾|0526 Independence Day
DE|Germany|de|€|1003 German Unity Day
GH|Ghana|en,ak,ee|₵|0306 Independence Day
 Ashanti|ak,en
 Greater Accra|en,ak
 Volta|ee,en
GR|Greece|el|€|0325 Independence Day;1028 Ohi Day
GD|Grenada|en|$|0207 Independence Day
GT|Guatemala|es|Q|0915 Independence Day
GN|Guinea|fr,ff|FG|1002 Independence Day
GW|Guinea-Bissau|pt|CFA|0924 Independence Day
GY|Guyana|en|$|0223 Republic Day;0526 Independence Day
HT|Haiti|ht,fr|G|0101 Independence Day
HN|Honduras|es|L|0915 Independence Day
HK|Hong Kong|yue,en,zh|HK$|0701 Establishment Day
HU|Hungary|hu|Ft|0820 State Foundation Day
IS|Iceland|is|kr|0617 National Day
IN|India|hi,en|₹|0126 Republic Day;0414 Ambedkar Jayanti;0815 Independence Day;1002 Gandhi Jayanti
 Andhra Pradesh|te,ur|1101 Andhra Pradesh Formation Day
 Arunachal Pradesh|en,hi,as|0220 Arunachal Statehood Day
 Assam|as,bn,brx|1202 Asom Divas
 Bihar|hi,bho,mai,mag,ur|0322 Bihar Diwas
 Chhattisgarh|hne,hi|1101 Chhattisgarh Foundation Day
 Goa|kok,mr,pt|0530 Goa Statehood Day
 Gujarat|gu,hi,sd|0501 Gujarat Day
 Haryana|bgc,hi,pa|1101 Haryana Day
 Himachal Pradesh|hi,doi,pa|0125 Himachal Statehood Day
 Jharkhand|hi,sat,bn|1115 Jharkhand Foundation Day
 Karnataka|kn,tcy,kok,ur|1101 Kannada Rajyotsava
 Kerala|ml,en,ta|1101 Kerala Piravi
 Madhya Pradesh|hi,mr|1101 Madhya Pradesh Foundation Day
 Maharashtra|mr,hi,kok|0501 Maharashtra Day
 Manipur|mni,en|0121 Manipur Statehood Day
 Meghalaya|kha,grt,en|0121 Meghalaya Statehood Day
 Mizoram|lus,en|0220 Mizoram Statehood Day
 Nagaland|en,nag|1201 Nagaland Statehood Day
 Odisha|or,hi,te|0401 Utkal Divas
 Punjab|pa,hi|1101 Punjab Day
 Rajasthan|raj,hi|0330 Rajasthan Diwas
 Sikkim|ne,en,bo|0516 Sikkim Day
 Tamil Nadu|ta,en,te|0718 Tamil Nadu Day
 Telangana|te,ur,hi|0602 Telangana Formation Day
 Tripura|bn,en|0121 Tripura Statehood Day
 Uttar Pradesh|hi,awa,bho,ur|0124 Uttar Pradesh Diwas
 Uttarakhand|gbm,kfy,hi,sa|1109 Uttarakhand Foundation Day
 West Bengal|bn,ne,sat,ur
 Andaman and Nicobar Islands|hi,bn,ta,te
 Chandigarh|pa,hi,en
 Dadra & Nagar Haveli, Daman & Diu|gu,hi,mr
 Delhi|hi,pa,ur
 Jammu and Kashmir|ks,doi,ur,hi
 Ladakh|bo,ur,hi|1031 Ladakh Foundation Day
 Lakshadweep|ml,en
 Puducherry|ta,te,ml,fr
ID|Indonesia|id|Rp|0817 Independence Day
 Jakarta|id
 West Java|su,id
 Central Java|jv,id
 East Java|jv,id
 Yogyakarta|jv,id
 Bali|ban,id
 Sumatra|id
IR|Iran|fa|﷼|0211 Revolution Day
 Tehran|fa
 East Azerbaijan|az,fa
 Kurdistan|ckb,fa
 Khuzestan|fa,ar
 Sistan and Baluchestan|bal,fa
IQ|Iraq|ar,ckb|ID|1003 National Day
 Baghdad|ar
 Kurdistan Region|ckb,ku,ar
IE|Ireland|en,ga|€|0317 St Patrick's Day
IL|Israel|he,ar|₪|
IT|Italy|it|€|0425 Liberation Day;0602 Republic Day
 South Tyrol|de,it
JM|Jamaica|en|$|0806 Independence Day
JP|Japan|ja|¥|0211 National Foundation Day
JO|Jordan|ar|JD|0525 Independence Day
KZ|Kazakhstan|kk,ru|₸|1025 Republic Day;1216 Independence Day
KE|Kenya|sw,en|KSh|0601 Madaraka Day;1212 Jamhuri Day
KI|Kiribati|en|$|0712 Independence Day
KW|Kuwait|ar|KD|0225 National Day
KG|Kyrgyzstan|ky,ru|сом|0831 Independence Day
LA|Laos|lo|₭|1202 National Day
LV|Latvia|lv|€|1118 Proclamation Day
LB|Lebanon|ar,fr|L£|1122 Independence Day
LS|Lesotho|st,en|L|1004 Independence Day
LR|Liberia|en|$|0726 Independence Day
LY|Libya|ar|LD|1224 Independence Day
LI|Liechtenstein|de|CHF|0815 National Day
LT|Lithuania|lt|€|0216 Restoration of the State Day
LU|Luxembourg|lb,fr,de|€|0623 National Day
MO|Macau|yue,pt,zh|MOP$|1220 Establishment Day
MG|Madagascar|mg,fr|Ar|0626 Independence Day
MW|Malawi|ny,en|MK|0706 Independence Day
MY|Malaysia|ms,en,zh,ta|RM|0831 Merdeka Day;0916 Malaysia Day
 Kuala Lumpur|ms,en,zh,ta
 Penang|ms,zh,ta,en
 Johor|ms,zh,ta
 Sabah|ms,en
 Sarawak|ms,en,zh
MV|Maldives|dv,en|Rf|0726 Independence Day
ML|Mali|fr,bm,ff|CFA|0922 Independence Day
MT|Malta|mt,en|€|0921 Independence Day
MH|Marshall Islands|en|$|0501 Constitution Day
MR|Mauritania|ar,ff,fr|UM|1128 Independence Day
MU|Mauritius|en,fr,hi|₨|0312 National Day
MX|Mexico|es|$|0916 Independence Day
FM|Micronesia|en|$|1103 Independence Day
MD|Moldova|ro,ru|L|0827 Independence Day
MC|Monaco|fr|€|1119 National Day
MN|Mongolia|mn|₮|0711 Naadam;1229 Independence Day
ME|Montenegro|sr|€|0713 Statehood Day
MA|Morocco|ar,zgh,fr|DH|0730 Throne Day;1118 Independence Day
MZ|Mozambique|pt,ts|MT|0625 Independence Day
MM|Myanmar|my|K|0104 Independence Day
NA|Namibia|en,af|$|0321 Independence Day
NR|Nauru|en|$|0131 Independence Day
NP|Nepal|ne,en|रू|0529 Republic Day;0920 Constitution Day
 Bagmati|ne,new
 Gandaki|ne
 Karnali|ne
 Koshi|ne,mai
 Lumbini|ne,awa,bho
 Madhesh|mai,bho,ne
 Sudurpashchim|ne
NL|Netherlands|nl|€|0427 King's Day;0505 Liberation Day
 Friesland|fy,nl
NZ|New Zealand|en,mi|$|0206 Waitangi Day
NI|Nicaragua|es|C$|0915 Independence Day
NE|Niger|fr,ha|CFA|0803 Independence Day
NG|Nigeria|en,ha,yo,ig|₦|0612 Democracy Day;1001 Independence Day
 North West|ha,en
 North East|ha,ff,en
 North Central|ha,yo,en
 South West|yo,en
 South East|ig,en
 South South|en,ig
MK|North Macedonia|mk,sq|ден|0908 Independence Day
NO|Norway|no|kr|0517 Constitution Day
OM|Oman|ar,en|RO|1120 National Day
PK|Pakistan|ur,en|₨|0323 Pakistan Day;0814 Independence Day
 Punjab|pnb,skr,ur
 Sindh|sd,ur
 Khyber Pakhtunkhwa|ps,ur
 Balochistan|bal,ps,ur
 Azad Kashmir|ur,pnb,ks
 Gilgit-Baltistan|ur
 Islamabad|ur,pnb
PW|Palau|en|$|1001 Independence Day
PS|Palestine|ar|₪|1115 Independence Day
PA|Panama|es|B/.|1103 Separation Day
PG|Papua New Guinea|en,tpi|K|0916 Independence Day
PY|Paraguay|es,gn|₲|0514 Independence Day
PE|Peru|es,qu,ay|S/|0728 Independence Day
 Lima|es
 Cusco|es,qu
 Puno|es,ay,qu
PH|Philippines|fil,en|₱|0612 Independence Day
 Metro Manila|fil,en
 Ilocos|ilo,fil
 Central Visayas|ceb,fil
 Western Visayas|hil,fil
 Davao|ceb,fil
PL|Poland|pl|zł|0503 Constitution Day;1111 Independence Day
PT|Portugal|pt|€|0425 Freedom Day;0610 Portugal Day
QA|Qatar|ar,en|QR|1218 National Day
RO|Romania|ro,hu|lei|1201 Great Union Day
RU|Russia|ru|₽|0509 Victory Day;0612 Russia Day
 Moscow|ru
 Tatarstan|tt,ru
 Bashkortostan|ba,ru,tt
RW|Rwanda|rw,en,fr,sw|FRw|0701 Independence Day
KN|Saint Kitts and Nevis|en|$|0919 Independence Day
LC|Saint Lucia|en|$|0222 Independence Day
VC|Saint Vincent and the Grenadines|en|$|1027 Independence Day
WS|Samoa|sm,en|$|0601 Independence Day
SM|San Marino|it|€|0903 Foundation Day
ST|São Tomé and Príncipe|pt|Db|0712 Independence Day
SA|Saudi Arabia|ar,en|SR|0222 Founding Day;0923 National Day
SN|Senegal|fr,wo,ff|CFA|0404 Independence Day
RS|Serbia|sr|дин.|0215 Statehood Day
SC|Seychelles|en,fr|₨|0629 Independence Day
SL|Sierra Leone|en|Le|0427 Independence Day
SG|Singapore|en,zh,ms,ta|$|0809 National Day
SK|Slovakia|sk,hu|€|0901 Constitution Day
SI|Slovenia|sl|€|0625 Statehood Day
SB|Solomon Islands|en|$|0707 Independence Day
SO|Somalia|so,ar|Sh|0701 Independence Day
ZA|South Africa|en,zu,xh,af|R|0427 Freedom Day;0924 Heritage Day
 Gauteng|zu,en,st,af
 KwaZulu-Natal|zu,en
 Western Cape|af,en,xh
 Eastern Cape|xh,en,af
 Free State|st,af,en
 Limpopo|nso,ve,ts,en
 Mpumalanga|ss,zu,en
 North West|tn,af,en
 Northern Cape|af,tn,en
KR|South Korea|ko|₩|0815 Liberation Day;1003 National Foundation Day;1009 Hangul Day
SS|South Sudan|en,ar|£|0709 Independence Day
ES|Spain|es|€|1012 National Day
 Andalusia|es
 Balearic Islands|ca,es
 Basque Country|eu,es
 Canary Islands|es
 Catalonia|ca,es
 Galicia|gl,es
 Madrid|es
 Navarre|es,eu
 Valencia|ca,es
LK|Sri Lanka|si,ta,en|Rs|0204 Independence Day
 Western Province|si,ta,en
 Central Province|si,ta
 Southern Province|si
 Northern Province|ta
 Eastern Province|ta,si
 North Western Province|si,ta
 North Central Province|si
 Uva Province|si,ta
 Sabaragamuwa Province|si
SD|Sudan|ar,en|SDG|0101 Independence Day
SR|Suriname|nl|$|1125 Independence Day
SE|Sweden|sv|kr|0606 National Day
CH|Switzerland|de,fr,it|CHF|0801 National Day
 German-speaking|de
 French-speaking|fr
 Ticino|it
SY|Syria|ar,ku|£S|0417 Independence Day
TW|Taiwan|zh-TW|NT$|1010 National Day
TJ|Tajikistan|tg,ru|SM|0909 Independence Day
TZ|Tanzania|sw,en|TSh|0426 Union Day;1209 Independence Day
TH|Thailand|th|฿|1205 National Day
TL|Timor-Leste|tet,pt|$|0520 Independence Day
TG|Togo|fr,ee|CFA|0427 Independence Day
TO|Tonga|to,en|T$|1104 National Day
TT|Trinidad and Tobago|en|$|0831 Independence Day
TN|Tunisia|ar,fr|DT|0320 Independence Day
TR|Türkiye|tr|₺|0423 National Sovereignty and Children's Day;1029 Republic Day
 Istanbul|tr
 Southeast Anatolia|tr,ku
TM|Turkmenistan|tk,ru|m|0927 Independence Day
TV|Tuvalu|en|$|1001 Independence Day
UG|Uganda|en,lg,sw|USh|1009 Independence Day
UA|Ukraine|uk|₴|0824 Independence Day
AE|United Arab Emirates|ar,en|AED|1202 National Day
GB|United Kingdom|en|£|
 England|en|0423 St George's Day
 Scotland|en,gd|1130 St Andrew's Day
 Wales|cy,en|0301 St David's Day
 Northern Ireland|en,ga|0317 St Patrick's Day
US|United States|en,es|$|0619 Juneteenth;0704 Independence Day;1111 Veterans Day
 California|en,es,zh,fil
 Florida|en,es,ht
 Hawaii|en,haw
 Louisiana|en,fr
 New York|en,es,zh
 Texas|en,es,vi
UY|Uruguay|es|$|0825 Independence Day
UZ|Uzbekistan|uz,ru|soʻm|0901 Independence Day
VU|Vanuatu|en,fr|VT|0730 Independence Day
VE|Venezuela|es|Bs.|0705 Independence Day
VN|Vietnam|vi|₫|0430 Reunification Day;0902 National Day
YE|Yemen|ar|﷼|0522 Unity Day
ZM|Zambia|en,ny|ZK|1024 Independence Day
ZW|Zimbabwe|en,sn,zu|$|0418 Independence Day`;
  const days = s => (s || '').split(';').filter(Boolean).map(d => ({ md: d.slice(0, 4), name: d.slice(5) }));
  const P = {}; let cur = null;
  for (const line of T.trim().split('\n')) {
    if (line[0] === ' ') { const [name, langs, d] = line.trim().split('|'); cur.regions.push({ name, langs: langs.split(','), days: days(d) }); continue; }
    const [code, name, langs, money, d] = line.split('|');
    P[code] = cur = { code, name, langs: langs.split(','), money, days: days(d), regions: [] };
  }
  S.PLACES = P;
  S.PLACE_LIST = Object.values(P).sort((a, b) => a.name.localeCompare(b.name));
  S.WORLD_LANGS = ['en', 'es', 'fr', 'ar', 'zh', 'ru', 'pt', 'de', 'hi', 'ja'];

  /* Regional, national and international languages for a place, each language listed once. */
  S.placeLangs = (cc, region) => {
    const c = P[cc], r = c && c.regions.find(x => x.name === region), seen = new Set();
    const take = l => l.filter(x => !seen.has(x) && seen.add(x));
    const regional = take(r ? r.langs.filter(x => !(c.langs.includes(x) && r.langs.length > 1 && r.langs.indexOf(x) > 0)) : []);
    return { regional, national: take(c ? c.langs : []), international: take(S.WORLD_LANGS) };
  };

  const TZ = { 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Karachi': 'PK', 'Asia/Dhaka': 'BD', 'Asia/Colombo': 'LK', 'Asia/Kathmandu': 'NP', 'Asia/Katmandu': 'NP', 'Asia/Thimphu': 'BT', 'Indian/Maldives': 'MV', 'Asia/Kabul': 'AF', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Qatar': 'QA', 'Asia/Kuwait': 'KW', 'Asia/Bahrain': 'BH', 'Asia/Muscat': 'OM', 'Asia/Tehran': 'IR', 'Asia/Baghdad': 'IQ', 'Asia/Jerusalem': 'IL', 'Asia/Amman': 'JO', 'Asia/Beirut': 'LB', 'Asia/Damascus': 'SY', 'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Macau': 'MO', 'Asia/Taipei': 'TW', 'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Jakarta': 'ID', 'Asia/Makassar': 'ID', 'Asia/Manila': 'PH', 'Asia/Bangkok': 'TH', 'Asia/Ho_Chi_Minh': 'VN', 'Asia/Saigon': 'VN', 'Asia/Yangon': 'MM', 'Asia/Rangoon': 'MM', 'Asia/Phnom_Penh': 'KH', 'Asia/Vientiane': 'LA', 'Asia/Brunei': 'BN', 'Asia/Almaty': 'KZ', 'Asia/Tashkent': 'UZ', 'Asia/Bishkek': 'KG', 'Asia/Dushanbe': 'TJ', 'Asia/Ashgabat': 'TM', 'Asia/Tbilisi': 'GE', 'Asia/Yerevan': 'AM', 'Asia/Baku': 'AZ', 'Asia/Ulaanbaatar': 'MN', 'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Lisbon': 'PT', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE', 'Europe/Zurich': 'CH', 'Europe/Vienna': 'AT', 'Europe/Warsaw': 'PL', 'Europe/Prague': 'CZ', 'Europe/Budapest': 'HU', 'Europe/Bucharest': 'RO', 'Europe/Sofia': 'BG', 'Europe/Athens': 'GR', 'Europe/Istanbul': 'TR', 'Europe/Kyiv': 'UA', 'Europe/Kiev': 'UA', 'Europe/Moscow': 'RU', 'Europe/Minsk': 'BY', 'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Copenhagen': 'DK', 'Europe/Helsinki': 'FI', 'Europe/Belgrade': 'RS', 'Europe/Zagreb': 'HR', 'Africa/Cairo': 'EG', 'Africa/Lagos': 'NG', 'Africa/Nairobi': 'KE', 'Africa/Johannesburg': 'ZA', 'Africa/Accra': 'GH', 'Africa/Addis_Ababa': 'ET', 'Africa/Casablanca': 'MA', 'Africa/Algiers': 'DZ', 'Africa/Tunis': 'TN', 'Africa/Kampala': 'UG', 'Africa/Dar_es_Salaam': 'TZ', 'Africa/Harare': 'ZW', 'Africa/Lusaka': 'ZM', 'Africa/Kigali': 'RW', 'Africa/Dakar': 'SN', 'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'Pacific/Honolulu': 'US', 'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR', 'America/Argentina/Buenos_Aires': 'AR', 'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL', 'America/Caracas': 'VE', 'America/La_Paz': 'BO', 'America/Jamaica': 'JM', 'America/Port_of_Spain': 'TT', 'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Brisbane': 'AU', 'Australia/Perth': 'AU', 'Australia/Adelaide': 'AU', 'Pacific/Auckland': 'NZ', 'Pacific/Fiji': 'FJ', 'Pacific/Port_Moresby': 'PG', 'Indian/Mauritius': 'MU' };
  /* Best guess from the clock's time zone, then the browser's language region. The person can change it in Settings. */
  S.guessCountry = () => {
    try { const z = TZ[Intl.DateTimeFormat().resolvedOptions().timeZone]; if (z) return z; } catch (e) { /* no Intl */ }
    const m = /-([A-Z]{2})\b/.exec((typeof navigator !== 'undefined' && navigator.language) || ''); return m && P[m[1]] ? m[1] : 'IN';
  };
})(window.SmArt = window.SmArt || {});
