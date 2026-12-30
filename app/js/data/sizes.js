/* Export sizes: id | name | group | width | height | unit | dots per inch (for real-world units). */
(function (S) {
  const T = `
ig-post|Instagram post|Social|1080|1080|px
ig-portrait|Instagram portrait|Social|1080|1350|px
ig-story|Story, reel or status|Social|1080|1920|px
wa-status|WhatsApp status|Social|1080|1920|px
wa-dp|WhatsApp profile photo|Social|800|800|px
wa-channel|WhatsApp or Telegram post|Social|1280|1280|px
fb-post|Facebook post|Social|1200|1200|px
fb-link|Facebook link image|Social|1200|630|px
fb-cover|Facebook cover|Social|1640|624|px
fb-event|Facebook event|Social|1920|1005|px
x-post|X post|Social|1600|900|px
x-header|X header|Social|1500|500|px
li-post|LinkedIn post|Social|1200|1200|px
li-banner|LinkedIn banner|Social|1584|396|px
yt-thumb|YouTube thumbnail|Social|1280|720|px
yt-banner|YouTube channel art|Social|2560|1440|px
pin|Pinterest pin|Social|1000|1500|px
gb-post|Google Business post|Social|1200|900|px
card-5x7|Greeting card 5 × 7 in|Cards|5|7|in|300
card-5x7l|Greeting card 7 × 5 in|Cards|7|5|in|300
card-6x4|Postcard 6 × 4 in|Cards|6|4|in|300
photo-4x6|Photo print 4 × 6 in|Cards|4|6|in|300
photo-8x10|Photo print 8 × 10 in|Cards|8|10|in|250
card-visiting|Visiting card 90 × 54 mm|Cards|90|54|mm|400
card-us|Business card 3.5 × 2 in|Cards|3.5|2|in|400
idcard|ID card 54 × 86 mm|Cards|54|86|mm|400
badge|Name badge 90 × 60 mm|Cards|90|60|mm|400
gift-tag|Gift tag 2 × 3.5 in|Cards|2|3.5|in|400
sticker|Round or square sticker 3 in|Cards|3|3|in|400
label|Product label 4 × 2 in|Cards|4|2|in|400
bookmark|Bookmark 2 × 6 in|Cards|2|6|in|350
a6|A6 flyer|Print|105|148|mm|300
a5|A5 flyer|Print|148|210|mm|300
a5l|A5 landscape|Print|210|148|mm|300
a4|A4 poster|Print|210|297|mm|250
a4l|A4 landscape|Print|297|210|mm|250
a3|A3 poster|Print|297|420|mm|200
a3l|A3 landscape|Print|420|297|mm|200
a2|A2 poster|Print|420|594|mm|150
a1|A1 poster|Print|594|841|mm|110
letter|US Letter|Print|8.5|11|in|250
letterl|US Letter landscape|Print|11|8.5|in|250
tabloid|Tabloid 11 × 17 in|Print|11|17|in|200
dl|DL flyer|Print|99|210|mm|300
menu-tall|Tall menu 4.25 × 11 in|Print|4.25|11|in|300
flex-3x2|Flex banner 3 × 2 ft|Banners|3|2|ft|100
flex-4x3|Flex banner 4 × 3 ft|Banners|4|3|ft|90
flex-6x3|Flex banner 6 × 3 ft|Banners|6|3|ft|80
flex-6x4|Flex banner 6 × 4 ft|Banners|6|4|ft|80
flex-8x4|Flex banner 8 × 4 ft|Banners|8|4|ft|72
flex-10x5|Flex banner 10 × 5 ft|Banners|10|5|ft|60
flex-12x4|Flex banner 12 × 4 ft|Banners|12|4|ft|50
flex-3x6|Vertical banner 3 × 6 ft|Banners|3|6|ft|80
flex-4x6|Vertical banner 4 × 6 ft|Banners|4|6|ft|80
standee|Roll-up standee 2.5 × 6 ft|Banners|2.5|6|ft|90
standee-l|Roll-up standee 80 × 200 cm|Banners|80|200|cm|80
hoarding-20x10|Hoarding 20 × 10 ft|Banners|20|10|ft|32
hoarding-40x20|Hoarding 40 × 20 ft|Banners|40|20|ft|16
arch-20x4|Arch banner 20 × 4 ft|Banners|20|4|ft|32
board-6x3|Shop board 6 × 3 ft|Boards|6|3|ft|80
board-8x3|Shop board 8 × 3 ft|Boards|8|3|ft|72
board-8x4|Shop board 8 × 4 ft|Boards|8|4|ft|72
board-10x3|Shop board 10 × 3 ft|Boards|10|3|ft|60
board-10x4|Shop board 10 × 4 ft|Boards|10|4|ft|60
board-12x3|Shop board 12 × 3 ft|Boards|12|3|ft|50
board-12x4|Shop board 12 × 4 ft|Boards|12|4|ft|50
board-15x4|Shop board 15 × 4 ft|Boards|15|4|ft|42
board-16x5|Shop board 16 × 5 ft|Boards|16|5|ft|40
board-20x5|Shop board 20 × 5 ft|Boards|20|5|ft|32
board-3x4|Side or pole sign 3 × 4 ft|Boards|3|4|ft|90
board-2x2|Projecting sign 2 × 2 ft|Boards|2|2|ft|120
plate-24x12|Office name plate 24 × 12 in|Boards|24|12|in|120
plate-12x6|Door plate 12 × 6 in|Boards|12|6|in|200
notice-12x18|Notice sign 12 × 18 in|Boards|12|18|in|150
web-hero|Website banner|Screens|1920|800|px
web-lead|Leaderboard ad 728 × 90|Screens|1456|180|px
web-rect|Medium ad 300 × 250|Screens|1200|1000|px
web-sky|Skyscraper ad 160 × 600|Screens|640|2400|px
email|Email header|Screens|1200|400|px
tv|TV or LED screen|Screens|1920|1080|px
tv-4k|4K screen|Screens|3840|2160|px
led-v|Vertical digital sign|Screens|1080|1920|px
slide|Presentation 16:9|Screens|1920|1080|px
phone|Phone wallpaper|Screens|1080|2400|px
desk|Desktop wallpaper|Screens|2560|1440|px
tshirt|T-shirt print 12 × 16 in|Gifts|12|16|in|200
mug|Mug wrap 8.5 × 3.5 in|Gifts|8.5|3.5|in|300
cushion|Cushion 16 × 16 in|Gifts|16|16|in|150
keychain|Key ring 2 × 2 in|Gifts|2|2|in|400
frame-12x18|Photo frame 12 × 18 in|Gifts|12|18|in|180
calendar|Wall calendar 13 × 19 in|Gifts|13|19|in|170`;
  const IN = { px: 0, in: 1, ft: 12, mm: 1 / 25.4, cm: 1 / 2.54 };
  const SIZES = T.trim().split('\n').map(l => {
    const [id, name, group, w, h, unit, dpi] = l.split('|');
    return { id, name, group, w: +w, h: +h, unit, dpi: +dpi || 96 };
  });
  const BY = Object.fromEntries(SIZES.map(s => [s.id, s]));
  S.SIZES = SIZES; S.SIZE_GROUPS = [...new Set(SIZES.map(s => s.group))];
  S.size = id => BY[id];
  /* A size the person made joins the list for this visit. */
  S.addSize = s => { if (!BY[s.id]) { BY[s.id] = s; SIZES.push(s); } return BY[s.id]; };
  S.UNITS = Object.keys(IN);
  /* Pixels to export at, with the printer's bleed when asked. */
  S.sizePx = (s, scale = 1) => { const k = s.unit === 'px' ? 1 : IN[s.unit] * s.dpi; return { w: Math.round(s.w * k * scale), h: Math.round(s.h * k * scale) }; };
  S.sizeInches = s => (s.unit === 'px' ? { w: s.w / 96, h: s.h / 96 } : { w: s.w * IN[s.unit], h: s.h * IN[s.unit] });
  /* Working size on the canvas: real sizes are scaled to a comfortable number of pixels, shape unchanged. */
  S.sizeDoc = s => { const p = S.sizePx(s), long = Math.max(p.w, p.h), k = s.unit === 'px' && long <= 2600 ? 1 : 1600 / long; return { w: Math.round(p.w * k), h: Math.round(p.h * k) }; };
  S.sizeLabel = s => (s.unit === 'px' ? `${s.w} × ${s.h} px` : `${s.w} × ${s.h} ${s.unit}`);
  S.customSize = (w, h, unit, dpi) => ({ id: `custom-${w}x${h}${unit}`, name: `Custom ${w} × ${h} ${unit}`, group: 'Custom', w: +w, h: +h, unit, dpi: +dpi || (unit === 'ft' ? 60 : unit === 'px' ? 96 : 300) });
  /* Handy bundles for "download all". */
  S.SIZE_SETS = [
    { id: 'social', name: 'All social sizes', ids: SIZES.filter(s => s.group === 'Social').map(s => s.id) },
    { id: 'whatsapp', name: 'WhatsApp set', ids: ['wa-status', 'wa-dp', 'wa-channel'] },
    { id: 'print', name: 'Print set', ids: ['a6', 'a5', 'a4', 'a3', 'card-5x7'] },
    { id: 'banners', name: 'Banner set', ids: SIZES.filter(s => s.group === 'Banners').map(s => s.id) },
    { id: 'boards', name: 'Shop board set', ids: SIZES.filter(s => s.group === 'Boards').map(s => s.id) },
    { id: 'screens', name: 'Screen and web set', ids: SIZES.filter(s => s.group === 'Screens').map(s => s.id) },
    { id: 'business', name: 'Business starter set', ids: ['board-10x4', 'flex-6x3', 'standee', 'card-visiting', 'a5', 'ig-post', 'wa-dp', 'fb-cover', 'gb-post'] },
    { id: 'all', name: 'Every size', ids: SIZES.map(s => s.id) }
  ];
})(window.SmArt = window.SmArt || {});
