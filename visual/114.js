/* Surah 114 — An-Nas (its own Visual; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg;
  var AYAHS = [
    {
      "n": 1,
      "g": 6231,
      "ar": "قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
      "en": "Say, \"I seek refuge in the Lord of mankind"
    },
    {
      "n": 2,
      "g": 6232,
      "ar": "مَلِكِ ٱلنَّاسِ",
      "en": "The Sovereign of mankind"
    },
    {
      "n": 3,
      "g": 6233,
      "ar": "إِلَٰهِ ٱلنَّاسِ",
      "en": "The God of mankind"
    },
    {
      "n": 4,
      "g": 6234,
      "ar": "مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ",
      "en": "From the evil of the retreating whisperer"
    },
    {
      "n": 5,
      "g": 6235,
      "ar": "ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ",
      "en": "Who whispers [evil] into the breasts of mankind"
    },
    {
      "n": 6,
      "g": 6236,
      "ar": "مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ",
      "en": "From among the jinn and mankind"
    }
  ];

  var SC = {
    /* 1 — seeking refuge: a person walks toward a lit doorway */
    1: function () {
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(46, 11, 180) +
        '<rect y="296" width="640" height="64" fill="#15152e"/>' +
        '<rect x="430" y="140" width="210" height="220" fill="#2a2850"/>' +
        '<rect x="496" y="206" width="70" height="90" rx="4" fill="#ffcf7a"/>' +
        '<path d="M496 296 L420 360 L650 360 L566 296 Z" fill="url(#qvBeam)"/>' +
        lantern(462, 190, 1) +
        '<g class="qv-walk">' + person(0, 296, 104, 'walking') + '</g></svg>';
    },
    /* 2 — The Sovereign: a sun rises over the whole town */
    2: function () {
      var rays = '';
      for (var i = 0; i < 14; i++) rays += '<line x1="0" y1="-96" x2="0" y2="-150" stroke="#ffe0a0" stroke-width="4" stroke-linecap="round" transform="rotate(' + (i * (360 / 14)) + ')"/>';
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvDawn)"/>' + stars(14, 5, 110) +
        '<g class="qv-sunrise"><g class="qv-spin">' + rays + '</g><circle r="80" fill="#ffd27a"/></g>' +
        '<rect y="300" width="640" height="60" fill="#1b1836"/>' + skyline(304, '#1b1836') + '</svg>';
    },
    /* 3 — The God of mankind: a glowing scroll, light falling on the gathered people */
    3: function () {
      var crowd = '';
      for (var i = 0; i < 12; i++) crowd += person(48 + i * 49, 336, 64, 'idle');
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(60, 23, 200) +
        '<path d="M290 160 L350 160 L600 340 L40 340 Z" fill="url(#qvBeam)" class="qv-pulse"/>' +
        '<g transform="translate(320 150)"><circle class="qv-pulse" r="80" fill="url(#qvGlow)"/>' +
        '<rect x="-44" y="-28" width="88" height="56" rx="4" fill="#f3e2b8"/>' +
        '<ellipse cx="-44" cy="0" rx="9" ry="28" fill="#d9bf84"/><ellipse cx="44" cy="0" rx="9" ry="28" fill="#d9bf84"/>' +
        '<g stroke="#a98a4c" stroke-width="2.4" stroke-linecap="round"><line x1="-28" y1="-12" x2="28" y2="-12"/><line x1="-28" y1="0" x2="28" y2="0"/><line x1="-28" y1="12" x2="10" y2="12"/></g></g>' +
        '<rect y="336" width="640" height="24" fill="#15152e"/>' + crowd + '</svg>';
    },
    /* 4 — the retreating whisperer: shadows creep in, the light grows, they retreat */
    4: function () {
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="#0b0a1c"/>' + stars(30, 41, 200) +
        '<rect y="312" width="640" height="48" fill="#120f26"/>' +
        '<g class="qv-flare">' + lantern(320, 246, 3) + '</g>' +
        wisp(40, 170, 1.3, 'qv-retreat-l', 0) + wisp(60, 270, 1.4, 'qv-retreat-l', 1.2) +
        wisp(470, 200, 1.3, 'qv-retreat-r', .6) + wisp(450, 296, 1.4, 'qv-retreat-r', 1.8) + '</svg>';
    },
    /* 5 — whispers in the breasts: a person's chest holds a steady light */
    5: function () {
      var h = 190, y = 336, neck = y - h * 0.4 - h * 0.38, gy = neck + h * 0.38 * 0.25;
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(40, 77, 200) +
        '<rect y="336" width="640" height="24" fill="#15152e"/>' +
        person(320, y, h, 'idle') +
        '<circle class="qv-pulse" cx="320" cy="' + gy + '" r="44" fill="url(#qvGlow)"/><circle cx="320" cy="' + gy + '" r="9" fill="#ffe3a0"/>' +
        wisp(150, 170, 1.2, 'qv-orbit', 0) + wisp(430, 160, 1.2, 'qv-orbit', 1.4) + wisp(120, 280, 1, 'qv-orbit', .7) + wisp(450, 270, 1, 'qv-orbit', 2.1) + '</svg>';
    },
    /* 6 — from among the jinn and mankind: unseen shadows and people, one light between */
    6: function () {
      return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">' + DEFS +
        '<rect width="640" height="360" fill="url(#qvNight)"/>' + stars(44, 99, 200) +
        '<rect y="324" width="640" height="36" fill="#15152e"/>' +
        wisp(20, 190, 1.6, 'qv-drift', 0) + wisp(40, 270, 1.3, 'qv-drift', 1) + wisp(90, 140, 1.1, 'qv-drift', 2) +
        lantern(320, 270, 2.2) +
        person(470, 324, 112, 'idle') + person(530, 324, 98, 'idle') + person(590, 324, 108, 'idle') + '</svg>';
    }
  };

  window.QMVisual.register(114, { nameEn: "An-Nas", ayahs: AYAHS, scenes: SC });
})();
