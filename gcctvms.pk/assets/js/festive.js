// Pakistan festival decorations. main.js loads this file only during a festival, after setting
// <html data-fest="..."> and loading assets/css/festive.css. Colours come from that stylesheet.
(function () {
  var html = document.documentElement;
  var id = html.getAttribute('data-fest');
  var year = +html.getAttribute('data-fest-year') || new Date().getFullYear();
  if (!id || document.querySelector('.fest-banner, .fest-lights')) return;

  // ---------- Artwork (inline SVG, coloured by classes in festive.css) ----------
  function ring(n, off, fn) {
    var s = '';
    for (var i = 0; i < n; i++) s += fn((off + i * 360 / n).toFixed(2), i);
    return s;
  }
  function svg(vb, body, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="' + vb + '" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  var star5 = 'M0-10L2.9-3.1 10.5-3.1 4.4 1.4 6.8 8.7 0 4.3-6.8 8.7-4.4 1.4-10.5-3.1-2.9-3.1Z';

  var ART = {
    snowflake: function (cls) {
      var arm = '<path d="M0 0V-86M0-30l-16-16M0-30l16-16M0-58l-12-12M0-58l12-12" fill="none" class="sw" stroke-width="6" stroke-linecap="round"/>';
      return svg('-100 -100 200 200', ring(6, 0, function (a) { return '<g transform="rotate(' + a + ')">' + arm + '</g>'; }) +
        '<circle r="12" fill="none" class="sa" stroke-width="5"/>', cls || 'fest-motif');
    },
    firework: function (cls) {
      var c = ['sa', 'sb', 'sc'], f = ['fa', 'fb', 'fc'];
      return svg('-100 -100 200 200',
        ring(24, 0, function (a, i) {
          return '<g transform="rotate(' + a + ')"><path d="M0-24V' + (i % 2 ? '-62' : '-78') + '" class="' + c[i % 3] +
            '" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="' + (i % 2 ? -70 : -88) + '" r="4.5" class="' + f[i % 3] + '"/></g>';
        }) + ring(12, 15, function (a, i) { return '<circle cx="0" cy="-14" r="3" class="' + f[i % 3] + '" transform="rotate(' + a + ')"/>'; }) +
        '<circle r="6" class="fw"/>', cls || 'fest-motif');
    },
    islamic: function () {
      var sq = '<rect x="-62" y="-62" width="124" height="124" fill="none" class="sa" stroke-width="3"/>';
      return svg('-100 -100 200 200',
        '<circle r="94" fill="none" class="sa" stroke-width="1.5" stroke-dasharray="2 6"/>' + sq +
        '<g transform="rotate(45)">' + sq + '</g>' +
        '<circle r="50" fill="none" class="sa" stroke-width="1.5"/>' +
        ring(16, 0, function (a) { return '<circle cx="0" cy="-78" r="2.5" class="fa" transform="rotate(' + a + ')"/>'; }) +
        '<path d="M14-36A38 38 0 1 0 14 36A30 30 0 1 1 14-36Z" class="fa"/>' +
        '<path d="' + star5 + '" class="fa" transform="translate(22 -4) scale(1.4)"/>', 'fest-motif still');
    },
    // Crescent and star of the national flag
    pakistan: function () {
      return svg('-100 -100 200 200',
        '<circle r="94" fill="none" class="sw" stroke-width="1.5" stroke-dasharray="2 6"/>' +
        '<path d="M-4-62A62 62 0 1 0 56 28A54 54 0 1 1-4-62Z" class="fw"/>' +
        '<path d="' + star5 + '" class="fw" transform="translate(28 -28) rotate(20) scale(2.3)"/>', 'fest-motif still');
    },
    // Mosque skyline under the moon
    mosque: function () {
      return svg('-100 -100 200 200',
        '<circle r="94" fill="none" class="sa" stroke-width="1.5" stroke-dasharray="2 6"/>' +
        '<path d="M-8-84A20 20 0 1 0 11-55A17 17 0 1 1-8-84Z" class="fa"/>' +
        '<path d="M-40 60V14C-40-8-14-18 0-36C14-18 40-8 40 14V60Z" class="fa"/>' +
        '<path d="M-11 60V36Q0 18 11 36V60Z" class="fp"/>' +
        [-62, 62].map(function (x) {
          return '<path d="M' + (x - 7) + ' 60V-14H' + (x + 7) + 'V60ZM' + (x - 10) + '-14H' + (x + 10) + 'V-20H' + (x - 10) + 'ZM' + (x - 7) + '-22Q' + x + '-32 ' + x + '-46Q' + x + '-32 ' + (x + 7) + '-22Z" class="fc"/>';
        }).join('') + '<path d="M-78 62H78" class="sa" stroke-width="4" stroke-linecap="round"/>', 'fest-motif still');
    },
    // Hanging ornaments: a string from the top, then the ornament
    lantern: function (len) {
      return svg('0 0 60 ' + (len + 96),
        '<path d="M30 0V' + (len + 6) + '" class="sa" stroke-width="1.5"/>' +
        '<g transform="translate(0 ' + len + ')"><rect x="20" y="4" width="20" height="8" rx="2" class="fa"/>' +
        '<ellipse cx="30" cy="38" rx="26" ry="28" class="fl"/>' +
        '<path d="M30 10V66M16 14Q8 38 16 62M44 14Q52 38 44 62" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="2"/>' +
        '<ellipse cx="22" cy="28" rx="5" ry="10" fill="rgba(255,255,255,.28)"/>' +
        '<rect x="20" y="64" width="20" height="8" rx="2" class="fa"/>' +
        '<path d="M26 72V92M30 72V96M34 72V92" class="sa" stroke-width="2" stroke-linecap="round"/></g>');
    },
    // Ramadan lantern (fanoos)
    fanoos: function (len) {
      return svg('0 0 60 ' + (len + 92),
        '<path d="M30 0V' + (len + 4) + '" class="sa" stroke-width="1.5"/><g transform="translate(0 ' + len + ')">' +
        '<circle cx="30" cy="7" r="5" fill="none" class="sa" stroke-width="2.5"/><path d="M12 30Q15 14 30 12Q45 14 48 30Z" class="fa"/>' +
        '<path d="M10 30H50L44 70H16Z" class="fl" opacity=".92"/><path d="M22 66V48Q30 34 38 48V66Z" fill="#fff3c4"/>' +
        '<path d="M10 30H50M20 30L23 70M40 30L37 70" class="sa" stroke-width="2" fill="none"/><path d="M14 70H46L42 78H18Z" class="fa"/></g>');
    },
    moonstar: function (len) {
      return svg('0 0 60 ' + (len + 64),
        '<path d="M30 0V' + (len + 10) + '" class="sa" stroke-width="1.5"/><g transform="translate(30 ' + (len + 34) + ')">' +
        '<path d="M2-25A25 25 0 1 0 24 10A21 21 0 1 1 2-25Z" class="fl"/><path d="' + star5 + '" class="fa" transform="translate(9 -8) rotate(20) scale(.95)"/></g>');
    },
    bauble: function (len) {
      return svg('0 0 60 ' + (len + 76),
        '<path d="M30 0V' + (len + 4) + '" class="sa" stroke-width="1.5"/>' +
        '<g transform="translate(0 ' + len + ')"><rect x="23" y="2" width="14" height="10" rx="2" class="fa"/>' +
        '<circle cx="30" cy="40" r="28" class="fl"/>' +
        '<path d="M3 40Q30 52 57 40" fill="none" class="sa" stroke-width="4"/>' +
        '<ellipse cx="20" cy="28" rx="7" ry="10" fill="rgba(255,255,255,.35)" transform="rotate(-25 20 28)"/></g>');
    },
    star: function (len) {
      return svg('0 0 60 ' + (len + 60),
        '<path d="M30 0V' + (len + 8) + '" class="sa" stroke-width="1.5"/>' +
        '<g transform="translate(30 ' + (len + 30) + ')"><circle r="24" class="fa" opacity=".25"/>' +
        '<path d="' + star5 + '" class="fa" transform="scale(2.6)"/></g>');
    },
    tree: function (cls) {
      return svg('0 0 32 32', '<path d="M16 6L25 18H20L27 27H5L12 18H7Z" fill="#3FA34D"/><rect x="14" y="27" width="4" height="4" fill="#8B5A2B"/>' +
        '<path d="' + star5 + '" class="fa" transform="translate(16 6) scale(.55)"/>' +
        '<circle cx="13" cy="20" r="1.5" fill="#E5383B"/><circle cx="19" cy="23" r="1.5" class="fa"/><circle cx="17" cy="15" r="1.3" fill="#E5383B"/>', cls);
    },
    crescentIco: function (cls) {
      return svg('-16 -16 32 32', '<path d="M0-13A13 13 0 1 0 12 5A11 11 0 1 1 0-13Z" class="fa"/>' +
        '<path d="' + star5 + '" class="fa" transform="translate(6 -5) scale(.5)"/>', cls);
    },
    pkIco: function (cls) {
      return svg('0 0 32 22', '<rect width="32" height="22" rx="2" fill="#fff"/><path d="M8 0H30a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H8Z" fill="#01411C"/>' +
        '<path d="M21 4.2A7 7 0 1 0 26.6 14.6A6 6 0 1 1 21 4.2Z" fill="#fff"/>' +
        '<path d="' + star5 + '" fill="#fff" transform="translate(24 7.4) rotate(20) scale(.24)"/>', cls);
    },
    quillIco: function (cls) {
      return svg('0 0 32 32', '<path d="M28 3C16 4 9 11 7 23L4 29" fill="none" class="sa" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M28 3C29 14 21 22 8 22C9 12 16 5 28 3Z" class="fa"/><path d="M24 7C16 11 12 16 8 22" fill="none" class="sw" stroke-width="1.3"/>', cls);
    },
    sparkleIco: function (cls) { return ART.firework(cls); }
  };

  // ---------- Each occasion's look ----------
  var FEST = {
    christmas: { icon: 'tree', motif: 'snowflake', small: true, hang: 'bauble', fx: 'snow',
      words: [['en', 'Merry Christmas'], ['ur', 'کرسمس مبارک'], ['en', 'Season’s Greetings']],
      text: 'Merry Christmas and season’s greetings from GCCTVMS Pakistan.' },
    quaid: { icon: 'pkIco', motif: 'pakistan', small: false, hang: 'star', fx: 'star',
      words: [['en', 'Quaid-e-Azam Day'], ['ur', 'یومِ قائدِ اعظم'], ['en', 'Merry Christmas to all celebrating']],
      text: 'Remembering Quaid-e-Azam Muhammad Ali Jinnah on 25 December, and Merry Christmas to all celebrating.' },
    newyear: { icon: 'sparkleIco', motif: 'firework', small: true, hang: 'star', fx: 'confetti',
      words: [['en', 'Happy New Year ' + year], ['ur', 'نیا سال مبارک']],
      text: 'Happy New Year ' + year + ' from GCCTVMS Pakistan.' },
    ramadan: { icon: 'crescentIco', motif: 'mosque', small: false, hang: 'fanoos', fx: 'spark',
      words: [['en', 'Ramadan Mubarak'], ['ur', 'رمضان مبارک']],
      text: 'Ramadan Mubarak from GCCTVMS Pakistan.' },
    eidfitr: { icon: 'crescentIco', motif: 'islamic', small: false, hang: 'moonstar', fx: 'star',
      words: [['en', 'Eid Mubarak'], ['ur', 'عید الفطر مبارک']],
      text: 'Eid Mubarak from GCCTVMS Pakistan.' },
    pakistanday: { icon: 'pkIco', motif: 'pakistan', small: false, hang: 'moonstar', fx: 'confetti',
      words: [['en', 'Happy Pakistan Day'], ['ur', 'یومِ پاکستان مبارک'], ['en', '23 March']],
      text: 'Happy Pakistan Day, 23 March, from GCCTVMS Pakistan.' },
    eidadha: { icon: 'crescentIco', motif: 'mosque', small: false, hang: 'moonstar', fx: 'star',
      words: [['en', 'Eid al-Adha Mubarak'], ['ur', 'عید الاضحیٰ مبارک']],
      text: 'Eid al-Adha Mubarak from GCCTVMS Pakistan.' },
    independence: { icon: 'pkIco', motif: 'pakistan', small: false, hang: 'moonstar', fx: 'confetti',
      words: [['en', 'Happy Independence Day'], ['ur', 'جشنِ آزادی مبارک'], ['ur', 'پاکستان زندہ باد'], ['en', '1947–' + year]],
      text: 'Happy Independence Day, 14 August, from GCCTVMS Pakistan. Pakistan Zindabad!' },
    milad: { icon: 'crescentIco', motif: 'mosque', small: false, hang: 'fanoos', fx: 'spark',
      words: [['en', 'Eid Milad-un-Nabi Mubarak'], ['ur', 'عید میلاد النبی ﷺ مبارک']],
      text: 'Eid Milad-un-Nabi Mubarak from GCCTVMS Pakistan.' },
    defence: { icon: 'pkIco', motif: 'pakistan', small: false, hang: 'star', fx: 'star',
      words: [['en', 'Defence Day'], ['ur', 'یومِ دفاع پاکستان'], ['en', '6 September']],
      text: 'Defence Day, 6 September. Honouring those who keep Pakistan safe.' },
    iqbal: { icon: 'quillIco', motif: 'islamic', small: false, hang: 'star', fx: 'spark',
      words: [['en', 'Iqbal Day'], ['ur', 'یومِ اقبال'], ['en', '9 November']],
      text: 'Iqbal Day, 9 November. Remembering Allama Muhammad Iqbal.' }
  };
  var f = FEST[id];
  if (!f) return;

  // Greeting strip (visitors can close it; it stays closed for this festival)
  var key = 'gcctvms-fest-' + id + '-' + year, closed = false;
  try { closed = localStorage.getItem(key) === 'closed'; } catch (e) {}
  if (!closed) {
    var bar = document.createElement('div');
    bar.className = 'fest-banner';
    bar.setAttribute('role', 'note');
    // Icon, the greeting in English and Urdu, then who we are and how to reach us
    var greet = f.words.map(function (w) { return '<span lang="' + w[0] + '"' + (w[0] === 'ur' ? ' dir="rtl"' : '') + '>' + w[1] + '</span>'; }).join('<i aria-hidden="true">·</i>');
    var group = '<span class="fest-greet">' + ART[f.icon]('fest-ico') + greet + '</span>' +
      '<span class="fest-info">24/7 CCTV monitoring by GCCTVMS</span>' +
      '<a class="fest-info" href="tel:+923418040054">+92 341 8040054</a>';
    bar.setAttribute('aria-label', f.text);
    // On phones the row scrolls like a ticker, so it is repeated once to loop smoothly
    bar.innerHTML = '<div class="fest-wrap"><div class="fest-row"><div class="fest-track"><div class="fest-group">' + group +
      '</div><div class="fest-group fest-dup" aria-hidden="true">' + group.replace('href="tel:', 'tabindex="-1" href="tel:') +
      '</div></div></div><button class="fest-x" type="button" aria-label="Close greeting">×</button></div>';
    var top = document.querySelector('.topbar');
    document.body.insertBefore(bar, top || document.body.firstChild);
    bar.querySelector('.fest-x').addEventListener('click', function () {
      bar.remove();
      try { localStorage.setItem(key, 'closed'); } catch (e) {}
    });
  }

  // Lights under the header
  var header = document.getElementById('header');
  if (header) {
    var lights = document.createElement('div');
    lights.className = 'fest-lights';
    lights.setAttribute('aria-hidden', 'true');
    lights.innerHTML = '<i></i><i></i><i></i>';
    header.insertBefore(lights, header.firstChild);
  }

  // Hero: motif, hanging ornaments and particles
  var hero = document.querySelector('.hero, .page-hero');
  if (hero) {
    var deco = document.createElement('div');
    deco.className = 'fest-hero';
    deco.setAttribute('aria-hidden', 'true');
    var h = ART[f.motif]() + (f.small ? ART[f.motif]().replace('class="fest-motif', 'class="fest-motif small') : '');
    [[64, 50, 'side'], [77, 100, 'side'], [90, 30, '']].forEach(function (p, i) {
      h += '<div class="fest-hang ' + p[2] + '" style="left:' + p[0] + '%;animation-delay:-' + (i * 1.4) + 's;animation-duration:' +
        (3.8 + i * 0.5) + 's">' + ART[f.hang](p[1]) + '</div>';
    });
    for (var i = 0; i < 14; i++) {
      h += '<span class="fest-p ' + f.fx + '" style="left:' + (3 + i * 7) + '%;animation-duration:' + (7 + (i * 37) % 6) +
        's;animation-delay:' + ((i * 1.3) % 7).toFixed(1) + 's"></span>';
    }
    deco.innerHTML = h;
    hero.insertBefore(deco, hero.firstChild);
  }
})();
