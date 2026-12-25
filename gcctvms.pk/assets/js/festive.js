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
    // Mazar-e-Quaid, Karachi, seen corner-on as in photographs: the great plain dome on its drum with
    // lattice windows, sloping marble walls with raised corners, and tall arches with copper grilles
    mazar: function () {
      var rows = '', i, t;
      for (i = 1; i < 17; i++) { // courses of marble, running to each side from the near corner
        t = i / 17;
        rows += 'M' + (134 - 34 * t).toFixed(0) + ' ' + (428 + 277 * t).toFixed(0) + 'L484 ' + (412 + 363 * t).toFixed(0) +
          'L' + (836 + 26 * t).toFixed(0) + ' ' + (430 + 270 * t).toFixed(0);
      }
      var win = [[302, 384], [327, 381], [356, 379], [612, 379], [641, 381], [665, 384]].map(function (w) {
        return '<path d="M' + (w[0] - 9) + ' ' + (w[1] + 24) + 'V' + (w[1] - 10) + 'a9 13 0 0 1 18 0V' + (w[1] + 24) + 'Z" fill="#8d6a35"/>' +
          '<path d="M' + (w[0] - 9) + ' ' + (w[1] + 2) + 'h18M' + (w[0] - 9) + ' ' + (w[1] + 13) + 'h18M' + w[0] + ' ' + (w[1] - 22) + 'v46" stroke="#f3e2b4" stroke-width="2"/>';
      }).join('');
      var left = 'M296 533C268 575 246 655 240 730L338 749C334 660 322 575 296 533Z';
      var right = 'M670 533C646 575 634 660 630 746L724 727C718 655 698 575 670 533Z';
      function grad(id, x2, y2, a, b, c) {
        return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '"><stop offset="0" stop-color="' + a +
          '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>';
      }
      return svg('0 90 968 780',
        '<defs>' + grad('mzDome', 1, .35, '#fffdf6', '#efe8d8', '#a9a898') + grad('mzL', 0, 1, '#f4eee0', '#fbf6ea', '#fff3cf') +
        grad('mzR', 0, 1, '#c3bfae', '#d2ccb8', '#e8d8a8') + grad('mzC', 0, 1, '#5a1d16', '#8f3a27', '#d98a45') + '</defs>' +
        // Terrace
        '<path d="M0 742L484 846L968 738L484 660Z" fill="#ece5d3"/><path d="M0 742L484 846L968 738V880H0Z" fill="#b9b5a3"/><path d="M0 742L484 846V880H0Z" fill="#e2dccb"/>' +
        '<path d="M48 712L484 806L920 708L484 640Z" fill="#f6f0e0"/>' +
        '<path d="M48 712L484 806V826L48 730Z" fill="#ded7c4"/><path d="M484 806L920 708V726L484 826Z" fill="#aba793"/>' +
        // Drum and dome
        '<path d="M485 138V106" stroke="#e3c36b" stroke-width="4"/>' +
        '<path d="M265 316L300 285H670L704 316V430H265Z" fill="url(#mzDome)"/>' + win +
        '<path d="M267 318C268 215 365 136 485 136C605 136 702 215 702 318Q485 286 267 318Z" fill="url(#mzDome)"/>' +
        '<path d="M267 318Q485 286 702 318" fill="none" stroke="#8f8a76" stroke-width="3.5"/>' +
        '<path d="M290 245Q485 212 680 245M337 190Q485 164 633 190" fill="none" stroke="#8f8a76" stroke-width="1.5" opacity=".45"/>' +
        // Walls with raised corners
        '<path d="M135 392L209 390V428L403 414V375L484 367V775L100 705Z" fill="url(#mzL)"/>' +
        '<path d="M484 367L566 375V414L762 430V392L835 397L862 700L484 775Z" fill="url(#mzR)"/>' +
        '<path d="' + rows + '" fill="none" stroke="#7d7763" stroke-width="2" stroke-dasharray="26 3" opacity=".38"/>' +
        '<path d="M484 367V775" stroke="#8f8a76" stroke-width="2.5"/>' +
        // Arches with copper grilles
        '<path d="' + left + right + '" fill="url(#mzC)" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round"/>' +
        '<path d="M271 590V733M296 545V738M318 590V742M256 640L329 645M248 690L333 700M650 590V740M672 545V737M696 590V731M638 645L710 640M633 700L718 690" stroke="#e9b36a" stroke-width="2.5" opacity=".7"/>',
        'fest-motif mazar');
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
    star: function (len) {
      return svg('0 0 60 ' + (len + 60),
        '<path d="M30 0V' + (len + 8) + '" class="sa" stroke-width="1.5"/>' +
        '<g transform="translate(30 ' + (len + 30) + ')"><circle r="24" class="fa" opacity=".25"/>' +
        '<path d="' + star5 + '" class="fa" transform="scale(2.6)"/></g>');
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
    quaid: { icon: 'pkIco', motif: 'mazar', small: false, hang: 'moonstar', fx: 'star',
      words: [['en', 'Quaid-e-Azam Day, 25 December'], ['ur', 'یومِ قائدِ اعظم'], ['en', 'Unity, Faith, Discipline'], ['ur', 'ایمان، اتحاد، نظم']],
      text: 'Quaid-e-Azam Day, 25 December. Remembering Muhammad Ali Jinnah, founder of Pakistan. Unity, Faith, Discipline.' },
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
      '<a class="fest-info" href="https://cal.com/mudassirali/30min" target="_blank" rel="noopener">Schedule a Call</a>';
    bar.setAttribute('aria-label', f.text);
    // On phones the row scrolls like a ticker, so it is repeated once to loop smoothly
    bar.innerHTML = '<div class="fest-wrap"><div class="fest-row"><div class="fest-track"><div class="fest-group">' + group +
      '</div><div class="fest-group fest-dup" aria-hidden="true">' + group.replace('<a ', '<a tabindex="-1" ') +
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
