/* Surah 106 — Quraysh (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
  var AYAHS = [
    {
      "n": 1,
      "g": 6194,
      "ar": "لِإِيلَٰفِ قُرَيۡشٍ",
      "en": "For the accustomed security of the Quraysh"
    },
    {
      "n": 2,
      "g": 6195,
      "ar": "إِۦلَٰفِهِمۡ رِحۡلَةَ ٱلشِّتَآءِ وَٱلصَّيۡفِ",
      "en": "Their accustomed security [in] the caravan of winter and summer"
    },
    {
      "n": 3,
      "g": 6196,
      "ar": "فَلۡيَعۡبُدُواْ رَبَّ هَٰذَا ٱلۡبَيۡتِ",
      "en": "Let them worship the Lord of this House"
    },
    {
      "n": 4,
      "g": 6197,
      "ar": "ٱلَّذِيٓ أَطۡعَمَهُم مِّن جُوعࣲ وَءَامَنَهُم مِّنۡ خَوۡفِۭ",
      "en": "Who has fed them, [saving them] from hunger and made them safe, [saving them] from fear"
    }
  ];

  var DUNES = '<path d="M0 318 Q 140 262 300 306 T 640 290 V360 H0Z" fill="#6a4a42"/><path d="M0 340 Q 200 300 400 334 T 640 326 V360 H0Z" fill="#3a2a3a"/>';
  function bowl(x, y, s) { return at(x, y, '<path d="M-22 0 H22 q-4 16 -22 16 q-18 0 -22 -16z" fill="#8a5a30"/><g fill="#5a2f18"><circle cx="-10" cy="-4" r="7"/><circle cx="3" cy="-7" r="7"/><circle cx="14" cy="-3" r="6"/></g>', s); }
  var SC = {
    /* 1 — the accustomed security of Quraysh: a calm town at night, its people at ease */
    1: function () { return svg(T.town(3)); },
    /* 2 — the caravan of winter and summer: a sun that travels the sky over a caravan on the road */
    2: function () {
      return svg('<rect width="640" height="360" fill="url(#qvDawn)"/>' + mv(sunDisc(60, 200, 40), 520, -70, 22, { loop: true, alt: true, ease: 'ease-in-out' }) + cloud(260, 190, 1, 100, 18) + DUNES +
        mv(camel(-60, 338, .8, 1) + camel(-180, 340, .72, 1) + camel(-300, 338, .78, 1) + camel(-420, 340, .74, 1), 1100, 0, 30, { loop: true }));
    },
    /* 3 — the Lord of this House: only the word, with the people gathered under a night sky */
    3: function () {
      var c = '';
      for (var i = 0; i < 10; i++) c += person(50 + i * 60, 336, 58, 'idle');
      return svg(NIGHT + stars(60, 6, 210) + mv(moonDisc(110, 150, 24), 400, -20, 26, { loop: true, alt: true, ease: 'ease-in-out' }) + G(336) + c + allah(320, 215, 100));
    },
    /* 4 — fed them against hunger, made them safe against fear: food appears, lanterns glow in a quiet town */
    4: function () {
      var b = '';
      for (var i = 0; i < 7; i++) b += scl(bowl(80 + i * 80, 318, 1.2), .05, 1, 1.6, i * .5, '50% 100%');
      return svg(NIGHT + stars(40, 12, 160) + G(300, '#120f26') + skyline(304, '#1b1836') + G(326, '#17142e') + b +
        mv(person(-30, 346, 46, 'walking'), 700, 0, 22, { loop: true }) + allah(320, 190, 84));
    }
  };

  window.QMVisual.register(106, { nameEn: "Quraysh", ayahs: AYAHS, scenes: SC });
})();
