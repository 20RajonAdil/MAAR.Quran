/* Surah 113 — Al-Falaq (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6226,
      "ar": "قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ",
      "en": "Say, \"I seek refuge in the Lord of daybreak"
    },
    {
      "n": 2,
      "g": 6227,
      "ar": "مِن شَرِّ مَا خَلَقَ",
      "en": "From the evil of that which He created"
    },
    {
      "n": 3,
      "g": 6228,
      "ar": "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
      "en": "And from the evil of darkness when it settles"
    },
    {
      "n": 4,
      "g": 6229,
      "ar": "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ",
      "en": "And from the evil of the blowers in knots"
    },
    {
      "n": 5,
      "g": 6230,
      "ar": "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      "en": "And from the evil of an envier when he envies"
    }
  ];

  var SC = {
    /* 1 — Lord of daybreak: the night splits and the first light rises over the town */
    1: function () {
      var rays = '';
      for (var i = 0; i < 14; i++) rays += '<line x1="0" y1="-96" x2="0" y2="-150" stroke="#ffe0a0" stroke-width="4" stroke-linecap="round" transform="rotate(' + (i * (360 / 14)) + ')"/>';
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvDawn)"/>' +
        '<g class="qv-sunrise"><g class="qv-spin">' + rays + '</g><circle r="80" fill="#ffd27a"/></g>' +
        '<rect y="300" width="640" height="60" fill="#1b1836"/>' + skyline(304, '#1b1836') +
        '<rect class="qv-dayfade" width="640" height="360" fill="#0b1030"/>' + '</svg>';
    },
    /* 2 — the evil of what He created: unseen shadows around, people gathered in one light */
    2: function () {
      var crowd = '';
      for (var i = 0; i < 5; i++) crowd += person(250 + i * 36, 330, 62, 'idle');
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(44, 31, 200) +
        '<rect y="330" width="640" height="30" fill="#15152e"/>' +
        lantern(320, 250, 2.4) +
        wisp(40, 160, 1.3, 'qv-orbit', 0) + wisp(470, 150, 1.3, 'qv-orbit', 1.2) + wisp(60, 280, 1.1, 'qv-orbit', .6) + wisp(500, 270, 1.1, 'qv-orbit', 1.8) +
        crowd + '</svg>';
    },
    /* 3 — the evil of darkness when it settles: night comes down over the town */
    3: function () {
      var lamps = '';
      [90, 210, 300, 390, 520].forEach(function (x, i) { lamps += '<circle class="qv-lamp" cx="' + x + '" cy="' + (318 + (i % 2) * 6) + '" r="5" fill="#ffd98a" style="animation-delay:' + (2 + i * .5) + 's"/>'; });
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvDawn)"/>' +
        '<rect y="300" width="640" height="60" fill="#1b1836"/>' + skyline(304, '#1b1836') +
        '<g class="qv-curtain"><rect width="640" height="360" fill="#070a22" opacity=".9"/>' + stars(60, 8, 220) +
        '<path d="M540 70 a40 40 0 1 0 30 66 a32 32 0 1 1 -30 -66z" fill="#f1e6bf"/></g>' + lamps + '</svg>';
    },
    /* 4 — the blowers in knots: a knotted rope, light settling on it, shadows leaving */
    4: function () {
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="#0b0a1c"/>' + stars(34, 61, 200) +
        '<rect y="312" width="640" height="48" fill="#120f26"/>' +
        '<path d="M250 150 L390 150 L520 330 L120 330 Z" fill="url(#qvBeam)" class="qv-pulse"/>' +
        '<path d="M50 240 C 120 220, 190 260, 260 240 S 400 220, 470 240 S 560 255, 590 240" fill="none" stroke="#c9a66b" stroke-width="9" stroke-linecap="round"/>' +
        '<g fill="#a07f45" stroke="#e3c286" stroke-width="3"><circle cx="260" cy="240" r="15"/><circle cx="470" cy="240" r="15"/></g>' +
        '<g class="qv-flare">' + lantern(320, 120, 1.6) + '</g>' +
        wisp(70, 190, 1.2, 'qv-retreat-l', 0) + wisp(430, 175, 1.2, 'qv-retreat-r', .8) + wisp(120, 285, 1.1, 'qv-retreat-l', 1.6) + '</svg>';
    },
    /* 5 — the envier when he envies: one person's light is guarded from a shadow cast across */
    5: function () {
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(40, 83, 200) +
        '<rect y="324" width="640" height="36" fill="#15152e"/>' +
        '<circle class="qv-pulse" cx="190" cy="245" r="100" fill="none" stroke="#ffd98a" stroke-width="3" opacity=".7"/>' +
        lantern(120, 290, 1.6) + person(200, 324, 120, 'idle') +
        person(500, 324, 120, 'idle') +
        wisp(420, 200, 1.5, 'qv-drift', 0) + wisp(470, 140, 1.2, 'qv-drift', 1.5) + wisp(330, 250, 1.1, 'qv-retreat-r', .5) + '</svg>';
    }
  };

  window.QMVisual.register(113, { nameEn: "Al-Falaq", ayahs: AYAHS, scenes: SC });
})();
